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

The static export serves /start/ from out/. Copy and download stay local.
A configured build shows Send consultation request immediately. One click validates and posts the four fields
directly to Formspree over HTTPS. Only a 2xx JSON response with ok equal
to true confirms acceptance. Inbox delivery is separate. There is no
automatic retry because the service may have accepted a timed-out request.

### Local preview

Set `NEXT_PUBLIC_FORMSPREE_ID=xgayrvvk` in ignored `.env.local`.
Restart the dev server or run `npm run build` again. The resulting
`out/` has a live destination. Never publish this local export.
Run `EXPECTED_FORMSPREE_ID=xgayrvvk python tests/inquiry.py` against
that build to intercept the actual browser POST and check all four fields.
The test variable only sets the expected URL. Manually clicking Send
outside the test will contact Formspree and requires separate approval.

### AWS Amplify Hosting preview only

1. After approval, select the app under Amplify Hosting and open **Hosting →
   Environment variables → Manage variables**. Leave `NEXT_PUBLIC_FORMSPREE_ID`
   unset or empty for **All branches** and production. Use **Add variable
   override** for the connected preview branch only (`feature/consultation-delivery`)
   and enter `xgayrvvk`. If the console requires a shared value, use an
   empty default. Never put the real ID in the shared value or build spec.
2. In Formspree, verify the recipient, spam settings and retention policy.
   Restrict submissions to the exact preview hostname shown in Amplify
   where supported. Avoid wildcard Amplify domains. Check whether the
   restriction affects other forms in the project. A restricted form may
   reject localhost or missing referrers. Use an approved origin for live
   tests. If a CSP applies, allow https://formspree.io in connect-src.
3. Save and, only after deployment approval, rebuild the preview branch
   from source with `npm run build` and serve `out/`. Next.js embeds public
   variables at build time. Changing or removing the override requires a
   fresh build. Never promote the preview artifact to production.
4. Verify the preview on `/start/` and confirm production has no send
   action. After separate test approval, submit once and check the provider
   response, matching inbox notification and Reply-To header against the
   submitted email. Keep credentials out of public variables.

For local regression tests with Python Playwright and /usr/bin/chromium,
run the following from the repository root. Never publish the test export.
The browser test fulfills local assets from disk and intercepts all requests.

```sh
NEXT_PUBLIC_FORMSPREE_ID=mocktest npm run build
python tests/inquiry.py
NEXT_PUBLIC_FORMSPREE_ID= npm run build
```
