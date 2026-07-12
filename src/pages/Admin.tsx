import { useState, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "../components/Icons";

interface Submission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

const ADMIN_USER = "admin";
const ADMIN_PASS = "Joyel@2024";

function getSubmissions(): Submission[] {
  return JSON.parse(localStorage.getItem("contact_submissions") || "[]");
}

function deleteSubmission(id: string) {
  const submissions = getSubmissions().filter((s) => s.id !== id);
  localStorage.setItem("contact_submissions", JSON.stringify(submissions));
}

function exportCSV(submissions: Submission[]) {
  const headers = ["Name", "Email", "Subject", "Message", "Date"];
  const rows = submissions.map((s) => [
    s.name,
    s.email,
    s.subject,
    `"${s.message.replace(/"/g, '""')}"`,
    new Date(s.timestamp).toLocaleString(),
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `contact-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem("admin_auth", "true");
      onLogin();
    } else {
      setError("Invalid credentials. Try again.");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <div className="liquid-glass h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="font-heading italic text-3xl">J</span>
          </div>
          <h1 className="font-heading italic text-3xl tracking-[-1px]">
            Admin Panel
          </h1>
          <p className="text-sm text-white/50 font-body mt-2">
            Sign in to view contact submissions
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="liquid-glass rounded-[1.25rem] p-8 flex flex-col gap-5"
        >
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400 font-body">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="username"
              className="text-xs font-body text-white/50 uppercase tracking-wider"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-body text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
              placeholder="Enter username"
              autoFocus
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-xs font-body text-white/50 uppercase tracking-wider"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-body text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            className="liquid-glass-strong rounded-full px-6 py-3 flex items-center justify-center gap-2 text-sm font-medium font-body hover:bg-white/5 transition-colors mt-2"
          >
            Sign In
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    setSubmissions(getSubmissions());
  }, [refreshKey]);

  const handleDelete = (id: string) => {
    deleteSubmission(id);
    setRefreshKey((k) => k + 1);
  };

  const handleExport = () => {
    exportCSV(submissions);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="border-b border-white/5 px-8 md:px-16 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="liquid-glass h-10 w-10 rounded-full flex items-center justify-center">
              <span className="font-heading italic text-lg">J</span>
            </div>
            <div>
              <h1 className="font-heading italic text-2xl tracking-[-0.5px]">
                Admin Dashboard
              </h1>
              <p className="text-xs text-white/40 font-body">
                Contact form submissions
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="liquid-glass rounded-full px-3 py-1 text-xs font-body text-white/60">
              {submissions.length} submission{submissions.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={onLogout}
              className="liquid-glass rounded-full px-4 py-2 text-xs font-body text-white/60 hover:text-white transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 md:px-16 py-8">
        <div className="max-w-6xl mx-auto">
          {submissions.length === 0 ? (
            <div className="liquid-glass rounded-[1.25rem] p-12 text-center">
              <div className="liquid-glass h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white/40"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <h3 className="font-heading italic text-2xl tracking-[-0.5px]">
                No submissions yet
              </h3>
              <p className="text-sm text-white/50 font-body font-light mt-2">
                Contact form submissions will appear here.
              </p>
            </div>
          ) : (
            <>
              <div className="flex justify-end mb-4">
                <button
                  onClick={handleExport}
                  className="liquid-glass rounded-full px-4 py-2 text-xs font-body text-white/70 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Export CSV
                </button>
              </div>

              <div className="space-y-3">
                <AnimatePresence>
                  {submissions.map((sub) => (
                    <motion.div
                      key={sub.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="liquid-glass rounded-[1rem] p-5 md:p-6"
                    >
                      <div className="flex flex-col md:flex-row md:items-start gap-4">
                        {/* Meta */}
                        <div className="shrink-0 md:w-56">
                          <p className="font-heading italic text-lg tracking-[-0.5px]">
                            {sub.name}
                          </p>
                          <a
                            href={`mailto:${sub.email}`}
                            className="text-xs text-white/50 font-body hover:text-white/80 transition-colors"
                          >
                            {sub.email}
                          </a>
                          <p className="text-[10px] text-white/30 font-body mt-1">
                            {new Date(sub.timestamp).toLocaleString()}
                          </p>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <span className="liquid-glass rounded-full px-2.5 py-0.5 text-[10px] text-white/60 font-body inline-block mb-2">
                            {sub.subject}
                          </span>
                          <p className="text-sm text-white/70 font-body font-light leading-relaxed">
                            {sub.message}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="shrink-0 flex md:flex-col gap-2">
                          <a
                            href={`mailto:${sub.email}?subject=Re: ${encodeURIComponent(sub.subject)}`}
                            className="liquid-glass rounded-full h-8 w-8 flex items-center justify-center text-white/40 hover:text-white transition-colors"
                            title="Reply via email"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect x="2" y="4" width="20" height="16" rx="2" />
                              <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                          </a>
                          <button
                            onClick={() => handleDelete(sub.id)}
                            className="liquid-glass rounded-full h-8 w-8 flex items-center justify-center text-white/40 hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [isAuthed, setIsAuthed] = useState(() => {
    return sessionStorage.getItem("admin_auth") === "true";
  });

  const handleLogout = () => {
    sessionStorage.removeItem("admin_auth");
    setIsAuthed(false);
  };

  if (!isAuthed) {
    return <LoginScreen onLogin={() => setIsAuthed(true)} />;
  }

  return <Dashboard onLogout={handleLogout} />;
}
