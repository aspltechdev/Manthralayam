
import { motion } from "framer-motion";
import { MessageCircle, ArrowUpRight } from "lucide-react";

import "./WhatsAppButton.css";

const WHATSAPP_NUMBER = "919790426838";

function WhatsAppButton() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello MFI Furnishing & Interiors! I'm interested in your furnishing and interior solutions. Please share more details."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <motion.button
      className="MFI-whatsapp-button"
      onClick={handleWhatsApp}
      aria-label="Chat with MFI on WhatsApp"
      initial={{ opacity: 0, scale: 0.7, y: 25 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: 1,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.06, y: -4 }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="MFI-whatsapp-pulse" />

      <span className="MFI-whatsapp-icon">
        <MessageCircle size={25} strokeWidth={2.2} />
      </span>

      <span className="MFI-whatsapp-label">
        <span>NEED HELP?</span>
        <strong>Let's Chat</strong>
      </span>

      <ArrowUpRight
        className="MFI-whatsapp-arrow"
        size={17}
      />
    </motion.button>
  );
}

export default WhatsAppButton;
