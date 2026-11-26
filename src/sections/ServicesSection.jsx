
import { motion } from "framer-motion";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import "./ServicesSection.css";
import s1 from "../assets/s1.png";
import s2 from "../assets/s2.png";
import s3 from "../assets/s3.png";
import s4 from "../assets/s4.png";
import s5 from "../assets/s5.png";
import s6 from "../assets/s6.png";

const services = [
  {
    number: "01",
    category: "WINDOW FURNISHING",
    title: "Curtains & Drapes",
    description:
      "Beautifully selected curtains and motorized tracks that bring elegance, privacy and comfort to your spaces.",
    image: s1,
    tags: ["Custom Curtains", "Motorized Tracks"],
  },
  {
    number: "02",
    category: "LIGHT & PRIVACY",
    title: "Designer Blinds",
    description:
      "Explore stylish window solutions designed to balance natural light, privacy and modern aesthetics.",
    image: s2,
    tags: ["Zebra", "Roller", "Vertical", "Venetian"],
  },
  {
    number: "03",
    category: "WALL DESIGN",
    title: "Custom Wallpapers",
    description:
      "Transform ordinary walls into expressive spaces with customized wallpaper designs.",
    image:s3,
    tags: ["Custom Designs", "Wall Finishes"],
  },
  {
    number: "04",
    category: "COMFORT & CRAFT",
    title: "Sofa & Seating",
    description:
      "Discover sofa solutions and customized corner sofas created to complement your living space.",
    image: s4,
    tags: ["Sofa Manufacturing", "Corner Sofas"],
  },
  {
    number: "05",
    category: "FLOORING COLLECTION",
    title: "Premium Flooring",
    description:
      "Give your interiors a refined foundation with versatile vinyl and wooden flooring options.",
    image: s5,
    tags: ["Vinyl Flooring", "Wooden Flooring"],
  },
  {
    number: "06",
    category: "SMART PROTECTION",
    title: "Mosquito Mesh",
    description:
      "Practical mosquito mesh solutions designed to help keep your interiors comfortable.",
    image: s6,
    tags: ["Window Mesh", "Custom Fit"],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 55 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function ServicesSection() {
  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello MFI Furnishing & Interiors! I would like to know more about your furnishing services."
    );
    window.open(
      `https://wa.me/919790426838?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="MFI-services section-padding" id="services">
      <div className="services-container">

        <motion.div
          className="services-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
        >
          <div className="services-heading-left">
            <span className="section-label">
              <span className="services-label-line" />
              WHAT WE OFFER
            </span>

            <h2 className="section-title">
              Everything Your
              <br />
              <span>Space Deserves.</span>
            </h2>
          </div>

          <div className="services-heading-right">
            <p className="section-description">
              From elegant window treatments to beautifully finished
              interiors, explore furnishing solutions that bring your
              vision and lifestyle together.
            </p>

            <button
              className="services-text-link"
              onClick={openWhatsApp}
            >
              DISCUSS YOUR REQUIREMENTS
              <ArrowUpRight size={18} />
            </button>
          </div>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              className={`service-card service-card-${index + 1}`}
              key={service.number}
              initial={{ opacity: 0, y: 65 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.85,
                delay: (index % 3) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="service-image-wrap">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-image"
                  loading="lazy"
                />

                <div className="service-image-overlay" />

                <span className="service-number">
                  {service.number}
                </span>

                <button
                  className="service-arrow"
                  aria-label={`Enquire about ${service.title}`}
                  onClick={openWhatsApp}
                >
                  <MoveUpRight size={21} />
                </button>
              </div>

              <div className="service-card-content">
                <span className="service-category">
                  {service.category}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="services-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="services-bottom-line" />
          <p>
            HAVE A UNIQUE IDEA FOR YOUR SPACE?
            <span> LET'S BRING IT TO LIFE.</span>
          </p>
          <button onClick={openWhatsApp}>
            START A CONVERSATION
            <ArrowUpRight size={17} />
          </button>
        </motion.div>

      </div>
    </section>
  );
}

export default ServicesSection;
