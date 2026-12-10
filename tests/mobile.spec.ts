import { expect, test } from "@playwright/test";

const paths = ["", "/services", "/equipment", "/about", "/articles", "/partnership", "/privacy"];

async function sidewaysOverflow(page: import("@playwright/test").Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

for (const code of ["es", "en", "zh"]) {
  test(`no sideways scrolling on phones and tablets (${code})`, async ({ page }) => {
    test.setTimeout(120_000);
    for (const width of [320, 375, 390, 430, 768]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of paths) {
        await page.goto(`/${code}${path}`);
        expect(await sidewaysOverflow(page), `/${code}${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    }
  });

  test(`no sideways scrolling with text at 200% (${code})`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.setViewportSize({ width: 375, height: 800 });
    for (const path of paths) {
      await page.goto(`/${code}${path}`);
      await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
      expect(await sidewaysOverflow(page), `/${code}${path}`).toBeLessThanOrEqual(0);
    }
  });
}

test("the three languages are at the top of the page", async ({ page }) => {
  await page.goto("/es");
  const switcher = page.locator(".topbar").getByRole("navigation", { name: "Idioma" });
  for (const name of ["Español", "English", "中文"]) {
    await expect(switcher.getByRole("link", { name })).toBeVisible();
  }
  await switcher.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Traditional Chinese medicine, one plan for each person");
});

test("the menu shows pages and languages, and closes", async ({ page }) => {
  await page.goto("/en");
  const menu = page.locator("#mobile-menu");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("navigation", { name: "Language" }).getByRole("link", { name: "中文" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();

  await page.getByRole("button", { name: "Open menu" }).click();
  await menu.getByRole("link", { name: "Equipment" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/\/en\/equipment$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Equipment");
});

test("the phone bar offers WhatsApp, call and directions without hiding the footer", async ({ page }) => {
  await page.goto("/es");
  const bar = page.getByRole("navigation", { name: "Contacto rápido" });
  await expect(bar).toBeVisible();
  await expect(bar.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute("href", /^https:\/\/wa\.me\/34691835222\?text=/);
  await expect(bar.getByRole("link", { name: "Llamar" })).toHaveAttribute("href", "tel:+34933239408");
  await expect(bar.getByRole("link", { name: /Cómo llegar/ })).toHaveAttribute("href", "https://maps.app.goo.gl/yqoC5TLZaxyeCUHP9");

  // "instant": the site scrolls smoothly, and the check must not run mid-scroll.
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  const footerLine = await page.locator(".footer__bottom").boundingBox();
  const barBox = await bar.boundingBox();
  expect(footerLine!.y + footerLine!.height).toBeLessThanOrEqual(barBox!.y + 1);
});
