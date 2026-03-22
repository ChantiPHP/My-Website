"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProjectModal from "@/pages/projectsModal";
import { ExternalLink, Github } from "lucide-react";

const defaultProjects = [
  {
    id: "1",
    title: "POS System for E&K Drugstore",
    description: "Inventory management with expiration tracking",
    fullDescription:
      "A comprehensive Point-of-Sale system with real-time inventory tracking and automated expiration alerts to reduce waste and improve efficiency.",
    technologies: ["HTML5", "CSS3", "JavaScript", "LocalStorage API", "Chart.js"],
    category: "web",
    imageUrl: "/images/ek-pos.png",
    images: ["/images/ek-pos-dashboard.png", "/images/ek-pos-inventory.png", "/images/ek-pos-reports.png"],
    liveUrl: "#",
    sourceUrl: "#",
    challenge: "Managing real-time inventory updates across multiple devices",
    solution: "Implemented a localStorage sync system with fallback validation",
    features: ["Barcode scanning integration", "Expiration date tracking", "Sales analytics dashboard", "Inventory reporting"],
    year: 2024,
  },
  {
    id: "2",
    title: "EclipseCoffee Cafe Website",
    description: "Modern cafe website with interactive menu",
    fullDescription:
      "A responsive website showcasing EclipseCoffee's brand with interactive menu filtering, photo gallery, and reservation system integration.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GSAP", "SwiperJS"],
    category: "web",
    imageUrl: "/images/eclipse-coffee.png",
    images: ["/images/eclipse-coffee-home.png", "/images/eclipse-coffee-menu.png", "/images/eclipse-coffee-gallery.png"],
    liveUrl: "#",
    sourceUrl: "#",
    challenge: "Creating an inviting digital experience",
    solution: "Used warm color palettes and subtle animations",
    features: ["Interactive menu filtering", "Photo gallery with lightbox", "Online reservation system", "Mobile-responsive design"],
    year: 2023,
  },
];

type Project = typeof defaultProjects[number];

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = ["all", ...new Set(defaultProjects.map((p) => p.category))];
  const filteredProjects =
    activeCategory === "all" ? defaultProjects : defaultProjects.filter((p) => p.category === activeCategory);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="relative py-24 bg-green-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-green-800" />
            <span className="text-sm font-medium tracking-wider uppercase text-green-800">Projects</span>
            <div className="w-10 h-px bg-green-800" />
          </div>
          <h2 className="text-4xl font-bold mb-4 text-neutral-800">
            Featured <span className="text-green-800">Projects</span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-neutral-700">
            A look at the projects where I combine creative problem solving with real-world functionality.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 flex justify-center"
        >
          <div className="inline-flex p-1 rounded-full bg-green-100 shadow-sm">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors duration-300 ease-in-out text-green-900 hover:bg-green-200
                  ${activeCategory === category ? "bg-green-800 text-white" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              onClick={() => openModal(project)}
            >
              <Card className="cursor-pointer overflow-hidden rounded-lg bg-white shadow-md border border-green-100 hover:shadow-lg transition-all h-full flex flex-col">
                <div className="relative">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-green-800 text-white text-xs px-3 py-1 rounded-full">
                    {project.year}
                  </div>
                </div>
                <CardContent className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-semibold mb-2 text-green-900">{project.title}</h3>
                  <p className="text-sm text-neutral-700 mb-4 line-clamp-2">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} className="text-xs bg-green-100 text-green-900">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-green-100 pt-3">
                    <span className="text-sm text-neutral-600 capitalize">{project.category}</span>
                    <div className="flex gap-2">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink size={18} className="text-green-800" />
                        </motion.a>
                      )}
                      {project.sourceUrl && (
                        <motion.a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={18} className="text-green-800" />
                        </motion.a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center py-16"
          >
            <p className="text-lg text-neutral-700">No projects found. Try another category!</p>
          </motion.div>
        )}

        {/* Modal */}
        {selectedProject && (
          <ProjectModal
            project={{ ...selectedProject }}
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            colors={{
              primary: "#166534", // Tailwind green-800
              secondary: "#bbf7d0", // Tailwind green-100
              background: "#f0fdf4", // Tailwind green-50
              text: "#14532d", // Tailwind green-900
            }}
          />
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
