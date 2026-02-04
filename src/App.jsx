import { Route, Routes } from "react-router-dom";
import Footer from "./components/HomePage/Footer";
import Navbar from "./components/HomePage/Navbar";

import "./App.css";
import About from "./pages/About";
import Careers from "./pages/Careers";
import CaseStudy from "./pages/CaseStudy";
import Clients from "./pages/Clients";
import ContactPage from "./pages/Contact";
import Home from "./pages/Home";
import Service from "./pages/Service";

const App = () => {
  return (
    <div className="app-container">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/case-study" element={<CaseStudy />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
