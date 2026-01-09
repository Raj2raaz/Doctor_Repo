import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Consultation from "./components/Consultation";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhyChoose from "./components/Whychoose";
import Founder from "./components/Founder";

import './App.css'
import ReachOut from "./components/Reachout";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChoose/>
      {/* <Consultation /> */}
      <Founder/>
      <Testimonials />
      <ReachOut/>
      {/* <Contact /> */}
      <Footer />
    </div>
  );
}

export default App;
