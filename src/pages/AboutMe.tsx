"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { SiReact, SiTailwindcss, SiFigma, SiFramer } from "react-icons/si";

const AboutSection: React.FC = () => {

  // Counters for stats
  const [years, setYears] = useState(0);
  const [projects, setProjects] = useState(0);
  const [techs, setTechs] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setYears((prev) => (prev < 3 ? prev + 1 : prev));
      setProjects((prev) => (prev < 20 ? prev + 2 : prev));
      setTechs((prev) => (prev < 8 ? prev + 1 : prev));
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (

      <section
        id="about"
        className="min-h-screen w-full relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-emerald-100"
      >
        {/* Circular Background Layers */}
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
          <div className="w-[800px] h-[800px] rounded-full bg-emerald-200/20 blur-3xl absolute" />
          <div className="w-[600px] h-[600px] rounded-full bg-emerald-300/30 blur-2xl absolute" />
          <div className="w-[400px] h-[400px] rounded-full bg-emerald-400/40 blur-xl absolute" />
        </div>

        {/* Content */}
        <motion.div
          className="relative z-10 w-full max-w-[1400px] flex flex-col lg:flex-row gap-12 px-6 md:px-10 py-20 items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Left Section (Text) */}
          <motion.div
            className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left items-center lg:items-start"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-800">
              About Me
            </h2>

            {/* Gradient Name */}
            <motion.p
              className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-600 via-teal-400 to-emerald-500 bg-clip-text text-transparent mb-4 bg-[length:200%_200%]"
              animate={{ backgroundPosition: ["200% center", "0% center"] }}
              transition={{ duration: 5, repeat: Infinity, repeatType: "mirror" }}
            >
              Christian Eclipse
            </motion.p>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I'm a passionate Front-End Developer who transforms ideas into
              beautiful, responsive, and interactive web interfaces. My focus is
              on delivering smooth user experiences, clean code, and modern
              design practices.
            </p>

            {/* Badges */}
            <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Badge className="bg-emerald-100 hover:scale-105 transition text-emerald-700">
                Web Developer
              </Badge>
              <Badge className="bg-emerald-100 hover:scale-105 transition text-emerald-700">
                UI/UX Enthusiast
              </Badge>
              <Badge className="bg-emerald-100 hover:scale-105 transition text-emerald-700">
                Creative Thinker
              </Badge>
            </div>

            {/* Tech Stack */}
            <div className="mt-8 flex gap-6 text-emerald-600 text-3xl justify-center lg:justify-start">
              <SiReact className="hover:scale-125 transition" title="React" />
              <SiTailwindcss className="hover:scale-125 transition" title="Tailwind CSS" />
              <SiFigma className="hover:scale-125 transition" title="Figma" />
              <SiFramer className="hover:scale-125 transition" title="Framer Motion" />
            </div>

            {/* Storyline */}
            <div className="mt-8 max-w-lg text-sm text-gray-600 leading-relaxed">
              <p>
                My journey started in <span className="font-semibold">2021</span>,
                when I built my first website. Since then, I’ve developed over{" "}
                <span className="font-semibold">20+ projects</span>, mastered{" "}
                <span className="font-semibold">React, Tailwind, and UI/UX</span>,
                and continue to explore new technologies every day.
              </p>
            </div>

            {/* Signature */}
            <motion.p
              className="mt-10 text-2xl font-signature text-emerald-700"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              – Christian
            </motion.p>
          </motion.div>

          {/* Right Section (Image + Stats Circle) */}
          <motion.div
            className="w-full lg:w-1/2 flex items-center justify-center relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Orbiting Particles */}
            <motion.div
              className="absolute w-3 h-3 bg-emerald-400 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              style={{ top: "-20px", left: "50%" }}
            />
            <motion.div
              className="absolute w-2 h-2 bg-teal-400 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              style={{ bottom: "-20px", right: "50%" }}
            />

            {/* Profile Image */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden shadow-2xl border-4 border-emerald-300 bg-white/40 backdrop-blur-xl"
            >
              <img
                src="/myimage.png"
                alt="Christian Eclipse"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            {/* Stats Around Circle */}
            <div className="absolute top-0 flex flex-col items-center -translate-y-16">
              <span className="text-xl font-bold text-emerald-700">{years}+</span>
              <span className="text-xs text-gray-600">Years Coding</span>
            </div>
            <div className="absolute bottom-0 flex flex-col items-center translate-y-16">
              <span className="text-xl font-bold text-emerald-700">{projects}+</span>
              <span className="text-xs text-gray-600">Projects</span>
            </div>
            <div className="absolute -left-14 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="text-xl font-bold text-emerald-700">{techs}+</span>
              <span className="text-xs text-gray-600">Technologies</span>
            </div>
            <div className="absolute -right-14 top-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="text-xl font-bold text-emerald-700">∞</span>
              <span className="text-xs text-gray-600">Creativity</span>
            </div>
          </motion.div>
        </motion.div>
      </section>
  );
};

export default AboutSection;