import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Phone, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { serviceCategories } from "../data/serviceCategories";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0].category);
  const closeMenus = () => { setIsMobileMenuOpen(false); setOpenDropdown(false); };

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
        document.getElementById("clinic-services-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const links = [
    ["Home", "/"], ["Emergency Care", "/#emergency"],
    ["Our Team", "/team"], ["Reviews", "/#reviews"], ["Contact Us", "/#send-message"],
  ];

  return (
    <header className="clinic-header">
      <div className="clinic-container clinic-header-inner">
        <Link to="/" className="clinic-logo" onClick={closeMenus}>
          <img src="/logo.png" alt="Highland Hills Dental Centre — home" width="600" height="160" />
        </Link>
        <nav className="clinic-desktop-nav" aria-label="Main navigation">
          <Link to="/" onClick={closeMenus}>Home</Link>
          <div className="clinic-services-nav" onMouseLeave={() => setOpenDropdown(false)} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(false);
          }}>
            <button id="clinic-services-toggle" aria-expanded={openDropdown} aria-controls="clinic-services-menu" onClick={() => setOpenDropdown(!openDropdown)} onMouseEnter={() => setOpenDropdown(true)}>
              Services <ChevronDown size={14} aria-hidden="true" />
            </button>
            {openDropdown && (
              <div id="clinic-services-menu" className="clinic-mega-menu">
                <div className="clinic-service-categories">
                  {serviceCategories.map((category) => (
                    <button key={category.category} className={activeCategory === category.category ? "is-active" : ""} onMouseEnter={() => setActiveCategory(category.category)} onFocus={() => setActiveCategory(category.category)} onClick={() => setActiveCategory(category.category)}>
                      {category.category}<ChevronRight size={14} aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <div className="clinic-service-links">
                  {serviceCategories.find((category) => category.category === activeCategory).items.map((service) => (
                    <Link key={service.href} to={service.href} onClick={closeMenus}>
                      <span className="clinic-menu-icon" aria-hidden="true">{service.icon}</span><span>{service.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {links.slice(1).map(([label, href]) => <Link key={label} to={href} onClick={closeMenus}>{label}</Link>)}
        </nav>
        <div className="clinic-header-actions">
          <a href="tel:+15195789826" className="clinic-button clinic-button-soft clinic-header-phone" aria-label="Call Highland Hills Dental Centre at (519) 578-9826"><Phone size={17} aria-hidden="true" /><span>Call Us · (519) 578-9826</span></a>
          <Link to="/#send-message" className="clinic-button clinic-header-booking" onClick={closeMenus}>Request an Appointment</Link>
          <button className="clinic-menu-toggle" aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={isMobileMenuOpen} aria-controls="clinic-mobile-nav" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <nav id="clinic-mobile-nav" className="clinic-mobile-nav" aria-label="Mobile navigation">
          <Link to="/" onClick={closeMenus}>Home</Link>
          <details className="clinic-mobile-services">
            <summary>Services <ChevronDown size={18} aria-hidden="true" /></summary>
            <div className="clinic-mobile-submenu">
              {serviceCategories.map((category) => (
                <details key={category.category} className="clinic-mobile-category">
                  <summary>{category.category}<ChevronDown size={16} aria-hidden="true" /></summary>
                  <div className="clinic-mobile-service-items">
                    {category.items.map((service) => <Link key={service.href} to={service.href} onClick={closeMenus}><span className="clinic-menu-icon" aria-hidden="true">{service.icon}</span>{service.name}</Link>)}
                  </div>
                </details>
              ))}
            </div>
          </details>
          {links.slice(1).map(([label, href]) => <Link key={label} to={href} onClick={closeMenus}>{label}</Link>)}
          <Link to="/#send-message" className="clinic-button" onClick={closeMenus}>Request an Appointment</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
