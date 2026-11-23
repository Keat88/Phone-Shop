import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Gem,
  Handshake,
  HeartHandshake,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import SmartImage from "../ui/SmartImage";

const stats = [
  { label: "Happy Customers", value: "50K+" },
  { label: "Products Available", value: "1,200+" },
  { label: "Official Brands", value: "25+" },
  { label: "Years Experience", value: "8+" },
];

const values = [
  {
    icon: Gem,
    title: "Authenticity First",
    description:
      "Every device is sourced through official channels. If it's not genuine, it's not on our shelves.",
  },
  {
    icon: Handshake,
    title: "Honest Pricing",
    description:
      "No hidden fees, no inflated 'discounts'. Transparent prices you can compare anywhere.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Obsession",
    description:
      "From first question to years-later repairs, our relationship doesn't end at checkout.",
  },
];

const trustPoints = [
  { icon: BadgeCheck, label: "100% Genuine Items" },
  { icon: Truck, label: "Fast Doorstep Delivery" },
  { icon: ShieldCheck, label: "Official Brand Warranty" },
  { icon: Users, label: "24/7 Expert Assistance" },
];

const ContentAbout = () => {
  return (
    <section className="w-full py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal className="flex flex-col items-start">
            <span className="inline-block bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4">
              About MobileX
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tight leading-tight">
              Your premier destination for{" "}
              <span className="text-accent">next-gen tech</span>
            </h1>

            <p className="text-muted text-base sm:text-lg leading-relaxed mt-6">
              Founded in Phnom Penh with a passion for innovation, MobileX
              delivers original smartphones, gadgets, and accessories right to
              your doorstep. We believe in high performance, transparent
              pricing, and customer service that goes above and beyond.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-8">
              {trustPoints.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 bg-surface border border-line rounded-xl px-4 py-3"
                >
                  <Icon className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-semibold text-ink">{label}</span>
                </div>
              ))}
            </div>

            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 mt-8 bg-ink text-page text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-accent hover:text-white transition-all active:scale-95"
            >
              Explore Our Products
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>

          <Reveal delay={120} className="relative flex justify-center items-center">
            <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-lift bg-elevated border border-line">
              <SmartImage
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=75"
                alt="Premium smartphones at the MobileX store"
                className="w-full h-full"
                imgClassName="hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-5 left-2 sm:left-6 bg-surface border border-line p-4 rounded-2xl shadow-lift hidden sm:flex items-center gap-3">
              <div className="p-2.5 bg-accent/10 rounded-xl text-accent">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] text-muted font-medium">Guaranteed Quality</p>
                <p className="text-sm font-bold text-ink">Verified Retailer</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-invert border border-line rounded-3xl p-8 sm:p-10 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center">
              <span className="text-3xl sm:text-4xl font-bold text-accent tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-on-invert/50 mt-1.5">
                {stat.label}
              </span>
            </div>
          ))}
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Our Values"
            title="What We Stand For"
            subtitle="Three principles guide every decision we make — from sourcing to support."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={i * 100}>
                  <div className="h-full bg-surface border border-line rounded-2xl p-7 shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-lg font-bold text-ink mb-2">{value.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="bg-surface border border-line rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Why customers trust MobileX
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3 max-w-2xl mx-auto leading-relaxed">
            8 years, 50,000+ customers, and a 4.9-star average rating. Every
            product genuine, every warranty official, every promise kept —
            that's how trust is built, one delivery at a time.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-strong text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-all active:scale-95"
            >
              Talk to Our Team
            </Link>
            <Link
              to="/service"
              className="bg-page border border-line text-ink text-sm font-semibold px-7 py-3.5 rounded-full hover:border-accent hover:text-accent transition-all active:scale-95"
            >
              See Our Services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContentAbout;
