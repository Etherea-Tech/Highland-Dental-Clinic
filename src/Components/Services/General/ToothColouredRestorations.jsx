import { useRef } from "react";
import { motion as Motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { clinic } from "../../../clinicDetails";

function RestorationIcon({ name }) {
  const image = name === "smile" ? "/images/icons/smile-5997496.png" : `/images/icons/restorations/${name}.svg`;
  return <span className="clinic-restoration-icon" style={{ "--restoration-icon": `url('${image}')` }} aria-hidden="true" />;
}

const ToothColouredRestorations = () => {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start center", "end center"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const benefits = [
    {
      title: "Aesthetic Appeal",
      desc: "Unlike traditional metal restorations, tooth coloured restorations are designed to match the shade and shape of your existing teeth, creating a seamless and natural appearance.",
      icon: <RestorationIcon name="smile" />
    },
    {
      title: "Conservation of Structure",
      desc: "Tooth coloured restorations allow for more conservative treatment, preserving more of your natural tooth structure compared to traditional restorations.",
      icon: <RestorationIcon name="conservation" />
    },
    {
      title: "Tooth Durability",
      desc: "The materials used in tooth coloured restorations are strong and durable, providing lasting results that can withstand everyday chewing and biting forces.",
      icon: <RestorationIcon name="durability" />
    }
  ];

  const services = [
    {
      title: "Composite Fillings",
      desc: "We use composite resin to create fillings that repair teeth damaged by cavities or minor fractures. These fillings are discreet and effective, restoring both form and function.",
      icon: <RestorationIcon name="composite-fillings" />
    },
    {
      title: "Porcelain Crowns",
      desc: "Our porcelain crowns are crafted to match the color and shape of your natural teeth. They are used to cover and protect extensively damaged or weakened teeth.",
      icon: <RestorationIcon name="porcelain-crowns" />
    },
    {
      title: "Inlays and Onlays",
      desc: "These custom made restorations are used for larger cavities or damaged tooth surfaces. Inlays fit within the tooth's cusps, while onlays extend over one or more cusps.",
      icon: <RestorationIcon name="inlays-onlays" />
    },
    {
      title: "Veneers",
      desc: "Dental veneers are thin shells of porcelain that can transform the appearance of stained, chipped, or misaligned teeth, providing a beautiful and symmetrical smile.",
      icon: <RestorationIcon name="veneers" />
    }
  ];

  const procedureSteps = [
    {
      title: "Evaluation",
      desc: "We assess your dental condition and discuss the best restoration options for your specific needs and goals.",
      icon: <RestorationIcon name="evaluation" />
    },
    {
      title: "Preparation",
      desc: "For some restorations, a minimal amount of tooth structure is removed to create adequate space for the restoration.",
      icon: <RestorationIcon name="preparation" />
    },
    {
      title: "Impression",
      desc: "We take precise impressions of your teeth to create custom restorations that fit your mouth perfectly.",
      icon: <RestorationIcon name="impression" />
    },
    {
      title: "Placement",
      desc: "The final restoration is carefully and securely bonded to your tooth using specialized dental adhesives.",
      icon: <RestorationIcon name="placement" />
    }
  ];

  return (
    <div className="clinic-general clinic-exam-page clinic-restorations-page">
      <section className="clinic-hero clinic-general-hero" aria-labelledby="restorations-title">
        <div className="clinic-container">
          <nav className="clinic-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/general-dentistry">General Dentistry</Link><span aria-hidden="true">/</span><span aria-current="page">Tooth Coloured Restorations</span>
          </nav>
          <div className="clinic-hero-grid">
            <div className="clinic-hero-copy">
              <p className="clinic-eyebrow">Restorative care</p>
              <h1 id="restorations-title">Tooth Coloured <span>Restorations</span></h1>
              <p className="clinic-hero-description">Tooth coloured restorations repair damaged teeth with materials chosen to blend with your natural smile. At Highland Hills Dental Centre, we help you understand your options and choose care suited to your teeth.</p>
              <div className="clinic-emergency-hero-actions">
                <a href={clinic.phoneHref} className="clinic-button clinic-button-large"><Phone size={18} aria-hidden="true" />Call {clinic.phone}</a>
                <Link to="/#send-message" className="clinic-general-phone">Request an Appointment <ArrowRight size={18} aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="clinic-general-photo">
              <img src="/images/responsive/tooth-coloured-restorations-1440.jpg" srcSet="/images/responsive/tooth-coloured-restorations-720.jpg 720w, /images/responsive/tooth-coloured-restorations-1440.jpg 1440w" sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 899px) calc(100vw - 64px), 583px" alt="A dental professional matching a tooth shade to a patient's smile" width="1440" height="960" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>
      <section className="clinic-section clinic-section-tint" aria-labelledby="restoration-benefits-title">
        <div className="clinic-container">
          <div className="clinic-section-heading">
            <p className="clinic-eyebrow">A closer look at your care</p>
            <h2 id="restoration-benefits-title">Why Choose <span>Tooth Coloured Restorations?</span></h2>
            <p>Restoring a tooth is about both appearance and function. We use materials selected to complement your natural teeth, with care tailored to the tooth being treated.</p>
          </div>
          <div className="clinic-services-grid">
            {benefits.map((item) => (
              <article className="clinic-service-card clinic-exam-benefit" key={item.title}>
                <span className="clinic-service-icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3><p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="clinic-section" aria-labelledby="restoration-services-title">
        <div className="clinic-container">
          <div className="clinic-section-heading">
            <p className="clinic-eyebrow">Explore your options</p>
            <h2 id="restoration-services-title">Our Restoration <span>Services</span></h2>
            <p>Explore the restoration options available at Highland Hills Dental Centre. Our team can explain which approach may suit your dental needs.</p>
          </div>
          <div className="clinic-services-grid clinic-restoration-services-grid">
            {services.map((item) => (
              <article className="clinic-service-card clinic-exam-benefit" key={item.title}>
                <span className="clinic-service-icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3><p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="clinic-section clinic-section-tint" aria-labelledby="restoration-process-title">
        <div className="clinic-container">
          <div className="clinic-section-heading">
            <p className="clinic-eyebrow">Your visit, step by step</p>
            <h2 id="restoration-process-title">The <span>Restoration Process</span></h2>
            <p>From your first assessment to the final restoration, we explain each stage of your care. The steps depend on the type of restoration you need.</p>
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
      <section className="clinic-section clinic-exam-booking" aria-labelledby="restoration-booking-title">
        <div className="clinic-container">
          <div className="clinic-general-booking">
            <div>
              <p className="clinic-eyebrow">Care for your smile</p>
              <h2 id="restoration-booking-title">Restore Your <span>Natural Smile</span></h2>
              <p>Have a tooth that needs attention? Contact Highland Hills Dental Centre to discuss tooth coloured restorations and find out which options may be right for you.</p>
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

export default ToothColouredRestorations;
