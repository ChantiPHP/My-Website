
import React from "react";
import { Mail, Download, ArrowUp, User } from "lucide-react";
import { SocialIcon } from "react-social-icons";
import { Tooltip } from "react-tooltip";

const currentYear = new Date().getFullYear();

const socialLinks = [
  { url: "https://github.com/yourprofile", label: "GitHub", network: "github" },
  { url: "https://linkedin.com/in/yourprofile", label: "LinkedIn", network: "linkedin" },
  { url: "https://twitter.com/yourprofile", label: "Twitter", network: "twitter" },
  { url: "https://instagram.com/yourprofile", label: "Instagram", network: "instagram" },
  { url: "mailto:yourmail@gmail.com", label: "Email", network: "email" },
];

const techStack = ["React", "TypeScript", "TailwindCSS", "Framer Motion", "Shadcn"];
const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F2937] text-white px-6 md:px-12 py-14 border-t border-neutral-700">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Resume & Extras Section */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Resume & Extras</h4>
          <div className="space-y-3">
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md font-medium border border-emerald-600 text-emerald-500 hover:bg-emerald-600 hover:text-white transition-all"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="/portfolio.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-md font-medium border border-emerald-600 text-emerald-500 hover:bg-emerald-600 hover:text-white transition-all"
            >
              <User size={16} /> View Portfolio
            </a>
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, idx) => (
              <span
                key={idx}
                className="bg-emerald-600/20 text-emerald-300 text-xs px-3 py-1 rounded-full font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  className="text-gray-300 hover:text-emerald-400 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Social</h4>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ url, label, network }, idx) => (
              <a
                key={idx}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                data-tooltip-id={`tooltip-${idx}`}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-600 hover:scale-110 hover:bg-emerald-500 transition-all duration-300"
              >
                {network === "email" ? (
                  <Mail size={18} color="#fff" />
                ) : (
                  <SocialIcon
                    network={network}
                    url={url}
                    bgColor="transparent"
                    fgColor="#fff"
                    style={{ height: 22, width: 22 }}
                  />
                )}
                <Tooltip
                  id={`tooltip-${idx}`}
                  content={label}
                  className="!text-xs !bg-neutral-800 !text-white"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="relative text-center text-sm text-gray-400 mt-12 pt-4 border-t border-neutral-700">
        <p>&copy; {currentYear} Christian Eclipse — Crafted with care and green energy 🌿</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-400 hover:text-white transition"
          aria-label="Back to Top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
