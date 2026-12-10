import { useEffect, useState } from "react";
import { Building2, CheckCircle2, MessageCircle, Search, Sparkles } from "lucide-react";
import type { ScreenId } from "../notes";
import type { Candidate } from "../data";

const TICKER = [
  "SFO base: 14 trips dropped in the last hour",
  "Sick-call spike at DEN: open time likely tonight",
  "3-day trips starting Jul 9: 5 available",
  "OAK: holiday premium trips posted",
];

function useCountdown(start: number) {
  const [s, setS] = useState(start);
  useEffect(() => {
    const t = setInterval(() => setS((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export function Home({ go, offline, submitted }: { go: (s: ScreenId) => void; offline: boolean; submitted: Candidate | null }) {
  const report = useCountdown(1 * 3600 + 37 * 60 + 26);
  return (
    <div className="home">
      <p className="hello">Hello, Jordan</p>
      <button className="prompt-bar" onClick={() => go("prompt")} aria-label="Ask CrewNow">
        <Search size={20} />
        <span className="placeholder">Trade, find a trip, ask about your hotel…</span>
        <Sparkles size={18} className="spark" />
      </button>
      <div className="chips" role="list">
        <button className="chip" role="listitem"><MessageCircle size={16} /> Chat crew</button>
        <button className="chip" role="listitem"><Building2 size={16} /> Where is my hotel?</button>
        <button className="chip" role="listitem" onClick={() => go("prompt")}>Check open time</button>
      </div>

      <section className="card report" aria-label="Gate report time">
        <p className="card-kicker">Gate report time</p>
        <p className="countdown" aria-live="off">{report}</p>
      </section>

      <section className="card flight" aria-label="Current flight">
        <div className="row between">
          <p className="card-title">Current flight</p>
          <p className="mono dim">−01:59:44</p>
        </div>
        <div className="row between route">
          <span>SFO ✈</span>
          <span>DEN</span>
        </div>
        <svg className="arc" viewBox="0 0 320 50" aria-hidden="true">
          <path d="M4 46 Q160 -18 316 46" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="2" />
          <path d="M4 46 Q80 14 130 10" fill="none" stroke="#fff" strokeWidth="2.5" />
        </svg>
        <div className="row between">
          <span className={`status ${offline ? "stale" : "ok"}`}>
            <CheckCircle2 size={14} /> {offline ? "Legal as of 4 min ago" : "Verified legal"}
          </span>
          <span>Flight 1234</span>
        </div>
        <div className="row between dim small">
          <span className="mono">15:30 – 21:45</span>
          <span>Gate B12</span>
        </div>
      </section>

      <div className="tiles">
        <section className="card tile">
          <p className="mono">{submitted ? "Just now" : "15:30"}</p>
          <p>{submitted ? "Trade pending" : "Trade accepted"}</p>
          <p className="mono dim small">{submitted ? `TRIP ${submitted.trip}` : "SFO-DEN-00000"}</p>
        </section>
        <section className="card tile">
          <p className="mono">In 3 days</p>
          <p>Bids due</p>
          <p className="mono dim small">04:16:01</p>
        </section>
      </div>

      <div className="ticker" aria-label="Trading floor activity">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>● {t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
