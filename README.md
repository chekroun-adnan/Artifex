# Artifex — Marrakech

Responsive web showcase and interactive product preview for **Artifex** (`@artifex.marrakech`), a Marrakech digital studio building direct-booking pages for riads and maisons d'hôtes, and multilingual QR menus (`FR` / `EN` / `AR`) for restaurants and cafés.

## About the Demo Content

The interactive previews on the page are fictional examples created to let prospective clients try out the user flow:

- **Riad & Maison (`Riad Les Oliviers — Médina de Marrakech`)**: Demonstrates direct nightly pricing (`Suite Ambre · Patio` and `Suite Zellige · Terrasse`) compared against typical OTA rates, plus a simulated direct-booking inquiry drawer.
- **Restaurant & Café (`Café & Table Atlas — Guéliz`)**: Demonstrates a mobile QR table menu with live language switching (`FR`, `EN`, and `AR` with right-to-left layout), category filters, and a table selection counter.

Both simulators and the custom-preview inquiry modal run purely in client-side React state with no backend or payment processing connected.

## Tech Stack & Project Structure

- **React 19** + **TypeScript**
- **Vite 6** (`@vitejs/plugin-react`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** for UI icons

```text
├── index.html                          # Document entry & Google Fonts (Cormorant Garamond, Plus Jakarta Sans, Noto Sans Arabic)
├── vercel.json                         # Vercel SPA rewrite & Vite build config
├── public/
│   ├── favicon.svg                     # Artifex arch monogram favicon
│   └── images/                         # Bundled demo photography (riad-suite-ambre.jpg, cafe-atlas-table.jpg)
└── src/
    ├── App.tsx                         # Main layout, mode switcher, and custom-preview section
    ├── index.css                       # Tailwind theme tokens, typography classes, and background utilities
    ├── data/
    │   └── demoData.ts                 # Fictional riad suites, rates, and FR/EN/AR menu items
    └── components/
        ├── ArtifexLogo.tsx             # Moroccan arch & "A" monogram SVG + wordmark
        ├── Header.tsx                  # Top navigation bar and studio contact popover
        ├── RiadSimulator.tsx           # Direct-booking simulator & test inquiry drawer
        ├── RestaurantSimulator.tsx     # Multilingual QR menu simulator with RTL support
        ├── InquiryModal.tsx            # Custom 48h preview request modal
        └── Footer.tsx                  # Studio contact links and footer
```

## Running Locally

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Other available scripts in `package.json`:

```bash
npm run lint      # Type-check with TypeScript (tsc --noEmit)
npm run build     # Type-check and build production bundle into dist/
npm run preview   # Serve the production dist/ build locally
```

## Deploying to Vercel

The repository includes a `vercel.json` configured for Vite (`npm run build` outputting to `dist/` with SPA fallback rewrites to `/index.html`).

- **Git integration**: Push the repository to GitHub/GitLab/Bitbucket and import it in the Vercel dashboard. Vercel detects Vite automatically and uses the settings in `vercel.json`.
- **CLI**: Run `npx vercel` (or `npx vercel --prod`) from the project root.

## Customization Notes

- **Demo suites, pricing & menu items**: Edit `RIAD_DEMO` and `RESTAURANT_DEMO` in `src/data/demoData.ts`.
- **Preview photography**: Replace `public/images/riad-suite-ambre.jpg` and `public/images/cafe-atlas-table.jpg` with your own assets. Each simulator keeps a styled fallback if an image fails to load.
- **Contact details**: WhatsApp (`+212 6 02 44 50 81` / `https://wa.me/212602445081`), email (`artifex.marrakech@gmail.com`), and Instagram (`@artifex.marrakech`) appear in `src/App.tsx`, `src/components/Header.tsx`, `src/components/InquiryModal.tsx`, and `src/components/Footer.tsx`.
- **Form submissions**: Currently, `InquiryModal.tsx` and the test booking drawer in `RiadSimulator.tsx` display an in-app confirmation state. Connect them to a form endpoint (such as Formspree, Resend, or a custom API route) if you want submissions delivered automatically by email.
