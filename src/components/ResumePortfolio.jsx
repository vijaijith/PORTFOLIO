import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Linkedin, Github } from "lucide-react";

// ---------- Navbar ----------
const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#BADFDB] shadow z-50 px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-[#374151]">VIJAIJITH C B</h1>
      <ul className="hidden md:flex space-x-6 text-[#374151] font-medium">
        <li><a href="#home" className="hover:text-[#1F2937]">Home</a></li>
        <li><a href="#about" className="hover:text-[#1F2937]">About</a></li>
        <li><a href="#skills" className="hover:text-[#1F2937]">Skills</a></li>
        <li><a href="#projects" className="hover:text-[#1F2937]">Projects</a></li>
        <li><a href="#certifications" className="hover:text-[#1F2937]">Certifications</a></li>
        <li><a href="#contact" className="hover:text-[#1F2937]">Contact</a></li>
      </ul>
    </nav>
  );
};

// ---------- Hero Section ----------
const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-[#BADFDB] to-[#FFA4A4] flex items-center justify-center pt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center px-8 max-w-3xl"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-[#1F2937] mb-4">
          Hi, I'm Vijaijith
        </h1>
        <p className="text-xl text-[#374151] mb-8">
          AI/ML Engineer • Data Scientist • Data Analyst
        </p>
        <div className="space-x-4">
          <a
            href="/resume.pdf"
            className="inline-block px-6 py-3 bg-[#FFBDBD] hover:bg-[#FFA4A4] text-[#1F2937] font-medium rounded-full"
            download
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-block px-6 py-3 bg-[#BADFDB] hover:bg-[#9ED5CC] text-[#1F2937] font-medium rounded-full"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};

// ---------- About ----------
const About = () => {
  return (
    <section id="about" className="bg-[#FFBDBD] py-16 px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-[#1F2937] mb-6">About Me</h2>
        <p className="text-lg text-[#374151] leading-relaxed">
          Aspiring AI Engineer passionate about developing intelligent systems.
          I build production-ready AI systems that transform real-world signals
          into actionable results. My focus areas include Generative AI, AI/ML
          model development, Data analysis and deploying LLMs into scalable
          applications. Seeking to apply my technical expertise and project
          experience to solve real-world problems in AI and data science.
        </p>
      </motion.div>
    </section>
  );
};

// ---------- Skills ----------
const skillsData = [
  { name: "Programming: Python (Advanced), R, SQL, Shell Scripting" },
  { name: "ML/DL Frameworks: TensorFlow, PyTorch, Keras, Scikit-learn" },
  { name: "Data Tools: NumPy, Pandas, Matplotlib, Seaborn, OpenCV, Power BI" },
  { name: "Big Data & Databases: Hadoop, Spark, MongoDB, SQLite" },
  { name: "Others: API Integration, Gradio, Faster-Whisper, LLaMA 3, Ollama" },
];

const Skills = () => (
  <motion.section
    id="skills"
    className="w-full bg-[#FCF9EA] py-20 px-6 md:px-20"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
  >
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-[#1F2937] mb-10 text-center">
        My Skills
      </h2>
      <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillsData.map((skill) => (
          <motion.div
            key={skill.name}
            className="bg-[#FFBDBD] p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <span className="text-[#1F2937] font-medium">{skill.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </motion.section>
);

// ---------- Projects ----------
const projects = [
  {
    title: "AI Medical Scribe",
    desc: "An AI-powered system integrating Whisper and LLAMA 3 to transcribe doctor-patient conversations into structured medical notes and prescriptions, featuring a Gradio interface and automated WhatsApp report sharing.",
    tags: ["Whisper", "LLAMA 3", "Gradio", "NLP", "Automation"],
  },
  {
    title: "Desktop Companion Robot",
    desc: "An AI-Powered Robot built on Raspberry Pi capable of question answering, emotion recognition, object detection, and entertainment, utilizing NLP and computer vision.",
    tags: ["Raspberry Pi", "NLP", "Computer Vision", "Object Detection"],
  },
  {
    title: "Food Recipe Prediction",
    desc: "An intelligent website that identifies food items via camera scanning and recommends personalized recipes using a custom-trained CNN model (YOLO) and Edamam API integration.",
    tags: ["CNN", "Image Recognition", "API Integration", "Website", "YOLO"],
  },
];

const Projects = () => (
  <motion.section
    id="projects"
    className="w-full bg-[#FFA4A4] py-20 px-6 md:px-20"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
  >
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-[#1F2937] mb-10 text-center">
        Projects
      </h2>
      <motion.div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <motion.div
            key={p.title}
            className="bg-[#FCF9EA] p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <h4 className="font-semibold text-[#1F2937]">{p.title}</h4>
            <p className="mt-2 text-[#374151] text-sm">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium bg-[#BADFDB] text-[#1F2937] rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </motion.section>
);

// ---------- Certifications ----------
const Certifications = () => {
  return (
    <section id="certifications" className="bg-[#BADFDB] py-16 px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-[#1F2937] mb-10">
          Certifications
        </h2>
        <ul className="space-y-4 text-left list-disc list-inside text-[#374151]">
          <li>Bootcamp on Artificial Intelligence – NIELIT Calicut</li>
          <li>Generative AI Fundamentals – NIELIT Calicut</li>
          <li>Data Analytics Virtual Experience - Deloitte Australia on Forage</li>
        </ul>
      </motion.div>
    </section>
  );
};

// ---------- Resume ----------
const Resume = () => {
  return (
    <section id="resume" className="bg-[#FFBDBD] py-16 px-6 md:px-20 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-[#1F2937] mb-6">My Resume</h2>
        <p className="text-[#374151] mb-6">
          Click below to download my full resume in PDF format.
        </p>
        <a
          href="/resume.pdf"
          className="inline-block px-6 py-3 bg-[#FFA4A4] hover:bg-[#FFBDBD] text-[#1F2937] font-medium rounded-full"
          download
        >
          Download Resume
        </a>
      </motion.div>
    </section>
  );
};

// ---------- Contact ----------
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    const recipient = "cbvijaijith@gmail.com";
    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
    window.open(gmailURL, "_blank");
  };

  return (
    <section id="contact" className="bg-[#BADFDB] py-16 px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto"
      >
        <h2 className="text-4xl font-bold text-[#1F2937] mb-6 text-center">
          Contact Me
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-[#9ED5CC] bg-[#FCF9EA] text-[#1F2937] p-3 rounded"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-[#9ED5CC] bg-[#FCF9EA] text-[#1F2937] p-3 rounded"
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full border border-[#9ED5CC] bg-[#FCF9EA] text-[#1F2937] p-3 rounded"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full bg-[#FFA4A4] hover:bg-[#FFBDBD] text-[#1F2937] py-3 px-6 rounded transition"
          >
            Send Message
          </button>
        </form>
        {/* --- Social Links --- */}
        <div className="flex justify-center gap-6 mt-6">
          <a
            href="https://www.linkedin.com/in/vijaijith"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#FFA4A4] hover:bg-[#FCF9EA] text-[#1F2937] px-5 py-2 rounded-full shadow-md transition-all duration-300"
          >
            <Linkedin size={22} />
            <span className="font-medium">LinkedIn</span>
          </a>

          <a
            href="https://github.com/vijaijith"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#FFA4A4] hover:bg-[#FCF9EA] text-[#1F2937] px-5 py-2 rounded-full shadow-md transition-all duration-300"
          >
            <Github size={22} />
            <span className="font-medium">GitHub</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

// ---------- Footer ----------
const Footer = () => {
  return (
    <footer className="bg-[#BADFDB] text-center text-sm text-[#374151] py-6">
      © {new Date().getFullYear()} Vijaijith C B · Built with React & Tailwind CSS
    </footer>
  );
};

export {
  Navbar,
  HeroSection,
  About,
  Skills,
  Projects,
  Certifications,
  Resume,
  Contact,
  Footer,
};
