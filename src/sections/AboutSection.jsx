
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  MoveRight,
  Sparkles,
} from "lucide-react";

import "./AboutSection.css";
import a1 from "../assets/a1.png";
import a2 from "../assets/a2.png";
const highlights = [
  "Customized furnishing solutions",
  "Wide range of premium collections",
  "Designed around your lifestyle",
  "Professional installation support",
];

function AboutSection() {
  return (
    <section className="MFI-about" id="about">

      <div className="MFI-about-container">

        {/* IMAGE COMPOSITION */}
        <motion.div
          className="MFI-about-visual"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >

          <div className="about-main-image">
            <img
              src={a1}
              alt="Elegant furnished living room by MFI"
              loading="lazy"
            />
          </div>

          <div className="about-secondary-image">
            <img
              src={a2}
              alt="Premium curtain detailing"
              loading="lazy"
            />
          </div>

          <div className="about-image-caption">
            <Sparkles size={18} />
            <div>
              <strong>Thoughtfully Curated</strong>
              <span>Beautiful spaces begin with details</span>
            </div>
          </div>

          <div className="about-vertical-label">
            MFI · FURNISHING & INTERIORS
          </div>

        </motion.div>

        {/* ABOUT CONTENT */}
        <motion.div
          className="MFI-about-content"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >

          <div className="about-eyebrow">
            <span />
            GET TO KNOW US
          </div>

          <h2>
            More Than
            <br />
            Furnishing.
            <br />
            <em>A Feeling.</em>
          </h2>

          <p className="about-intro">
            Every home tells a story. At MFI Furnishing & Interiors,
            we help bring that story to life through thoughtfully
            selected furnishings and customized interior solutions.
          </p>

          <p className="about-description">
            From elegant curtains and modern blinds to customized
            sofas, wallpapers and flooring, we bring together
            comfort, functionality and timeless style to create
            spaces that feel truly yours.
          </p>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <motion.div
                className="about-highlight"
                key={item}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.12 }}
              >
                <span className="about-check">
                  <Check size={14} />
                </span>
                {item}
              </motion.div>
            ))}
          </div>

          <a href="#services" className="about-explore-btn">
            DISCOVER WHAT WE DO
            <ArrowUpRight size={18} />
          </a>

          <div className="about-bottom-note">
            <span>MFI</span>
            <span>DESIGNED AROUND YOUR LIFESTYLE</span>
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default AboutSection;
