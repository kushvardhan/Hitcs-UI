import Navbar from "../components/HomePage/Navbar";
import Hero from "../components/HomePage/Hero";
import WhoWeAre from "../components/HomePage/WhoWeAre";
import Services from "../components/HomePage/Services";
import WhyChooseUs from "../components/HomePage/WhyChooseUs";
import ContactSection from "../components/HomePage/ContactSection";
import Footer from "../components/HomePage/Footer";
import ClientShowcase from "../components/HomePage/ClientShowcase";

const Home = () => {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <ClientShowcase />
      <Services />
      <WhyChooseUs />
      <ContactSection />
    </>
  );
};

export default Home;
