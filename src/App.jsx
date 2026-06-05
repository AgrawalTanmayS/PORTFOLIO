import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Strengths from "./components/Strengths";
import Background from "./components/Background";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

function App() {
  return (
    <div className="bg-[#050816] text-white">
      <Background />
      <Navbar />
      <Hero />
      <About />
      <Strengths />
      <Skills />
      <Projects />
      <Certifications />
      <Education />
      <Contact />
      <Footer />
      <ScrollTop />
    </div>
  );
}

export default App;