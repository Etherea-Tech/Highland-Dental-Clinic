import { useEffect, useRef } from "react";
import { CalendarDays, X } from "lucide-react";

function Firework({ x, y, scale, delay, color }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} style={{ color }}>
      <g className="clinic-firework-burst" style={{ animationDelay: delay }}>
        {Array.from({ length: 16 }, (_, index) => (
          <g key={index} transform={`rotate(${index * 22.5})`}>
            <path d={index % 2 ? "M0 -12 Q3 -22 1 -32" : "M0 -10 Q-2 -24 0 -39"} />
            <circle cx="0" cy={index % 2 ? -37 : -44} r="1.6" />
          </g>
        ))}
      </g>
    </g>
  );
}

export default function HolidayWelcome() {
  const dialog = useRef(null);

  useEffect(() => {
    if (Date.now() >= Date.parse("2027-01-02T05:00:00Z")) return;
    let seen = false;
    try { seen = sessionStorage.getItem("highland-new-year-2027-welcome") === "seen"; } catch { /* Storage may be unavailable. */ }
    if (!seen && !dialog.current.open) dialog.current.showModal();
    const element = dialog.current;
    return () => { if (element.open) element.close(); };
  }, []);

  const rememberDismissal = () => {
    try { sessionStorage.setItem("highland-new-year-2027-welcome", "seen"); } catch { /* Storage may be unavailable. */ }
  };

  const dismiss = () => {
    rememberDismissal();
    dialog.current?.close();
  };

  return (
    <dialog ref={dialog} className="clinic-holiday-dialog" aria-labelledby="holiday-title" aria-describedby="holiday-description" onCancel={rememberDismissal}>
      <div className="clinic-holiday-art" aria-hidden="true">
        <svg className="clinic-holiday-fireworks" viewBox="0 0 440 148" fill="none">
          <Firework x={82} y={54} scale={1} delay="-1s" color="#f3cf83" />
          <Firework x={356} y={48} scale={0.85} delay="-2.4s" color="#a5e1e4" />
          <Firework x={288} y={24} scale={0.43} delay="-.3s" color="#f3cf83" />
          <Firework x={145} y={24} scale={0.38} delay="-1.8s" color="#a5e1e4" />
        </svg>
        <svg className="clinic-new-year-doodle" viewBox="0 0 220 80" aria-hidden="true">
          <g fontFamily="Georgia, serif" fontWeight="bold" fontSize="57" textAnchor="middle" strokeLinejoin="round" paintOrder="stroke fill">
            {["2", "0", "2", "7"].map((digit, index) => (
              <g key={index} transform={`translate(${32 + index * 51} 57) rotate(${[-9, 5, -5, 9][index]})`}>
                <g className="clinic-new-year-digit" style={{ animationDelay: `${index * 120}ms` }}>
                  <text y="4" fill="#26364a" stroke="#26364a" strokeWidth="5">{digit}</text>
                  <text fill={index % 2 ? "#a5e1e4" : "#f3cf83"} stroke="#fff0c7" strokeWidth="1.2">{digit}</text>
                </g>
              </g>
            ))}
          </g>
          <g fill="#f3cf83">
            <path d="M12 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
            <path d="M205 65l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" />
          </g>
        </svg>
        <span>New Year greetings</span>
      </div>
      <button type="button" className="clinic-holiday-close" aria-label="Close holiday notice" onClick={dismiss}><X size={20} /></button>
      <div className="clinic-holiday-copy">
        <p className="clinic-holiday-label"><CalendarDays size={16} aria-hidden="true" /> New Year hours</p>
        <h2 id="holiday-title">Happy New Year</h2>
        <p id="holiday-description">Highland Hills Dental Centre will be closed on Friday, January 1, 2027. We will resume regular operations on Saturday, January 2, 2027.</p>
        <p className="clinic-holiday-wish">Wishing you and your family a happy, healthy New Year.</p>
        <button type="button" className="clinic-button" onClick={dismiss}>Continue to website</button>
      </div>
    </dialog>
  );
}
