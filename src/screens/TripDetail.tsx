import { Building2, ChevronLeft, Bus } from "lucide-react";
import type { ScreenId } from "../notes";
import { TRIP_DETAIL as T } from "../data";

export function TripDetail({ go }: { go: (s: ScreenId) => void }) {
  return (
    <div className="trip">
      <div className="row trip-head">
        <button className="icon-btn filled" onClick={() => go("calendar")} aria-label="Back to calendar"><ChevronLeft size={20} /></button>
        <h2><i>{T.title}</i> | {T.dates}</h2>
      </div>
      <div className="seg small-seg"><button className="on">Details</button><button>Giveaway</button><button>Trade</button></div>
      <div className="stats card">
        <div><small>Duty</small><b className="mono">{T.duty}</b></div>
        <div><small>Layover</small><b className="mono">{T.layover}</b></div>
        <div><small>Legs</small><b className="mono">{T.legs}</b></div>
      </div>
      <div className="card pairing">
        <p className="mono dim small">Check-in 12:56</p>
        <div className="row between"><b className="mono big">{T.pairing}</b><b className="mono big">{T.credit}</b></div>
        <div className="row between dim small"><span>{T.dates} · SFO</span><span>Credit</span></div>
      </div>
      {T.days.map((d) => (
        <section key={d.day} className="day-block">
          <p className="divider">Report | <span className="accent">{d.report}</span></p>
          <div className="date-pin"><small>JUL</small><b>{d.day}</b><small>{d.dow}</small></div>
          {d.legs.map((l) => (
            <div key={l.flight} className="card leg">
              <div className="row between"><span className="mono">{l.flight}</span><span className="pill">Scheduled</span></div>
              <div className="row between leg-line">
                <span><b className="mono">{l.from}</b> <span className="mono">{l.dep}</span></span>
                <span className="dim small center">{l.block}<br />{l.eq}</span>
                <span><span className="mono">{l.arr}</span> <b className="mono">{l.to}</b></span>
              </div>
            </div>
          ))}
          <p className="divider dim">Release {d.release} | Duty {d.dutyTime}</p>
          {d.hotel && (
            <div className="card hotel">
              <div className="row between"><span className="row"><Building2 size={16} /> {d.hotel.name}</span><b className="warn mono">{d.hotel.rest}</b></div>
              <p className="row dim small"><Bus size={14} /> {d.hotel.shuttle}. Rest clock counts from arrival at the hotel.</p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
