
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  MoveRight,
  Sparkles,
} from "lucide-react";
import "./WhyChooseUs.css";
import w1 from "../assets/w1.png";

const features = [
  {
    number: "01",
    title: "Personalised Solutions",
    description:
      "Furnishing choices selected around your space, preferences and lifestyle.",
  },
  {
    number: "02",
    title: "Wide Range of Collections",
    description:
      "Explore curtains, blinds, wallpapers, sofas and flooring solutions in one place.",
  },
  {
    number: "03",
    title: "Made for Your Space",
    description:
      "Customisation options that help your interiors reflect your individual taste.",
  },
  {
    number: "04",
    title: "Support from Selection to Installation",
    description:
      "Get assistance in choosing suitable furnishing solutions for your requirements.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function WhyChooseUs() {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello MFI Furnishing & Interiors! I would like to discuss furnishing solutions for my space."
    );

    window.open(
      `https://wa.me/919790426838?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="MFI-why" id="why-MFI">
      <div className="why-container">

        <div className="why-visual">
          <motion.div
            className="why-main-image"
            initial={{ opacity: 0, scale: 1.08 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <img
              src={w1}
              alt="Elegant furnished living room interior"
              loading="lazy"
            />
            <div className="why-image-overlay" />
          </motion.div>

          <motion.div
            className="why-image-caption"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="why-caption-icon">
              <Sparkles size={19} />
            </span>
            <div>
              <strong>THE ART OF BETTER LIVING</strong>
              <small>THOUGHTFUL FURNISHING SOLUTIONS</small>
            </div>
          </motion.div>

          <motion.div
            className="why-floating-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <span>MFI</span>
            <p>Designed around your lifestyle.</p>
          </motion.div>

          <div className="why-vertical-text">
            FURNISHING · INTERIORS · LIVING
          </div>
        </div>

        <div className="why-content">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label">
              <span className="why-label-line" />
              THE MFI DIFFERENCE
            </span>

            <h2 className="section-title">
              Your Space.
              <br />
              Your Style.
              <br />
              <span>Our Expertise.</span>
            </h2>

            <p className="why-intro">
              Every space has its own personality. We help you bring
              yours to life with thoughtfully selected furnishing
              solutions, customisation and attention to detail.
            </p>
          </motion.div>

          <div className="why-features">
            {features.map((feature, index) => (
              <motion.div
                className="why-feature"
                key={feature.number}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.12 }}
              >
                <span className="why-feature-number">
                  {feature.number}
                </span>

                <div className="why-feature-text">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

                <span className="why-feature-check">
                  <Check size={16} />
                </span>
              </motion.div>
            ))}
          </div>

          <motion.button
            className="why-cta"
            onClick={openWhatsApp}
            whileHover={{ x: 6 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            LET'S DESIGN YOUR SPACE
            <MoveRight size={19} />
          </motion.button>
        </div>

      </div>

      <div className="why-bottom-decoration">
        <span>MFI</span>
        <span>THOUGHTFUL SPACES. BEAUTIFUL LIVING.</span>
      </div>
    </section>
  );
}

export default WhyChooseUs;
