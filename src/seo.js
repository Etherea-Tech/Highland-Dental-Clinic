import { clinic } from "./clinicDetails.js";

// Update this when the clinic moves to its permanent domain.
export const siteOrigin = "https://highland-dental-clinic.netlify.app";
const pageNames = {
  "/": "Dentist",
  "/general-dentistry": "General Dentistry",
  "/services": "Dental Services",
  "/emergency": "Emergency Dental Services",
  "/contact": "Contact Us",
  "/testimonials": "Patient Reviews",
  "/team": "Our Team",
  "/services/dental-exam-and-cleaning": "Dental Exam and Cleaning",
  "/services/tooth-coloured-restorations": "Tooth Coloured Restorations",
  "/services/root-canals": "Root Canals",
  "/services/extractions": "Extractions",
  "/services/crown-and-bridge-procedures": "Crowns and Bridges",
  "/services/nightguards-and-sportsguards": "Nightguards and Sports Guards",
  "/services/emergency-dental-care": "Emergency Dental Care",
  "/services/wisdom-tooth-removal": "Wisdom Tooth Removal",
  "/services/complex-dental-extractions": "Complex Dental Extractions",
  "/services/dental-implant-placement": "Dental Implant Placement",
  "/services/bone-grafting-procedures": "Bone Grafting Procedures",
  "/services/management-of-oral-pathology": "Management Of Oral Pathology",
  "/services/surgical-exposure-of-teeth": "Surgical Exposure of Teeth",
  "/services/veneers-and-bonding": "Veneers and Bonding",
  "/services/black-triangle-and-diastema-closure": "Black Triangle and Diastema Closure",
  "/services/tooth-whitening": "Tooth Whitening",
  "/services/braces": "Braces",
  "/services/invisalign": "Invisalign",
  "/services/tmj-tmd-treatment": "TMJ / TMD Treatment",
  "/services/oral-appliance-therapy": "Oral Appliance Therapy",
  "/services/bruxism": "Bruxism",
  "/services/myobrace": "Myobrace",
  "/services/general-anesthesia": "General Anesthesia",
  "/services/intravenous-sedation": "Intravenous Sedation",
  "/services/nitrous-oxide-sedation": "Nitrous Oxide Sedation",
  "/services/local-anesthesia": "Local Anesthesia",
  "/services/oral-sedation": "Oral Sedation"
};

export const seoPages = Object.fromEntries(Object.entries(pageNames).map(([path, name]) => [path, {
  title: path === "/" ? `Dentist in Kitchener | ${clinic.name}` : `${name} | ${clinic.name}, Kitchener`,
  description: path === "/"
    ? `Personalized dental care at ${clinic.name} in Kitchener. Explore our services and team. Call ${clinic.phone} or request an appointment online.`
    : `Learn about ${name.toLowerCase()} at ${clinic.name} in Kitchener, Ontario. Call ${clinic.phone} or contact our team for appointments and inquiries.`,
}]));

export function getPageSeo(pathname) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return { ...(seoPages[path] || seoPages["/"]), canonical: `${siteOrigin}${path}`, robots: seoPages[path] ? "index, follow" : "noindex, follow" };
}

export const clinicStructuredData = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${siteOrigin}/#clinic`,
  name: clinic.name,
  url: `${siteOrigin}/`,
  logo: `${siteOrigin}/logo.png`,
  telephone: clinic.phone,
  email: clinic.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "875 Highland Rd. West, Unit 43",
    addressLocality: "Kitchener",
    addressRegion: "ON",
    postalCode: "N2N 2Y2",
    addressCountry: "CA",
  },
};
