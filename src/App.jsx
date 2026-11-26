
// import { useEffect } from "react";
// import Header from "./components/common/Header";
// import HeroSection from "./sections/HeroSection";
// import AboutSection from "./sections/AboutSection";
// import ServicesSection from "./sections/ServicesSection";
// import ProductsSection from "./sections/ProductsSection";
// import WhyChooseUs from "./sections/WhyChooseUs";
// import GallerySection from "./sections/GallerySection";
// import ProcessSection from "./sections/ProcessSection";
// import TestimonialsSection from "./sections/TestimonialsSection";
// import ContactSection from "./sections/ContactSection";
// import Footer from "./components/common/Footer";

// // import Header from "./components/common/Header";
// // import Footer from "./components/common/Footer";
// // import WhatsAppButton from "./components/common/WhatsAppButton";

// // import HeroSection from "./sections/HeroSection";
// // import AboutSection from "./sections/AboutSection";
// // import ServicesSection from "./sections/ServicesSection";
// // import ProductsSection from "./sections/ProductsSection";
// // import WhyChooseUs from "./sections/WhyChooseUs";
// // import GallerySection from "./sections/GallerySection";
// // import ProcessSection from "./sections/ProcessSection";
// // import TestimonialsSection from "./sections/TestimonialsSection";
// // import ContactSection from "./sections/ContactSection";

// function App() {
//   useEffect(() => {
//     document.title = "MFI | Furnishing & Interiors";
//   }, []);

//   return (
//     <>
//       <Header/>

//       <main>
//         <HeroSection/>
//         <AboutSection/>
//         <ServicesSection/>
//         <ProductsSection/>
//         <WhyChooseUs/>
//         <GallerySection/>
//         <ProcessSection/>
//         <TestimonialsSection/>
//         <ContactSection/>
//         {/* <HeroSection />
//         <AboutSection />
//         <ServicesSection />
//         <ProductsSection />
//         <WhyChooseUs />
//         <GallerySection />
//         <ProcessSection />
//         <TestimonialsSection />
//         <ContactSection /> */}
//       </main>

 
// <Footer/>
      
//     </>
//   );
// }

// export default App;

import { useEffect } from "react";
import { motion } from "framer-motion";

import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import WhatsAppButton from "./components/common/WhatsAppButton"


import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import ServicesSection from "./sections/ServicesSection";
import ProductsSection from "./sections/ProductsSection";
import WhyChooseUs from "./sections/WhyChooseUs";
import GallerySection from "./sections/GallerySection";
import ProcessSection from "./sections/ProcessSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import ContactSection from "./sections/ContactSection";

function App() {
  useEffect(() => {
    document.title = "MFI | Furnishing & Interiors";

    document.documentElement.style.scrollBehavior = "smooth";

    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <>
      {/* WEBSITE HEADER */}
      <Header />

      {/* MAIN WEBSITE CONTENT */}
      <main>
        <HeroSection />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
        >
          <AboutSection />

          <ServicesSection />

          <ProductsSection />

          <WhyChooseUs />

          <GallerySection />

          <ProcessSection />

          <TestimonialsSection />

          <ContactSection />
        </motion.div>
      </main>

      {/* WEBSITE FOOTER */}
      <Footer />

      {/* FLOATING WHATSAPP */}
      <WhatsAppButton />
    </>
  );
}

export default App;
