import { Clock, MapPin, Moon, SlidersHorizontal } from "lucide-react";
import { LINES } from "../data";

const COLOR: Record<string, string> = { t: "var(--trip)", r: "var(--reserve)", d: "var(--deadhead)", _: "transparent" };

export function Bidding() {
  return (
    <div className="bidding">
      <div className="row between"><b>Lines available: 2,389</b><SlidersHorizontal size={20} /></div>
      <div className="legend small"><span><i className="sw" style={{ background: "var(--trip)" }} /> trip</span><span><i className="sw" style={{ background: "var(--reserve)" }} /> reserve</span><span><i className="sw" style={{ background: "var(--deadhead)" }} /> deadhead</span></div>
      {LINES.map((l) => (
        <div className="card line" key={l.id}>
          <p className="row"><b>{l.id}</b> <span className={`kind ${l.kind}`}>{l.kind}</span></p>
          <div className="blocks" aria-label={`${l.id} month pattern`}>
            {l.blocks.split("").map((b, i) => <i key={i} style={{ background: COLOR[b] }} />)}
          </div>
          <p className="row dim small gap">
            <span className="row"><Clock size={13} /> {l.hours}h</span>
            <span className="row"><MapPin size={13} /> {l.trips} trips</span>
            <span className="row"><Moon size={13} /> {l.overnights} o/n</span>
            <span>{l.route}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
