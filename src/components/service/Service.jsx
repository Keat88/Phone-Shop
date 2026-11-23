import { Link } from "react-router-dom";
import {
  ArrowRight,
  CreditCard,
  Headset,
  MessageSquare,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const servicesList = [
  {
    id: 1,
    icon: Truck,
    title: "Express Doorstep Delivery",
    description:
      "Fast, secure shipping on all orders with real-time package tracking. Same-day delivery in Phnom Penh.",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Official Manufacturer Warranty",
    description:
      "Every device comes with genuine brand guarantees and hassle-free warranty claim support.",
  },
  {
    id: 3,
    icon: RefreshCw,
    title: "Trade-In & Upgrades",
    description:
      "Upgrade to the latest flagship by trading in your existing phone for competitive instant credit.",
  },
  {
    id: 4,
    icon: Wrench,
    title: "Device Repair & Service",
    description:
      "Certified technicians providing fast screen repairs, battery swaps, and software tune-ups.",
  },
  {
    id: 5,
    icon: CreditCard,
    title: "Flexible Payment Plans",
    description:
      "Pay over time with 0% interest installment options for 3, 6, or 12 months at checkout.",
  },
  {
    id: 6,
    icon: Headset,
    title: "24/7 Tech Consultation",
    description:
      "Our mobile experts are ready anytime to guide you toward the best tech choices.",
  },
];

const steps = [
  {
    icon: MessageSquare,
    title: "Tell us what you need",
    description: "Reach out via chat, phone, or in store — describe your device or service need.",
  },
  {
    icon: PackageCheck,
    title: "Get a transparent quote",
    description: "Fair, upfront pricing with no hidden fees. Approve before any work begins.",
  },
  {
    icon: Wrench,
    title: "We handle the rest",
    description: "Certified experts deliver, repair, or process your trade-in — fast.",
  },
  {
    icon: ShieldCheck,
    title: "Backed by warranty",
    description: "Every service includes a workmanship guarantee and follow-up support.",
  },
];

const Service = () => {
  return (
    <section className="w-full py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        <SectionHeading
          eyebrow="Our Services"
          title="What We Offer"
          subtitle="From seamless buying experiences to full after-sales care — explore our complete range of services."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 -mt-8">
          {servicesList.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={i * 70}>
                <div className="group h-full flex flex-col bg-surface border border-line rounded-2xl p-7 shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-bold text-ink mb-2">{service.title}</h3>
                  <p className="text-sm text-muted leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <Link
                    to="/contact"
                    className="mt-6 pt-4 border-t border-line flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent group-hover:gap-2.5 transition-all"
                  >
                    Request Service
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div>
          <SectionHeading
            eyebrow="Simple Process"
            title="How It Works"
            subtitle="Four steps from first contact to complete peace of mind."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 90}>
                  <div className="relative h-full bg-page border border-line rounded-2xl p-6">
                    <span className="absolute top-5 right-5 text-3xl font-bold text-line select-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-invert text-accent flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-base font-bold text-ink mb-2">{step.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="relative bg-invert border border-line rounded-3xl px-6 sm:px-12 py-12 text-center overflow-hidden">
          <div
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-on-invert">
              Need help choosing or fixing a device?
            </h2>
            <p className="text-sm sm:text-base text-on-invert/60 mt-3 max-w-xl mx-auto">
              Our specialists are online now. Get a free consultation or a
              no-obligation trade-in quote in minutes.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Link
                to="/contact"
                className="bg-accent hover:bg-accent-strong text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-all active:scale-95"
              >
                Contact an Expert
              </Link>
              <Link
                to="/shop"
                className="bg-on-invert/5 border border-on-invert/15 text-on-invert text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-on-invert/10 transition-all active:scale-95"
              >
                Browse Devices
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Service;
