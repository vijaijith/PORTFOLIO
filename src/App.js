import React from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import {
  Navbar,
  HeroSection,
  About,
  Skills,
  Projects,
  Certifications,
  Resume,
  Contact,
  Footer,
} from "./components/ResumePortfolio";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Resume />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
