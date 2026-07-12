import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "./Icons";
import { site } from "../data/site";

import logoImage from "../assets/logo_image.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <motion.nav
      initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
      animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16"
    >
      {/* Left — logo */}
      <Link
        to="/"
        className={`liquid-glass h-12 w-12 rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 ${
          scrolled ? "liquid-glass-strong" : ""
        }`}
        aria-label="Home"
      >
        <img src={logoImage} alt="Logo" className="w-full h-full object-cover" />
      </Link>

      {/* Center — nav links (hidden on mobile) */}
      <div
        className={`hidden md:flex rounded-full px-1.5 py-1.5 items-center gap-0.5 transition-all duration-500 ${
          scrolled ? "liquid-glass-strong" : "liquid-glass"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.label}
            to={link.href}
            className={`px-3 py-2 text-sm font-medium font-body transition-colors rounded-full ${
              isActive(link.href)
                ? "text-white bg-white/10"
                : "text-white/70 hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1 bg-white text-black px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1.5 font-body hover:bg-white/90 transition-colors"
        >
          Resume
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden liquid-glass h-12 w-12 rounded-full flex flex-col items-center justify-center gap-1.5"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
        aria-expanded={mobileOpen}
      >
        <span
          className={`block w-4 h-px bg-white transition-transform duration-300 ${
            mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""
          }`}
        />
        <span
          className={`block w-4 h-px bg-white transition-transform duration-300 ${
            mobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
          }`}
        />
      </button>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-16 left-4 right-4 liquid-glass-strong rounded-2xl p-4 md:hidden flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`px-4 py-3 text-sm font-medium font-body rounded-xl transition-colors ${
                isActive(link.href)
                  ? "text-white bg-white/10"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 bg-white text-black px-4 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-1.5 font-body hover:bg-white/90 transition-colors"
          >
            Resume
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
