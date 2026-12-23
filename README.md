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

The site is a private prototype; the founder portrait and project artwork remain illustrative placeholders. Estimator prices are illustrative. Inquiry preparation, clipboard and text download are local to the browser; no lead is sent or saved to a backend. No Tailwind, animation library, authentication or Supabase dependency was added: the existing CSS and Canvas preserve design and avoid unnecessary dependencies. GitHub and AWS Amplify production setup are future steps.

## Validation

Type check and static production build. Desktop browser regression checks cover six routes, homepage rendering, project modal, Build Lab controls and concept transfer, estimate recalculation and inquiry brief preparation. Physical mobile device and formal accessibility audits remain pending.
