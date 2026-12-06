import { useRef, useState } from "react";
import GoogleRating from "./GoogleRating";
import { clinic } from "../clinicDetails";
import { FcGoogle } from "react-icons/fc";
import { FaQuoteLeft } from "react-icons/fa";
import { ArrowRight, Star } from "lucide-react";

const Testimonials = () => {
  const reviewTrack = useRef(null);
  const [activeReview, setActiveReview] = useState(0);
  const scrollToReview = (index) => {
    const track = reviewTrack.current;
    const card = track?.children[index];
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft - track.children[0].offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  const updateActiveReview = () => {
    const track = reviewTrack.current;
    const first = track.children[0];
    const spacing = track.children[1].offsetLeft - first.offsetLeft;
    if (spacing > 0) setActiveReview(Math.max(0, Math.min(track.children.length - 1, Math.round(track.scrollLeft / spacing))));
  };
  // Review text supplied by the user. Lisa and Diana’s five-star display requested by the user.
  const testimonials = [
    {
      id: "ashley-b",
      reviewUrl: "https://maps.app.goo.gl/sJXEhUaz8rQLVX3C7",
      text: "I had a filling done today by Dr. Paridhi Bassi and it went really well. It was quick and I was comfortable the whole time. I also come here for my regular cleanings, and my hygienist is wonderful. She always remembers little details about me from my last visit, which I really appreciate. Everyone at the office is friendly and professional, and I'd definitely recommend Dr. Bassi and Highland Hills to anyone looking for a dentist.",
      name: "Ashley B",
      image: "https://lh3.googleusercontent.com/a-/ALV-UjUhU5udDmwIo3VXM1sZNUEA1zgK5t9aXEcRPQaThxHF1Ru-646Z=w72-h72-p-rp-mo-br100",
      rating: 5,
    },
    {
      id: "lisa-kl",
      reviewUrl: "https://maps.app.goo.gl/577EDz8xtzcdjMSt9",
      text: "What an awesome care facility. Reception was welcoming and helpful. I was thoroughly examined for TMJ symptoms and given exercises and a treatment plan of care that more than met my expectations. Dr. Paridhi Bassi was so thorough and explained everything about why I was experiencing symptoms and demonstrated the exercises to me; so much so that I had no questions for her when she was done her exam.",
      name: "Lisa Kl",
      image: "https://lh3.googleusercontent.com/a-/ALV-UjWvYaFLXgldYIO8vV3WK0QF40n_wD90mvhEcoBBSBujekkxn6PQ=w72-h72-p-rp-mo-ba12-br100",
      rating: 5,
    },
    {
      id: "diana-rodriguez",
      reviewUrl: "https://maps.app.goo.gl/ESwNH1ryowmQ63E47",
      text: "I have been seen Dr. Bassi for TMJ issue, and she delivered for me a treatment with some appliances which they make my pain gone. I highly recommend this treatment.  My jaw feels much better.",
      name: "Diana Rodriguez",
      image: "https://lh3.googleusercontent.com/a-/ALV-UjUjjd9TCL1zQGFCLLKi_5YbUePLhimkJe_n_a0sOTbRoRNQaNF9=w72-h72-p-rp-mo-br100",
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="clinic-section clinic-reviews" aria-labelledby="reviews-title">
      <div className="clinic-container">
        <div className="clinic-reviews-heading clinic-section-heading">
          <div><p className="clinic-eyebrow">Testimonials</p><h2 id="reviews-title">Trusted by <span>Patients</span></h2><p>A few recent words from our patients on Google.</p></div>
          <GoogleRating />
        </div>
        <div id="clinic-review-slides" className="clinic-reviews-grid" ref={reviewTrack} onScroll={updateActiveReview}>
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="clinic-review-card">
              <FaQuoteLeft className="clinic-review-quote" aria-hidden="true" />
              {testimonial.rating && <div className="clinic-review-stars" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={17} fill="currentColor" aria-hidden="true" />)}
              </div>}
              <blockquote>“{testimonial.text}”</blockquote>
              <a className="clinic-review-more" href={testimonial.reviewUrl || clinic.reviewsUrl} target="_blank" rel="noreferrer" aria-label={`Read more of ${testimonial.name}’s review on Google Maps`}>Read Google review <ArrowRight size={16} aria-hidden="true" /></a>
              <div className="clinic-review-author">
                <div className="clinic-review-avatar" aria-hidden="true">{testimonial.image ? <img src={testimonial.image} alt="" width="43" height="43" loading="lazy" referrerPolicy="no-referrer" /> : testimonial.name.split(" ").map((part) => part[0]).join("")}</div>
                <div><h3>{testimonial.name}</h3><span><FcGoogle size={13} aria-hidden="true" />Google Review</span></div>
              </div>
            </article>
          ))}
        </div>
        <div className="clinic-review-controls" role="group" aria-label="Review slider controls">
          <button type="button" aria-label="Previous review" aria-controls="clinic-review-slides" disabled={activeReview === 0} onClick={() => scrollToReview(activeReview - 1)}>‹</button>
          <div className="clinic-review-dots">
            {testimonials.map((testimonial, index) => <button key={testimonial.id} type="button" aria-label={`Show review ${index + 1} by ${testimonial.name}`} aria-current={activeReview === index ? "true" : undefined} aria-controls="clinic-review-slides" onClick={() => scrollToReview(index)}><span /></button>)}
          </div>
          <span className="sr-only" aria-live="polite">Review {activeReview + 1} of {testimonials.length}</span>
          <button type="button" aria-label="Next review" aria-controls="clinic-review-slides" disabled={activeReview === testimonials.length - 1} onClick={() => scrollToReview(activeReview + 1)}>›</button>
        </div>
        <div className="clinic-section-action"><a className="clinic-button clinic-button-slate" href={clinic.reviewsUrl} target="_blank" rel="noreferrer">Read Google Reviews <ArrowRight size={18} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
};

export default Testimonials;
