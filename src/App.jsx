import ContactSection from "./components/ContactSection";
import FinalCTASection from "./components/FinalCTASection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import HowItWorksSection from "./components/HowItWorksSection";
import Navbar from "./components/Navbar";
import PortfolioSection from "./components/PortfolioSection";
import PricingSection from "./components/PricingSection";
import ServicesSection from "./components/ServicesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import WhyChooseSection from "./components/WhyChooseSection";

const App = () => (
  <div className="relative min-h-screen overflow-hidden bg-night">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(circle_at_top,rgba(94,168,255,0.08),transparent_40%)]" />
    <Navbar />
    <main>
      <HeroSection />
      <ServicesSection />
      <WhyChooseSection />
      <PortfolioSection />
      <HowItWorksSection />
      <PricingSection />
      <TestimonialsSection />
      <FinalCTASection />
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default App;
