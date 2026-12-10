# TCMSALUD

Website for TCMSALUD, a traditional Chinese medicine and massage centre at Carrer de Torres i Amat 3, Barcelona. It is in Spanish, English and Simplified Chinese. All content comes from tcmsalud.com.

Live at https://timeinperson.com. It is the Vercel project `justicehire`, which deploys the `main` branch through Vercel's GitHub integration.

## Local preview

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. The bare address opens in the browser's language, or in the language last picked in the switcher. Each language (`/es`, `/en`, `/zh`) has these pages: home, `/services`, `/equipment`, `/about`, `/articles`, `/partnership` and `/privacy`.

## Edit content

- `src/data/business.ts`: address, phone numbers, email, and the Poland centres with their map links. These are the same in every language. Call buttons use the landline; WhatsApp uses the mobile.
- `src/i18n/dictionaries/es.ts`, `en.ts`, `zh.ts`: all page text. The Spanish file defines the shape, so the type check fails if English or Chinese is missing a text.
- `src/data/photos.ts` lists the photos in `src/assets/images`. Don't use pictures of people.
- Canonical links, the sitemap and structured data use the project's production domain on Vercel (timeinperson.com). To use a different address, set `NEXT_PUBLIC_SITE_URL` in Vercel.

## Checks

```sh
npm run typecheck
npm run test:e2e   # builds, then serves on port 3100
```

## Wording

Spanish rules on health advertising (RD 1907/1996) apply. Copy stays on wellness: it makes no promises to cure or treat illness, uses no patient testimonials, and keeps the "not a substitute for medical care" notice on every page. Hold new text to the same standard.
