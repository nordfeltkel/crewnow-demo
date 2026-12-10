// All data is fictional. Trip numbers, contract clauses and routes are
// illustrative only and do not describe any real airline's systems or rules.

export type RestStatus = "legal" | "tight" | "illegal";

export interface Candidate {
  id: string;
  trip: string;
  dates: string;
  days: number;
  netCredit: string;
  position: string;
  rest: RestStatus;
  route: string;
  restMargin: string;
  /** Plain-language rationale shown when the row is selected. */
  rationale: string;
  /** For illegal rows: the trip the user can switch to instead. */
  solution?: string;
  /** Factors that drove the verdict, shown as weighted chips (local explanation). */
  factors: { label: string; effect: "helps" | "hurts" }[];
}

export const GIVEAWAY = { trip: "TRIP-4419", dates: "Jul 5–8", days: 4 };
export const PICKUP_DATE = "Jul 9";

export const CANDIDATES: Candidate[] = [
  {
    id: "c1",
    trip: "1410",
    dates: "Jul 9–11",
    days: 3,
    netCredit: "−1.5 h",
    position: "FA C",
    rest: "legal",
    route: "SFO · SEA · OAK",
    restMargin: "13 h 40 m",
    rationale:
      "Starts after your July 5–8 trip is dropped and keeps 13 h 40 m of rest before report. One 3-day block, no line overlap.",
    factors: [
      { label: "Rest 13h40m > 10h floor", effect: "helps" },
      { label: "Ends at home base", effect: "helps" },
      { label: "−1.5 h credit", effect: "hurts" },
    ],
  },
  {
    id: "c2",
    trip: "1489",
    dates: "Jul 10–12",
    days: 3,
    netCredit: "−1.0 h",
    position: "FA C",
    rest: "legal",
    route: "SFO · LAX · SFO",
    restMargin: "1 day 14 h",
    rationale:
      "Legal with a full day off between trips. Starts a day later than you asked for, so July 9 stays open.",
    factors: [
      { label: "Rest well above floor", effect: "helps" },
      { label: "Starts Jul 10, not Jul 9", effect: "hurts" },
    ],
  },
  {
    id: "c3",
    trip: "9902",
    dates: "Jul 9–12",
    days: 4,
    netCredit: "+2.0 h",
    position: "FA C",
    rest: "illegal",
    route: "SFO · DEN · ORD · SFO",
    restMargin: "8 h 50 m",
    rationale:
      "Dropping the July 5–8 trip and picking up TRIP-9902 cuts your rolling rest under the 10-hour contract floor (example clause 12.B).",
    solution: "1410",
    factors: [
      { label: "Rest 8h50m < 10h floor", effect: "hurts" },
      { label: "+2.0 h credit", effect: "helps" },
      { label: "Early 05:10 report", effect: "hurts" },
    ],
  },
  {
    id: "c4",
    trip: "5930",
    dates: "Jul 9–11",
    days: 3,
    netCredit: "0 h",
    position: "FA C",
    rest: "tight",
    route: "SFO · PHX · SFO",
    restMargin: "10 h 20 m",
    rationale:
      "Legal, but only 20 minutes above the rest floor. Your hotel shuttle on the first night averages 35 minutes, so a delay could make this trip illegal.",
    factors: [
      { label: "Rest 10h20m, 20m margin", effect: "hurts" },
      { label: "Shuttle avg 35m", effect: "hurts" },
      { label: "Credit neutral", effect: "helps" },
    ],
  },
  {
    id: "c5",
    trip: "5931",
    dates: "Jul 9–11",
    days: 3,
    netCredit: "0 h",
    position: "FA D",
    rest: "tight",
    route: "SFO · LAS · SFO",
    restMargin: "10 h 35 m",
    rationale:
      "Legal with a thin margin. Position D is outside your saved boarding-position preference.",
    factors: [
      { label: "Rest 10h35m", effect: "hurts" },
      { label: "Position D (not preferred)", effect: "hurts" },
    ],
  },
];

export const INTENT_TOKENS = [
  "3-day only",
  "Commutable only",
  "No red-eyes",
  "No heavy ground time",
];

export const BRIEFINGS = [
  { title: "Safety Bulletin SB-2026-14", time: "2h ago", unread: true, tone: "warn" },
  { title: "Base Operations Update: SFO", time: "5h ago", unread: true, tone: "info" },
  { title: "Recurrent Training Confirmed", time: "1d ago", unread: false, tone: "ok" },
  { title: "Contract Highlights Q3", time: "2d ago", unread: false, tone: "tag" },
  { title: "Crew Complement Changes: Aug", time: "3d ago", unread: false, tone: "people" },
] as const;

export type Block = "t" | "r" | "d" | "_";
export const LINES: { id: string; kind: "mixed" | "reserve"; hours: number; trips: number; overnights: number; route: string; blocks: string }[] = [
  { id: "L021", kind: "mixed", hours: 89, trips: 4, overnights: 3, route: "BOS·ATL·SEA·JFK", blocks: "ttttt____r_______rrr_____" },
  { id: "L071", kind: "mixed", hours: 89, trips: 2, overnights: 1, route: "MIA·ORD", blocks: "tttttttrrr_____r_____rrr_" },
  { id: "L042", kind: "mixed", hours: 88, trips: 7, overnights: 6, route: "JFK·LAX·EWR", blocks: "ttt_dddddd_ttttrr_tt_dddd" },
  { id: "L013", kind: "mixed", hours: 87, trips: 4, overnights: 11, route: "ORD·HNL·MCO·PHX", blocks: "ttrrr_tt_ddddd_ttttrrr_tt" },
  { id: "L063", kind: "reserve", hours: 87, trips: 2, overnights: 9, route: "SFO·LAS", blocks: "______rrr_____r_______rrr" },
  { id: "L034", kind: "reserve", hours: 86, trips: 7, overnights: 2, route: "PHX·BOS·ATL", blocks: "___rrr_____rrr_______r___" },
];

/** Calendar for July: trip ranges are [startDay, endDay, stations]. */
export const JULY_TRIPS: { start: number; end: number; stations: string[]; giveaway?: boolean }[] = [
  { start: 5, end: 8, stations: ["SFO", "SEA", "LGA", "SFO"], giveaway: true },
  { start: 14, end: 16, stations: ["SFO", "SEA", "OAK"] },
  { start: 20, end: 22, stations: ["SFO", "SEA", "OAK"] },
  { start: 26, end: 28, stations: ["SFO", "SEA", "OAK"] },
];

export const TRIP_DETAIL = {
  title: "SFO · SEA · OAK",
  dates: "Jul 14–16",
  duty: "23:02",
  layover: "23:02",
  legs: 6,
  pairing: "RPT-1549",
  credit: "15:19",
  days: [
    {
      day: "14",
      dow: "MON",
      report: "16:10",
      legs: [{ flight: "2410", from: "SFO", dep: "15:29", to: "SEA", arr: "18:22", block: "3h 07m", eq: "A319" }],
      release: "23:14",
      dutyTime: "5:04",
      hotel: { name: "Airport hotel (south)", rest: "15h 14m", shuttle: "Hotel shuttle · avg 18 min" },
    },
    {
      day: "15",
      dow: "TUE",
      report: "16:10",
      legs: [
        { flight: "2411", from: "SEA", dep: "15:29", to: "DEN", arr: "18:22", block: "3h 07m", eq: "A319" },
        { flight: "2412", from: "DEN", dep: "19:40", to: "OAK", arr: "21:31", block: "2h 51m", eq: "A320" },
      ],
      release: "22:01",
      dutyTime: "6:51",
    },
  ],
};
