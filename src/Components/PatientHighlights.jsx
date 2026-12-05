import { Link } from "react-router-dom";

const highlights = [
  { style: "schedule", label: "On your schedule", title: "Evenings & weekends.", detail: "Appointments available", action: "Find your appointment", href: "/#send-message", motif: "Flexible" },
  { style: "welcome", label: "A fresh start", title: "New patients welcome.", detail: "We look forward to meeting you.", action: "Plan your first visit", href: "/#send-message", motif: "Hello" },
  { style: "billing", label: "Your insurance", title: "Direct billing to insurance.", detail: "Speak with us about your plan.", action: "Ask about billing", href: "/#send-message", motif: "Direct" },
  { style: "cdcp", label: "Let's talk coverage", title: "Canadian Dental Care Plan", detail: "Have questions about CDCP?", action: "Ask our team", href: "/#send-message", motif: "CDCP" },
];

export default function PatientHighlights() {
  return (
    <section className="clinic-section clinic-patient-highlights" aria-labelledby="patient-highlights-title">
      <div className="clinic-container">
        <div className="clinic-section-heading">
          <p className="clinic-eyebrow">A little more convenience. A warm welcome.</p>
          <h2 id="patient-highlights-title">Your Next Visit, <span>Made Easier</span></h2>
        </div>
        <ul className="clinic-patient-highlights-grid">
          {highlights.map(({ style, label, title, detail, action, href, motif }) => (
            <li key={style} className={`clinic-highlight-card clinic-highlight-${style}`}>
              <Link to={href}>
                <span className="clinic-highlight-label">{label}</span>
                <span className="clinic-highlight-motif" aria-hidden="true">{motif}</span>
                <div className="clinic-highlight-copy">
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
                <span className="clinic-highlight-action">{action}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
