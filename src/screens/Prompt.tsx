import { useState } from "react";
import { ArrowUp, ChevronLeft, ClipboardList, Expand, MessageCircle, Sparkles, X } from "lucide-react";
import type { ScreenId } from "../notes";
import { GIVEAWAY, PICKUP_DATE } from "../data";

const SUGGESTED = "Trade my Jul 5–8 trip. Looking for a 3-day trip starting Jul 9 to resolve line overlap.";

export function Prompt({ go }: { go: (s: ScreenId) => void }) {
  const [text, setText] = useState(SUGGESTED);
  const [parsed, setParsed] = useState(false);
  const [tokens, setTokens] = useState([
    { k: "Give away", v: `${GIVEAWAY.trip} (${GIVEAWAY.dates})` },
    { k: "Pick up from", v: PICKUP_DATE },
    { k: "Length", v: "3 days" },
    { k: "Saved", v: "Commutable only" },
  ]);

  return (
    <div className="prompt-screen">
      <form
        className="prompt-input"
        onSubmit={(e) => { e.preventDefault(); if (text.trim()) setParsed(true); }}
      >
        <button type="button" className="icon-btn" onClick={() => go("home")} aria-label="Back">
          <ChevronLeft size={20} />
        </button>
        <label className="sr-only" htmlFor="intent">What do you want to do?</label>
        <textarea id="intent" rows={3} value={text} onChange={(e) => { setText(e.target.value); setParsed(false); }} />
        <button type="submit" className="send" aria-label="Send"><ArrowUp size={18} /></button>
      </form>

      {!parsed ? (
        <>
          <p className="section-label">Recent requests</p>
          <div className="chips col">
            <button className="chip" onClick={() => setParsed(true)}><Expand size={16} /> Trade Jul 5–8 for a 3-day trip</button>
            <button className="chip"><Expand size={16} /> Check pending open time</button>
            <button className="chip"><MessageCircle size={16} /> Chat crew</button>
            <button className="chip"><ClipboardList size={16} /> Adjust bidding preferences</button>
          </div>
        </>
      ) : (
        <section className="parsed" aria-live="polite">
          <p className="section-label"><Sparkles size={14} /> Here's what I understood. Edit anything that's wrong.</p>
          <ul className="tokens">
            {tokens.map((t) => (
              <li key={t.k} className="token">
                <span className="dim">{t.k}</span> {t.v}
                <button aria-label={`Remove ${t.k}`} onClick={() => setTokens((all) => all.filter((x) => x.k !== t.k))}>
                  <X size={14} />
                </button>
              </li>
            ))}
          </ul>
          <p className="hint">Nothing is traded yet. Next you'll see matching trips with a legality check for each.</p>
          <button className="primary" onClick={() => go("review")}>Find trips</button>
        </section>
      )}
    </div>
  );
}
