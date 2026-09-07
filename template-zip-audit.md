# Uploaded template ZIP audit

## Archive
The uploaded archive is a standalone Next.js 15.3.3 application using React 18, Tailwind CSS 3.4, TypeScript, Framer Motion, GSAP, Embla, Font Awesome, Three.js/react-three-fiber, i18next, styled-components, and date-fns. Its `src` tree is organized around `app`, `components`, `hooks`, `lib`, and `data`, with assets under `public`.

## Main architecture
The template uses an App Router entry point with a page/layout pair, a global stylesheet, reusable section components, and structured section directories. Major landing sections include hero, services, masters, testimonials, store, about, and FAQ. The sections use local data/configuration files, responsive card/carousel patterns, anchored navigation, and image assets. The template also contains language data and locale rewrites in `next.config.ts`.

## Design-system observations
The reference system is a dark, image-led editorial salon layout with high-contrast display typography, compact section labels, large hero media, rounded cards, horizontal discovery interactions, repeated pill CTAs, and strong section rhythm. It has its own font and dependency stack and expects Next.js runtime behavior, so its full architecture should not be copied into Localist.

## Safe integration plan
Localist is already a React 19 + Vite + Tailwind 4 app with a working Field Notes system, traveler-first planner, Hyderabad data boundary, local reports, and roadmap outputs. Preserve those foundations. Reuse the template’s structural ideas rather than transplanting its Next.js app: editorial hero composition, anchored section navigation, reusable content-section pattern, responsive card browsing, large image-led modules, and CTA repetition. Do not copy fictional salon data, testimonials, booking/store flows, locale rewrites, or Next-only infrastructure. Use Localist’s current data, trust states, and planner interactions in any adapted sections.

## Modification boundary
No existing Localist design token file, planner logic, Hyderabad data module, or application shell should be deleted. Changes should be limited to reusable, reference-inspired layout/components/styles and any asset handling required by the current Vite project.
