import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, ShieldCheck, Truck } from "lucide-react";
import SmartImage from "../ui/SmartImage";

const Hero = () => {
  return (
    <section className="relative w-full bg-invert overflow-hidden">
      <div
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-accent/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-20 w-[360px] h-[360px] rounded-full bg-accent/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start animate-slide-up">
          <span className="inline-flex items-center gap-2 text-accent border border-accent/30 bg-accent/10 text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            New Season Drop 2026
          </span>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05] text-on-invert">
            Technology that
            <br />
            feels like the
            <span className="text-accent"> future.</span>
          </h1>

          <p className="text-on-invert/60 text-base sm:text-lg leading-relaxed max-w-lg mt-6">
            Discover genuine flagship smartphones, pro tablets, and premium
            audio — with official warranty, honest pricing, and delivery to
            your door.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 bg-accent hover:bg-accent-strong text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-all duration-300 active:scale-95"
            >
              Shop the Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/service"
              className="inline-flex items-center gap-2 bg-on-invert/5 hover:bg-on-invert/10 text-on-invert border border-on-invert/15 text-sm font-semibold px-7 py-3.5 rounded-full backdrop-blur transition-all duration-300 active:scale-95"
            >
              Explore Services
            </Link>
          </div>

          <dl className="flex items-center gap-8 sm:gap-10 mt-12">
            {[
              ["50K+", "Happy customers"],
              ["25+", "Official brands"],
              ["4.9/5", "Average rating"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-2xl sm:text-3xl font-bold text-on-invert">{value}</dd>
                <dd className="text-[11px] uppercase tracking-wider text-on-invert/40 mt-1">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-in">
          <div className="relative rounded-3xl overflow-hidden border border-on-invert/10 aspect-[4/3] shadow-lift">
            <SmartImage
              src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=1000&auto=format&fit=crop&q=80"
              alt="Apple iPhone 15 Pro in natural titanium"
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-on-invert/60">
                  Featured
                </p>
                <p className="text-lg font-bold text-on-invert">iPhone 15 Pro</p>
              </div>
              <Link
                to="/product/1"
                className="bg-on-invert/10 backdrop-blur border border-on-invert/20 text-on-invert text-xs font-semibold px-4 py-2 rounded-full hover:bg-accent hover:border-accent hover:text-white transition-colors whitespace-nowrap"
              >
                From $999
              </Link>
            </div>
          </div>

          <div className="absolute -top-4 -left-3 sm:-left-6 bg-on-invert/10 backdrop-blur-lg border border-on-invert/15 rounded-2xl px-4 py-3 flex items-center gap-3 animate-slide-up">
            <BadgeCheck className="w-5 h-5 text-accent" />
            <div>
              <p className="text-xs font-bold text-on-invert">100% Genuine</p>
              <p className="text-[10px] text-on-invert/50">Verified products only</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-on-invert/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            [Truck, "Free express delivery", "On orders over $500"],
            [ShieldCheck, "Official warranty", "Every product, every brand"],
            [BadgeCheck, "14-day returns", "No questions asked"],
          ].map(([Icon, title, sub]) => (
            <div key={title} className="flex items-center gap-3">
              <Icon className="w-5 h-5 text-accent flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-on-invert">{title}</p>
                <p className="text-[11px] text-on-invert/40">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
