# Way2Go — Smart Campus Wayfinding & Arrival Assistance

A functional mobile prototype of **Way2Go**, built with **React Native + Expo + TypeScript** for Pradita University.
The app answers five questions: *Where am I · Where do I go · How do I get there · Did I arrive · What happens next.*

> Don't Just Arrive. Know What's Next.

---

## Run it

```bash
cd way2go-app
npm install
npm run web        # browser preview at http://localhost:8081
npm run android    # or: npm run ios (macOS)
npm run typecheck  # TypeScript check
```

On the web build the app is rendered inside a 390 × 844 phone frame. On a device it fills the screen.

---

## What is implemented

| Journey step | Screen | Notes |
| --- | --- | --- |
| 01 | Splash | Brand, tagline, auto-advance |
| 02–04 | Onboarding ×3 | Find destination / navigate floors / know what's next |
| 05 | Home | Greeting, search, quick categories, navigate card, recent, recommended |
| 06 | Search | Results by floor, category filters, no-results state + suggestions |
| 07 | Explore | Category cards, popular locations |
| 08 | Destination details | Map preview, room/floor/access facts, facilities, guide teaser, save |
| 09 | Starting point | Destination summary, plan, manual/simulated start points |
| 10 | Route loading | Skeleton map, progress steps, cancel |
| 11 | Route overview | Floors/transitions/segments, fastest vs step-free, step list |
| 12 | Interactive map | Floor selector, markers, route, map controls |
| 13 | Active navigation | Instruction card, progress, end-navigation dialog |
| 14 | Floor transition | 1 → 2 elevation, explicit confirmation, no auto-detection |
| 15 | Last 100 m | Zoomed destination room, landmark hint, confirm arrival |
| 16 | Arrival | Success figure, destination card, guide entry |
| 17 | Arrival guide | Checklist with progress, disabled finish until complete |
| 18 | Task completion | Summary, trip stats, return home |
| 19 | Accessibility | Bigger text, contrast, step-free, voice toggles + preview |
| 20 | Activity | History by day, saved locations, repeat navigation |
| 21 | Profile | Account card, stats, settings menu |
| 22 | States | No route available, navigation cancelled, empty history |

Interactions are real state changes: saving a location, completing guide tasks, finishing a visit (which writes history), switching floors, changing route preference, and cancelling navigation all persist in memory for the session.

---

## Project structure

```
App.tsx                 fonts, phone frame, router, toast
src/
  theme.ts              colors, typography, spacing, radius, shadows
  data.ts               rooms, guide steps, start points, plan geometry, route segments
  state.tsx             app context: navigation stack, journey state, history, prefs
  ui.tsx                icon set, buttons, chips, inputs, toggles, tabs, banners
  shared.tsx            destination rows, category tiles, pills
  floorplan.tsx         schematic floor plan, markers, floor selector, map controls
  screens/
    start.tsx           splash + onboarding
    home.tsx            home dashboard
    discover.tsx        search, explore, destination details
    route.tsx           start point, loading, route overview, no-route
    navigate.tsx        map tab, active navigation, floor transition, last 100 m
    arrival.tsx         arrival, arrival guide, completion
    misc.tsx            activity, profile, accessibility
```

---

## Data model

```ts
Room { id, name, category, floor, roomNumber, wing, description,
       facilities[], accessibility, icon, tint, ink,
       route?: { startId, steps[], transitions, stepFree },
       guide?: { title, detail }[] }
```

`route` is optional on purpose: **Ruang Rapat 305** on floor 3 has no verified route, so the app shows the
“Rute belum tersedia” state instead of inventing one.

Campus content is placeholder data. Replace `ROOMS`, `PLAN_ROOMS` and `ROUTE_SEGMENTS` with verified
Pradita University floor plans; screen layout and components stay unchanged.

---

## Deliberate constraints (MVP)

- No indoor GPS, BLE beacons or live tracking. The starting point is selected manually (or simulated) and arrival is confirmed by the user.
- No travel duration or distance is displayed — those values are not derived from verified map data.
- Step-free routes are only offered where `stepFree` is true in the room's route data.
- Guide steps are illustrative and configurable per destination; they are not official university procedures.
- All data is local. History and saved locations live in memory for the prototype session.

---

## SONA brand assets

SONA is the optional audio-guidance companion (outside the MVP). The mascot lives as both vector and raster:

| File | Use |
| --- | --- |
| `assets/sona.png` | Full mascot, transparent, 1024px — splash, hero, marketing, empty states |
| `assets/sona-icon.png` | Face crop, 512px — app-icon style tile, small avatars |
| `assets/sona-app-icon.png` | 1024px indigo rounded-square icon (not applied as the app icon) |
| `../assets/sona.png` etc. | Same files used by the canvas (`08 — Future Enhancements`) |

Where it appears in the app: the **launch splash** (mascot in a cyan halo, “Didukung SONA · panduan suara”, lab note that SONA is experimental), the SONA card at the top of **Aksesibilitas** (toggles voice guidance, labelled `Opsional · eksperimental`) and a `SONA · panduan suara` row in **Profil**. Deep link: `?screen=a11y`.

The mascot is a generated vector interpretation of the supplied character (white blob, spiral speaker ears, star, waveform, cane); drop the original PNG into `assets/sona.png` (and re-crop the icon) to swap it without touching layout.

## Audit v1 → v2 (what changed in this build)

An audit of the 25 v1 screens is documented on page **09 — UI/UX Audit & Redesign** in `../way2go.pen`.
Rebuilt screens live on **05b — Redesign v2**; v1 screens are preserved on page 05 for comparison.

**Problems found (highlights)**
- 17 sub-11px labels across 12 screens (room tags, facts, facility names) — unreadable at normal distance.
- Tertiary text `#98A2B3` at ~2.6:1 on white; cyan `#35B8C9` used as text at ~2.3:1.
- Home had eight competing blocks, including a dark “Buka Peta” promo duplicating the Peta tab.
- Details used three equal fact cards that squeezed real facts, and a decorative map.
- Route promised “2 lantai” while the preview showed one floor only.
- Every floor used the same map envelope; only labels changed.
- Two destructive exits during navigation; duplicate destination card.
- Arrival Guide ended in a disabled CTA with 150px of dead space; sample class times read as real data.

**Fixes applied here**
- Type floor raised to 11px (12px for facts); tertiary token darkened to `#667085`; new `accent-ink #0F6E78`.
- Home is search-first: hero search + four categories + one recent list. Promo card and duplicate list removed.
- Search filters are 40px, results group by floor, meta line no longer repeats the floor, extra floor-3 group.
- Details: one facts strip (floor / room / access), explicit “Rute tersedia” badge, “Data contoh” tag, save in header, one primary CTA.
- Navigation: single exit, thin progress rail, instruction-first bottom sheet, one destination row, “Akhiri navigasi” as a text action.
- Guide text no longer invents class times; sample procedures are labelled as examples.
- Arrival Guide now uses a progress ring (`0–100%`), a task counter, per-task index and an "Ubah" affordance, matching the checklist reference without adding fake tasks.
- Map room fills and borders were strengthened for non-text contrast.

**Still open (not claimed as done)**
- Verified Pradita University floor plans (the app and file use a schematic plan).
- No usability test with students has been run; severity is heuristic.
- Floors still share one plan geometry in the app; distinct floor geometry exists only on the redesigned Map v2 screen.
- Arrival confirmation and task completion are unchanged from v1.
- pen.dev has no clickable prototyping; the coded build is the testable journey.

## Interactive map

The floor plan is a real pannable/zoomable canvas, not a static image:

- **Pan** — drag the plan in any direction; route, room tags and markers move together.
- **Zoom** — pinch on a device, scroll on desktop, or use the `+` / `−` controls (0.9×–2.8×, scale badge shows the level).
- **Recenter** — returns to 1.0× and the centred plan.
- Overlays (floor rail, destination card, navigation sheet, zoom controls) stay fixed while the plan transforms, and panning is clamped so the map never leaves its viewport.
- A level chip (`Lantai 2 · Gedung Utama`) sits on the map; switching floors remounts the canvas at 1.0×, so each floor starts centred.
- The route has a soft halo under the line and the destination pin has a halo ring, keeping the path legible at any zoom.

Shared by the **Peta** tab (`src/zoomable.tsx` + `FloorPlan`) and **Active Navigation**. No extra gesture dependencies: `PanResponder`, a native wheel listener on web, and `Animated` transforms.

Deep-link straight to a screen (web): `http://localhost:8081/?screen=map`, or `screen=home|explore|activity|profile`.

The live map is embedded on page **10 — Interactive Map (live)** of `../way2go.pen`; it needs this dev server running.

## Design source

The high-fidelity design, component library, flows and developer handoff live in
`../way2go.pen` (pen.dev):

- `00 — Cover & Project Overview`
- `01 — Research & UX Foundation`
- `02 — User Flow & IA`
- `03 — Design System`
- `04 — Low-Fidelity Wireframes`
- `05 — High-Fidelity UI` (25 screens, v1 preserved)
- `05b — Redesign v2` (8 rebuilt essential screens)
- `09 — UI/UX Audit & Redesign` (findings, severity, decisions)
- `10 — Interactive Map (live)` (live map + gesture/control notes)
- `06 — Map & Navigation`
- `07 — Developer Handoff`
- `08 — Future Enhancements`
