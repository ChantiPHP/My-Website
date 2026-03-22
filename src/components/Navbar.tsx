
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

type Section = { id: string; label: string };

interface NavbarProps {
  sections: Section[];
  activeSection: string;
  setActiveSection: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({
  sections,
  activeSection,
  setActiveSection,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Add scroll listener
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  // Handle nav link click
  const handleNavigation = (id: string) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-md border-b border-neutral-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-2xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleNavigation("home")}
          className="cursor-pointer flex items-center"
        >
          <img
            src="/mylogo.png"
            alt="Logo"
            className="h-[36px] w-auto object-contain"
          />
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center">
          {sections.map((section) => (
            <motion.button
              key={section.id}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavigation(section.id)}
              className={`relative text-[15px] font-bold transition-all duration-300 ${
                activeSection === section.id
                  ? "text-black"
                  : "text-neutral-800 hover:text-green-600"
              }`}
            >
              {section.label}
              {activeSection === section.id && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 h-[2px] w-full bg-green-600 rounded"
                />
              )}
            </motion.button>
          ))}
        </nav>

        {/* Burger Icon */}
        <button
          className="md:hidden text-neutral-800 p-2"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu size={26} />
        </button>
      </div>

      {/* Mobile Menu Full Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] h-screen w-screen bg-white flex flex-col"
          >
            {/* Header Row */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-200">
              {/* Logo on left */}
              <img
                src="/mylogo.png"
                alt="Logo"
                className="h-[48px] w-auto object-contain"
              />

              {/* Close button on right */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-neutral-700"
              >
                <X size={28} />
              </button>
            </div>

            {/* Centered Nav Items */}
            <div className="flex-1 flex flex-col justify-center items-center gap-6">
              {sections.map((section) => (
                <motion.button
                  key={section.id}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavigation(section.id)}
                  className={`text-3xl font-bold ${
                    activeSection === section.id
                      ? "text-green-700"
                      : "text-neutral-800 hover:text-green-600"
                  }`}
                >
                  {section.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
