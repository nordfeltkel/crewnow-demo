import { useState } from "react";
import { X } from "lucide-react";
import { INTENT_TOKENS } from "../data";

export function Profile() {
  const [tokens, setTokens] = useState(INTENT_TOKENS);
  return (
    <div className="profile">
      <h2 className="screen-title">Preferences</h2>
      <div className="card">
        <p className="dim small">Base · seniority</p>
        <p>SFO · 1,204 of 3,880</p>
      </div>
      <p className="section-label">Applied to every search</p>
      <ul className="tokens">
        {tokens.map((t) => (
          <li key={t} className="token">{t}<button aria-label={`Remove ${t}`} onClick={() => setTokens((a) => a.filter((x) => x !== t))}><X size={14} /></button></li>
        ))}
      </ul>
      <p className="hint">These came from your past trades and settings. Remove any you don't want CrewNow to use.</p>
      <div className="card">
        <p className="dim small">Commute home</p>
        <p>SFO → SLC · last good flight 19:40</p>
      </div>
    </div>
  );
}
