import { Link } from "react-router-dom";

const TeamSection = () => (
  <section id="team" className="clinic-section clinic-section-tint" aria-labelledby="team-title">
    <div className="clinic-container">
      <div className="clinic-section-heading clinic-team-intro">
        <p className="clinic-eyebrow">Meet the experts</p>
        <h2 id="team-title">Our Dedicated <span>Team</span></h2>
        <p>Personalized care starts with people who take the time to get to know you.</p>
      </div>
      <div className="clinic-team-story">
        <div className="clinic-team-heritage">
          <p className="clinic-team-heritage-kicker">Part of your community</p>
          <div className="clinic-team-years"><strong>25<span>+</span></strong><p>years proudly serving the KW community</p></div>
          <div className="clinic-team-heritage-footer"><p className="clinic-team-heritage-name">Highland Hills Dental Centre</p></div>
        </div>
        <div className="clinic-team-story-copy">
          <p className="clinic-team-story-label">Our commitment to you</p>
          <blockquote className="clinic-team-commitment">
            <p className="clinic-team-commitment-lead">Our Office has been proudly serving the KW community for over <span className="clinic-team-years-highlight">25 years.</span></p>
            <p>We are your trusted partners when it comes to Oral Health Care needs. Our Team has worked hard to provide a comprehensive and holistic treatment approach to all of our patients.</p>
          </blockquote>
          <Link to="/team" className="clinic-button clinic-button-slate">Meet The Full Team</Link>
        </div>
      </div>
    </div>
  </section>
);

export default TeamSection;
