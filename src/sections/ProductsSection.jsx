
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import "./ProductsSection.css";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
import p4 from "../assets/p4.png";
import p5 from "../assets/p5.png";
import p6 from "../assets/p6.png";
const products = [
  {
    number: "01",
    category: "WINDOW COLLECTION",
    title: "Curtain Collections",
    description: "Textures, tones and designs that set the mood of your space.",
    image: p1,
    count: "01 / 06",
  },
  {
    number: "02",
    category: "MODERN WINDOW SOLUTIONS",
    title: "Designer Blinds",
    description: "A perfect balance of natural light, privacy and style.",
    image: p2,
    count: "02 / 06",
  },
  {
    number: "03",
    category: "WALL COLLECTION",
    title: "Wallpaper Designs",
    description: "Give your walls a character of their own.",
    image: p3,
    count: "03 / 06",
  },
  {
    number: "04",
    category: "LIVING COLLECTION",
    title: "Custom Sofas",
    description: "Seating solutions made to complement your interiors.",
    image: p4,
    count: "04 / 06",
  },
  {
    number: "05",
    category: "FLOOR COLLECTION",
    title: "Flooring Solutions",
    description: "Refined flooring choices for beautiful interiors.",
    image: p5,
    count: "05 / 06",
  },
  {
    number: "06",
    category: "HOME COMFORT",
    title: "Mosquito Mesh",
    description: "Practical protection designed for everyday comfort.",
    image: p6,
    count: "06 / 06",
  },
];

function ProductsSection() {
  const sliderRef = useRef(null);

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * sliderRef.current.clientWidth * 0.72,
      behavior: "smooth",
    });
  };

  const enquire = (product) => {
    const message = encodeURIComponent(
      `Hello MFI Furnishing & Interiors! I am interested in your ${product} collection. Please share more details.`
    );

    window.open(
      `https://wa.me/919790426838?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="MFI-products" id="products">
      <div className="products-container">

        <motion.div
          className="products-top"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="section-label">
              <span className="products-label-line" />
              EXPLORE OUR COLLECTIONS
            </span>

            <h2 className="section-title">
              Details That Make
              <br />
              <span>A Difference.</span>
            </h2>
          </div>

          <div className="products-top-right">
            <p>
              Discover furnishing collections thoughtfully selected
              to add character, comfort and personality to your interiors.
            </p>

            <div className="products-controls">
              <button
                onClick={() => scrollSlider(-1)}
                aria-label="Previous collections"
              >
                <ArrowLeft size={19} />
              </button>

              <button
                onClick={() => scrollSlider(1)}
                aria-label="Next collections"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </motion.div>

        <div className="products-slider" ref={sliderRef}>
          {products.map((product, index) => (
            <motion.article
              className="product-slide"
              key={product.number}
              initial={{ opacity: 0, y: 55 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.75,
                delay: (index % 3) * 0.1,
              }}
            >
              <div className="product-slide-image">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                />

                <div className="product-image-shade" />

                <span className="product-index">
                  {product.number}
                </span>

                <span className="product-count">
                  {product.count}
                </span>

                <button
                  className="product-discover"
                  onClick={() => enquire(product.title)}
                  aria-label={`Enquire about ${product.title}`}
                >
                  <ArrowUpRight size={22} />
                </button>
              </div>

              <div className="product-slide-content">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.title}</h3>

                <p>{product.description}</p>

                <button
                  className="product-enquire"
                  onClick={() => enquire(product.title)}
                >
                  ENQUIRE NOW
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="products-bottom">
          <span>MFI — FURNISHING & INTERIORS</span>
          <span>THOUGHTFULLY CURATED FOR YOUR SPACE</span>
        </div>

      </div>
    </section>
  );
}

export default ProductsSection;
