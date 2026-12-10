# CrewNow: human-led, explainable AI scheduling for flight attendants

An interactive concept demo from my capstone for a Stanford online course on UI/UX design for AI products.

**[Try the live demo →](https://nordfeltkel.github.io/crewnow-demo/)** · [Case study](https://kellinordfelt.com) · Built from my Figma designs with React, TypeScript and Vite.

> Concept work. All trips, routes and contract clauses are fictional and do not describe any real airline's systems.

## The problem

Flight attendants at a major US airline manage their schedules across several disconnected apps. The best open trips are claimed within about two seconds, so crew refresh constantly and do rest-rule math in their heads. Union contracts ban bots from trading on a crew member's behalf, so automation can't simply claim trips for them.

## Who it's for

Senior, schedule-savvy flight attendants who trade trips on their phones, often while in transit, to balance pay, rest and life at home.

## The design bet

Let AI do the heavy lifting (parse intent, filter thousands of trips, simulate legality) while the crew member makes every decision.

| Decision | Why |
| --- | --- |
| Intent prompt with **editable tokens** | Typing a request is faster than dozens of filters, and showing what the AI understood lets crew correct it before anything runs. |
| **Simulated legality** for every candidate trip | Errors are caught before a request reaches the airline's system, not after. |
| **Explanations with factors** (rest margin, credit, report time) | Crew distrust black-box scheduling; each verdict shows what drove it. |
| **Counterfactual fix** on illegal swaps | "This breaks the 10-hour rest floor. Switch to TRIP 1410" turns a dead end into one tap. |
| **Three states: legal, tight, illegal** | Rest clocks ignore real delays like a slow hotel shuttle; "tight" flags trips that are legal but fragile. |
| **Swipe to confirm**, human submits | Required by the union contract, and it prevents accidental taps on a moving aircraft. |
| **Capacity alert** instead of an error | When the giveaway pool is full, crew can subscribe to the moment a slot frees up. |
| **Offline state** | Shows when the schedule was last synced and pauses requests rather than failing silently. |

## Research

- Interviews with flight attendants, a crew scheduler, a gate agent and a crew planner.
- Two prototypes tested with two active flight attendants: a grayscale low-fidelity version and a high-fidelity dark-mode version, with order swapped between participants.
- Finding: the high-fidelity prototype tested better. Crew read schedules by color and shape, and the grayscale version made them relearn the system instead of judging whether it was useful.

## Run it

```sh
npm install
npm run dev           # local dev server
npm run build         # static site in dist/ (GitHub Pages, Vercel, Netlify)
npm run build:single  # one self-contained HTML file in dist-single/
```

## Project structure

```
src/
  App.tsx              phone frame, demo controls, design-notes panel
  notes.ts             the "why" behind each screen
  data.ts              fictional trips, rules and schedule
  components/          TabBar, SwipeConfirm (with keyboard fallback)
  screens/             Home, Prompt, Review (trade sandbox), Submitted,
                       Calendar, TripDetail, Briefing, Bidding, Profile
```

## Accessibility notes

Keyboard-operable rows and tabs, visible focus, a keyboard alternative to swipe (press Enter twice), live regions for verdicts, and reduced-motion support.

---

Designed and built by [Kelli Nordfelt](https://kellinordfelt.com) · [LinkedIn](https://www.linkedin.com/in/kellinordfelt/)
