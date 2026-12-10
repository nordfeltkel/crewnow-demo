import { useRef, useState } from "react";
import { ChevronsRight } from "lucide-react";

/** Swipe-to-confirm with a keyboard/screen-reader fallback (press Enter twice). */
export function SwipeConfirm({ label, onConfirm, disabled }: { label: string; onConfirm: () => void; disabled?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [armed, setArmed] = useState(false);
  const max = () => (track.current ? track.current.clientWidth - 56 : 240);

  const end = () => {
    if (drag === null) return;
    if (x > max() * 0.85) { setX(max()); onConfirm(); } else setX(0);
    setDrag(null);
  };

  return (
    <div
      ref={track}
      className={`swipe ${disabled ? "disabled" : ""}`}
      onPointerMove={(e) => drag !== null && setX(Math.max(0, Math.min(max(), e.clientX - drag)))}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <span className="swipe-label">{armed ? "Press Enter again to confirm" : label}</span>
      <button
        className="swipe-knob"
        style={{ transform: `translateX(${x}px)` }}
        disabled={disabled}
        aria-label={`${label}. Swipe right, or press Enter twice.`}
        onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); setDrag(e.clientX - x); }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          if (armed) onConfirm(); else setArmed(true);
        }}
        onBlur={() => setArmed(false)}
      >
        <ChevronsRight size={22} />
      </button>
    </div>
  );
}
