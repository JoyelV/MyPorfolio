import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionReveal from "../components/SectionReveal";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "../components/Icons";
import {
  getProjectBySlug,
  getAdjacentProjects,
  projects,
} from "../data/projects";

const fade = {
  initial: { filter: "blur(10px)", opacity: 0, y: 20 },
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const { prev, next } = slug
    ? getAdjacentProjects(slug)
    : { prev: projects[0], next: projects[0] };

  if (!project) {
    return (
      <section className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading italic text-4xl">Project not found</h1>
          <Link
            to="/projects"
            className="mt-6 inline-flex liquid-glass rounded-full px-6 py-3 text-sm font-body text-white/80 hover:text-white transition-colors"
          >
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-black pt-24 pb-20">
      {/* Hero Image */}
      <motion.div
        initial={fade.initial}
        animate={fade.animate}
        transition={fade.transition}
        className="px-8 md:px-16 lg:px-20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="liquid-glass rounded-[1.5rem] overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full aspect-video object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="px-8 md:px-16 lg:px-20 mt-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <SectionReveal>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-body text-white/50 hover:text-white transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                All Projects
              </Link>

              <div className="flex items-center gap-3 mb-4">
                <span className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/70 font-body">
                  {project.category}
                </span>
                <span className="text-xs text-white/40 font-body">
                  {project.tagline}
                </span>
              </div>

              <h1 className="font-heading italic text-4xl md:text-5xl lg:text-6xl leading-[0.9] tracking-[-2px]">
                {project.title}
              </h1>

              <p className="mt-6 text-white/70 font-body font-light leading-relaxed text-lg">
                {project.description}
              </p>

              {/* Key Highlights Card */}
              <div className="mt-8 liquid-glass-strong rounded-2xl p-6 border border-white/10">
                <h3 className="text-xs font-body text-white/50 uppercase tracking-widest mb-3">Key Highlights</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-body text-white/80 list-disc list-inside">
                  {project.highlights.map((highlight, index) => (
                    <li key={index} className="leading-snug">{highlight}</li>
                  ))}
                </ul>
              </div>
            </SectionReveal>

            {/* Case Study */}
            <SectionReveal delay={0.15}>
              <div className="mt-12 space-y-10">
                {project.caseStudy.map((section, index) => (
                  <div key={index}>
                    <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                      {section.title}
                    </h3>
                    {section.type === "text" && (
                      <p className="text-white/70 font-body font-light leading-relaxed">
                        {section.content}
                      </p>
                    )}
                    {section.type === "list" && (
                      <div>
                        <p className="text-white/70 font-body font-light leading-relaxed mb-2">
                          {section.content}
                        </p>
                        <ul className="list-disc list-inside space-y-1.5 text-white/70 font-body font-light leading-relaxed pl-2">
                          {section.items?.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {section.type === "api" && (
                      <div>
                        <p className="text-white/70 font-body font-light leading-relaxed mb-3">
                          {section.content}
                        </p>
                        <ul className="space-y-2 text-white/70 font-body font-light leading-relaxed">
                          {section.items?.map((api, i) => {
                            const [method, ...rest] = api.split(" ");
                            const path = rest.join(" ");
                            return (
                              <li key={i} className="flex items-start gap-3">
                                <span className="font-mono text-xs bg-white/10 text-white px-2 py-0.5 rounded uppercase shrink-0">
                                  {method}
                                </span>
                                <span className="font-mono text-sm">{path}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                    {section.type === "diagram" && (
                      <div>
                        <p className="text-white/70 font-body font-light leading-relaxed mb-3">
                          {section.content}
                        </p>
                        <div className="mt-4 liquid-glass rounded-xl p-4 text-center border border-white/10">
                          <p className="text-xs font-body text-white/50 uppercase tracking-widest mb-3">System Architecture Diagram</p>
                          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-body text-white/80">
                            <div className="liquid-glass-strong rounded-lg px-4 py-2 border border-white/20">Client Browser (React SPA)</div>
                            <div className="text-white/50">──► REST / WebSockets ──►</div>
                            <div className="liquid-glass-strong rounded-lg px-4 py-2 border border-white/20">Application Server (Node.js/Express)</div>
                            <div className="text-white/50">──► Mongoose/Driver ──►</div>
                            <div className="liquid-glass-strong rounded-lg px-4 py-2 border border-white/20">Database Cluster</div>
                          </div>
                        </div>
                      </div>
                    )}
                    {section.type === "db-diagram" && (
                      <div>
                        <p className="text-white/70 font-body font-light leading-relaxed mb-3">
                          {section.content}
                        </p>
                        <div className="mt-4 liquid-glass rounded-xl p-4 font-mono text-[11px] text-white/60 leading-relaxed border border-white/10 overflow-x-auto whitespace-pre">
{`+-----------------------+         +-----------------------+
|        User           |         |        Project        |
+-----------------------+         +-----------------------+
| _id: ObjectId         |◄────────| supervisorId: Ref     |
| email: String         |         | clientName: String    |
| role: String (RBAC)   |         | progressLogs: Array   |
+-----------------------+         +-----------------------+`}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <SectionReveal delay={0.2}>
              <div className="liquid-glass rounded-[1.25rem] p-6 sticky top-28">
                <h3 className="font-heading italic text-xl tracking-[-0.5px] mb-4">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="liquid-glass rounded-full px-3 py-1.5 text-xs text-white/80 font-body"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-strong rounded-full px-5 py-3 flex items-center justify-center gap-2 text-sm font-medium font-body hover:bg-white/5 transition-colors"
                  >
                    Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass rounded-full px-5 py-3 flex items-center justify-center gap-2 text-sm font-medium font-body text-white/80 hover:text-white transition-colors"
                  >
                    View Code
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>

      {/* Next / Prev */}
      <div className="px-8 md:px-16 lg:px-20 mt-20">
        <SectionReveal delay={0.3}>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to={`/projects/${prev.slug}`}
              className="liquid-glass rounded-[1.25rem] p-6 group hover:scale-[1.01] transition-transform"
            >
              <span className="text-xs font-body text-white/40 flex items-center gap-1">
                <ArrowLeft className="w-3 h-3" /> Previous
              </span>
              <h4 className="font-heading italic text-xl mt-2 group-hover:text-white transition-colors">
                {prev.title}
              </h4>
            </Link>
            <Link
              to={`/projects/${next.slug}`}
              className="liquid-glass rounded-[1.25rem] p-6 group text-right hover:scale-[1.01] transition-transform"
            >
              <span className="text-xs font-body text-white/40 flex items-center gap-1 justify-end">
                Next <ArrowRight className="w-3 h-3" />
              </span>
              <h4 className="font-heading italic text-xl mt-2 group-hover:text-white transition-colors">
                {next.title}
              </h4>
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
