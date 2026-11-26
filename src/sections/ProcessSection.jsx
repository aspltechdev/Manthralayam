
import { motion } from "framer-motion";
import {
  MessageCircle,
  Palette,
  Ruler,
  CheckCircle2,
  ArrowUpRight,
  MoveRight,
} from "lucide-react";
import "./ProcessSection.css";

const steps = [
  {
    number: "01",
    title: "Consultation",
    subtitle: "LET'S UNDERSTAND YOUR SPACE",
    description:
      "Tell us about your space, furnishing requirements, preferences and ideas.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Explore & Select",
    subtitle: "FIND YOUR PERFECT STYLE",
    description:
      "Explore available collections, colours, materials and furnishing options.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Measurement & Customisation",
    subtitle: "MADE AROUND YOUR SPACE",
    description:
      "Discuss measurements and customisation requirements for your selected products.",
    icon: Ruler,
  },
  {
    number: "04",
    title: "Final Installation",
    subtitle: "BRING YOUR SPACE TO LIFE",
    description:
      "Complete the furnishing journey with installation support for your selected solutions.",
    icon: CheckCircle2,
  },
];

function ProcessSection() {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello MFI Furnishing & Interiors! I would like to start my furnishing consultation."
    );

    window.open(
      `https://wa.me/919790426838?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="MFI-process" id="process">
      <div className="process-container">

        <motion.div
          className="process-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="section-label">
              <span className="process-label-line" />
              HOW WE WORK
            </span>

            <h2 className="section-title">
              From Your Idea
              <br />
              <span>To Beautiful Living.</span>
            </h2>
          </div>

          <p>
            A simple journey to finding the right furnishing solutions
            for your space. We help you move from initial ideas to
            a beautifully furnished interior.
          </p>
        </motion.div>

        <div className="process-timeline">
          <div className="process-track">
            <motion.div
              className="process-track-progress"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
          </div>

          <div className="process-grid">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  className="process-step"
                  key={step.number}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.16,
                  }}
                >
                  <div className="process-step-top">
                    <span className="process-step-number">
                      {step.number}
                    </span>

                    <div className="process-step-icon">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                  </div>

                  <span className="process-step-subtitle">
                    {step.subtitle}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <div className="process-step-bottom">
                    <span>STEP {step.number}</span>
                    <MoveRight size={18} />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <motion.div
          className="process-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="process-cta-content">
            <span>READY TO TRANSFORM YOUR SPACE?</span>
            <h3>Let's begin with a conversation.</h3>
          </div>

          <button onClick={openWhatsApp}>
            BOOK A CONSULTATION
            <ArrowUpRight size={19} />
          </button>
        </motion.div>

      </div>

      <div className="process-background-text">
        THE MFI EXPERIENCE
      </div>
    </section>
  );
}

export default ProcessSection;
