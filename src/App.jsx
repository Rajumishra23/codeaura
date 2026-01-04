import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CodePlayground from "./components/CodePlayground";
import Templates from "./components/Templates";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import ScrollToTop from "./components/ScrollToTop";
import WhyChooseCodeAura from "./components/WhyChooseCodeaura";

// Pages 
import Pricing from "./pages/Pricing";
import Showcase from "./pages/showcase";
import ContactPage from "./pages/ContactPage";
import TemplatesPage from "./pages/TemplatesPage";
import Login from "./pages/Login";
import { Code } from "lucide-react";


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
        <Navbar />

        {/* Scroll to top button globally */}
        <ScrollToTop />
 
        <Routes>
          {/* Home route (single page sections) */}
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <hr></hr>
                <CodePlayground />
                <WhyChooseCodeAura />
                <Templates />
                <Testimonials />
                <Contact />
                <Footer />
              </>
            }
          />

          {/* Separate pages */}
          
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/showcase" element={<Showcase />} />
          <Route path="/Templates" element={<TemplatesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<Login />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;
