# Rohit Weds Bhavya — Royal Palace Invitation

Next.js 14 + Framer Motion invitation. It opens at the courtyard and guests scroll **up** the palace: clean full-width slides, no side panels.

## Run

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Structure

- `app/` — layout, page, and all styles in `globals.css` (numbered sections: tokens, slides, hero, carousel, events, courtyard, opening, RSVP).
- `components/` — `Slide`, `Reveal` (fade-in + upward drift), `PhotoCarousel`, `Countdown`, `MusicToggle`, `Petals`, `Lantern`, `InvitationOpening`, `RsvpModal`.
- `components/sections/` — `Hero`, `ThingsToKnow`, `Events`, `MeetCouple`, `Base` (top to bottom of the palace).
- `lib/wedding.ts` — all copy, dates, links, backdrops and the photo gallery.
- `public/images/couple/` — couple photos for the carousel.

## Add or change couple photos

1. Put the photo in `public/images/couple/` (for example `couple-03.jpg`).
2. Add one entry to `gallery` in `lib/wedding.ts`: `{ src: "/images/couple/couple-03.jpg", alt: "…", caption: "…" }` (caption is optional).

The carousel supports arrows, dots, swipe/drag and arrow keys. A missing or broken image shows a clean monogram frame.

## Music

`public/audio/rajasthani.mp3` loops. It starts on the first tap, click, key press or scroll (browsers block silent autoplay), and the Music On / Off button pauses or resumes it.
