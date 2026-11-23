import { Link } from "react-router-dom";
import { ArrowRight, Compass, Smartphone } from "lucide-react";

const NotFound = () => {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-24">
      <div className="max-w-lg mx-auto flex flex-col items-center text-center gap-5">
        <span className="w-16 h-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
          <Compass className="w-8 h-8" strokeWidth={1.75} />
        </span>
        <p className="text-7xl sm:text-8xl font-bold tracking-tight text-ink">
          4<span className="text-accent">0</span>4
        </p>
        <h1 className="text-xl sm:text-2xl font-bold text-ink">
          This page wandered off the grid
        </h1>
        <p className="text-sm text-muted leading-relaxed max-w-sm">
          The page you're looking for doesn't exist or has been moved. Let's get
          you back to the good stuff.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-ink text-page text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-accent hover:text-white transition-all active:scale-95"
          >
            <Smartphone className="w-4 h-4" /> Back Home
          </Link>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full transition-all active:scale-95"
          >
            Browse Shop
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
