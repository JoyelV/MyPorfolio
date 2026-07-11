import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionReveal from "../components/SectionReveal";
import {
  ArrowUpRight,
  Code,
  Globe,
  Server,
  Wrench,
  Briefcase,
  GraduationCap,
} from "../components/Icons";
import { site } from "../data/site";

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

export default function About() {
  return (
    <section className="min-h-screen bg-black pt-28 pb-24">
      <div className="px-8 md:px-16 lg:px-20">
        {/* Header */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <SectionReveal>
            <div>
              <p className="text-sm font-body text-white/60 mb-6">// About</p>
              <h1 className="font-heading italic text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-[-3px]">
                About Me
              </h1>
              <p className="mt-6 text-white/70 font-body font-light leading-relaxed text-lg max-w-lg">
                {site.fullBio}
              </p>
              <div className="mt-8 flex gap-4">
                <a
                  href={site.resumeUrl}
                  className="liquid-glass-strong rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium font-body hover:bg-white/5 transition-colors"
                >
                  Download Resume
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="flex items-center gap-2 text-sm font-medium text-white/60 font-body hover:text-white transition-colors"
                >
                  Contact Me
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <div className="liquid-glass rounded-[2rem] p-3 max-w-sm mx-auto lg:mx-0 lg:ml-auto">
              <img
                src={site.profileImage}
                alt={site.name}
                className="rounded-[1.5rem] w-full object-cover aspect-square"
                loading="lazy"
              />
            </div>
          </SectionReveal>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-6xl mx-auto mt-24">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-10">
              <div className="liquid-glass h-10 w-10 rounded-[0.75rem] flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white/80" />
              </div>
              <h2 className="font-heading italic text-3xl md:text-4xl tracking-[-1px]">
                Experience
              </h2>
            </div>
          </SectionReveal>

          <div className="space-y-6">
            {site.experience.map((exp, i) => (
              <SectionReveal key={exp.role} delay={0.1 + i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.005, x: 4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="liquid-glass rounded-[1.25rem] p-6 md:p-8 flex flex-col md:flex-row gap-4 md:gap-8 cursor-default"
                >
                  <div className="shrink-0 md:w-40">
                    <span className="text-xs font-body text-white/40">
                      {exp.period}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading italic text-xl md:text-2xl tracking-[-0.5px]">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-white/50 font-body mt-1">
                      {exp.company}
                    </p>
                    <p className="text-sm text-white/70 font-body font-light leading-snug mt-3 max-w-[56ch]">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="max-w-6xl mx-auto mt-20">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-10">
              <div className="liquid-glass h-10 w-10 rounded-[0.75rem] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white/80" />
              </div>
              <h2 className="font-heading italic text-3xl md:text-4xl tracking-[-1px]">
                Education
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {site.education.map((edu, i) => (
              <SectionReveal key={edu.degree} delay={0.1 + i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="liquid-glass rounded-[1.25rem] p-6 cursor-default"
                >
                  <h3 className="font-heading italic text-xl tracking-[-0.5px]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-white/50 font-body mt-1">
                    {edu.school}
                  </p>
                  <span className="text-xs text-white/40 font-body mt-2 inline-block">
                    {edu.year}
                  </span>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="max-w-6xl mx-auto mt-20">
          <SectionReveal>
            <h2 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] mb-10">
              Skills & Technologies
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(site.skills).map(([key, items], i) => {
              const Icon = skillIcons[key as keyof typeof skillIcons];
              return (
                <SectionReveal key={key} delay={0.1 + i * 0.08}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="liquid-glass rounded-[1.25rem] p-6 min-h-[180px] flex flex-col group cursor-default"
                  >
                    <div className="liquid-glass h-10 w-10 rounded-[0.75rem] flex items-center justify-center mb-4 group-hover:bg-white/5 transition-colors">
                      <Icon className="w-5 h-5 text-white/80" />
                    </div>
                    <h3 className="font-heading italic text-lg tracking-[-0.5px] mb-3">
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
      </div>
    </section>
  );
}
