import { Routes, Route } from "react-router-dom";
import Navbar from "./components/HomePage/Navbar";
import Footer from "./components/HomePage/Footer";

import Home from "./pages/Home";
import Service from "./pages/Service";
import About from "./pages/About";
import "./App.css";
import ContactPage from "./pages/Contact";

const App = () => {
  return (
    <div className="app-container">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        {/* <Route path="/clients" element={<Clients/>} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/case-study" element={<CaseStudy />} /> */}
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
