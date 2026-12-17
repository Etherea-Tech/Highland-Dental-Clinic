import { useRef } from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { clinic } from "../../../clinicDetails";

function RootCanalIcon({ name }) {
  return <span className="clinic-root-canal-icon" style={{ "--root-canal-icon": `url('/images/icons/root-canals/${name}.svg')` }} aria-hidden="true" />;
}

const RootCanals = () => {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start center", "end center"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const warningSigns = [
    {
      title: "Severe Tooth Pain",
      desc: "Intense, persistent pain, especially when biting or applying pressure, can be indicative of an infected pulp.",
      icon: <RootCanalIcon name="tooth-pain" />
    },
    {
      title: "Sensitivity",
      desc: "Sensitivity to hot or cold temperatures that lingers after the source of the temperature change is removed might be a sign of pulp inflammation.",
      icon: <RootCanalIcon name="sensitivity" />
    },
    {
      title: "Swollen Gums",
      desc: "Swelling and tenderness around a specific tooth might suggest an infection at the tooth's root.",
      icon: <RootCanalIcon name="swollen-gums" />
    },
    {
      title: "Darkening or Discoloration",
      desc: "Discoloration of a tooth might indicate internal damage or infection.",
      icon: <RootCanalIcon name="discoloration" />
    }
  ];

  const procedureSteps = [
    {
      title: "Assessment",
      desc: "We begin with a thorough examination and potentially take X-rays to assess the extent of the damage.",
      icon: <RootCanalIcon name="assessment" />
    },
    {
      title: "Local Anesthesia",
      desc: "To ensure your comfort, the area around the affected tooth is numbed with a local anesthetic.",
      icon: <RootCanalIcon name="local-anesthesia" />
    },
    {
      title: "Accessing the Pulp",
      desc: "An access opening is created in the tooth to reach the infected pulp.",
      icon: <RootCanalIcon name="accessing-pulp" />
    },
    {
      title: "Cleaning and Shaping",
      desc: "The infected pulp is carefully removed, and the inner chamber of the tooth is cleaned, disinfected, and shaped.",
      icon: <RootCanalIcon name="cleaning-shaping" />
    },
    {
      title: "Filling and Sealing",
      desc: "Once the chamber is clean and shaped, it's filled with a biocompatible material called gutta-percha, and the access opening is sealed.",
      icon: <RootCanalIcon name="filling-sealing" />
    },
    {
      title: "Restoration",
      desc: "In most cases, a tooth that undergoes a root canal will require a crown or other restoration to protect and strengthen it, as the tooth structure may have been weakened.",
      icon: <RootCanalIcon name="restoration" />
    }
  ];

  return (
    <div className="clinic-general clinic-exam-page clinic-root-canal-page">
      <section className="clinic-hero clinic-general-hero" aria-labelledby="root-canal-title">
        <div className="clinic-container">
          <nav className="clinic-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/general-dentistry">General Dentistry</Link><span aria-hidden="true">/</span><span aria-current="page">Root Canals</span>
          </nav>
          <div className="clinic-hero-grid">
            <div className="clinic-hero-copy">
              <p className="clinic-eyebrow">Care for your natural teeth</p>
              <h1 id="root-canal-title">Root Canal <span>Treatment</span></h1>
              <p className="clinic-hero-description">Root canal treatment focuses on caring for a tooth that is damaged or infected within. At Highland Hills Dental Centre, our team explains your treatment options and guides you through each stage of your care.</p>
              <div className="clinic-emergency-hero-actions">
                <a href={clinic.phoneHref} className="clinic-button clinic-button-large"><Phone size={18} aria-hidden="true" />Call {clinic.phone}</a>
                <Link to="/#send-message" className="clinic-general-phone">Request an Appointment <ArrowRight size={18} aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="clinic-general-photo">
              <img src="/images/responsive/root-canal-model-1440.jpg" srcSet="/images/responsive/root-canal-model-720.jpg 720w, /images/responsive/root-canal-model-1440.jpg 1440w" sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 899px) calc(100vw - 64px), 583px" alt="An anatomical dental model showing teeth, roots, and a dental implant" width="1440" height="960" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>
      <section className="clinic-section clinic-section-tint" aria-labelledby="root-understanding-title">
        <div className="clinic-container">
          <div className="clinic-root-explainer">
            <div className="clinic-root-explainer-copy">
              <p className="clinic-eyebrow">A closer look</p>
              <h2 id="root-understanding-title">Understanding <span>Root Canal Treatment</span></h2>
              <p>A root canal, also known as endodontic therapy, is a dental procedure designed to save a severely damaged or infected tooth.</p>
              <dl className="clinic-root-insights">
                <div><dt><span aria-hidden="true">01</span>Inside the tooth</dt><dd>The pulp is the innermost part of a tooth and contains nerves and blood vessels.</dd></div>
                <div><dt><span aria-hidden="true">02</span>When it needs care</dt><dd>Treatment becomes necessary when the pulp becomes inflamed or infected due to deep decay, cracks, or trauma.</dd></div>
                <div><dt><span aria-hidden="true">03</span>The aim of treatment</dt><dd>Root canal treatment addresses the affected pulp with the aim of saving the natural tooth.</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
      <section className="clinic-section" aria-labelledby="root-warning-title">
        <div className="clinic-container">
          <div className="clinic-section-heading">
            <p className="clinic-eyebrow">Know the signs</p>
            <h2 id="root-warning-title">Signs You Might Need <span>a Root Canal</span></h2>
            <p>If you notice these symptoms, contact our team for an assessment.</p>
          </div>
          <div className="clinic-services-grid clinic-root-warning-grid">
            {warningSigns.map((item) => (
              <article className="clinic-service-card clinic-exam-benefit" key={item.title}>
                <span className="clinic-service-icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3><p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="clinic-section clinic-section-tint" aria-labelledby="root-process-title">
        <div className="clinic-container">
          <div className="clinic-section-heading">
            <p className="clinic-eyebrow">Your visit, step by step</p>
            <h2 id="root-process-title">The Root Canal <span>Procedure</span></h2>
            <p>Our team explains each stage of treatment, from the initial assessment to restoring the tooth.</p>
          </div>
          <div className="clinic-cleaning-timeline">
          <div ref={timelineRef} className="relative max-w-5xl mx-auto mt-16 pb-10">
            {/* Center Line Track */}
            <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-1 bg-lightblue/10 dark:bg-white/5 -translate-x-1/2 rounded-full z-0"></div>
            {/* Center Line Fill (Animated) */}
            <Motion.div
              style={{ height: reduceMotion ? "100%" : lineHeight }}
              className="hidden md:block absolute left-1/2 top-4 w-1 bg-gradient-to-b from-lightblue via-lightblue/80 to-transparent -translate-x-1/2 rounded-full z-0 origin-top"
            ></Motion.div>

            <div className="space-y-12 md:space-y-24 relative z-10">
              {procedureSteps.map((item, idx) => (
                <Motion.div
                  key={idx} 
                  initial={reduceMotion ? false : { opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: reduceMotion ? 0 : 0.6 }}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'} group`}
                >
                  {/* Content Card Side */}
                  <div className={`w-full md:w-1/2 flex ${idx % 2 === 0 ? 'md:pr-16 justify-end' : 'md:pl-16 justify-start'}`}>
                    <div className="bg-white dark:bg-white/[0.03] border border-gray-100 dark:border-white/5 p-8 rounded-3xl hover:shadow-xl dark:hover:bg-white/[0.05] transition-all duration-300 relative overflow-hidden w-full max-w-lg">
                      {/* Step number watermark */}
                      <div className="absolute -top-4 right-4 text-[100px] font-black text-gray-50 dark:text-white/[0.02] group-hover:text-lightblue/[0.05] dark:group-hover:text-lightblue/[0.05] transition-colors pointer-events-none z-0">
                        0{idx + 1}
                      </div>
                      
                      <div className="w-14 h-14 rounded-2xl bg-lightblue/10 text-lightblue flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform relative z-10">
                        {item.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-myblack dark:text-lightbg mb-3 relative z-10 ">{item.title}</h3>
                      <p className="text-mydark dark:text-lightbg/70 leading-relaxed font-light relative z-10 text-lg">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center Node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-lightbg dark:bg-myblack border-4 border-lightblue/30 dark:border-lightblue/20 items-center justify-center shadow-[0_0_20px_rgba(76,156,181,0.2)] z-20 group-hover:border-lightblue transition-colors">
                     <div className="w-4 h-4 bg-lightblue rounded-full group-hover:scale-125 transition-transform"></div>
                  </div>

                  {/* Empty side for layout balance */}
                  <div className="hidden md:block w-1/2"></div>
                </Motion.div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>
      <section className="clinic-section clinic-exam-booking" aria-labelledby="root-booking-title">
        <div className="clinic-container">
          <div className="clinic-general-booking">
            <div>
              <p className="clinic-eyebrow">Care for your smile</p>
              <h2 id="root-booking-title">Exceptional Care for <span>Lasting Smiles</span></h2>
              <p>Following a successful root canal, you can expect relief from the pain and discomfort you experienced before the treatment. Most patients can return to their normal activities shortly after the procedure.</p>
              <p>If you're experiencing dental pain or suspect you might need a root canal, don't delay seeking professional help. Contact us today to schedule an appointment.</p>
            </div>
            <div className="clinic-general-booking-actions">
              <Link to="/#send-message" className="clinic-button clinic-button-large">Request an Appointment <ArrowRight size={18} aria-hidden="true" /></Link>
              <a href={clinic.phoneHref} className="clinic-general-phone"><Phone size={17} aria-hidden="true" />Call {clinic.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RootCanals;
