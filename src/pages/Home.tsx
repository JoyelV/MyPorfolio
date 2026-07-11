import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionReveal from "../components/SectionReveal";
import { ArrowUpRight, Play, Code, Globe, Server, Wrench } from "../components/Icons";
import { site } from "../data/site";
import { getFeaturedProjects } from "../data/projects";

const fade = {
  initial: { filter: "blur(10px)", opacity: 0, y: 20 },
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

const skillIcons = {
  languages: Code,
  frontend: Globe,
  backend: Server,
  tools: Wrench,
};

const skillLabels: Record<string, string> = {
  languages: "Languages",
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools",
};

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <>
      {/* Hero Section */}
      <section
        className="min-h-screen overflow-hidden bg-black relative flex items-center"
        aria-label="Hero"
      >
        <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 w-full">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — Text */}
            <div>
              <motion.div
                initial={fade.initial}
                animate={fade.animate}
                transition={{ ...fade.transition, delay: 0.2 }}
              >
                <p className="text-sm font-body text-white/60 mb-4">
                  Hi, I&apos;m
                </p>
                <h1 className="font-heading italic text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.85] tracking-[-3px]">
                  {site.name.split(" ").map((word, i) => (
                    <span key={i} className="block">
                      {i === 0 ? (
                        <span className="text-white">{word}</span>
                      ) : (
                        <span className="text-white/60">{word}</span>
                      )}
                    </span>
                  ))}
                </h1>
              </motion.div>

              <motion.div
                initial={fade.initial}
                animate={fade.animate}
                transition={{ ...fade.transition, delay: 0.4 }}
                className="mt-4"
              >
                <div className="liquid-glass rounded-full px-4 py-2 inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-body text-white/80">
                    {site.role}
                  </span>
                </div>
              </motion.div>

              <motion.p
                initial={fade.initial}
                animate={fade.animate}
                transition={{ ...fade.transition, delay: 0.6 }}
                className="mt-6 text-base md:text-lg text-white/70 font-body font-light leading-relaxed max-w-lg"
              >
                {site.shortBio}
              </motion.p>

              <motion.div
                initial={fade.initial}
                animate={fade.animate}
                transition={{ ...fade.transition, delay: 0.8 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  to="/contact"
                  className="liquid-glass-strong rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium font-body hover:bg-white/5 transition-colors"
                >
                  Contact Me
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={site.resumeUrl}
                  className="flex items-center gap-2 text-sm font-medium text-white/80 font-body hover:text-white transition-colors"
                >
                  <Play className="w-4 h-4" />
                  Download Resume
                </a>
              </motion.div>
            </div>

            {/* Right — Profile Image */}
            <motion.div
              initial={fade.initial}
              animate={fade.animate}
              transition={{ ...fade.transition, delay: 0.5 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="liquid-glass rounded-[2rem] p-3 max-w-md">
                <img
                  src={site.profileImage}
                  alt={site.name}
                  className="rounded-[1.5rem] w-full object-cover aspect-square"
                  loading="eager"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Currently Building Section */}
      <section className="py-12 bg-black" aria-label="Currently Building">
        <div className="px-8 md:px-16 lg:px-20">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <div className="liquid-glass-strong rounded-[2rem] p-8 md:p-12 border border-white/10 flex flex-col md:flex-row gap-8 items-center justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl">🚀</span>
                    <span className="text-xs font-body text-white/50 uppercase tracking-widest">Currently Building</span>
                  </div>
                  <h2 className="font-heading italic text-3xl md:text-4xl text-white mb-4">
                    AMnova Technologies Private Limited
                  </h2>
                  <p className="text-white/70 font-body font-light leading-relaxed text-base md:text-lg">
                    AI-powered commerce solutions, contributing to Shopify-focused merchant platforms, pricing intelligence, automation workflows, and scalable full-stack applications.
                  </p>
                </div>
                <Link
                  to="/projects"
                  className="liquid-glass rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium font-body text-white/80 hover:text-white transition-colors shrink-0"
                >
                  View Projects
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-black" aria-label="Skills">
        <div className="px-8 md:px-16 lg:px-20">
          <SectionReveal>
            <p className="text-sm font-body text-white/60 mb-6">// Skills</p>
            <h2 className="font-heading italic text-4xl md:text-5xl lg:text-6xl leading-[0.9] tracking-[-2px]">
              Tools & Technologies
            </h2>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(site.skills).map(([key, items], i) => {
              const Icon = skillIcons[key as keyof typeof skillIcons];
              return (
                <SectionReveal key={key} delay={0.1 + i * 0.08}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="liquid-glass rounded-[1.25rem] p-6 min-h-[200px] flex flex-col group cursor-default"
                  >
                    <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center mb-4 group-hover:bg-white/5 transition-colors">
                      <Icon className="w-5 h-5 text-white/80" />
                    </div>
                    <h3 className="font-heading italic text-xl tracking-[-0.5px] mb-3">
                      {skillLabels[key]}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/80 font-body"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 bg-black" aria-label="Featured Projects">
        <div className="px-8 md:px-16 lg:px-20">
          <SectionReveal>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm font-body text-white/60 mb-6">
                  // Featured
                </p>
                <h2 className="font-heading italic text-4xl md:text-5xl lg:text-6xl leading-[0.9] tracking-[-2px]">
                  Selected Work
                </h2>
              </div>
              <Link
                to="/projects"
                className="hidden md:flex items-center gap-2 text-sm font-medium text-white/60 font-body hover:text-white transition-colors group"
              >
                View All
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((project, i) => (
              <SectionReveal key={project.slug} delay={0.1 + i * 0.1}>
                <Link to={`/projects/${project.slug}`} className="block">
                  <motion.article
                    whileHover={{ scale: 1.02, y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="liquid-glass rounded-[1.25rem] overflow-hidden group cursor-pointer"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-body text-white/50 uppercase tracking-wider">
                        {project.tagline}
                      </span>
                      <h3 className="font-heading italic text-2xl tracking-[-0.5px] mt-1 group-hover:text-white transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="liquid-glass rounded-full px-2.5 py-0.5 text-[10px] text-white/70 font-body"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                </Link>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.4}>
            <div className="mt-8 flex md:hidden justify-center">
              <Link
                to="/projects"
                className="liquid-glass rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium text-white/80 font-body hover:text-white transition-colors"
              >
                View All Projects
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-black" aria-label="Testimonials">
        <div className="px-8 md:px-16 lg:px-20">
          <SectionReveal>
            <p className="text-sm font-body text-white/60 mb-6">
              // Testimonials
            </p>
            <h2 className="font-heading italic text-4xl md:text-5xl lg:text-6xl leading-[0.9] tracking-[-2px]">
              Kind Words
            </h2>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {site.testimonials.map((t, i) => (
              <SectionReveal key={t.name} delay={0.1 + i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="liquid-glass rounded-[1.25rem] p-8 cursor-default"
                >
                  <p className="text-white/80 font-body font-light leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="font-heading italic text-lg tracking-[-0.5px]">
                        {t.name}
                      </p>
                      <p className="text-sm text-white/50 font-body font-light">
                        {t.role}
                      </p>
                    </div>
                    <a
                      href={t.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass rounded-full h-9 w-9 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                      aria-label={`${t.name} LinkedIn`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black" aria-label="Contact CTA">
        <div className="px-8 md:px-16 lg:px-20">
          <SectionReveal>
            <div className="liquid-glass rounded-[2rem] p-12 md:p-16 text-center">
              <h2 className="font-heading italic text-4xl md:text-5xl lg:text-6xl leading-[0.9] tracking-[-2px]">
                Let&apos;s Build Something
                <br />
                Amazing Together
              </h2>
              <p className="mt-4 text-white/60 font-body font-light max-w-md mx-auto">
                Got a project in mind or just want to chat about code? Reach
                out and let&apos;s turn your ideas into reality.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex liquid-glass-strong rounded-full px-8 py-3.5 items-center gap-2 text-sm font-medium font-body hover:bg-white/5 transition-colors"
              >
                Get in Touch
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
