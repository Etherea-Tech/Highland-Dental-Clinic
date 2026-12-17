import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { serviceCategories } from "../data/serviceCategories";
import { clinic } from "../clinicDetails";

export default function ServiceCategory({ category }) {
  const treatments = serviceCategories[category.catalogIndex].items;
  return (
    <div className="clinic-general clinic-service-category">
      <section className="clinic-hero clinic-general-hero" aria-labelledby="category-title">
        <div className="clinic-container">
          <nav className="clinic-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/#services">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{category.title}</span>
          </nav>
          <div className="clinic-hero-grid">
            <div className="clinic-hero-copy">
              <p className="clinic-eyebrow">Explore your care</p>
              <h1 id="category-title">{category.title}</h1>
              <p className="clinic-hero-description">{category.description}</p>
              <Link to="/#send-message" className="clinic-button clinic-button-large">Request an Appointment <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="clinic-general-photo">
              <img src="/images/responsive/dental-xray-1440.jpg" srcSet="/images/responsive/dental-xray-720.jpg 720w, /images/responsive/dental-xray-1440.jpg 1440w" sizes="(max-width: 899px) 100vw, 583px" alt="Dental instruments held over a panoramic dental X-ray" width="1440" height="825" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>
      <section className="clinic-section clinic-section-tint" aria-labelledby="category-treatments-title">
        <div className="clinic-container">
          <div className="clinic-section-heading">
            <p className="clinic-eyebrow">Treatment options</p>
            <h2 id="category-treatments-title">Our {category.title} <span>Services</span></h2>
            <p>Select a treatment to learn more.</p>
          </div>
          <div className="clinic-services-grid">
            {treatments.map((treatment) => (
              <article className="clinic-service-card group" key={treatment.href}>
                <span className="clinic-service-icon" aria-hidden="true">{treatment.icon}</span>
                <h3>{treatment.name}</h3>
                <Link to={treatment.href} className="clinic-text-link clinic-general-more" aria-label={`Learn more about ${treatment.name}`}>Learn More <ArrowRight size={16} aria-hidden="true" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="clinic-section" aria-labelledby="category-contact-title">
        <div className="clinic-container">
          <div className="clinic-general-booking">
            <div><p className="clinic-eyebrow">Your next step</p><h2 id="category-contact-title">Have a <span>question?</span></h2><p>Contact Highland Hills Dental Centre to discuss your care and appointment options.</p></div>
            <div className="clinic-general-booking-actions">
              <Link to="/#send-message" className="clinic-button clinic-button-large">Send us a Message <ArrowRight size={18} aria-hidden="true" /></Link>
              <a href={clinic.phoneHref} className="clinic-general-phone"><Phone size={17} aria-hidden="true" />Call {clinic.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
