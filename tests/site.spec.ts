import { expect, test } from "@playwright/test";

const languages = [
  {
    code: "es",
    htmlLang: "es",
    h1: "Medicina tradicional china, un plan para cada persona",
    services: "Servicios",
    book: "Hola, me gustaría pedir cita en TCMSALUD.",
    languageLabel: "Idioma",
    pages: {
      "/services": "Nuestros servicios",
      "/equipment": "Equipos",
      "/about": "Quiénes somos",
      "/articles": "Artículos",
      "/partnership": "Colabora con nosotros",
      "/privacy": "Privacidad y aviso legal",
    },
  },
  {
    code: "en",
    htmlLang: "en",
    h1: "Traditional Chinese medicine, one plan for each person",
    services: "Services",
    book: "Hello, I would like to book an appointment at TCMSALUD.",
    languageLabel: "Language",
    pages: {
      "/services": "Our services",
      "/equipment": "Equipment",
      "/about": "About us",
      "/articles": "Articles",
      "/partnership": "Work with us",
      "/privacy": "Privacy and legal notice",
    },
  },
  {
    code: "zh",
    htmlLang: "zh-Hans",
    h1: "中医理疗，一人一方",
    services: "服务项目",
    book: "您好，我想在 TCMSALUD 预约。",
    languageLabel: "语言",
    pages: {
      "/services": "我们的服务",
      "/equipment": "设备",
      "/about": "关于我们",
      "/articles": "文章",
      "/partnership": "合作加盟",
      "/privacy": "隐私与法律声明",
    },
  },
] as const;

const pathOf = (location: string | undefined) => new URL(location ?? "", "http://localhost").pathname;

test.describe("choosing a language", () => {
  test("the bare address opens in the browser's language", async ({ request }) => {
    const cases: [string, string][] = [
      ["zh-CN,zh;q=0.9,en;q=0.8", "/zh"],
      ["zh-TW,zh;q=0.9", "/zh"],
      ["en-GB,en;q=0.9", "/en"],
      ["es-ES,es;q=0.9", "/es"],
      ["ca-ES,ca;q=0.9,en;q=0.5", "/es"],
      ["fr-FR,en;q=0.5,zh;q=0.8", "/zh"],
      ["de-DE", "/es"],
    ];
    for (const [header, expected] of cases) {
      const response = await request.get("/", { headers: { "accept-language": header }, maxRedirects: 0 });
      expect(response.status(), header).toBe(307);
      expect(pathOf(response.headers()["location"]), header).toBe(expected);
    }
  });

  test("a saved choice wins over the browser language and keeps the page", async ({ request }) => {
    const response = await request.get("/partnership", {
      headers: { "accept-language": "zh-CN", cookie: "lang=en" },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(307);
    expect(pathOf(response.headers()["location"])).toBe("/en/partnership");
  });

  test("the switcher opens the same page in the chosen language and remembers it", async ({ page, context }) => {
    await page.goto("/es/partnership");
    const switcher = page.locator(".topbar").getByRole("navigation", { name: "Idioma" });
    await expect(switcher.getByRole("link", { name: "Español" })).toHaveAttribute("aria-current", "true");

    await switcher.getByRole("link", { name: "中文" }).click();
    await expect(page).toHaveURL(/\/zh\/partnership$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-Hans");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("合作加盟");

    const cookie = (await context.cookies()).find((c) => c.name === "lang");
    expect(cookie?.value).toBe("zh");
    await page.goto("/");
    await expect(page).toHaveURL(/\/zh$/);
  });
});

test("the header shows the TCMSALUD seal and the red theme", async ({ page }) => {
  await page.goto("/es");
  const seal = page.locator(".header .brand img");
  await expect(seal).toBeVisible();
  expect(await seal.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await expect(page.locator(".header__book")).toHaveCSS("background-color", "rgb(179, 25, 30)");
  await expect(page.locator(".topbar")).toHaveCSS("background-color", "rgb(74, 13, 15)");
  expect(await page.locator('link[rel="icon"]').getAttribute("href")).toContain("/icon.png");
});

for (const lang of languages) {
  test(`home page in ${lang.code}`, async ({ page }) => {
    await page.goto(`/${lang.code}`);
    await expect(page.locator("html")).toHaveAttribute("lang", lang.htmlLang);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(lang.h1);
    await expect(page.locator(".header__nav")).toContainText(lang.services);
    await expect(page.locator(".topbar").getByRole("navigation", { name: lang.languageLabel })).toBeVisible();

    const href = await page.locator(".header__book").getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/34691835222\?text=/);
    expect(decodeURIComponent(href!.split("text=")[1])).toBe(lang.book);
    await expect(page.locator("#contact")).toContainText("+34 933 239 408");
    await expect(page.locator("#contact")).toContainText("eurochn2008@gmail.com");

    for (const hreflang of ["es", "en", "zh-Hans", "x-default"]) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)).toHaveCount(1);
    }

    const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(jsonLd["@type"]).toBe("HealthAndBeautyBusiness");
    expect(jsonLd.telephone).toBe("+34933239408");
    expect(jsonLd.address.streetAddress).toContain("Torres i Amat");
  });

  test(`inner pages in ${lang.code}`, async ({ page }) => {
    for (const [path, h1] of Object.entries(lang.pages)) {
      const response = await page.goto(`/${lang.code}${path}`);
      expect(response?.status(), path).toBe(200);
      await expect(page.getByRole("heading", { level: 1 }), path).toHaveText(h1);
      await expect(page.locator(`link[rel="alternate"][hreflang="zh-Hans"]`), path).toHaveCount(1);
    }
  });
}

test("links to sections land on a matching section", async ({ page }) => {
  await page.goto("/en");
  const targets = await page
    .locator('main a[href*="#"]')
    .evaluateAll((links) => [...new Set(links.map((link) => (link as HTMLAnchorElement).getAttribute("href")!))]);
  expect(targets.length).toBeGreaterThan(10);
  for (const target of targets) {
    const [path, id] = target.split("#");
    await page.goto(path);
    await expect(page.locator(`[id="${id}"]`), target).toHaveCount(1);
  }
});

test("each piece of equipment has its own WhatsApp question", async ({ page }) => {
  await page.goto("/es/equipment");
  const item = page.locator("#micro-pressure");
  const href = await item.getByRole("link", { name: /Pedir información/ }).getAttribute("href");
  expect(decodeURIComponent(href!.split("text=")[1])).toContain("Cabina Life Qi de microalta presión");
});

test("the desktop menu fits next to the logo in every language", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  for (const code of ["es", "en", "zh"]) {
    await page.goto(`/${code}`);
    await expect(page.locator(".header__nav")).toBeVisible();
    const overflow = await page.locator(".header__bar").evaluate((bar) => bar.scrollWidth - bar.clientWidth);
    expect(overflow, code).toBeLessThanOrEqual(0);
  }
});

test("unknown addresses show a 404 in all three languages", async ({ page }) => {
  for (const path of ["/es/no-existe", "/fr", "/es/partners"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { name: "Página no encontrada" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "页面未找到" })).toBeVisible();
  }
});

test("sitemap and robots list the pages in every language", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  for (const path of ["/es", "/en", "/zh", "/es/services", "/en/equipment", "/zh/about", "/es/articles", "/en/partnership"]) {
    expect(xml).toContain(`${path}</loc>`);
  }
  expect(xml).not.toContain("/privacy</loc>");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
});
