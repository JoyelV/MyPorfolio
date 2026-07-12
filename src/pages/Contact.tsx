import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import SectionReveal from "../components/SectionReveal";
import { MailIcon, MapPinIcon, ArrowUpRight } from "../components/Icons";
import { site } from "../data/site";

interface Submission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

function saveSubmission(data: Omit<Submission, "id" | "timestamp">) {
  const submissions: Submission[] = JSON.parse(
    localStorage.getItem("contact_submissions") || "[]"
  );
  submissions.unshift({
    ...data,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem("contact_submissions", JSON.stringify(submissions));
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    saveSubmission({
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    });

    form.reset();
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen bg-black pt-28 pb-24">
      <div className="px-8 md:px-16 lg:px-20">
        {/* Header */}
        <SectionReveal>
          <p className="text-sm font-body text-white/60 mb-6">// Contact</p>
          <h1 className="font-heading italic text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-[-3px]">
            Get in Touch
          </h1>
          <p className="mt-4 text-white/60 font-body font-light max-w-lg">
            I&apos;d love to hear from you! Please use the form below to reach
            out, or connect with me on social media.
          </p>
        </SectionReveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
          {/* Left — Info */}
          <SectionReveal delay={0.1}>
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="font-heading italic text-3xl tracking-[-1px] mb-6">
                  Let&apos;s Build Something
                  <br />
                  Amazing Together
                </h2>
                <p className="text-white/60 font-body font-light leading-relaxed max-w-md">
                  Got a project in mind or just want to chat about code?
                  I&apos;m all ears (or rather, all emails and calls)! Reach
                  out, and let&apos;s turn your ideas into reality.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-white/80 hover:text-white transition-colors font-body group"
                >
                  <div className="liquid-glass h-10 w-10 rounded-[0.75rem] flex items-center justify-center group-hover:bg-white/5 transition-colors shrink-0">
                    <MailIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{site.email}</span>
                </a>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="flex items-center gap-3 text-white/80 hover:text-white transition-colors font-body group"
                >
                  <div className="liquid-glass h-10 w-10 rounded-[0.75rem] flex items-center justify-center group-hover:bg-white/5 transition-colors shrink-0">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <span className="text-sm">{site.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-white/60 font-body">
                  <div className="liquid-glass h-10 w-10 rounded-[0.75rem] flex items-center justify-center shrink-0">
                    <MapPinIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{site.location}</span>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3 mt-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass rounded-full px-4 py-2 text-xs font-body text-white/70 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  GitHub
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass rounded-full px-4 py-2 text-xs font-body text-white/70 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={site.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass rounded-full px-4 py-2 text-xs font-body text-white/70 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  LeetCode
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </SectionReveal>

          {/* Right — Form */}
          <SectionReveal delay={0.2}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="liquid-glass rounded-[1.25rem] p-8 md:p-10 flex flex-col items-center justify-center text-center min-h-[360px]"
              >
                <div className="liquid-glass h-16 w-16 rounded-full flex items-center justify-center mb-6">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-heading italic text-3xl tracking-[-1px]">
                  Message sent!
                </h3>
                <p className="text-sm text-white/70 font-body font-light mt-3 max-w-[32ch]">
                  Thank you for reaching out. I&apos;ll get back to you soon!
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="liquid-glass rounded-[1.25rem] p-8 md:p-10 flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-body text-white/50 uppercase tracking-wider"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-body text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-body text-white/50 uppercase tracking-wider"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-body text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs font-body text-white/50 uppercase tracking-wider"
                  >
                    Subject
                  </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-body text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                      placeholder="What is this about?"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-body text-white/50 uppercase tracking-wider"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-body text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors resize-none"
                    placeholder="Tell me about your project or just say hello..."
                  />
                </div>

                <button
                  type="submit"
                  className="liquid-glass-strong rounded-full px-6 py-3 flex items-center justify-center gap-2 text-sm font-medium font-body hover:bg-white/5 transition-colors mt-2"
                >
                  Send Message
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
