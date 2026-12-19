# Ouali Digital Solutions

## Before publishing

Set `SITE_URL` to the public HTTPS origin without a language or path, then rebuild.
Production builds without this setting omit canonical URLs, social images and
sitemap entries and use `noindex`. Development uses the local server address.
Keep `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL` in the hosting
provider's server environment. Use a verified sending domain in production.

Review the controller identity, retention policy, hosting and email providers,
international transfers and any applicable CNDP reference before launch.
Each locale in `messages/` has a `Legal` section for the notices and consent text.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open the address printed by Next.js.
Keep secrets in an untracked `.env.local`. The example file contains names only.
The Arabic font is downloaded at build time.

## Production check

Run these commands from the project root with the same SITE_URL for build and runtime.

```sh
npm ci
npm run lint
npm run build
npm test
npm start
```

Tests launch a temporary loopback server from the production build, disable mail delivery
in the test process and check localized routes, metadata, images and contact validation.
When SITE_URL is configured, expect 36 canonical URLs. Without it, expect zero.
A contact response of 503 during these tests confirms mail is disabled.

## Hosting

Use a Next.js host with Node.js server support for /api/contact. A static-only export
cannot run the contact handler. On Vercel, use the Next.js preset, repository root,
npm ci and npm run build. Keep the output directory at the default. Set production
variables in the host before building. Leave real mail credentials out of previews.

After deploying, verify /robots.txt, /sitemap.xml, /share.png, /ar/privacy and /fr/terms
at the live address. Check the canonical host and the language switcher.
The contact rate limiter is per process. Configure host-level request limits
for deployments with multiple instances. Test one message with permission before launch.
