# ShakTech Labs website

The website of ShakTech Labs, a one-person software studio, at https://shaktechlabs.com.
Next.js App Router, TypeScript (strict), Tailwind CSS v4. npm, Node 24 in CI. Deployed on Vercel.

## Commands

- `npm run dev`: local dev server.
- `npm run verify:push`: typecheck then lint. Fast, run before pushing.
- `npm run verify`: verify:push then build. CI runs this on push to `main`.
- `npm run typecheck`, `npm run lint`, `npm run build`.
- `npm test`: Playwright tests. Not part of `verify`. There are no unit tests.
- `npm run screenshot <url> <name>`: capture a page into `public/portfolio-screenshots/`.
- `npm run portfolio:screenshots`: capture every portfolio item.

## Layout

- `src/app/`: routes, including the `api/contact` and `api/error` handlers.
- `src/components/`: React components, with primitives in `ui/`.
- `src/lib/`: shared data and helpers.
- `src/proxy.ts`: request proxy.
- `next.config.ts`: redirects, security headers and Content-Security-Policy.
- `e2e/`: Playwright tests. `scripts/`: screenshot and scraping tools.

## Hazards

- Portfolio content lives in `src/lib/projects.ts` and feeds both the homepage and the portfolio page.
- Engagement models and prices live in `src/components/engagements.tsx` and feed the services and pricing pages.
- Keep the permanent redirects in `next.config.ts`. Old domains and removed pages must keep landing.
- A new external source needs a Content-Security-Policy change in `next.config.ts`.
- The contact form sends mail only when its mail credentials are set in the environment. The build does not need them.
- Installing dependencies downloads a browser for Puppeteer unless `PUPPETEER_SKIP_DOWNLOAD=1` is set.
- This repository is public.
