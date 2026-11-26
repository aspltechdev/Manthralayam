
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  ChevronDown,
} from "lucide-react";

import "./Header.css";
import logo from "../../assets/logo.png";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Collections", href: "#products" },
  { name: "Our Work", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const WHATSAPP_NUMBER = "919790426838";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleEnquiry = () => {
    const message = encodeURIComponent(
      "Hello MFI Furnishing & Interiors! I would like to know more about your furnishing and interior solutions."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <motion.header
      className={`MFI-header ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="MFI-header-container">

        {/* LOGO */}
        <a href="#home" className="MFI-logo" onClick={closeMenu}>
          <img
            src={logo}
            alt="MFI Furnishing and Interiors"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="MFI-navigation">
          {navigation.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="MFI-nav-link"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              {item.name}
              <span className="nav-underline"></span>
            </motion.a>
          ))}
        </nav>

        {/* HEADER ACTIONS */}
        <div className="MFI-header-actions">

          <a
            href="tel:+919790426838"
            className="MFI-phone"
            aria-label="Call MFI"
          >
            <Phone size={17} />
          </a>

          <button
            className="MFI-enquiry-btn"
            onClick={handleEnquiry}
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={17} />
          </button>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="MFI-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="MFI-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav>
              {navigation.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <span>0{index + 1}</span>
                  {item.name}
                  <ArrowUpRight size={17} />
                </motion.a>
              ))}

              <button
                className="MFI-mobile-enquiry"
                onClick={handleEnquiry}
              >
                Get Free Consultation
                <ArrowUpRight size={18} />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.header>
  );
}

export default Header;
