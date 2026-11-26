
import { useEffect } from "react";
import Header from "./components/common/Header";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import ServicesSection from "./sections/ServicesSection";
import ProductsSection from "./sections/ProductsSection";
import WhyChooseUs from "./sections/WhyChooseUs";
import GallerySection from "./sections/GallerySection";
import ProcessSection from "./sections/ProcessSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import ContactSection from "./sections/ContactSection";
import Footer from "./components/common/Footer";

// import Header from "./components/common/Header";
// import Footer from "./components/common/Footer";
// import WhatsAppButton from "./components/common/WhatsAppButton";

// import HeroSection from "./sections/HeroSection";
// import AboutSection from "./sections/AboutSection";
// import ServicesSection from "./sections/ServicesSection";
// import ProductsSection from "./sections/ProductsSection";
// import WhyChooseUs from "./sections/WhyChooseUs";
// import GallerySection from "./sections/GallerySection";
// import ProcessSection from "./sections/ProcessSection";
// import TestimonialsSection from "./sections/TestimonialsSection";
// import ContactSection from "./sections/ContactSection";

function App() {
  useEffect(() => {
    document.title = "MFI | Furnishing & Interiors";
  }, []);

  return (
    <>
      <Header/>

      <main>
        <HeroSection/>
        <AboutSection/>
        <ServicesSection/>
        <ProductsSection/>
        <WhyChooseUs/>
        <GallerySection/>
        <ProcessSection/>
        <TestimonialsSection/>
        <ContactSection/>
        {/* <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProductsSection />
        <WhyChooseUs />
        <GallerySection />
        <ProcessSection />
        <TestimonialsSection />
        <ContactSection /> */}
      </main>

 
<Footer/>
      
    </>
  );
}

export default App;
