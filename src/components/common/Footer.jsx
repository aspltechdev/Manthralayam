
import "./Footer.css";
import logo from "../../assets/logo.png";

const services = [
  "Curtains & Drapes",
  "Motorized Tracks",
  "Designer Blinds",
  "Customized Wallpapers",
  "Sofa & Seating",
  "Vinyl & Wooden Flooring",
  "Mosquito Mesh",
];

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Collections", href: "#products" },
  { label: "Our Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="MFI-footer">

      {/* Main Footer */}
      <div className="footer-main">

        {/* Brand Information */}
        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            <img
              src={logo}
              alt="MFI Furnishing & Interiors"
            />
          </a>

          <p>
            Thoughtfully selected furnishing solutions that bring
            comfort, character and beauty to your everyday spaces.
            Discover a better way to experience your interiors.
          </p>

          <a
            href="https://wa.me/919790426838"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            LET'S DISCUSS YOUR SPACE
            <span>↗</span>
          </a>

          {/* Social Links */}
          <div className="footer-socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              IG
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              FB
            </a>
          </div>

        </div>

        {/* Navigation */}
        <div className="footer-column">
          <h3>EXPLORE</h3>

          <ul>
            {navigation.map((item) => (
              <li key={item.label}>
                <a href={item.href}>
                  {item.label}
                  <span>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h3>OUR COLLECTIONS</h3>

          <ul>
            {services.map((service) => (
              <li key={service}>
                <a href="#services">
                  {service}
                  <span>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div className="footer-column footer-contact">
          <h3>GET IN TOUCH</h3>

          <a
            href="tel:+919790426838"
            className="footer-contact-item"
          >
            <span className="footer-contact-icon">☎</span>
            <span>+91 97904 26838</span>
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=No.+151+Thiruvalluvar+Salai+Kosapalayam+Puducherry+605013"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-item"
          >
            <span className="footer-contact-icon">⌖</span>
            <span>
              No.4, 45ft road park opposite ,Valluvar Salai,
                    , Puducherry – 605011
            </span>
          </a>

          <a
            href="https://wa.me/919790426838"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contact-item"
          >
            <span className="footer-contact-icon">✉</span>
            <span>Connect with us on WhatsApp</span>
          </a>

        </div>

      </div>

      {/* Large CTA */}
      <div className="footer-cta">

        <div>
          <span>YOUR SPACE DESERVES SOMETHING BEAUTIFUL.</span>
          <h2>Let's create something meaningful.</h2>
        </div>

        <a href="#contact">
          START YOUR PROJECT
          <span>↗</span>
        </a>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">

        <p>
          © {currentYear} MFI Furnishing & Interiors.
          All rights reserved.
        </p>

        <a href="#home" className="footer-back-top">
          BACK TO TOP
          <span>↑</span>
        </a>

        <span className="footer-credit">
          DESIGNED WITH PURPOSE.
        </span>

      </div>

    </footer>
  );
}

export default Footer;
