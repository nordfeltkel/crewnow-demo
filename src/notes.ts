export type ScreenId =
  | "home"
  | "prompt"
  | "review"
  | "submitted"
  | "calendar"
  | "trip"
  | "briefing"
  | "bidding"
  | "profile";

interface Note {
  title: string;
  headline: string;
  points: { label: string; body: string }[];
  tryIt?: string;
}

export const NOTES: Record<ScreenId, Note> = {
  home: {
    title: "Home",
    headline: "One screen replaces four apps.",
    points: [
      {
        label: "Problem.",
        body: "Crew juggled separate apps for schedule, delays, chat and manifests, and switched between them under time pressure.",
      },
      {
        label: "Report countdown first.",
        body: "In testing, flight attendants asked for a live countdown to report time above everything else.",
      },
      {
        label: "Legality is visible, not assumed.",
        body: "The current flight carries a “Verified legal” status so crew don't have to work out rest rules in their heads.",
      },
      {
        label: "Ambient feed.",
        body: "A slow ticker shows trading-floor activity (drops, sick-calls) without pushing notifications.",
      },
    ],
    tryIt: "Tap the prompt bar to start a trade.",
  },
  prompt: {
    title: "Intent prompt",
    headline: "Say what you want. Then check what the AI understood.",
    points: [
      {
        label: "Why a prompt.",
        body: "Configuring dozens of filter fields takes longer than the two seconds a good trip stays open.",
      },
      {
        label: "Understanding is shown back as editable tokens.",
        body: "The parsed intent (giveaway trip, pickup date, length) appears as chips the crew member can correct before any search runs. The AI never acts on a guess.",
      },
      {
        label: "Recent requests.",
        body: "Common intents are one tap away, so typing is optional in a moving aircraft.",
      },
    ],
    tryIt: "Send the suggested request, then tap Find trips.",
  },
  review: {
    title: "Trade sandbox",
    headline: "The AI explains every verdict, and offers a way out.",
    points: [
      {
        label: "Checked before submitting.",
        body: "Each open trip is simulated against the crew member's schedule and rest rules before anything reaches the airline's system.",
      },
      {
        label: "Explanation, not a black box.",
        body: "Selecting a trip shows the factors that drove its verdict (rest margin, credit, report time) in plain language.",
      },
      {
        label: "Counterfactual fix.",
        body: "An illegal swap says which rule it breaks and offers the closest legal alternative with one tap.",
      },
      {
        label: "Three states, not two.",
        body: "“Tight” trips are legal but fragile (for example, a slow hotel shuttle), because research showed rest clocks ignore real-world delays.",
      },
    ],
    tryIt: "Select TRIP 9902, read why it's blocked, then apply the solution. Turn on “Giveaway pool full” to see the capacity edge case.",
  },
  submitted: {
    title: "Human confirmation",
    headline: "The crew member submits, never the AI.",
    points: [
      {
        label: "Contract constraint.",
        body: "Union contracts ban bots from claiming trips for crew. Automation can prepare the trade but must not execute it.",
      },
      {
        label: "Deliberate friction.",
        body: "High-consequence actions use swipe-to-confirm so a bump or vibration can't trigger them.",
      },
      {
        label: "Honest status.",
        body: "The request shows as pending until scheduling processes it; the app doesn't imply it's done.",
      },
    ],
  },
  calendar: {
    title: "Calendar",
    headline: "The month at a glance, with trips as single objects.",
    points: [
      {
        label: "Line → trip → leg.",
        body: "A trip is drawn as one ribbon across days; tapping it zooms into its legs and layovers without changing screens' visual language.",
      },
      {
        label: "Color carries meaning.",
        body: "Flight attendants read schedules by color and shape; the high-fidelity prototype tested far better than a grayscale one.",
      },
    ],
    tryIt: "Tap the Jul 14–16 trip.",
  },
  trip: {
    title: "Trip detail",
    headline: "Rest includes the shuttle ride.",
    points: [
      {
        label: "Problem.",
        body: "Legacy rest clocks stop when the hotel booking posts, ignoring a 45-minute shuttle or traffic.",
      },
      {
        label: "Decision.",
        body: "Layovers show rest time alongside the hotel and its typical shuttle time, so crew can spot a risky connection early.",
      },
    ],
  },
  briefing: {
    title: "Briefing",
    headline: "Safety first, everything else after.",
    points: [
      { label: "Priority by consequence.", body: "Safety bulletins and base updates sit above routine items and stay marked until read." },
    ],
  },
  bidding: {
    title: "Line bidding",
    headline: "2,389 lines, readable at thumb speed.",
    points: [
      {
        label: "Pattern over table.",
        body: "Each line's month is a strip of colored blocks (trip, reserve, deadhead), so shape is visible before detail.",
      },
    ],
  },
  profile: {
    title: "Preferences",
    headline: "The app remembers, so every search starts smarter.",
    points: [
      {
        label: "Standing intent.",
        body: "Saved preferences (commutable only, no red-eyes) pre-filter every search and can be switched off at any time.",
      },
      {
        label: "Visible and editable.",
        body: "Nothing the AI has learned is hidden; each preference is a token the crew member can remove.",
      },
    ],
  },
};
