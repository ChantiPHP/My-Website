import { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Page Components
import Home from "@/pages/home";
import HeroSection from "@/pages/heroSection";
import AboutMe from "@/pages/AboutMe";
import ProjectsSection from "@/pages/projectsSection";
import ProjectsModal from "@/pages/projectsModal";
import SkillsSection from "@/pages/skillsSection";
import ContactSection from "@/pages/contactSection";

import "./index.css";

function App() {
  // Placeholder modal props (can be replaced with real data when used in context)
  const modalProject = {
    title: "",
    description: "",
    fullDescription: "",
    images: undefined,
    technologies: [],
    challenge: undefined,
    solution: undefined,
    sourceUrl: undefined,
  };

  const closeModal = () => {
    throw new Error("Modal close function not implemented.");
  };

  return (
    <Router>
      <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
        <Routes>
          {/* Main Sections */}
          <Route path="/" element={<Home />} />
          <Route path="/heroSection" element={<HeroSection />} />
           <Route path="/about" element={<AboutMe />} />
          <Route path="/projectsSection" element={<ProjectsSection />} />
          <Route path="/skillsSection" element={<SkillsSection />} />
          <Route path="/contactSection" element={<ContactSection />} />

          {/* Test route for modal preview */}
          <Route
            path="/projectsModal"
            element={
              <ProjectsModal
                project={modalProject}
                isOpen={false}
                onClose={closeModal} colors={{
                  primary: "",
                  secondary: "",
                  background: "",
                  text: ""
                }}              />
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
