import { Link } from "react-router-dom";
import SectionReveal from "./SectionReveal";
import { ArrowUpRight } from "./Icons";
import { site } from "../data/site";
import logoImage from "../assets/logo_image.png";

const footerLinks = [
  {
    heading: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Social",
    links: [
      { label: "GitHub", href: site.github, external: true },
      { label: "LinkedIn", href: site.linkedin, external: true },
      { label: "LeetCode", href: site.leetcode, external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-16 px-8 md:px-16 lg:px-20">
      <SectionReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-flex" aria-label="Home">
              <div className="liquid-glass h-12 w-12 rounded-full flex items-center justify-center overflow-hidden">
                <img src={logoImage} alt="Logo" className="w-full h-full object-cover" />
              </div>
            </Link>
            <p className="text-sm text-white/50 font-body font-light mt-4 max-w-[28ch] leading-relaxed">
              MERN Stack Developer crafting fast, accessible, and visually
              appealing web applications.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-body text-white/40 uppercase tracking-wider mb-4">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"href" in link && link.href.startsWith("/") ? (
                      <Link
                        to={link.href}
                        className="text-sm font-body text-white/70 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={"href" in link ? link.href : "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-body text-white/70 hover:text-white transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.label}
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs font-body text-white/30">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a
              href={`mailto:${site.email}`}
              className="text-xs font-body text-white/30 hover:text-white/60 transition-colors"
            >
              {site.email}
            </a>
          </div>
        </div>
      </SectionReveal>
    </footer>
  );
}
