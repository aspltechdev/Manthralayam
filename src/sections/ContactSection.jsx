
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";
import "./ContactSection.css";

const initialForm = {
  name: "",
  phone: "",
  service: "",
  message: "",
};

function ContactSection() {
  const [form, setForm] = useState(initialForm);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello MFI Furnishing & Interiors!

I would like to enquire about your services.

Name: ${form.name}
Phone: ${form.phone}
Interested Service: ${form.service}
Message: ${form.message}
    `.trim();

    window.open(
      `https://wa.me/919790426838?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="MFI-contact" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">
            <span className="contact-label-line" />
            LET'S CONNECT
          </span>

          <h2 className="section-title">
            Your Dream Space
            <br />
            <span>Starts Here.</span>
          </h2>

          <p>
            Have a furnishing idea in mind? Tell us about your space.
            Let's discuss the right solutions for your home or workplace.
          </p>
        </motion.div>

        <div className="contact-layout">

          {/* Contact information */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="contact-info-top">
              <span>GET IN TOUCH WITH MFI</span>
              <h3>Let's make your space feel like home.</h3>
              <p>
                Connect with our team to discuss your furnishing
                requirements and explore suitable collections.
              </p>
            </div>

            <div className="contact-detail-list">

              <a href="tel:+919790426838" className="contact-detail">
                <span className="contact-detail-icon">
                  <Phone size={19} />
                </span>
                <span>
                  <small>CALL US</small>
                  <strong>+91 97904 26838</strong>
                </span>
                <ArrowUpRight size={17} />
              </a>

              <div className="contact-detail">
                <span className="contact-detail-icon">
                  <MapPin size={19} />
                </span>
                <span>
                  <small>VISIT OUR SHOWROOM</small>
                  <strong>
                    No.4, 45ft road park opposite ,Valluvar Salai,
                    , Puducherry – 605011
                  </strong>
                </span>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-icon">
                  <Clock size={19} />
                </span>
                <span>
                  <small>BUSINESS HOURS</small>
                  <strong>Contact us for current showroom timings</strong>
                </span>
              </div>

            </div>

            <a
              href="https://wa.me/919790426838"
              target="_blank"
              rel="noreferrer"
              className="contact-whatsapp"
            >
              <MessageCircle size={19} />
              CHAT WITH US ON WHATSAPP
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-info-watermark">MFI</div>
          </motion.div>

          {/* Enquiry form */}

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="contact-form-heading">
              <span>01 — YOUR ENQUIRY</span>
              <h3>Tell us what you're looking for.</h3>
              <p>
                Fill in your details and we'll connect with you through WhatsApp.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">YOUR NAME *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">PHONE NUMBER *</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    pattern="[0-9+\-\s()]{10,16}"
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={updateField}
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-service">
                  WHAT ARE YOU INTERESTED IN? *
                </label>

                <select
                  id="contact-service"
                  name="service"
                  value={form.service}
                  onChange={updateField}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Curtains & Drapes">Curtains & Drapes</option>
                  <option value="Motorized Tracks">Motorized Tracks</option>
                  <option value="Designer Blinds">Designer Blinds</option>
                  <option value="Customized Wallpapers">Customized Wallpapers</option>
                  <option value="Sofa & Seating">Sofa & Seating</option>
                  <option value="Vinyl Flooring">Vinyl Flooring</option>
                  <option value="Wooden Flooring">Wooden Flooring</option>
                  <option value="Mosquito Mesh">Mosquito Mesh</option>
                  <option value="Multiple Services">Multiple Services</option>
                  <option value="Other Requirements">Other Requirements</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">TELL US ABOUT YOUR REQUIREMENTS</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  placeholder="Describe your space, requirements or ideas..."
                  value={form.message}
                  onChange={updateField}
                />
              </div>

              <button type="submit" className="contact-submit">
                SEND ENQUIRY VIA WHATSAPP
                <Send size={17} />
              </button>

              <span className="contact-form-note">
                Your enquiry will open in WhatsApp for you to send.
              </span>
            </form>
          </motion.div>

        </div>

        <div className="contact-map">
          <iframe
            title="MFI Furnishing and Interiors location in Puducherry"
            src="https://www.google.com/maps?q=No.+151,+Thiruvalluvar+Salai,+Kosapalayam,+Puducherry+605013&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="contact-bottom">
          <span>MFI / FURNISHING & INTERIORS</span>
          <span>LET'S CREATE SOMETHING BEAUTIFUL TOGETHER.</span>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;
