# Restaurant Complaints — Lesson Reader

I built this as an interactive reader for Boston English Center's Unit 4, Lesson 2: "Restaurant Complaints" (A2 Advanced). It presents the whole lesson as 17 slides, with the matching, quiz, sorting, role-play and writing activities working directly in the page.

## Run it

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:5180`.

To check the production build:

```bash
npm run build
npm run preview
```

## What is in the lesson

The reader follows the order of the lesson material:

1. Cover
2. Learning objectives
3. Neighbour complaints (matching)
4. Discussion questions
5. Watch: Restaurant Complaints
6. New vocabulary (set one)
7. Watch again and quiz
8. Words and definitions (matching)
9. Handling complaints (role-play)
10. Undercooked Steak Surprise (listening)
11. New vocabulary (set two)
12. Apologies in a restaurant
13. Unjumble the complaint
14. Sort the sentences
15. Polite requests
16. Writing: complaint email
17. Wrap up

Every slide keeps its state while the reader is open. If you leave the quiz and come back, your answers are still there. The writing draft also survives a page reload because it is stored in `localStorage`.

## Navigation

- Previous and next buttons, plus the slide counter at the top.
- A slide index on desktop and a drawer on smaller screens.
- Deep links such as `/#quiz` or `/#writing`.
- The left and right arrow keys move between slides, unless you are typing in a field.
- The browser back and forward buttons stay in sync with the reader.

## Audio

The listening and dialogue activities use the browser's Web Speech API. Playback can be stopped, and leaving a slide stops any speech that is still running. If the browser has no voices installed, the controls stay in place with a short note and the transcript remains available, so the activity still works without sound.

## Project layout

```
src/
  data/lesson.ts          Lesson content and slide metadata
  lib/                  Routing, speech, persistence and small helpers
  components/reader/    Header, navigation, slide stage and index
  components/ui/        Buttons, chips, quiz and matching primitives
  slides/               One component per slide, plus the registry
  styles/               Design tokens, reader, shared UI and slide styles
```

The lesson content lives in `src/data/lesson.ts`. I kept the wording as supplied and built the interface around it.

## Accessibility and responsiveness

The reader uses semantic landmarks, labelled controls, visible focus styles, and live regions for feedback and progress. Tap targets are at least 40px, and the layout is checked at 320, 360, 768, 1024 and 1440 pixels wide. Reduced-motion preferences turn off the slide and card animations.

## Media

Two videos are embedded from the lesson deck, both click-to-load and served from `youtube-nocookie.com` so nothing third-party loads until the learner presses play: *Complaining at a Restaurant* on slide 05 and *Wrong Food Order — English for Diners* on slide 09. Everything else is CSS and `lucide-react` icons.

## Source material

The deck the slides were transcribed from is in `docs/source-lesson.pdf`. Every exercise maps to a slide in that deck, and the lesson wording is kept as supplied.
