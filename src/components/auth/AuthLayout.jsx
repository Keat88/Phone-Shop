import { Link } from "react-router-dom";
import { ArrowLeft, BadgeCheck, ShieldCheck, Smartphone, Truck } from "lucide-react";
import SmartImage from "../ui/SmartImage";

const AuthLayout = ({ eyebrow, title, subtitle, children }) => {
  return (
    <section className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-page">
      <div className="relative hidden lg:flex flex-col justify-between bg-invert p-12 overflow-hidden">
        <SmartImage
          src="https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1000&auto=format&fit=crop&q=70"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-invert via-invert/60 to-invert/30" />

        <Link to="/" className="relative flex items-center gap-2.5 w-fit" aria-label="MobileX home">
          <span className="w-9 h-9 rounded-xl bg-on-invert/10 flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-accent" />
          </span>
          <span className="text-xl font-bold tracking-tight text-on-invert">
            Mobile<span className="text-accent">X</span>
          </span>
        </Link>

        <div className="relative">
          <h2 className="text-3xl xl:text-4xl font-bold tracking-tight text-on-invert leading-tight max-w-md">
            Your world,
            <br />
            <span className="text-accent">connected.</span>
          </h2>
          <p className="text-on-invert/60 text-sm leading-relaxed mt-4 max-w-sm">
            Join 50,000+ customers who shop genuine tech with official
            warranties and expert support.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              [Truck, "Free express delivery over $500"],
              [ShieldCheck, "Official warranty on every product"],
              [BadgeCheck, "14-day hassle-free returns"],
            ].map(([Icon, label]) => (
              <li key={label} className="flex items-center gap-3 text-sm text-on-invert/80">
                <Icon className="w-4 h-4 text-accent flex-shrink-0" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-on-invert/40">
          © {new Date().getFullYear()} MobileX. All rights reserved.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center px-4 sm:px-8 py-12">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back Home
          </Link>

          <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 shadow-card animate-slide-up">
            <div className="flex flex-col items-center text-center mb-7">
              <span className="inline-block bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
                {eyebrow}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                {title}
              </h1>
              <p className="text-sm text-muted mt-2">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthLayout;
