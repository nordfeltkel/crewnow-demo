import { useState } from "react";
import { Bell, Settings, WifiOff } from "lucide-react";
import { TabBar, type Tab } from "./components/TabBar";
import { NOTES, type ScreenId } from "./notes";
import { Home } from "./screens/Home";
import { Prompt } from "./screens/Prompt";
import { Review } from "./screens/Review";
import { Submitted } from "./screens/Submitted";
import { Calendar } from "./screens/Calendar";
import { TripDetail } from "./screens/TripDetail";
import { Briefing } from "./screens/Briefing";
import { Bidding } from "./screens/Bidding";
import { Profile } from "./screens/Profile";
import type { Candidate } from "./data";

const TAB_FOR: Record<ScreenId, Tab> = {
  home: "home",
  prompt: "home",
  review: "calendar",
  submitted: "calendar",
  calendar: "calendar",
  trip: "calendar",
  briefing: "briefing",
  bidding: "bidding",
  profile: "profile",
};

export default function App() {
  const [screen, setScreen] = useState<ScreenId>("home");
  const [offline, setOffline] = useState(false);
  const [poolFull, setPoolFull] = useState(false);
  const [submitted, setSubmitted] = useState<Candidate | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);

  const go = (s: ScreenId) => setScreen(s);
  const note = NOTES[screen];
  const showChrome = screen !== "prompt" && screen !== "review";

  return (
    <div className="stage">
      <header className="stage-head">
        <div>
          <p className="eyebrow">Interactive concept demo · Stanford online course capstone</p>
          <h1>CrewNow</h1>
          <p className="lede">
            Human-led, explainable AI scheduling for flight attendants at a major US airline. The AI narrows the
            options and explains the rules; the crew member makes every decision.
          </p>
        </div>
        <div className="demo-controls" role="group" aria-label="Demo controls">
          <label className="switch">
            <input type="checkbox" checked={offline} onChange={(e) => setOffline(e.target.checked)} />
            <span>Simulate offline</span>
          </label>
          <label className="switch">
            <input type="checkbox" checked={poolFull} onChange={(e) => setPoolFull(e.target.checked)} />
            <span>Giveaway pool full</span>
          </label>
          <button className="link-btn" onClick={() => { setSubmitted(null); setScreen("home"); }}>
            Restart demo
          </button>
        </div>
      </header>

      <div className="stage-body">
        <div className="phone" aria-label="CrewNow app">
          <div className="phone-screen">
            {showChrome && (
              <div className="topbar">
                <span className="brand">
                  <Heart /> <span>Crew<b>NOW</b></span>
                </span>
                <span className="topbar-icons">
                  <Bell size={20} aria-label="Notifications" />
                  <Settings size={20} aria-label="Settings" />
                </span>
              </div>
            )}
            {offline && (
              <div className="offline-banner" role="status">
                <WifiOff size={14} /> Offline · schedule from 4 min ago · trade requests paused
              </div>
            )}

            <main className="screen" key={screen}>
              {screen === "home" && <Home go={go} offline={offline} submitted={submitted} />}
              {screen === "prompt" && <Prompt go={go} />}
              {screen === "review" && (
                <Review
                  go={go}
                  offline={offline}
                  poolFull={poolFull}
                  onSubmit={(c) => { setSubmitted(c); setScreen("submitted"); }}
                />
              )}
              {screen === "submitted" && submitted && <Submitted go={go} trip={submitted} />}
              {screen === "calendar" && <Calendar go={go} submitted={submitted} />}
              {screen === "trip" && <TripDetail go={go} />}
              {screen === "briefing" && <Briefing />}
              {screen === "bidding" && <Bidding />}
              {screen === "profile" && <Profile />}
            </main>

            {showChrome && <TabBar active={TAB_FOR[screen]} onChange={(t) => go(t)} />}
          </div>
        </div>

        <aside className={`notes ${notesOpen ? "open" : ""}`} aria-label="Design notes">
          <button className="notes-toggle" onClick={() => setNotesOpen((o) => !o)} aria-expanded={notesOpen}>
            {notesOpen ? "Hide design notes" : "Why it's designed this way"}
          </button>
          <div className="notes-body">
            <p className="eyebrow">Design notes · {note.title}</p>
            <h2>{note.headline}</h2>
            <ul>
              {note.points.map((p) => (
                <li key={p.label}>
                  <strong>{p.label}</strong> {p.body}
                </li>
              ))}
            </ul>
            {note.tryIt && <p className="try">Try it: {note.tryIt}</p>}
          </div>
        </aside>
      </div>

      <footer className="stage-foot">
        Concept work by Kelli Nordfelt. Fictional data; no real airline systems, contract clauses or crew
        information. <a href="https://kellinordfelt.com">kellinordfelt.com</a>
      </footer>
    </div>
  );
}

function Heart() {
  return (
    <svg width="22" height="20" viewBox="0 0 24 22" aria-hidden="true">
      <defs>
        <linearGradient id="hg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1fb6ff" />
          <stop offset="0.6" stopColor="#ffb020" />
          <stop offset="1" stopColor="#ff4d4f" />
        </linearGradient>
      </defs>
      <path
        d="M12 20.5 3.6 12.4A5.3 5.3 0 0 1 12 5.2a5.3 5.3 0 0 1 8.4 7.2L12 20.5Z"
        fill="none"
        stroke="url(#hg)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
