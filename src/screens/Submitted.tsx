import { CheckCircle2, Clock } from "lucide-react";
import type { ScreenId } from "../notes";
import { GIVEAWAY, type Candidate } from "../data";

export function Submitted({ go, trip }: { go: (s: ScreenId) => void; trip: Candidate }) {
  return (
    <div className="submitted">
      <CheckCircle2 size={56} className="ok" />
      <h2>Request sent</h2>
      <p>You asked to give away {GIVEAWAY.trip} ({GIVEAWAY.dates}) and pick up TRIP {trip.trip} ({trip.dates}).</p>
      <div className="card pending">
        <p className="row"><Clock size={16} /> <b>Pending with scheduling</b></p>
        <p className="dim small">Your schedule won't change until the airline confirms. We'll notify you either way.</p>
      </div>
      <button className="primary" onClick={() => go("calendar")}>View calendar</button>
      <button className="link-btn" onClick={() => go("home")}>Back to home</button>
    </div>
  );
}
