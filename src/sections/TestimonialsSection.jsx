
// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Quote,
//   Star,
// } from "lucide-react";
// import "./TestimonialsSection.css";

// const testimonials = [
//   {
//     id: 1,
//     name: "Customer Review",
//     location: "MFI Furnishing & Interiors",
//     review:
//       "Add your customer's genuine feedback about their experience with MFI's curtains, blinds and furnishing solutions here.",
//     service: "Curtains & Furnishing",
//   },
//   {
//     id: 2,
//     name: "Customer Review",
//     location: "MFI Furnishing & Interiors",
//     review:
//       "Add an authentic review describing the customer's experience with product selection, customisation and service.",
//     service: "Designer Blinds",
//   },
//   {
//     id: 3,
//     name: "Customer Review",
//     location: "MFI Furnishing & Interiors",
//     review:
//       "Add a genuine customer testimonial about their completed interior furnishing project.",
//     service: "Interior Furnishing",
//   },
// ];

// function TestimonialsSection() {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const activeReview = testimonials[activeIndex];

//   const changeReview = (direction) => {
//     setActiveIndex((current) =>
//       (current + direction + testimonials.length) % testimonials.length
//     );
//   };

//   return (
//     <section className="MFI-testimonials" id="testimonials">
//       <div className="testimonials-container">

//         <motion.div
//           className="testimonials-heading"
//           initial={{ opacity: 0, y: 35 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//         >
//           <span className="section-label">
//             <span className="testimonials-label-line" />
//             CUSTOMER EXPERIENCES
//           </span>

//           <h2 className="section-title">
//             Words That
//             <br />
//             <span>Mean Everything.</span>
//           </h2>

//           <p>
//             Every furnishing project is a journey. Discover what
//             customers share about their experience with MFI.
//           </p>
//         </motion.div>

//         <div className="testimonial-layout">

//           <div className="testimonial-side-note">
//             <Quote size={44} strokeWidth={1} />
//             <span>YOUR SPACE, YOUR STORY.</span>
//           </div>

//           <div className="testimonial-main">

//             <div className="testimonial-top">
//               <span>TESTIMONIAL / {String(activeIndex + 1).padStart(2, "0")}</span>

//               <div className="testimonial-stars" aria-label="Five star decorative rating">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <Star key={star} size={15} fill="currentColor" />
//                 ))}
//               </div>
//             </div>

//             <AnimatePresence mode="wait">
//               <motion.div
//                 className="testimonial-review"
//                 key={activeReview.id}
//                 initial={{ opacity: 0, y: 25 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 transition={{ duration: 0.45 }}
//               >
//                 <p>“{activeReview.review}”</p>

//                 <div className="testimonial-author">
//                   <div className="testimonial-avatar">
//                     {activeReview.name.charAt(0)}
//                   </div>

//                   <div>
//                     <strong>{activeReview.name}</strong>
//                     <span>{activeReview.location}</span>
//                   </div>
//                 </div>
//               </motion.div>
//             </AnimatePresence>

//             <div className="testimonial-bottom">
//               <span>{activeReview.service}</span>

//               <div className="testimonial-controls">
//                 <button
//                   onClick={() => changeReview(-1)}
//                   aria-label="Previous testimonial"
//                 >
//                   <ArrowLeft size={19} />
//                 </button>

//                 <button
//                   onClick={() => changeReview(1)}
//                   aria-label="Next testimonial"
//                 >
//                   <ArrowRight size={19} />
//                 </button>
//               </div>
//             </div>

//             <div className="testimonial-progress">
//               {testimonials.map((item, index) => (
//                 <button
//                   key={item.id}
//                   className={
//                     activeIndex === index
//                       ? "testimonial-progress-item active"
//                       : "testimonial-progress-item"
//                   }
//                   onClick={() => setActiveIndex(index)}
//                   aria-label={`Show testimonial ${index + 1}`}
//                 />
//               ))}
//             </div>

//           </div>
//         </div>

//         <div className="testimonials-footer">
//           <span>MFI / FURNISHING & INTERIORS</span>
//           <span>THANK YOU FOR TRUSTING US WITH YOUR SPACE.</span>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default TestimonialsSection;




import { motion } from "framer-motion";
import { Quote, ArrowUpRight } from "lucide-react";
import "./TestimonialsSection.css";

const ELFIGHT_WIDGET_ID = "a1931402-9b04-49ec-b7cd-2655ae026bae";

function TestimonialsSection() {
  return (
    <section className="MFI-testimonials" id="testimonials">
      <div className="testimonials-container">

        {/* SECTION HEADING */}
        <motion.div
          className="testimonials-heading"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="testimonials-eyebrow">
            <span className="testimonials-label-line" />
            CUSTOMER EXPERIENCES
          </div>

          <div className="testimonials-heading-layout">
            <div>
              <h2>
                Words That
                <br />
                <span>Mean Everything.</span>
              </h2>
            </div>

            <p>
              Every space has a story. Discover the experiences
              of customers who trusted Manthralayam Decors &
              Furnitures to transform their homes.
            </p>
          </div>
        </motion.div>

        {/* GOOGLE REVIEWS */}
        <div className="testimonial-layout">

          <motion.aside
            className="testimonial-side-note"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="testimonial-quote-icon">
              <Quote size={42} strokeWidth={1} />
            </div>

            <span className="testimonial-side-title">
              YOUR SPACE,
              <br />
              YOUR STORY.
            </span>

            <div className="testimonial-side-line" />

            <p>
              Real feedback.
              <br />
              Real experiences.
              <br />
              Real customers.
            </p>
          </motion.aside>

          <motion.div
            className="testimonial-widget-area"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9 }}
          >
            <div className="testimonial-widget-header">
              <div>
                <span className="testimonial-widget-label">
                  GOOGLE CUSTOMER REVIEWS
                </span>

                <h3>What Our Customers Say</h3>
              </div>

              <div className="testimonial-google-mark">
                <span>G</span>
                <small>Google</small>
              </div>
            </div>

            <div className="testimonial-elfsight">
              <div
                className={`elfsight-app-${ELFIGHT_WIDGET_ID}`}
                data-elfsight-app-lazy
              />
            </div>

            <div className="testimonial-widget-footer">
              <span>MANTHRALAYAM DECORS & FURNITURES</span>
              <span>AUTHENTIC CUSTOMER EXPERIENCES</span>
            </div>
          </motion.div>

        </div>

        {/* BOTTOM INFORMATION */}
        <div className="testimonials-bottom">
          <div>
            <span className="testimonials-bottom-number">MFI.</span>
            <span>FURNISHING & INTERIORS</span>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Manthralayam+Decors+%26+Furnitures+Puducherry"
            target="_blank"
            rel="noopener noreferrer"
          >
            EXPLORE OUR GOOGLE PROFILE
            <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default TestimonialsSection;
