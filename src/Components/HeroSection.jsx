import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import GoogleRating from "./GoogleRating";

const slides = [
  { src: "/images/clinic/Dr.Bassi.jpeg", alt: "Dr. Paridhi Bassi at Highland Hills Dental Centre", label: "Dr. Bassi", position: "70% center", eyebrow: "Welcome To", heading: "Highland Hills", accent: "Dental Centre", description: "Highland Hills Dental Centre is your one-stop shop for all your dental needs. We are committed to dental excellence." },
  { src: "/images/clinic/clinic.jpeg", alt: "Highland Hills Dental Centre clinic entrance", label: "Our clinic", eyebrow: "Welcome to our clinic", heading: "New Patients", accent: "Accepted", features: [
    { title: "Direct Billing", detail: "Ask about your plan", icon: "/images/icons/insurance-9824434.png" },
    { title: "CDCP", detail: "Canadian Dental Care Plan", icon: "/images/icons/canada-3093910.png" },
    { title: "Flexible Appointments", detail: "Evenings & weekends", icon: "/images/icons/work-schedule-8718268.png" },
  ], description: "Contact our team to discuss your coverage and find an appointment time." },
  { src: "/images/hero/dental-treatment-no-fade.jpg", alt: "A dental professional wearing blue protective equipment treating a patient", label: "Blue uniform dental treatment", position: "70% center" },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [motionAllowed, setMotionAllowed] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [isPageVisible, setIsPageVisible] = useState(() => document.visibilityState === "visible");
  const touchStart = useRef(null);
  const activeSlide = slides[currentSlide];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => setMotionAllowed(!preference.matches);
    const onVisibilityChange = () => setIsPageVisible(document.visibilityState === "visible");
    preference.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      preference.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!motionAllowed || !isPageVisible) return;
    const timer = window.setInterval(() => setCurrentSlide((index) => (index + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [motionAllowed, isPageVisible, currentSlide]);

  const showSlide = (index) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  return (
    <section
      className="clinic-hero clinic-hero-background"
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          showSlide(currentSlide + (event.key === "ArrowLeft" ? -1 : 1));
        }
      }}
      onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
      onTouchCancel={() => { touchStart.current = null; }}
      onTouchEnd={(event) => {
        if (!touchStart.current) return;
        const deltaX = touchStart.current.x - event.changedTouches[0].clientX;
        const deltaY = touchStart.current.y - event.changedTouches[0].clientY;
        touchStart.current = null;
        if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) showSlide(currentSlide + (deltaX > 0 ? 1 : -1));
      }}
    >
      <div id="hero-slides" className="clinic-hero-background-slides">
        {slides.map((slide, index) => (
          <div key={slide.src} className={`clinic-carousel-slide${index === currentSlide ? " is-active" : ""}`} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}: ${slide.label}`} aria-hidden={index !== currentSlide}>
            <img src={slide.src} srcSet={`${slide.src.replace(/\.(?:jpe?g)$/, "").replace(/\/images\/(?:clinic|hero)\//, "/images/responsive/")}-720.jpg 720w, ${slide.src.replace(/\.(?:jpe?g)$/, "").replace(/\/images\/(?:clinic|hero)\//, "/images/responsive/")}-1440.jpg 1440w`} sizes="100vw" alt={slide.alt} style={{ objectPosition: slide.position || "center" }} width="1260" height="750" fetchPriority={index === 0 ? "high" : "low"} decoding="async" />
          </div>
        ))}
      </div>
      <div className="clinic-container clinic-hero-background-content">
        <div className="clinic-hero-copy">
          <p className="clinic-eyebrow">{activeSlide.eyebrow || "Welcome to Highland Hills Dental Centre"}</p>
          <h1 id="hero-title">{activeSlide.heading || "Caring for your smile."}<br /><span>{activeSlide.accent || "Caring for you."}</span></h1>
          {activeSlide.features && <ul className="clinic-hero-features" aria-label="Patient services">{activeSlide.features.map((feature) => (
            <li key={feature.title}>
              <Link to="/#send-message">
                <span className="clinic-hero-feature-icon" aria-hidden="true"><span style={{ "--hero-feature-icon": `url('${feature.icon}')` }} /></span>
                <span className="clinic-hero-feature-copy"><strong>{feature.title}</strong><span>{feature.detail}</span></span>
              </Link>
            </li>
          ))}</ul>}
          <p className="clinic-hero-description">{activeSlide.description || "We combine advanced technology with exceptional comfort to give you the smile you deserve. Personalized dental care for your whole family, right here in Kitchener."}</p>
          <Link to="/#send-message" className="clinic-button clinic-button-large">Request an Appointment <ArrowRight size={18} aria-hidden="true" /></Link>
          <div className="clinic-hero-rating"><GoogleRating /></div>
        </div>
      </div>
      <div className="clinic-container clinic-hero-controls" role="group" aria-label="Choose a hero image">
        <div className="clinic-carousel-dots">
          {slides.map((slide, index) => <button key={slide.src} type="button" aria-label={`Show image ${index + 1}: ${slide.label}`} aria-current={index === currentSlide ? "true" : undefined} aria-controls="hero-slides" onClick={() => showSlide(index)}><span /></button>)}
        </div>
      </div>
    </section>
  );
}
