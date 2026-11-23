import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw } from "lucide-react";
import Reveal from "../ui/Reveal";
import SmartImage from "../ui/SmartImage";

const PromoBanner = () => {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-8">
      <Reveal className="max-w-7xl mx-auto">
        <div className="relative bg-invert rounded-3xl overflow-hidden border border-line">
          <SmartImage
            src="https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=1200&auto=format&fit=crop&q=70"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-invert via-invert/80 to-transparent" />

          <div className="relative px-6 sm:px-12 py-12 sm:py-16 max-w-xl">
            <span className="inline-flex items-center gap-2 text-accent text-[11px] font-semibold uppercase tracking-widest mb-4">
              <RefreshCw className="w-4 h-4" /> Trade-In Program
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-on-invert leading-tight">
              Upgrade smarter.
              <br />
              Trade in & save up to <span className="text-accent">$400</span>
            </h2>
            <p className="text-sm sm:text-base text-on-invert/60 mt-4 leading-relaxed">
              Bring your current device — any brand, any condition — and get
              instant credit toward the latest flagship. Fair quotes, zero
              hassle.
            </p>
            <Link
              to="/service"
              className="group inline-flex items-center gap-2 mt-7 bg-accent hover:bg-accent-strong text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-all active:scale-95"
            >
              Get Your Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default PromoBanner;
