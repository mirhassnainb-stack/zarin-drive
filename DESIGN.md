# Zarin Drive — Design Brief

## Purpose
Premium ride-booking platform for Gwadar, Balochistan. Two integrated apps: Customer (Zarin Drive) and Driver (Zarin Pro). Map-centric, real-time ride flows, luxury positioning.

## Tone & Differentiation
Luxury tech, minimalist, map-hero architecture. Brutally minimal chrome. Trust-forward. Each interaction (ride request, driver acceptance, status updates) surfaces in real-time without clutter. Rank badges (Gold/Diamond/Platinum) visible as progression rewards.

## Palette (OKLCH)

| Role | Light | Dark | Usage |
|------|-------|------|-------|
| **Background** | `0.98 0 0` | `0.10 0 0` | Page background |
| **Card** | `0.96 0 0` | `0.18 0 0` | Ride cards, overlays |
| **Foreground** | `0.12 0 0` | `0.95 0 0` | Body text |
| **Primary (Gold)** | `0.75 0.18 52` | `0.80 0.25 110` | CTAs, badges |
| **Accent (Gold bright)** | `0.80 0.25 110` | `0.85 0.28 100` | Highlights, active |
| **Destructive** | `0.60 0.22 25` | `0.65 0.19 22` | SOS, reject, errors |
| **Muted** | `0.90 0 0` | `0.28 0 0` | Secondary text |
| **Border** | `0.92 0 0` | `0.25 0 0` | Dividers, inputs |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| **Display** | General Sans 600–700 | Fares, rank badges, heroes |
| **Body** | General Sans 400–500 | All UI text, details |
| **Mono** | Geist Mono 400 | Plates, IDs, timestamps |

## Elevation & Depth

| Level | Shadow | Usage |
|-------|--------|-------|
| **Subtle** | `0 2px 4px -1px rgba(0,0,0,0.06)` | Cards at rest |
| **Elevated** | `0 20px 25px -5px rgba(...), 0 10px 10px ...` | Floating overlays, modals |

## Structural Zones

| Zone | Background | Treatment |
|------|------------|----------|
| **Header** | Card (charcoal dark) | Border-bottom, 12px padding |
| **Map Hero** | Background (full-bleed) | Leaflet, GPS dot, drivers |
| **Ride Overlay** | Card + shadow-elevated | Floating bottom, auto-rise |
| **Bottom Sheet** | Card gradient fade | Slide-up, dismiss on map tap |
| **Sidebar** (Driver) | Secondary card | Minimal drawer |

## Shape & Radius
- **No pill buttons**: `radius-sm` (4px) or `radius-md` (6px)
- **Cards**: `radius-md` (6px)
- **Inputs**: `radius-sm` (4px)
- **Badges**: `radius-full` (rank badges only)

## Motion & Animation

| Interaction | Keyframe | Duration | Curve |
|-------------|----------|----------|-------|
| **Ride card** | float-up (0→20px, opacity 0→1) | 0.6s | ease-out |
| **Driver accepted** | fade-in (opacity 0→1) | 0.3s | ease-out |
| **GPS pulsing** | pulse-subtle (1→0.8→1) | 2s | cubic-bezier |
| **Loading** | shimmer (sweep) | 2s | linear |

## Spacing & Rhythm
- **Horizontal**: 16px base, 20px large, 24px sections
- **Vertical**: 8px tight, 16px normal, 24px breaks
- **Card gaps**: 12px
- **Map padding**: 0 top, 16px sides, 12px bottom mobile

## Component Patterns

| Pattern | Rules |
|---------|-------|
| **Ride-Request** | Card, shadow-elevated, 12px radius, gold button, live ETA |
| **Driver Card** | Avatar 48px, name/plate/rating inline, live-pin icon |
| **Rank Badge** | Circular full radius, gold bg, white text, Crown/Diamond/Star icon |
| **Status Timeline** | Vertical dot-line, animated transitions |
| **Loading Skeleton** | Shimmer on grey, match final shape |
| **Language Toggle** | EN/اردو switch, top-right header |

## Constraints
1. No gradients on text — solid colors for readability
2. No scroll animations — interaction/real-time updates only
3. AA+ contrast in both light/dark
4. Mobile-first 320px+
5. Map never scales below 40% width desktop
6. All tokens replaced — no shadcn defaults

## Signature Detail
Gold accent on active ride card + live GPS pulsing + rank badge progression = premium, real-time, trustworthy. Zarin Drive is not generic.

## Exports
- `src/frontend/src/index.css`: OKLCH tokens, @font-face, shadows, animations
- `src/frontend/tailwind.config.js`: boxShadow, animations
- Fonts: GeneralSans.woff2, GeistMono.woff2
