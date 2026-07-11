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
            </SectionReveal>

            {/* Case Study */}
            <SectionReveal delay={0.15}>
              <div className="mt-12 space-y-10">
                {/* 1. Problem Statement */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    1. Problem Statement
                  </h3>
                  <p className="text-white/70 font-body font-light leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                {/* 2. Business Requirements */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    2. Business Requirements
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-white/70 font-body font-light leading-relaxed pl-2">
                    {project.businessRequirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>

                {/* 3. Architecture Overview */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    3. Architecture Overview
                  </h3>
                  <p className="text-white/70 font-body font-light leading-relaxed">
                    {project.architectureOverview}
                  </p>
                  
                  {/* Architectural System Block Diagram Placeholder */}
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

                {/* 4. Database Design */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    4. Database Design
                  </h3>
                  <p className="text-white/70 font-body font-light leading-relaxed">
                    {project.databaseDesign}
                  </p>
                  
                  {/* Database Model Diagram Placeholder */}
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

                {/* 5. API Design */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    5. API Design
                  </h3>
                  <ul className="space-y-2 text-white/70 font-body font-light leading-relaxed">
                    {project.apiDesign.map((api, i) => {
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

                {/* 6. Authentication Flow */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    6. Authentication Flow
                  </h3>
                  <p className="text-white/70 font-body font-light leading-relaxed">
                    {project.authenticationFlow}
                  </p>
                </div>

                {/* 7. Challenges Faced */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    7. Challenges Faced
                  </h3>
                  <p className="text-white/70 font-body font-light leading-relaxed">
                    {project.challengesFaced}
                  </p>
                </div>

                {/* 8. Engineering Decisions */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    8. Engineering Decisions
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-white/70 font-body font-light leading-relaxed pl-2">
                    {project.engineeringDecisions.map((dec, i) => (
                      <li key={i}>{dec}</li>
                    ))}
                  </ul>
                </div>

                {/* 9. Performance Optimizations */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    9. Performance Optimizations
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-white/70 font-body font-light leading-relaxed pl-2">
                    {project.performanceOptimizations.map((opt, i) => (
                      <li key={i}>{opt}</li>
                    ))}
                  </ul>
                </div>

                {/* 10. Security Considerations */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    10. Security Considerations
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-white/70 font-body font-light leading-relaxed pl-2">
                    {project.securityConsiderations.map((sec, i) => (
                      <li key={i}>{sec}</li>
                    ))}
                  </ul>
                </div>

                {/* 11. Deployment Architecture */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    11. Deployment Architecture
                  </h3>
                  <p className="text-white/70 font-body font-light leading-relaxed">
                    {project.deploymentArchitecture}
                  </p>
                </div>

                {/* 12. Future Improvements */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    12. Future Improvements
                  </h3>
                  <ul className="list-disc list-inside space-y-1.5 text-white/70 font-body font-light leading-relaxed pl-2">
                    {project.futureImprovements.map((imp, i) => (
                      <li key={i}>{imp}</li>
                    ))}
                  </ul>
                </div>

                {/* 13. Screenshots */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    13. Screenshots & Visual Assets
                  </h3>
                  <div className="liquid-glass rounded-xl overflow-hidden mt-4">
                    <img
                      src={project.image}
                      alt={`${project.title} Interface Screenshot`}
                      className="w-full object-cover aspect-video hover:scale-[1.01] transition-transform duration-500"
                    />
                    <div className="bg-white/5 px-4 py-2.5 text-xs text-white/60 font-body">
                      Fig 1.1: Production dashboard interfaces and live deployment instance for {project.title}.
                    </div>
                  </div>
                </div>

                {/* 14. Tech Stack Overview */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    14. Core Technologies Highlighted
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="liquid-glass rounded-full px-3.5 py-1.5 text-xs text-white font-body"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 15. Lessons Learned */}
                <div>
                  <h3 className="font-heading italic text-2xl tracking-[-0.5px] mb-3 text-white">
                    15. Lessons Learned
                  </h3>
                  <p className="text-white/70 font-body font-light leading-relaxed">
                    {project.lessonsLearned}
                  </p>
                </div>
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
