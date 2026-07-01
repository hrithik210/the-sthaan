# The Sthaan homestay site — build

Full plan: `/Users/hrithik/.claude/plans/build-the-sthaan-streamed-wilkes.md`

1. Install `motion` + `@phosphor-icons/react` → verify: `pnpm list` shows both, no install errors
2. Rewrite `app/globals.css` (color + font tokens, light-only, fix font-family wiring) → verify: no dark-mode block remains, `--font-sans` actually applied to body
3. Rewrite `app/layout.tsx` (Playfair Display + Outfit, metadata/OG, scroll-behavior) → verify: `pnpm dev` boots with no font/type errors
4. Create `lib/photos.ts` (curated + all-100 arrays) → verify: array lengths match (curated ~16-18, all = 100)
5. Build `components/Reveal.tsx` (shared whileInView wrapper) → verify: respects `useReducedMotion`
6. Build `components/Nav.tsx` → verify: single line, ≤80px, logo renders
7. Build `components/HeroMotion.tsx` + `components/Hero.tsx` → verify: hero fills viewport, no scroll needed to see CTA
8. Build `components/PositioningPath.tsx` → verify: 5 nodes render, mobile stacks vertically
9. Build `components/Gallery.tsx` (grid + lightbox + view-all) → verify: click opens lightbox, arrow keys/escape work, view-all swaps dataset without breaking index
10. Build `components/LocationAmenities.tsx` → verify: not a 3-card layout, not a table
11. Build `components/RemoteWork.tsx` → verify: small band, no new CTA intent
12. Build `components/AvailabilityForm.tsx` → verify: checkout<=checkin blocked with inline error, valid submit opens correct wa.me URL
13. Build `components/Footer.tsx` → verify: WhatsApp/call/location present
14. Rewrite `app/page.tsx` to compose all sections → verify: page renders top to bottom with no console errors
15. Finalize gallery curation to ~16-18 photos → verify: no identifiable people, no near-duplicate angles, correct orientation on screen
16. `pnpm dev` full visual pass (desktop + ~375px mobile + reduced-motion) → verify: matches plan's verification section
17. Design skill Pre-Flight Check pass (em-dashes, eyebrow count, CTA contrast/wrap, duplicate CTA intent, layout repetition) → verify: every checkbox honestly ticked
