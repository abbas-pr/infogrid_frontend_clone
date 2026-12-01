import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import StatsBar from "./components/StatsBar.jsx";
import IntroSection from "./components/IntroSection.jsx";
import CaseStudies from "./components/CaseStudies.jsx";
import Capabilities from "./components/Capabilities.jsx";
import SelectedWork from "./components/SelectedWork.jsx";
import Principles from "./components/Principles.jsx";
import TeamValues from "./components/TeamValues.jsx";
import Testimonials from "./components/Testimonials.jsx";
import ContactCTA from "./components/ContactCTA.jsx";
import Footer from "./components/Footer.jsx";
import FloatingContactButtons from "./components/FloatingContactButtons.jsx";
import Casebar from "./components/Casebar.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <IntroSection />
        <Casebar />
        <CaseStudies />
        <Capabilities />
        <SelectedWork />
        <Principles />
        <TeamValues />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingContactButtons />
    </>
  );
}
