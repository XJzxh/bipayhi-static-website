import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import RegulatoryFootprint from "@/components/RegulatoryFootprint";
import Services from "@/components/Services";
import Technology from "@/components/Technology";
import OperationalGovernance from "@/components/OperationalGovernance";
import PartnerEcosystem from "@/components/PartnerEcosystem";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <RegulatoryFootprint />
        <Services />
        <Technology />
        <OperationalGovernance />
        <WhyUs />
        <PartnerEcosystem />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
