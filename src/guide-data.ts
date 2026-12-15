// Questions for the "Ask about this" guide. Every answer is Kelli's own text from the
// design notes (notes.ts) or the CrewNow case study on kellinordfelt.com.
import type { GuideItem, GuideTopic } from "./guide/guide";
import { NOTES, type ScreenId } from "./notes";

const pt = (screen: ScreenId, label: string) => NOTES[screen].points.find((p) => p.label === label)!.body;

export const ITEMS: GuideItem[] = [
  // About the project
  {
    id: "what",
    q: "What is CrewNow?",
    a: "A scheduling app for flight attendants where AI does the heavy lifting (filtering trips, checking contract rules, explaining conflicts) and the crew member makes every decision.",
    tags: ["overview", "summary", "app"],
  },
  {
    id: "problem",
    q: "What problem does it solve?",
    a: "Flight attendants at a major US airline juggle several disconnected apps. Good open trips are claimed in about two seconds, so crew refresh constantly and do rest-rule math in their heads. The union contract bans bots from trading for them, so automation can't simply claim trips.",
  },
  {
    id: "persona",
    q: "Who is it for?",
    a: "Senior, schedule-savvy flight attendants who trade trips from their phones, often in transit, balancing pay, rest and life at home.",
    tags: ["flight attendant", "crew"],
  },
  {
    id: "opportunity",
    q: "Why does it matter?",
    a: "Fewer illegal or rejected trade requests reaching schedulers, less manual intervention, and crew who trust their tools instead of fighting them. (Concept framing; no measured results.)",
    tags: ["airline"],
  },
  {
    id: "research",
    q: "What research shaped it?",
    a: "Interviews across four roles (flight attendants, a crew scheduler, a gate agent and a crew planner), an object map of the domain, and tests of a grayscale low-fidelity prototype against a high-fidelity one with two active flight attendants.\n\nAgainst the usual advice, the high-fidelity version got better feedback: crew read schedules by color and shape.",
  },
  {
    id: "role",
    q: "What was Kelli's role?",
    a: "Sole designer, from research to this coded demo. It was her capstone for a Stanford online course (2026).",
    tags: ["designer", "stanford", "capstone"],
  },
  {
    id: "real",
    q: "Is this a real airline app?",
    a: "No. It's a concept built in React and TypeScript from Kelli's Figma designs. The data is fictional: no real airline systems, contract clauses or crew information.",
    tags: ["fake", "fictional", "data", "production"],
  },
  {
    id: "code",
    q: "Can I see the code?",
    a: "Yes. The demo is open source.",
    tags: ["github", "source", "react", "typescript", "built"],
    link: { label: "CrewNow on GitHub", href: "https://github.com/nordfeltkel/crewnow-demo" },
  },

  // Home
  { id: "home-one", q: "Why put everything on one screen?", a: pt("home", "Problem."), tags: ["apps", "home"] },
  { id: "home-countdown", q: "Why is the report countdown so big?", a: pt("home", "Report countdown first."), tags: ["timer", "report", "time"] },
  { id: "home-legal", q: "What does “Verified legal” mean?", a: pt("home", "Legality is visible, not assumed."), tags: ["legal", "rest", "rules"] },
  { id: "home-ticker", q: "What's the scrolling ticker?", a: pt("home", "Ambient feed."), tags: ["feed", "notifications"] },

  // Prompt
  { id: "prompt-why", q: "Why a prompt instead of filters?", a: pt("prompt", "Why a prompt."), tags: ["search", "filter", "chat"] },
  { id: "prompt-check", q: "How do I know the AI understood me?", a: pt("prompt", "Understanding is shown back as editable tokens."), tags: ["chips", "tokens", "intent", "trust"] },
  { id: "prompt-recent", q: "Do I have to type?", a: pt("prompt", "Recent requests."), tags: ["recent", "shortcuts"] },

  // Review
  { id: "review-check", q: "How does it check a trade?", a: pt("review", "Checked before submitting."), tags: ["trade", "validate", "simulate"] },
  { id: "review-explain", q: "How does the AI explain itself?", a: pt("review", "Explanation, not a black box."), tags: ["explainable", "explanation", "black box", "trust"] },
  { id: "review-fix", q: "What if a trade breaks a rule?", a: pt("review", "Counterfactual fix."), tags: ["illegal", "blocked", "alternative", "counterfactual"] },
  { id: "review-tight", q: "What does “Tight” mean?", a: pt("review", "Three states, not two."), tags: ["tight", "states", "shuttle"] },

  // Submitted
  { id: "submit-human", q: "Why doesn't the AI submit the trade?", a: pt("submitted", "Contract constraint."), tags: ["union", "bot", "contract", "human", "automate"] },
  { id: "submit-swipe", q: "Why swipe to confirm?", a: pt("submitted", "Deliberate friction."), tags: ["swipe", "confirm", "friction"] },
  { id: "submit-pending", q: "Why does it still say pending?", a: pt("submitted", "Honest status."), tags: ["pending", "status"] },

  // Calendar & trip
  { id: "cal-ribbon", q: "Why are trips drawn as ribbons?", a: pt("calendar", "Line → trip → leg."), tags: ["calendar", "month", "trip"] },
  { id: "cal-color", q: "Why so much color?", a: pt("calendar", "Color carries meaning."), tags: ["color", "fidelity"] },
  {
    id: "trip-shuttle",
    q: "Why show the hotel shuttle time?",
    a: `${pt("trip", "Problem.")}\n\n${pt("trip", "Decision.")}`,
    tags: ["layover", "hotel", "shuttle", "rest"],
  },

  // Other tabs
  { id: "brief-safety", q: "Why are safety items first?", a: pt("briefing", "Priority by consequence."), tags: ["briefing", "safety"] },
  { id: "bid-lines", q: "How do you read 2,389 lines?", a: pt("bidding", "Pattern over table."), tags: ["bidding", "lines", "bid"] },
  { id: "prof-remember", q: "What does the app remember?", a: pt("profile", "Standing intent."), tags: ["preferences", "profile", "saved"] },
  { id: "prof-visible", q: "Can I see what the AI has learned?", a: pt("profile", "Visible and editable."), tags: ["learned", "privacy", "editable"] },
];

const SCREEN_IDS: Record<ScreenId, string[]> = {
  home: ["home-one", "home-countdown", "home-legal", "home-ticker"],
  prompt: ["prompt-why", "prompt-check", "prompt-recent"],
  review: ["review-explain", "review-fix", "review-tight", "review-check"],
  submitted: ["submit-human", "submit-swipe", "submit-pending"],
  calendar: ["cal-ribbon", "cal-color"],
  trip: ["trip-shuttle"],
  briefing: ["brief-safety"],
  bidding: ["bid-lines"],
  profile: ["prof-remember", "prof-visible"],
};

export const TOPICS: GuideTopic[] = (Object.keys(SCREEN_IDS) as ScreenId[]).map((s) => ({
  id: s,
  title: `${NOTES[s].title} screen`,
  lead: NOTES[s].headline + (NOTES[s].tryIt ? ` Try it: ${NOTES[s].tryIt}` : ""),
  ids: SCREEN_IDS[s],
}));
