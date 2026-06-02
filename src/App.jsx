import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <div className="container">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Contact />
      </div>
    </>
  );
}

export default App;