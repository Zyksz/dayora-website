# Dayora Website

A responsive, playful-premium landing page for Dayora, built with Next.js App Router, TypeScript, CSS and Motion.

## Requirements

- Node.js 20.9+ (recommended)
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Project structure

```text
app/
  globals.css       Global design system and responsive styles
  layout.tsx        Root layout and metadata
  page.tsx          Landing page composition
components/
  navbar.tsx        Responsive navigation
  hero.tsx          Animated hero and app mockup
  feature-showcase.tsx
  theme-studio.tsx  Interactive palette preview
  together-section.tsx
  memory-section.tsx
  ai-section.tsx    Interactive assistant demo
  cta-section.tsx   Client-side demo signup form
  footer.tsx
```

## Included interactions

- Responsive desktop/mobile navigation.
- Smooth in-page navigation.
- Motion entrance and scroll-reveal animations.
- Floating hero product mockup.
- Live theme palette preview.
- Selectable AI assistant prompt demo.
- Client-side email validation and demo confirmation.
- Reduced-motion support.
- Responsive layouts for mobile, tablet and desktop.

## Before production

This is a front-end landing page prototype. The following are intentionally demo-only and need real services before launch:

1. Connect the early-access form to an email marketing provider or your backend.
2. Replace sample social links and contact details.
3. Replace illustrative dates and mock app data with real product screenshots when available.
4. Add privacy policy, terms, cookie notice and contact pages.
5. Add analytics only with an appropriate privacy notice and consent strategy.
6. Configure production domain, hosting and environment variables.
7. Run accessibility, cross-browser and device testing.

## Theme preview

The Theme Studio section is an interactive front-end demonstration. It previews four preset palettes. The actual `.dayora` theme package importer, creator tools and marketplace belong to the future application/backend, not this marketing landing page.

## Image assets

The current design uses CSS illustration, emoji and interface mockups rather than requiring external image assets. Google Fonts are loaded remotely in `app/globals.css`; for a fully self-hosted deployment, download and serve licensed font files locally.

## Accessibility

- Semantic sections and headings.
- Accessible labels for controls.
- Keyboard-operable links and buttons.
- Visible focus can be enhanced further to match your final brand.
- Reduced-motion media query.

## Product tour video (Remotion)

The 30-second tour on the home page is made in code with [Remotion](https://www.remotion.dev) in `remotion/`.
Scene order and lengths live in `lib/tour.ts`, which the site's chapter buttons also read.

- `npm run video:studio` opens a live preview editor.
- `npm run video:render` renders `public/video/dayora-tour.mp4` and the poster `public/video/dayora-tour-poster.jpg`.
  Re-run it after changing any scene, then commit the two files. Vercel only serves them; it never renders.

Remotion is free for individuals and companies of up to 3 people; larger teams need a company licence.

## Icons

`app/icon.svg` is the source. After editing it, run `npm run icons` to regenerate `app/favicon.ico` and `app/apple-icon.png`.

## Interactive components

UI effects in `components/reactbits/` come from [React Bits](https://reactbits.dev) (MIT + Commons Clause).
The 3D hero phone and pop-up card are built with three.js / React Three Fiber in `components/three/`.
