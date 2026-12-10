import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Award, GraduationCap, Stethoscope, Sparkles, HeartHandshake, ClipboardCheck, Headphones } from "lucide-react";

const staffRoleIcons = {
  Dentist: Stethoscope,
  Hygienist: Sparkles,
  "Dental Assistant": HeartHandshake,
  "Operation Lead": ClipboardCheck,
  "Front Desk": Headphones,
};

const OurTeam = () => {
  const [bioExpanded, setBioExpanded] = useState(false);
  const doctors = [
    {
      id: "dr-paridhi-bassi",
      name: "Dr. Paridhi Bassi",
      role: "Principal Dentist, BDS DMD",
      image: "/images/clinic/dr-bassi-black-scrubs.jpg",
      imageSrcSet: "/images/responsive/dr-bassi-black-scrubs-480.jpg 480w, /images/responsive/dr-bassi-black-scrubs-960.jpg 960w",
      shortBio: "Dr. Paridhi Bassi is the principal dentist at Highland Hills Dental Centre. She earned her DMD from Temple University and provides general dentistry, with a growing focus on airway health for children and adults.",
      bio: "Dr. Paridhi Bassi received her Doctor of Dental Medicine (DMD) degree from Temple University, Philadelphia (2016) and has a Bachelor of Dental Surgery (BDS) degree from India. Dr. Bassi practiced General Dentistry for 5 years in India and migrated to Canada in 2012. After pursuing further education in the United States, Dr. Bassi has been practicing General Dentistry in North America since 2016. She is passionate about dentistry and believes in creating beautiful and healthy smiles. Besides General Dentistry, she is developing her expertise in Airway Focused Dentistry for kids and adults. Dr. Bassi is a family woman who loves spending time with her two sons and their activities and enjoys cooking and music.",
      education: [
        "Airway and Health Solutions Mini-Residency - Pediatrics (2023)",
        "Mini-Residency Sleep Related Breathing Disorders and Craniofacial Pain (2021)",
        "Doctor of Dental Medicine, Maurice H. Kornberg School of Dentistry, Temple University, Philadelphia (2016)",
        "Bachelor of Dental Surgery, BFUHS, India (2007)"
      ],
      memberships: [
        "Royal College of Dental Surgeons of Ontario",
        "Ontario Dental Association - Waterloo Wellington Dental Society",
        "Canadian Dental Association",
        "American Academy of Craniofacial Pain"
      ]
    }
  ];

  const staff = [
    { id: "dr-sandeep-anand", name: "Dr. Anand", role: "Dentist" },
    { id: "dr-jolanta-kolkiewicz", name: "Dr. Jolanta K", role: "Dentist" },
    { id: "dr-mithun-ravindranath", name: "Dr. Mithun", role: "Dentist" },
    { id: "dr-sahil-khanna", name: "Dr. Sahil Khanna", role: "Dentist" },
    { id: "dr-sudha-subbanna", name: "Dr. Sudha", role: "Dentist" },
    { id: "navjot-bassi", name: "Navjot (Navi) Bassi", role: "Operation Lead" },
    { id: "vesna-b", name: "Vesna Baleta", role: "Hygienist" },
    { id: "kimberley-r", name: "Kimberley Young", role: "Hygienist" },
    { id: "sara-pantea", name: "Sarah Pantea", role: "Hygienist" },
    { id: "shea-marie-hodgkinson", name: "Shea- Marie", role: "Dental Assistant" },
    { id: "maqsooda-gulbahari", name: "Masooda Gulbahari", role: "Dental Assistant" },
    { id: "shraddha-lathiya", name: "Shraddha Lathiya", role: "Dental Assistant" },
    { id: "rajita-dhiman", name: "Rajita Dhiman", role: "Dental Assistant" },
    { id: "alice-darla", name: "Alice Darla", role: "Dental Assistant" },
    { id: "aene", name: "Aenewene Cham", role: "Front Desk" },
    { id: "nabba", name: "Nabba Al-Jasim", role: "Front Desk" },
    { id: "charan", name: "Sharan Gill", role: "Front Desk" },
    { id: "devyanshi", name: "Devanshi Vyas", role: "Front Desk" },
  ];

  return (
    <div className="clinic-general clinic-team-page">
      <section className="clinic-hero clinic-general-hero" aria-labelledby="team-page-title">
        <div className="clinic-container">
          <nav className="clinic-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Our Team</span>
          </nav>
          <div className="clinic-section-heading clinic-team-page-heading">
            <h1 id="team-page-title">Meet Our <span>Team</span></h1>
            <p>Our highly skilled professionals are committed to providing you with the most comfortable, advanced, and personalized dental care possible.</p>
          </div>
          {doctors.map((doc) => (
            <article className="clinic-team-profile" key={doc.id} id={doc.id}>
              <div className="clinic-team-profile-photo">
                <img src={doc.image} srcSet={doc.imageSrcSet} sizes="(max-width: 599px) 256px, 320px" alt={doc.name} width="320" height="400" style={{ objectPosition: "50% center" }} />
              </div>
              <div className="clinic-team-profile-copy">
                <h2>{doc.name}</h2>
                <p className="clinic-team-profile-role">{doc.role}</p>
                <p hidden={bioExpanded} className="clinic-team-profile-bio">{doc.shortBio}</p>
                <p id={`${doc.id}-bio`} hidden={!bioExpanded} className="clinic-team-profile-bio">{doc.bio}</p>
                <button
                  type="button"
                  aria-expanded={bioExpanded}
                  aria-controls={`${doc.id}-bio`}
                  onClick={() => setBioExpanded((expanded) => !expanded)}
                  className="clinic-team-more clinic-team-bio-toggle"
                >
                  {bioExpanded ? "Show Less" : "Know More"}
                </button>
                <div className="clinic-team-credentials">
                  <div>
                    <h3>
                      <GraduationCap className="w-6 h-6 text-lightblue" />
                      Education &amp; Certifications
                    </h3>
                    <ul>{doc.education.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                  <div>
                    <h3>
                      <Award className="w-6 h-6 text-lightblue" />
                      Member Of
                    </h3>
                    <ul>{doc.memberships.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="clinic-section clinic-section-tint" aria-labelledby="staff-title">
        <div className="clinic-container">
          <div className="clinic-section-heading">
            <h2 id="staff-title">Our <span>Staff</span></h2>
            <p>The friendly faces dedicated to making your visit as smooth and comfortable as possible.</p>
          </div>
          <div className="clinic-staff-grid">
            {staff.map((member) => {
              const RoleIcon = staffRoleIcons[member.role];
              return (
              <motion.article
                key={member.id}
                id={member.id}
                whileHover={{ y: -4 }}
                className="clinic-team-card clinic-staff-card"
                data-role={member.role}
              >
                <div className="clinic-staff-card-top">
                  <span className="clinic-staff-role-label"><RoleIcon size={15} strokeWidth={1.8} aria-hidden="true" />{member.role}</span>
                  <span className="clinic-staff-monogram" aria-hidden="true">{member.name.replace(/^Dr\.\s*/, "").split(/\s+/).filter((part) => !part.startsWith("(")).map((part) => part[0]).filter((_, index, initials) => index === 0 || index === initials.length - 1).join("")}</span>
                </div>
                <div className="clinic-team-details">
                  <h3>{member.name}</h3>
                  <p className="clinic-team-role">Highland Hills Dental Centre</p>
                </div>
              </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurTeam;
