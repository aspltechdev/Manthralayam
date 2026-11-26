
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import "./GallerySection.css";
import g1 from "../assets/g1.png";
import g2 from "../assets/g2.png";
import g3 from "../assets/g3.png";
import g4 from "../assets/g4.png";
import g5 from "../assets/g5.png";
import g6 from "../assets/g6.png";

const categories = [
  "ALL",
  "CURTAINS",
  "BLINDS",
  "SOFAS",
  "WALLPAPERS",
  "FLOORING",
];

const galleryItems = [
  {
    id: 1,
    title: "Elegant Living",
    category: "CURTAINS",
    image: g1,
    size: "large",
  },
  {
    id: 2,
    title: "Modern Window Styling",
    category: "BLINDS",
    image: g2,
    size: "small",
  },
  {
    id: 3,
    title: "Comfortable Corners",
    category: "SOFAS",
    image: g3,
    size: "small",
  },
  {
    id: 4,
    title: "Statement Walls",
    category: "WALLPAPERS",
    image: g4,
    size: "medium",
  },
  {
    id: 5,
    title: "Refined Flooring",
    category: "FLOORING",
    image: g5,
    size: "medium",
  },
  {
    id: 6,
    title: "Thoughtful Details",
    category: "CURTAINS",
    image: g6,
    size: "large",
  },
];

function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "ALL"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  const showPrevious = () => {
    if (!selectedImage) return;
    const index = filteredItems.findIndex(
      (item) => item.id === selectedImage.id
    );
    const previous =
      filteredItems[(index - 1 + filteredItems.length) % filteredItems.length];
    setSelectedImage(previous);
  };

  const showNext = () => {
    if (!selectedImage) return;
    const index = filteredItems.findIndex(
      (item) => item.id === selectedImage.id
    );
    const next = filteredItems[(index + 1) % filteredItems.length];
    setSelectedImage(next);
  };

  return (
    <section className="MFI-gallery" id="gallery">
      <div className="gallery-container">

        <motion.div
          className="gallery-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="section-label">
              <span className="gallery-label-line" />
              OUR VISUAL JOURNAL
            </span>

            <h2 className="section-title">
              Spaces That
              <br />
              <span>Speak Beautifully.</span>
            </h2>
          </div>

          <p>
            Explore furnishing inspirations, textures and details
            that can transform the way your interiors feel.
          </p>
        </motion.div>

        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "gallery-filter active"
                  : "gallery-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.button
                layout
                type="button"
                className={`gallery-item gallery-item-${item.size}`}
                key={item.id}
                onClick={() => setSelectedImage(item)}
                initial={{ opacity: 0, y: 35, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-label={`View ${item.title}`}
              >
                <img src={item.image} alt={item.title} loading="lazy" />

                <span className="gallery-item-overlay" />

                <span className="gallery-item-info">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </span>

                <span className="gallery-item-icon">
                  <ArrowUpRight size={21} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="gallery-footer">
          <span>MFI / FURNISHING & INTERIORS</span>
          <span>INSPIRED LIVING · TIMELESS DETAILS</span>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image viewer"
            >
              <X size={25} />
            </button>

            <button
              className="lightbox-nav lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={25} />
            </button>

            <motion.div
              className="lightbox-content"
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.image} alt={selectedImage.title} />
              <div className="lightbox-caption">
                <span>{selectedImage.category}</span>
                <strong>{selectedImage.title}</strong>
              </div>
            </motion.div>

            <button
              className="lightbox-nav lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={25} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default GallerySection;
