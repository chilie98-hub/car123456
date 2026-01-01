import TopBar from "../components/header/TopBar";
import Navbar from "../components/header/Navbar";
import Hero from "../components/hero/Hero";
import TrustStrip from "../components/TrustStrip";
import CarsSection from "../components/CarsSection";
import WhyUsSection from "../components/WhyUsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Carousel from "../components/hero/Carousel";
import Benefits from "../components/hero/Benefits";
import StatsHighlights from "../components/hero/StatsHighlights";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />

      {/* HERO SLIDER */}
            <Hero />

      <Carousel />
      {/* FLOATING SEARCH */}
      <StatsHighlights></StatsHighlights>

      <TrustStrip />    
        <Benefits></Benefits>

      <CarsSection />
      <WhyUsSection />
      <ContactSection />
      <Footer />
    </>
  );
}


