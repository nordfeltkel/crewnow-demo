import { Search } from "lucide-react";
import type { ScreenId } from "../notes";
import { JULY_TRIPS, type Candidate } from "../data";

// July 2026 starts on a Wednesday.
const FIRST_DOW = 3;
const DAYS = 31;
const TODAY = 3;

export function Calendar({ go, submitted }: { go: (s: ScreenId) => void; submitted: Candidate | null }) {
  const cells: (number | null)[] = [...Array(FIRST_DOW).fill(null), ...Array.from({ length: DAYS }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));

  const pick = submitted
    ? (() => {
        const [a, b] = submitted.dates.replace("Jul ", "").split("–").map(Number);
        return { start: a, end: b, stations: submitted.route.split(" · "), pickup: true };
      })()
    : null;
  const tripFor = (d: number) =>
    JULY_TRIPS.find((t) => d >= t.start && d <= t.end) ?? (pick && d >= pick.start && d <= pick.end ? pick : undefined);
  return (
    <div className="calendar">
      <div className="row between seg-row">
        <div className="seg" role="tablist">
          <button role="tab" aria-selected="true" className="on">Scheduled</button>
          <button role="tab" aria-selected="false">Open time</button>
        </div>
        <Search size={20} className="accent" />
      </div>
      <p className="month">July</p>
      <div className="dow">{["S", "M", "T", "W", "Th", "F", "Sa"].map((d) => <span key={d}>{d}</span>)}</div>
      {weeks.map((wk, i) => (
        <div className="week" key={i}>
          {wk.map((d, j) => {
            if (!d) return <span key={j} className="day empty" />;
            const t = tripFor(d);
            const pendingGive = t && "giveaway" in t && t.giveaway && submitted;
            const isPick = !!t && "pickup" in t;
            const cls = [
              "day",
              t ? "in-trip" : "",
              t && d === t.start ? "t-start" : "",
              t && d === t.end ? "t-end" : "",
              t && "giveaway" in t && t.giveaway ? "giveaway" : "",
              isPick ? "pickup" : "",
              pendingGive ? "pending" : "",
              d === TODAY ? "today" : "",
            ].join(" ");
            const station = t ? t.stations[Math.min(d - t.start, t.stations.length - 1)] : "";
            const clickable = !!t && !("giveaway" in t && t.giveaway) && !isPick;
            return (
              <button
                key={j}
                className={cls}
                disabled={!clickable}
                onClick={() => clickable && go("trip")}
                aria-label={t ? `July ${d}, trip ${t.stations.join(" to ")}${pendingGive ? ", giveaway pending" : isPick ? ", pickup pending" : "giveaway" in t && t.giveaway ? ", marked for giveaway" : ""}` : `July ${d}, day off`}
              >
                {station && <small>{station}</small>}
                <b>{d}</b>
              </button>
            );
          })}
        </div>
      ))}
      <div className="legend small dim">
        <span><i className="sw trip" /> Trip</span>
        <span><i className="sw give" /> {submitted ? "Giveaway pending" : "Marked for giveaway"}</span>
        {submitted && <span><i className="sw pick" /> Pickup pending</span>}
        <span><i className="sw today" /> Today</span>
      </div>
    </div>
  );
}
