import { CalendarDays, Gavel, House, Newspaper, UserRound } from "lucide-react";

export type Tab = "home" | "briefing" | "calendar" | "bidding" | "profile";

const TABS: { id: Tab; label: string; Icon: typeof House }[] = [
  { id: "home", label: "Home", Icon: House },
  { id: "briefing", label: "Briefing", Icon: Newspaper },
  { id: "calendar", label: "Calendar", Icon: CalendarDays },
  { id: "bidding", label: "Bidding", Icon: Gavel },
  { id: "profile", label: "Profile", Icon: UserRound },
];

export function TabBar({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav className="tabbar" aria-label="Primary">
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`tab ${active === id ? "active" : ""}`}
          aria-current={active === id ? "page" : undefined}
          onClick={() => onChange(id)}
        >
          <Icon size={22} strokeWidth={active === id ? 2.4 : 1.8} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
