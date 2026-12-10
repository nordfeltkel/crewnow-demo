import { Bell, CheckCircle2, Building, Tag, Users } from "lucide-react";
import { BRIEFINGS } from "../data";

const ICON = { warn: Bell, info: Building, ok: CheckCircle2, tag: Tag, people: Users } as const;

export function Briefing() {
  return (
    <div className="briefing">
      <h2 className="screen-title">Briefing</h2>
      {BRIEFINGS.map((b) => {
        const Icon = ICON[b.tone];
        return (
          <div key={b.title} className={`card brief ${b.unread ? "unread" : ""}`}>
            <Icon size={18} className={`tone-${b.tone}`} />
            <div><p>{b.title}</p><p className="dim small">{b.time}</p></div>
            {b.unread && <span className="dot" aria-label="Unread" />}
          </div>
        );
      })}
    </div>
  );
}
