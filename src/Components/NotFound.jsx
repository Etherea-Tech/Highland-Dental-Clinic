import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="clinic-section clinic-not-found" aria-labelledby="not-found-title">
      <div className="clinic-container clinic-not-found-layout">
        <div className="clinic-not-found-art" aria-hidden="true">
          <span className="clinic-not-found-icon" />
        </div>
        <div>
          <p className="clinic-eyebrow">404 · Page not found</p>
          <h1 id="not-found-title">Tooth not found.</h1>
          <p className="clinic-not-found-description">Let’s get your smile back on track.</p>
          <Link className="clinic-button" to="/">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
