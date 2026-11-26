
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Menu,
//   X,
//   ArrowUpRight,
//   Phone,
//   ChevronDown,
// } from "lucide-react";

// import "./Header.css";
// import logo from "../../assets/logo.png";

// const navigation = [
//   { name: "Home", href: "#home" },
//   { name: "About", href: "#about" },
//   { name: "Services", href: "#services" },
//   { name: "Collections", href: "#products" },
//   { name: "Our Work", href: "#gallery" },
//   { name: "Contact", href: "#contact" },
// ];

// const WHATSAPP_NUMBER = "919790426838";

// function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 40);
//     };

//     handleScroll();

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   const closeMenu = () => setMenuOpen(false);

//   const handleEnquiry = () => {
//     const message = encodeURIComponent(
//       "Hello MFI Furnishing & Interiors! I would like to know more about your furnishing and interior solutions."
//     );

//     window.open(
//       `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
//       "_blank",
//       "noopener,noreferrer"
//     );
//   };

//   return (
//     <motion.header
//       className={`MFI-header ${scrolled ? "scrolled" : ""}`}
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//     >
//       <div className="MFI-header-container">

//         {/* LOGO */}
//         <a href="#home" className="MFI-logo" onClick={closeMenu}>
//           <img
//             src={logo}
//             alt="MFI Furnishing and Interiors"
//           />
//         </a>

//         {/* DESKTOP NAVIGATION */}
//         <nav className="MFI-navigation">
//           {navigation.map((item, index) => (
//             <motion.a
//               key={item.name}
//               href={item.href}
//               className="MFI-nav-link"
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.08 }}
//             >
//               {item.name}
//               <span className="nav-underline"></span>
//             </motion.a>
//           ))}
//         </nav>

//         {/* HEADER ACTIONS */}
//         <div className="MFI-header-actions">

//           <a
//             href="tel:+919790426838"
//             className="MFI-phone"
//             aria-label="Call MFI"
//           >
//             <Phone size={17} />
//           </a>

//           <button
//             className="MFI-enquiry-btn"
//             onClick={handleEnquiry}
//           >
//             <span>Let's Talk</span>
//             <ArrowUpRight size={17} />
//           </button>

//         </div>

//         {/* MOBILE MENU BUTTON */}
//         <button
//           className="MFI-mobile-toggle"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label={menuOpen ? "Close menu" : "Open menu"}
//           aria-expanded={menuOpen}
//         >
//           {menuOpen ? <X size={25} /> : <Menu size={25} />}
//         </button>

//       </div>

//       {/* MOBILE NAVIGATION */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             className="MFI-mobile-menu"
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.35 }}
//           >
//             <nav>
//               {navigation.map((item, index) => (
//                 <motion.a
//                   key={item.name}
//                   href={item.href}
//                   onClick={closeMenu}
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: index * 0.06 }}
//                 >
//                   <span>0{index + 1}</span>
//                   {item.name}
//                   <ArrowUpRight size={17} />
//                 </motion.a>
//               ))}

//               <button
//                 className="MFI-mobile-enquiry"
//                 onClick={handleEnquiry}
//               >
//                 Get Free Consultation
//                 <ArrowUpRight size={18} />
//               </button>
//             </nav>
//           </motion.div>
//         )}
//       </AnimatePresence>

//     </motion.header>
//   );
// }

// export default Header;


import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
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
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !toggleRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [menuOpen]);

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Lock background scrolling while mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleNavigation = (event, href) => {
    event.preventDefault();
    closeMenu();

    const target = document.querySelector(href);

    if (target) {
      const headerHeight = document.querySelector(".MFI-header")?.offsetHeight || 0;
      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight;

      window.history.pushState(null, "", href);

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleEnquiry = () => {
    const message = encodeURIComponent(
      "Hello MFI Furnishing & Interiors! I would like to know more about your furnishing and interior solutions."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );

    closeMenu();
  };

  return (
    <motion.header
      className={`MFI-header ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="MFI-header-container">

        {/* LOGO */}
        <a
          href="#home"
          className="MFI-logo"
          onClick={(event) => handleNavigation(event, "#home")}
        >
          <img src={logo} alt="MFI Furnishing and Interiors" />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="MFI-navigation" aria-label="Main navigation">
          {navigation.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="MFI-nav-link"
              onClick={(event) => handleNavigation(event, item.href)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              {item.name}
              <span className="nav-underline" />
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

        {/* MOBILE TOGGLE */}
        <button
          ref={toggleRef}
          className={`MFI-mobile-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="MFI-mobile-navigation"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="MFI-mobile-navigation"
            className="MFI-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <nav aria-label="Mobile navigation">
              <div className="MFI-mobile-menu-heading">
                <span>EXPLORE MFI</span>
                <span>MENU / 06</span>
              </div>

              {navigation.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(event) => handleNavigation(event, item.href)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.055 }}
                >
                  <span className="MFI-mobile-number">
                    0{index + 1}
                  </span>

                  <span className="MFI-mobile-link-name">
                    {item.name}
                  </span>

                  <ArrowUpRight size={19} />
                </motion.a>
              ))}

              <button
                className="MFI-mobile-enquiry"
                onClick={handleEnquiry}
              >
                <span>Get Free Consultation</span>
                <ArrowUpRight size={19} />
              </button>

              <div className="MFI-mobile-footer">
                <span>PUDUCHERRY</span>
                <a href="tel:+919790426838">
                  +91 97904 26838
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Header;
