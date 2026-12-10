import { useState, type ReactElement } from "react";
import { AlertCircle, AlertTriangle, BellRing, Check, CheckCircle2, ChevronLeft, Lightbulb, TriangleAlert, WifiOff } from "lucide-react";
import type { ScreenId } from "../notes";
import { CANDIDATES, GIVEAWAY, PICKUP_DATE, type Candidate, type RestStatus } from "../data";
import { SwipeConfirm } from "../components/SwipeConfirm";

const REST_ICON: Record<RestStatus, ReactElement> = {
  legal: <Check size={18} className="ok" aria-label="Legal" />,
  tight: <AlertCircle size={18} className="warn" aria-label="Legal, tight margin" />,
  illegal: <TriangleAlert size={18} className="bad" aria-label="Not legal" />,
};

export function Review({
  go,
  offline,
  poolFull,
  onSubmit,
}: {
  go: (s: ScreenId) => void;
  offline: boolean;
  poolFull: boolean;
  onSubmit: (c: Candidate) => void;
}) {
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const blocked = !selected || selected.rest === "illegal" || offline || poolFull;
  const blockReason = poolFull
    ? "Giveaway pool is full"
    : offline
      ? "Reconnect to submit"
      : !selected
        ? "Select a trip"
        : selected.rest === "illegal"
          ? "Choose a legal trip"
          : "";

  return (
    <div className="review">
      <div className="review-head">
        <button className="icon-btn" onClick={() => go("prompt")} aria-label="Back to request"><ChevronLeft size={20} /></button>
        <p className="small">Open time · July</p>
      </div>
      <div className="strip" aria-label="Your schedule, Jul 5 to 11">
        {[5, 6, 7, 8].map((d) => (
          <span key={d} className="strip-day giveaway">{d}</span>
        ))}
        <span className={`strip-trip ${selected ? (selected.rest === "illegal" ? "blocked" : "preview") : ""}`}>
          {selected ? (
            <>
              <small>{selected.route.split(" · ").slice(0, 3).join(" · ")}</small>
              <b>{selected.dates.replace("Jul ", "")}</b>
            </>
          ) : (
            <small>Jul 9 → open</small>
          )}
        </span>
      </div>

      <section className="sheet" aria-label="Trips for review">
        <div className="grabber" />
        <p className="sheet-title">Trips for review: {CANDIDATES.length}</p>
        <div className="tags">
          <span className="tag green">Give away: {GIVEAWAY.trip} ({GIVEAWAY.dates}, {GIVEAWAY.days}-day)</span>
          <span className="tag amber">Pick up from: {PICKUP_DATE}</span>
        </div>

        <table className="trips">
          <thead>
            <tr><th>Trip</th><th>Dates</th><th>Days</th><th>Net credit</th><th>Pos</th><th>Rest</th></tr>
          </thead>
          <tbody>
            {CANDIDATES.map((c) => (
              <tr
                key={c.id}
                className={selected?.id === c.id ? "sel" : ""}
                tabIndex={0}
                aria-selected={selected?.id === c.id}
                onClick={() => setSelected(c)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSelected(c))}
              >
                <td className="mono">{c.trip}</td>
                <td>{c.dates.replace("Jul ", "")}</td>
                <td>{c.days}</td>
                <td className="mono">{c.netCredit}</td>
                <td>{c.position}</td>
                <td>{REST_ICON[c.rest]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {poolFull ? (
          <div className="explain bad" role="alert">
            <p className="explain-title"><AlertTriangle size={16} /> Giveaway pool full for Jul 5–8</p>
            <p>The open-time pool for those dates is at its limit (12 of 12), so the airline can't accept a giveaway right now.</p>
            <button className={`subscribe ${subscribed ? "on" : ""}`} onClick={() => setSubscribed((s) => !s)} aria-pressed={subscribed}>
              <BellRing size={16} /> {subscribed ? "Alert on. We'll notify you the moment a slot frees up." : "Notify me the instant a slot frees up"}
            </button>
          </div>
        ) : selected ? (
          <div className={`explain ${selected.rest === "illegal" ? "bad" : selected.rest === "tight" ? "warn" : "ok"}`} aria-live="polite">
            <p className="explain-title">
              {selected.rest === "illegal" ? (
                <><TriangleAlert size={16} /> Not legal: rest {selected.restMargin}</>
              ) : selected.rest === "tight" ? (
                <><AlertCircle size={16} /> Legal, thin margin: rest {selected.restMargin}</>
              ) : (
                <><CheckCircle2 size={16} /> Legal: rest {selected.restMargin}</>
              )}
            </p>
            <p>{selected.rationale}</p>
            <ul className="factors" aria-label="What drove this result">
              {selected.factors.map((f) => (
                <li key={f.label} className={f.effect}>{f.effect === "helps" ? "▲" : "▼"} {f.label}</li>
              ))}
            </ul>
            {selected.solution && (
              <button
                className="solution"
                onClick={() => setSelected(CANDIDATES.find((c) => c.trip === selected.solution) ?? null)}
              >
                <Lightbulb size={16} /> Apply solution: switch to TRIP {selected.solution} to stay above the rest floor
              </button>
            )}
          </div>
        ) : (
          <p className="hint">Select a trip to see why it is or isn't legal for your schedule.</p>
        )}

        <div className="submit-area">
          {selected && selected.rest !== "illegal" && !poolFull && (
            <span className="status ok"><CheckCircle2 size={14} /> Simulated schedule legal</span>
          )}
          {offline && <span className="status stale"><WifiOff size={14} /> Offline. Your selection is kept.</span>}
          <SwipeConfirm
            label={blocked ? blockReason : `Swipe to request TRIP ${selected!.trip}`}
            disabled={blocked}
            onConfirm={() => selected && onSubmit(selected)}
          />
          <p className="fine">You submit the request. CrewNow never trades on your behalf.</p>
        </div>
      </section>
    </div>
  );
}
