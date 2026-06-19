import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";

function App() {
  return (
    <>
      <div className="background-animation"></div>
      <div className="particles">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
</div>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
    
  );
}

export default App;