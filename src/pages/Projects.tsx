import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionReveal from "../components/SectionReveal";
import { ExternalLink } from "../components/Icons";
import {
  categories,
  getProjectsByCategory,
  type Project,
} from "../data/projects";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="block">
      <motion.article
        whileHover={{ scale: 1.015, y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="liquid-glass rounded-[1.25rem] overflow-hidden group cursor-pointer"
      >
        <div className="aspect-video overflow-hidden relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="liquid-glass-strong rounded-full h-10 w-10 flex items-center justify-center">
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-body text-white/50 uppercase tracking-wider">
              {project.tagline}
            </span>
            <span className="liquid-glass rounded-full px-2.5 py-0.5 text-[10px] text-white/60 font-body">
              {project.category}
            </span>
          </div>
          <h3 className="font-heading italic text-2xl md:text-3xl tracking-[-0.5px] leading-tight mt-2 group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-white/60 font-body font-light leading-snug mt-2 max-w-[48ch]">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/70 font-body"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </Link>
  );
}

export default function Projects() {
  const [active, setActive] = useState<string>("All");
  const filtered = getProjectsByCategory(active);

  return (
    <section className="min-h-screen bg-black pt-28 pb-24">
      <div className="px-8 md:px-16 lg:px-20">
        {/* Header */}
        <SectionReveal>
          <p className="text-sm font-body text-white/60 mb-6">// Projects</p>
          <h1 className="font-heading italic text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-[-3px]">
            My Projects
          </h1>
          <p className="mt-4 text-white/60 font-body font-light max-w-lg">
            Explore my collection of MERN Stack projects showcasing my
            expertise in web development.
          </p>
        </SectionReveal>

        {/* Filters */}
        <SectionReveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-5 py-2 text-sm font-body transition-all duration-300 ${
                  active === cat
                    ? "liquid-glass-strong text-white"
                    : "liquid-glass text-white/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, i) => (
            <SectionReveal key={project.slug} delay={0.1 + i * 0.06}>
              <ProjectCard project={project} />
            </SectionReveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-white/40 font-body">No projects in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
