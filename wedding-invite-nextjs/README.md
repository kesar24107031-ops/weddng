# Rohit Weds Bhavya — Royal Palace Invitation

The single runnable project is this Next.js 14 app. Its invitation opens at the courtyard, and guests scroll up through the original palace climbing story.

## Run

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`. To verify a production build, run `npm run build` and then `npm run start`.

## Project structure

- `app/` — Next.js route, layout, and shared styles.
- `components/` — Invitation opening, RSVP dialog, animation, and palace sections.
- `components/sections/` — Summit, guest notes, rituals, couple, and courtyard.
- `hooks/` — Scroll behavior that opens the story at the courtyard.
- `lib/wedding.ts` — Typed source of truth for couple, dates, venue, schedule, hospitality, and contact links.
- `public/images/` — All web-ready and source wedding artwork in one asset location.
- `public/media/` — The full-screen `cover.mp4` invitation background and Ganesh mandala video.
- `public/audio/` — Optional invitation music.

The two Vite V2 folders were used as source references; their useful copy and artwork are integrated here. They are not required to run or update this invitation.

## Update invitation details

Edit `lib/wedding.ts`. The ceremony schedule is grouped by day and the page renders it in reverse chronological order so the upward climb follows the celebration timeline. Keep the images in `public/images/` and reference them with `/images/<filename>`.

The RSVP dialog prepares a WhatsApp message using the contact number in `lib/wedding.ts`; submitting opens the prepared message for the guest to send.
