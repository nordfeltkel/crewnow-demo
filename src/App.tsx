import { useEffect, useRef, useState } from "react";
import { Bell, Info, MessageCircleQuestionMark, Settings, WifiOff, X } from "lucide-react";
import { createGuide, type Guide } from "./guide/guide";
import "./guide/guide.css";
import { ITEMS, TOPICS } from "./guide-data";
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
  const askDesk = useRef<HTMLButtonElement>(null);
  const askPhone = useRef<HTMLButtonElement>(null);
  const about = useRef<HTMLDialogElement>(null);
  const guide = useRef<Guide | null>(null);

  useEffect(() => {
    const g = createGuide({
      page: "crewnow-demo",
      title: "CrewNow",
      items: ITEMS,
      topics: TOPICS,
      topic: "home",
      email: "kelnordfelt@gmail.com",
      trigger: [askDesk.current!, askPhone.current!],
    });
    guide.current = g;
    return () => g.destroy();
  }, []);
  useEffect(() => guide.current?.setTopic(screen), [screen]);

  const go = (s: ScreenId) => setScreen(s);
  const restart = () => { setSubmitted(null); setScreen("home"); };
  const note = NOTES[screen];
  const showChrome = screen !== "prompt" && screen !== "review";

  return (
    <div className="stage">
      <div className="mbar">
        <button className="mbar-title" onClick={() => about.current?.showModal()} aria-haspopup="dialog">
          <span>CrewNow</span> <small>concept demo</small> <Info size={16} aria-hidden="true" />
        </button>
        <button className="mbar-ask" ref={askPhone}>
          <MessageCircleQuestionMark size={18} aria-hidden="true" /> Ask about this
        </button>
      </div>

      <dialog className="about" ref={about} aria-labelledby="about-h" onClick={(e) => e.target === e.currentTarget && about.current?.close()}>
        <div className="about-in">
          <div className="about-top">
            <p className="eyebrow">Interactive concept demo · Stanford online course capstone</p>
            <button className="about-x" onClick={() => about.current?.close()} aria-label="Close"><X size={18} /></button>
          </div>
          <h2 id="about-h">CrewNow</h2>
          <p className="lede">
            Human-led, explainable AI scheduling for flight attendants at a major US airline. The AI narrows the
            options and explains the rules; the crew member makes every decision.
          </p>
          <p className="about-label">Try an edge case</p>
          <div className="demo-controls" role="group" aria-label="Demo controls">
            <label className="switch">
              <input type="checkbox" checked={offline} onChange={(e) => setOffline(e.target.checked)} />
              <span>Simulate offline</span>
            </label>
            <label className="switch">
              <input type="checkbox" checked={poolFull} onChange={(e) => setPoolFull(e.target.checked)} />
              <span>Giveaway pool full</span>
            </label>
          </div>
          <div className="about-actions">
            <button className="about-primary" onClick={() => about.current?.close()}>Back to the app</button>
            <button className="link-btn" onClick={() => { restart(); about.current?.close(); }}>Restart demo</button>
          </div>
          <p className="about-foot">
            Concept work by Kelli Nordfelt. Fictional data; no real airline systems, contract clauses or crew
            information. <a href="https://kellinordfelt.com">kellinordfelt.com</a>
          </p>
        </div>
      </dialog>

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
          <button className="link-btn" onClick={restart}>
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
            <button className="ask-notes" ref={askDesk}>
              <MessageCircleQuestionMark size={18} aria-hidden="true" /> Ask about this screen
            </button>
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
