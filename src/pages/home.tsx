import React from "react";
import HeroSection from "./heroSection";
import ProjectsSection from "./projectsSection";
import SkillsSection from "./skillsSection";
import ContactSection from "./contactSection";
import AboutSection from "./AboutMe"; // only preview
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Home = () => {
  const [activeSection, setActiveSection] = React.useState("home");

  const sections = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "about", label: "About" }, // still needed for the preview
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  const SectionWrapper = ({
    id,
    children,
  }: {
    id: string;
    children: React.ReactNode;
  }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
      <section
        id={id}
        className="w-full min-h-screen flex items-center justify-center"
      >
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{
            duration: 0.7,
            ease: [0.42, 0, 0.58, 1],
          }}
          className="w-full"
        >
          {children}
        </motion.div>
      </section>
    );
  };

  return (
    <div className="min-h-screen relative">
      <Navbar
        sections={sections}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main className="relative z-10">
        <SectionWrapper id="home">
          <HeroSection />
        </SectionWrapper>

        <SectionWrapper id="about">
          <AboutSection />
        </SectionWrapper>

        <SectionWrapper id="projects">
          <ProjectsSection />
        </SectionWrapper>

        <SectionWrapper id="skills">
          <SkillsSection />
        </SectionWrapper>

        <SectionWrapper id="contact">
          <ContactSection />
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
