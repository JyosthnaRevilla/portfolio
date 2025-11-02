import React from "react";
import { Sun, Moon } from "lucide-react";

export default function Navbar({ theme, toggleTheme }) {
  const links = [
    "Home",
    "About",
    "Education",
    "Experience",
    "Projects",
    "Skills",
    "Certifications",
    "Testimonials",
    "Achievements",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/90 backdrop-blur-md text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <h1 className="text-lg font-bold tracking-wide">JR</h1>
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="hover:text-blue-400 transition"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-neutral-800 hover:bg-neutral-700 transition"
        >
          {theme === "light" ? (
            <Moon size={18} className="text-yellow-400" />
          ) : (
            <Sun size={18} className="text-yellow-400" />
          )}
        </button>
      </div>
    </nav>
  );
}
