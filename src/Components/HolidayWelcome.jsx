import { useEffect, useRef } from "react";
import { CalendarDays, Snowflake, Sparkles, TreePine, X } from "lucide-react";

const snowflakes = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37 + 7) % 100}%`,
  size: `${3 + (index % 4) * 2}px`,
  delay: `${-(index % 9)}s`,
  duration: `${6 + (index % 5)}s`,
}));

export default function HolidayWelcome() {
  const dialog = useRef(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("highland-holiday-welcome") === "seen"; } catch { /* Storage may be unavailable. */ }
    if (!seen && !dialog.current.open) dialog.current.showModal();
    const element = dialog.current;
    return () => { if (element.open) element.close(); };
  }, []);

  const rememberDismissal = () => {
    try { sessionStorage.setItem("highland-holiday-welcome", "seen"); } catch { /* Storage may be unavailable. */ }
  };

  const dismiss = () => {
    rememberDismissal();
    dialog.current?.close();
  };

  return (
    <dialog ref={dialog} className="clinic-holiday-dialog" aria-labelledby="holiday-title" aria-describedby="holiday-description" onCancel={rememberDismissal}>
      <div className="clinic-holiday-art" aria-hidden="true">
        <div className="clinic-holiday-snow">{snowflakes.map((flake, index) => <i key={index} style={{ "--flake-left": flake.left, "--flake-size": flake.size, "--flake-delay": flake.delay, "--flake-duration": flake.duration }} />)}</div>
        <TreePine className="clinic-holiday-tree" size={62} strokeWidth={1.2} />
        <Sparkles className="clinic-holiday-sparkles" size={25} strokeWidth={1.4} />
        <div className="clinic-holiday-emblem"><Snowflake size={42} strokeWidth={1.4} /></div>
        <span>Season’s greetings</span>
      </div>
      <button type="button" className="clinic-holiday-close" aria-label="Close holiday notice" onClick={dismiss}><X size={20} /></button>
      <div className="clinic-holiday-copy">
        <p className="clinic-holiday-label"><CalendarDays size={16} aria-hidden="true" /> Holiday hours</p>
        <h2 id="holiday-title">Happy Holidays</h2>
        <p id="holiday-description">Highland Hills Dental Centre is currently closed for the holiday season. Regular operations will resume on December 28, 2026.</p>
        <p className="clinic-holiday-wish">Wishing you and your family a joyful and peaceful holiday season.</p>
        <button type="button" className="clinic-button" onClick={dismiss}>Continue to website</button>
      </div>
    </dialog>
  );
}
