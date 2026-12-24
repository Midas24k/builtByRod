# BuiltbyRod.me

Founder-led digital development studio. Version 5 migrates the V4 prototype to Next.js App Router, React and strict TypeScript without redesigning the approved experience.

## Development

Requires Node.js 20.9 or newer and npm. Use the committed lockfile.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

Next.js static export generates the production site in `out/`. Deploy that directory to a static host that supports directory index files. The site does not require a Node server, databases or environment secrets today. Do not commit `node_modules/`, `.next/`, or `out/`.

## Architecture

- `app/`: six routes, shared layout, page metadata, and preserved global design tokens/styles.
- `components/`: reusable header, footer, homepage sections, scroll effects, generative canvas and conversion CTA.
- `features/projects/`: portfolio project data and accessible native dialog.
- `features/build-lab/`: controlled design preview and comparison interactions.
- `features/inquiries/`: estimate calculator, consultation brief and form state.
- `lib/`: browser-only concept transfer and shared price formatter.
- `public/`: owned brand assets.

## Current scope

The site is a private prototype; the founder portrait and project artwork remain illustrative placeholders. Estimator prices are illustrative. Inquiry preparation, clipboard and text download are local to the browser; delivery is disabled by default. No Tailwind, animation library, authentication or Supabase dependency was added: the existing CSS and Canvas preserve design and avoid unnecessary dependencies. GitHub and AWS Amplify production setup are future steps.

## Validation

Type check and static production build. Desktop browser regression checks cover six routes, homepage rendering, project modal, Build Lab controls and concept transfer, estimate recalculation and inquiry brief preparation. Physical mobile device and formal accessibility audits remain pending.

## Consultation delivery

The static export serves /start/ from out/. Preparing a brief stays local.
A configured build adds a separate send action that posts the four fields
directly to Formspree over HTTPS. Only a 2xx JSON response with ok equal
to true confirms acceptance. Inbox delivery is separate. There is no
automatic retry because the service may have accepted a timed-out request.

After owner approval, create a Formspree form and verify its recipient.
Check current pricing, submission limits, retention and privacy terms.
Enable spam filtering and restrict allowed domains where supported.
Review the site's privacy notice and allow https://formspree.io in
connect-src if a CSP is configured. Set NEXT_PUBLIC_FORMSPREE_ID to the
eight-character public form ID in the intended Amplify branch and rebuild.
Keep account credentials private. Remove the variable and rebuild to disable.
Verify acceptance and inbox delivery with an approved test before launch.

For local regression tests with Python Playwright and /usr/bin/chromium,
run the following from the repository root. Never publish the test export.
The browser test fulfills local assets from disk and intercepts all requests.

```sh
NEXT_PUBLIC_FORMSPREE_ID=mocktest npm run build
python tests/inquiry.py
npm run build
```
