# Alden University

A full multi-page college website built with React + TypeScript + Vite. It combines three animation approaches into one system: an illustrated, hand-drawn campus scene for the homepage hero; scroll-driven counters and a site-wide floating-icon ambient layer; and bold gradient "photo-style" heroes with floating stat badges on every secondary page.

## Pages

- **Home** (`/`) — the illustrated `CampusScene` hero (clocktower hall, walking students, drifting caps and books, mouse parallax) plus program highlights, animated stats, a campus-life teaser, and testimonials.
- **Academics** (`/academics`) — all 60+ programs, filterable by department and degree level.
- **Admissions** (`/admissions`) — the 5-step process, undergrad/grad requirement tabs, an animated tuition breakdown, and an FAQ accordion.
- **Apply** (`/apply`) — a real 4-step application wizard (Personal Info → Program → Academic Background → Review) with field-level validation, an animated stepper, and a confirmation screen with a generated application ID. See below.
- **Campus Life** (`/campus-life`) — clubs, housing, and dining.
- **Faculty** (`/faculty`) — a directory, filterable by department.
- **Events** (`/events`) — upcoming events, filterable by category.
- **Contact** (`/contact`) — a contact form.

## The three animation systems

1. **Illustrated campus scene** ([`src/components/campus-scene/`](src/components/campus-scene)) — the homepage hero: a hand-drawn SVG clocktower hall, parallax trees, walking student silhouettes looping across the plaza, and drifting graduation caps/books, all GSAP-animated with mouse-reactive parallax across the sky/tree/foreground depth layers.
2. **Scroll-driven + ambient** — [`Counter`](src/components/Counter.tsx) animates stats up as they scroll into view; [`AmbientAcademia`](src/components/AmbientAcademia/AmbientAcademia.tsx) spawns soft drifting cap/book icons behind *every* page (`z-index: -1`), the same role the soda site's bubbles and the bus site's clouds play.
3. **Photo-style hero + marquee** — [`PageHero`](src/components/PageHero/PageHero.tsx) gives every secondary page a bold gradient scrim over a real campus photo, with floating stat badges; [`Marquee`](src/components/Marquee/Marquee.tsx) is a continuously auto-scrolling ticker mounted once in `App.tsx`, recurring on every page above the footer.

## Real photography

Faculty portraits and campus photos (Unsplash, hotlinked via `images.unsplash.com`) are wired in through [`src/data/mockData.ts`](src/data/mockData.ts)'s `img()` helper, `FACULTY[].image`, `CAMPUS_PHOTOS`, and `HERO_PHOTOS`. **Every one of these was downloaded and visually checked against its caption before being committed** — a photo ID that looked "library-ish" from memory turned out to be a workout photo, and the faculty-page hero briefly had a young child in a classroom. Don't reintroduce that bug: if you add a new Unsplash ID, fetch a thumbnail and actually look at it before assigning a caption — HTTP 200 only proves the photo exists, not that it shows what you think it shows.

- [`Gallery`](src/components/Gallery/Gallery.tsx) — a hover-zoom photo grid (caption slides up on hover, always visible on touch/narrow viewports) used on the Home page and in full on Campus Life.
- Faculty cards ([`Faculty.tsx`](src/pages/Faculty/Faculty.tsx)) show a real headshot per person; hovering lifts the card, adds a gold border glow, pops the photo from grayscale to color, and reveals the department tag.

## The application flow

[`Apply.tsx`](src/pages/Apply/Apply.tsx) is a real multi-step wizard: [`applyTypes.ts`](src/pages/Apply/applyTypes.ts) defines per-step validation (required fields, email format, GPA range, a 50-character minimum on the personal statement), [`Stepper.tsx`](src/pages/Apply/Stepper.tsx) shows animated progress, and the review step lets you jump back to fix anything before a generated confirmation ID (`ALD-{year}-{random}`) is shown.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
```

## Notes

- All program/faculty/event/tuition data is mock data in [`src/data/mockData.ts`](src/data/mockData.ts) — no backend required.
- Every route is code-split with `React.lazy`; navigation fades pages in via [`PageTransition`](src/components/PageTransition.tsx) (which clears its GSAP-set inline `transform` on completion — see the comment there for why that matters for any `position: fixed` element added inside a page later).
- On narrow viewports the hero's illustrated building is repositioned below the copy (not beside it, as on desktop) with a stronger scrim, since there's no horizontal room to keep text and illustration apart the way desktop does — check `CampusScene.css`'s and `Home.css`'s mobile breakpoints before changing hero copy length.
