import Navbar from "./components/core/Navbar";
import Hero3D from "./components/sections/Hero3D";
import Projects from "./components/sections/Projects";
import Dashboard from "./components/sections/Dashboard";
import SaaS from "./components/sections/SaaS";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import Footer from "./components/core/Footer";
import ParticlesBg from "./components/system/ParticlesBg";
import CursorGlow from "./components/system/CursorGlow";
import Chatbot from "./components/system/Chatbot";
import SEO from "./SEO";
import  "./components/core/Navbar.css";
import "./components/core/Footer.css";
function App() {
  return (
    <div className="bg-[#0C4A60] text-[#E1DDDB] selection:bg-[#EF6C33] selection:text-white">
      <SEO />
      <ParticlesBg />
      <CursorGlow />
      <Navbar />
      <Hero3D />
      <Projects />
      <Dashboard />
      <SaaS />
      <Experience />
      <Contact />
      <Chatbot />
      <Footer />
    </div>
  );
}

export default App;