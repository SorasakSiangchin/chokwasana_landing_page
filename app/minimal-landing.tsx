import ContactSection from "./_components/landing/ContactSection";
import HeroSection from "./_components/landing/HeroSection";
import InteractiveLandingSections from "./_components/landing/InteractiveLandingSections";
import LocationSection from "./_components/landing/LocationSection";
import ScrollReveal from "./_components/landing/ScrollReveal";

export default function MinimalLanding() {
  return (
    <>
      <HeroSection />
      <InteractiveLandingSections />
      
      {/* #region Google Maps */}
      <LocationSection />
      {/* #endregion */}

      <ContactSection />{/* มันคือ Footer */}
      <ScrollReveal />
    </>
  );
}
