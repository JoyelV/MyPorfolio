import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "../components/Icons";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center px-8">
      <div className="text-center max-w-md liquid-glass-strong rounded-3xl p-12 border border-white/10">
        <h1 className="font-heading italic text-6xl md:text-7xl leading-tight text-white mb-4">
          404
        </h1>
        <h2 className="font-heading italic text-2xl md:text-3xl text-white/90 mb-3">
          Page Not Found
        </h2>
        <p className="text-white/60 font-body font-light text-sm leading-relaxed mb-8">
          The page you are looking for doesn&apos;t exist or has been moved. Use the links below to find your way back.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="liquid-glass-strong rounded-full px-6 py-3 flex items-center justify-center gap-2 text-sm font-medium font-body hover:bg-white/5 transition-colors text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/projects"
            className="liquid-glass rounded-full px-6 py-3 flex items-center justify-center gap-2 text-sm font-medium font-body text-white/80 hover:text-white transition-colors"
          >
            View Projects
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
