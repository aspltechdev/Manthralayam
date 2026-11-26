
// // import { motion } from "framer-motion";
// // import {
// //   ArrowUpRight,
// //   ArrowDown,
// //   MoveRight,
// // } from "lucide-react";

// // import "./HeroSection.css";

// // const WHATSAPP_NUMBER = "919790426838";

// // const containerVariants = {
// //   hidden: {},
// //   visible: {
// //     transition: {
// //       staggerChildren: 0.16,
// //       delayChildren: 0.3,
// //     },
// //   },
// // };

// // const revealVariants = {
// //   hidden: {
// //     opacity: 0,
// //     y: 35,
// //   },
// //   visible: {
// //     opacity: 1,
// //     y: 0,
// //     transition: {
// //       duration: 0.85,
// //       ease: [0.22, 1, 0.36, 1],
// //     },
// //   },
// // };

// // function HeroSection() {
// //   const handleConsultation = () => {
// //     const message = encodeURIComponent(
// //       "Hello MFI Furnishing & Interiors! I would like to book a consultation for my home."
// //     );

// //     window.open(
// //       `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
// //       "_blank",
// //       "noopener,noreferrer"
// //     );
// //   };

// //   return (
// //     <section className="MFI-hero" id="home">

// //       {/* BACKGROUND DECORATION */}
// //       <div className="hero-background-shape" />

// //       <div className="MFI-hero-container">

// //         {/* LEFT CONTENT */}
// //         <motion.div
// //           className="MFI-hero-content"
// //           variants={containerVariants}
// //           initial="hidden"
// //           animate="visible"
// //         >

// //           <motion.div
// //             className="MFI-hero-eyebrow"
// //             variants={revealVariants}
// //           >
// //             <span className="hero-eyebrow-line" />
// //             CURATED LIVING · THOUGHTFUL DETAILS
// //           </motion.div>

// //           <motion.h1 variants={revealVariants}>
// //             Make Every
// //             <br />
// //             Corner Feel
// //             <br />
// //             <span>Like Home.</span>
// //           </motion.h1>

// //           <motion.p
// //             className="MFI-hero-description"
// //             variants={revealVariants}
// //           >
// //             Thoughtfully crafted curtains, blinds, wallpapers,
// //             sofas and flooring to bring your spaces to life.
// //             Discover furnishing solutions designed around you.
// //           </motion.p>

// //           <motion.div
// //             className="MFI-hero-actions"
// //             variants={revealVariants}
// //           >
// //             <a href="#products" className="hero-primary-btn">
// //               EXPLORE COLLECTIONS
// //               <ArrowUpRight size={18} />
// //             </a>

// //             <button
// //               className="hero-secondary-btn"
// //               onClick={handleConsultation}
// //             >
// //               BOOK A CONSULTATION
// //               <MoveRight size={19} />
// //             </button>
// //           </motion.div>

// //           <motion.div
// //             className="MFI-hero-bottom-note"
// //             variants={revealVariants}
// //           >
// //             <span className="hero-note-line" />
// //             <span>CUSTOM FURNISHING · MADE FOR YOUR SPACE</span>
// //           </motion.div>

// //         </motion.div>

// //         {/* RIGHT IMAGE */}
// //         <motion.div
// //           className="MFI-hero-visual"
// //           initial={{
// //             opacity: 0,
// //             x: 80,
// //             scale: 0.96,
// //           }}
// //           animate={{
// //             opacity: 1,
// //             x: 0,
// //             scale: 1,
// //           }}
// //           transition={{
// //             duration: 1.3,
// //             delay: 0.25,
// //             ease: [0.22, 1, 0.36, 1],
// //           }}
// //         >

// //           <div className="MFI-hero-image-frame">

// //             <img
// //               src="/images/hero/hero-interior.jpg"
// //               alt="Luxury living room with premium curtains and custom furnishings"
// //               className="MFI-hero-image"
// //             />

// //             <div className="hero-image-overlay" />

// //             {/* IMAGE LABEL */}
// //             <motion.div
// //               className="hero-image-label"
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 1.1, duration: 0.7 }}
// //             >
// //               <span className="hero-label-line" />
// //               <div>
// //                 <strong>DESIGNED AROUND YOU</strong>
// //                 <small>FURNISHING · INTERIORS · LIVING</small>
// //               </div>
// //             </motion.div>

// //             {/* IMAGE INDEX */}
// //             <div className="hero-image-index">
// //               <span>01</span>
// //               <span className="hero-index-divider" />
// //               <span>03</span>
// //             </div>

// //           </div>

// //           {/* FLOATING DECORATIVE ELEMENT */}
// //           <motion.div
// //             className="hero-floating-detail"
// //             animate={{ y: [0, -10, 0] }}
// //             transition={{
// //               duration: 5,
// //               repeat: Infinity,
// //               ease: "easeInOut",
// //             }}
// //           >
// //             <span>01</span>
// //             <div>
// //               <strong>Thoughtful Spaces</strong>
// //               <small>Beautifully furnished living</small>
// //             </div>
// //           </motion.div>

// //         </motion.div>

// //       </div>

// //       {/* SCROLL INDICATOR */}
// //       <motion.a
// //         href="#about"
// //         className="MFI-scroll-indicator"
// //         animate={{ y: [0, 7, 0] }}
// //         transition={{
// //           duration: 1.8,
// //           repeat: Infinity,
// //           ease: "easeInOut",
// //         }}
// //       >
// //         <span>SCROLL TO DISCOVER</span>
// //         <ArrowDown size={16} />
// //       </motion.a>

// //     </section>
// //   );
// // }

// // export default HeroSection;


// import { motion } from "framer-motion";
// import {
//   ArrowUpRight,
//   ArrowDown,
//   MoveRight,
// } from "lucide-react";

// import "./HeroSection.css";
// import h2 from "../assets/h2.png";

// const WHATSAPP_NUMBER = "919790426838";

// const reveal = {
//   hidden: { opacity: 0, y: 35 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.9,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// function HeroSection() {
//   const handleConsultation = () => {
//     const message = encodeURIComponent(
//       "Hello MFI Furnishing & Interiors! I would like to book a consultation for my home."
//     );

//     window.open(
//       `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
//       "_blank",
//       "noopener,noreferrer"
//     );
//   };

//   return (
//     <section className="MFI-hero" id="home">

//       {/* FULL BACKGROUND IMAGE */}
//       <div className="hero-bg-image" />
//       <div className="hero-bg-overlay" />

//       {/* DECORATIVE FRAME */}
//       <div className="hero-frame" />

//       {/* TOP BRAND BAR */}
//       <div className="hero-top-bar">
//         <motion.div
//           className="hero-brand-mark"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <span className="hero-brand-name">MFI.</span>
//           <span>FURNISHING & INTERIORS</span>
//         </motion.div>

//         <motion.div
//           className="hero-top-caption"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.5 }}
//         >
//           CURATED LIVING · THOUGHTFUL DETAILS
//         </motion.div>

//         <a href="#contact" className="hero-top-contact">
//           LET'S TALK <ArrowUpRight size={15} />
//         </a>
//       </div>

//       {/* MAIN HERO CONTENT */}
//       <div className="MFI-hero-container">

//         {/* LEFT CONTENT */}
//         <div className="MFI-hero-content">

//           <motion.div
//             className="hero-eyebrow"
//             variants={reveal}
//             initial="hidden"
//             animate="visible"
//           >
//             <span />
//             THE ART OF BEAUTIFUL LIVING
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 70 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{
//               duration: 1.1,
//               delay: 0.2,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//           >
//             Make Every
//             <br />
//             Space Feel
//             <br />
//             <em>Extraordinary.</em>
//           </motion.h1>

//           <motion.p
//             className="MFI-hero-description"
//             variants={reveal}
//             initial="hidden"
//             animate="visible"
//             transition={{ delay: 0.55 }}
//           >
//             Discover thoughtfully curated curtains, blinds,
//             wallpapers, sofas and flooring that bring elegance,
//             comfort and character to your interiors.
//           </motion.p>

//           <motion.div
//             className="MFI-hero-actions"
//             variants={reveal}
//             initial="hidden"
//             animate="visible"
//             transition={{ delay: 0.75 }}
//           >
//             <a href="#products" className="hero-primary-btn">
//               EXPLORE COLLECTIONS
//               <ArrowUpRight size={18} />
//             </a>

//             <button
//               className="hero-secondary-btn"
//               onClick={handleConsultation}
//             >
//               BOOK A CONSULTATION
//               <MoveRight size={19} />
//             </button>
//           </motion.div>

//           {/* BOTTOM DETAILS */}
//           <motion.div
//             className="hero-bottom-details"
//             variants={reveal}
//             initial="hidden"
//             animate="visible"
//             transition={{ delay: 0.95 }}
//           >
//             <div>
//               <span className="hero-detail-number">01</span>
//               <span>THOUGHTFUL DESIGN</span>
//             </div>

//             <div>
//               <span className="hero-detail-number">02</span>
//               <span>PERSONALISED SOLUTIONS</span>
//             </div>

//             <div>
//               <span className="hero-detail-number">03</span>
//               <span>BEAUTIFUL LIVING</span>
//             </div>
//           </motion.div>

//         </div>

//         {/* RIGHT IMAGE */}
//         <motion.div
//           className="MFI-hero-visual"
//           initial={{
//             opacity: 0,
//             x: 100,
//             scale: 0.94,
//           }}
//           animate={{
//             opacity: 1,
//             x: 0,
//             scale: 1,
//           }}
//           transition={{
//             duration: 1.3,
//             delay: 0.35,
//             ease: [0.22, 1, 0.36, 1],
//           }}
//         >

//           <div className="hero-image-outline" />

//           <div className="MFI-hero-image-frame">
//             <img
//               src={h2}
//               alt="Luxury living room with elegant curtains and premium furnishings"
//               className="MFI-hero-image"
//             />

//             <div className="hero-image-overlay" />

//             <div className="hero-image-label">
//               <span />
//               <div>
//                 <strong>DESIGNED AROUND YOU</strong>
//                 <small>INTERIORS · FURNISHING · LIVING</small>
//               </div>
//             </div>

//             <div className="hero-image-index">
//               <span>01</span>
//               <span />
//               <span>03</span>
//             </div>
//           </div>

//           {/* FLOATING CARD */}
//           <motion.div
//             className="hero-floating-detail"
//             animate={{ y: [0, -10, 0] }}
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <span>MFI</span>
//             <div>
//               <strong>Thoughtful Spaces</strong>
//               <small>Beautifully furnished living</small>
//             </div>
//           </motion.div>

//         </motion.div>
//       </div>

//       {/* LEFT VERTICAL TEXT */}
//       <div className="hero-vertical-label">
//         PUDUCHERRY · INDIA
//       </div>

//       {/* RIGHT VERTICAL TEXT */}
//       <div className="hero-vertical-right">
//         FURNISHING YOUR WORLD
//       </div>

//       {/* BOTTOM SCROLL */}
//       <motion.a
//         href="#about"
//         className="MFI-scroll-indicator"
//         animate={{ y: [0, 8, 0] }}
//         transition={{
//           duration: 1.8,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       >
//         <span>SCROLL TO DISCOVER</span>
//         <ArrowDown size={16} />
//       </motion.a>

//       <div className="hero-background-index">
//         01 <span /> 03
//       </div>

//     </section>
//   );
// }

// export default HeroSection;



import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  MoveRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import h1 from "../assets/h1.png";
import h2 from "../assets/h2.png";
import h3 from "../assets/h3.png";
import h4 from "../assets/h4.png";

import "./HeroSection.css";

const WHATSAPP_NUMBER = "919790426838";

const slides = [
  {
    eyebrow: "THE ART OF BEAUTIFUL LIVING",
    title: <>Make Every<br />Space Feel<br /><em>Extraordinary.</em></>,
    description:
      "Discover thoughtfully curated curtains, blinds, wallpapers, sofas and flooring that bring elegance, comfort and character to your interiors.",
    background: h1,
    image: h2,
    label: "DESIGNED AROUND YOU",
    subLabel: "INTERIORS · FURNISHING · LIVING",
    number: "01",
    floatingTitle: "Thoughtful Spaces",
    floatingText: "Beautifully furnished living",
  },
  {
    eyebrow: "ELEGANCE IN EVERY DETAIL",
    title: <>Dress Your<br />Windows With<br /><em>Elegance.</em></>,
    description:
      "Transform your windows with beautifully tailored curtains, motorised tracks and designer blinds crafted for your lifestyle.",
    background:h3,
    image: h3,
    label: "WINDOWS REIMAGINED",
    subLabel: "CURTAINS · BLINDS · DRAPES",
    number: "02",
    floatingTitle: "Beautiful Windows",
    floatingText: "Details that make a difference",
  },
  {
    eyebrow: "DESIGNED FOR YOUR LIFESTYLE",
    title: <>Create Your<br />Own Kind Of<br /><em>Comfort.</em></>,
    description:
      "From luxurious sofas and statement wallpapers to premium flooring, discover the finishing touches that make a house yours.",
    background: h4,
    image: h4,
    label: "COMFORT MEETS STYLE",
    subLabel: "SOFAS · WALLPAPERS · FLOORING",
    number: "03",
    floatingTitle: "Personalised Living",
    floatingText: "Made to feel like home",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [curtainKey, setCurtainKey] = useState(0);

  const currentSlide = slides[activeSlide];

  const changeSlide = (index) => {
    const nextIndex = (index + slides.length) % slides.length;

    if (nextIndex === activeSlide) return;

    setActiveSlide(nextIndex);
    setCurtainKey((prev) => prev + 1);
  };

  const nextSlide = () => {
    changeSlide((activeSlide + 1) % slides.length);
  };

  const previousSlide = () => {
    changeSlide((activeSlide - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
      setCurtainKey((prev) => prev + 1);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const handleConsultation = () => {
    const message = encodeURIComponent(
      "Hello MFI Furnishing & Interiors! I would like to book a consultation for my home."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="MFI-hero" id="home">

      {/* BACKGROUND SLIDES */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`background-${activeSlide}`}
          className="hero-bg-image"
          style={{
            backgroundImage: `url("${currentSlide.background}")`,
          }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1.04 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="hero-bg-overlay" />
      <div className="hero-frame" />

      {/* CURTAIN OPENING TRANSITION */}
      <div className="hero-curtain-transition" key={curtainKey}>
        <motion.div
          className="hero-curtain hero-curtain-left"
          initial={{ x: "0%" }}
          animate={{ x: "-101%" }}
          transition={{
            duration: 1.15,
            ease: [0.76, 0, 0.24, 1],
          }}
        />
        <motion.div
          className="hero-curtain hero-curtain-right"
          initial={{ x: "0%" }}
          animate={{ x: "101%" }}
          transition={{
            duration: 1.15,
            ease: [0.76, 0, 0.24, 1],
          }}
        />
      </div>

      {/* TOP BRAND BAR */}
      <div className="hero-top-bar">
        <motion.div
          className="hero-brand-mark"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* <span className="hero-brand-name">MFI.</span>
          <span>FURNISHING & INTERIORS</span> */}
        </motion.div>

        {/* <div className="hero-top-caption">
          CURATED LIVING · THOUGHTFUL DETAILS
        </div> */}

        <a href="#contact" className="hero-top-contact">
          LET'S TALK <ArrowUpRight size={15} />
        </a>
      </div>

      {/* MAIN CONTENT */}
      <div className="MFI-hero-container">

        {/* LEFT CONTENT */}
        <div className="MFI-hero-content">

          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${activeSlide}`}
              className="hero-slide-content"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -25, transition: { duration: 0.3 } }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.13,
                    delayChildren: 0.35,
                  },
                },
              }}
            >
              <motion.div className="hero-eyebrow" variants={reveal}>
                <span />
                {currentSlide.eyebrow}
              </motion.div>

              <motion.h1 variants={reveal}>
                {currentSlide.title}
              </motion.h1>

              <motion.p
                className="MFI-hero-description"
                variants={reveal}
              >
                {currentSlide.description}
              </motion.p>

              <motion.div
                className="MFI-hero-actions"
                variants={reveal}
              >
                <a href="#products" className="hero-primary-btn">
                  EXPLORE COLLECTIONS
                  <ArrowUpRight size={18} />
                </a>

                <button
                  className="hero-secondary-btn"
                  onClick={handleConsultation}
                >
                  BOOK A CONSULTATION
                  <MoveRight size={19} />
                </button>
              </motion.div>

              <motion.div
                className="hero-bottom-details"
                variants={reveal}
              >
                <div>
                  <span className="hero-detail-number">01</span>
                  <span>THOUGHTFUL DESIGN</span>
                </div>
                <div>
                  <span className="hero-detail-number">02</span>
                  <span>PERSONALISED SOLUTIONS</span>
                </div>
                <div>
                  <span className="hero-detail-number">03</span>
                  <span>BEAUTIFUL LIVING</span>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* RIGHT IMAGE CARD */}
        <motion.div
          className="MFI-hero-visual"
          initial={{ opacity: 0, x: 100, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 1.2,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="hero-image-outline" />

          <div className="MFI-hero-image-frame">

            <AnimatePresence mode="wait">
              <motion.img
                key={`card-${activeSlide}`}
                src={currentSlide.image}
                alt={currentSlide.label}
                className="MFI-hero-image"
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
            </AnimatePresence>

            <div className="hero-image-overlay" />

            <AnimatePresence mode="wait">
              <motion.div
                key={`label-${activeSlide}`}
                className="hero-image-label"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.6, delay: 0.35 }}
              >
                <span className="hero-label-line" />
                <div>
                  <strong>{currentSlide.label}</strong>
                  <small>{currentSlide.subLabel}</small>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="hero-image-index">
              <span>{currentSlide.number}</span>
              <span />
              <span>03</span>
            </div>
          </div>

          {/* FLOATING DETAIL */}
          <motion.div
            className="hero-floating-detail"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span>MFI</span>
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`floating-${activeSlide}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <strong>{currentSlide.floatingTitle}</strong>
                  <small>{currentSlide.floatingText}</small>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* VERTICAL LABELS */}
      <div className="hero-vertical-label">
        PUDUCHERRY · INDIA
      </div>

      <div className="hero-vertical-right">
        FURNISHING YOUR WORLD
      </div>

      {/* SLIDE CONTROLS */}
      <div className="hero-slider-controls">
        <button
          className="hero-slider-arrow"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={17} />
        </button>

        <div className="hero-slider-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.number}
              className={`hero-slider-dot ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => changeSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            >
              <span>{slide.number}</span>
              {activeSlide === index && (
                <motion.span
                  className="hero-dot-progress"
                  key={`progress-${activeSlide}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 6, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>

        <button
          className="hero-slider-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={17} />
        </button>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.a
        href="#about"
        className="MFI-scroll-indicator"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span>SCROLL TO DISCOVER</span>
        <ArrowDown size={16} />
      </motion.a>

      {/* <div className="hero-background-index">
        {currentSlide.number} <span /> 03
      </div> */}

    </section>
  );
}

export default HeroSection;
