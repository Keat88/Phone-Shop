import { Headset, ShieldCheck, Tag, Users } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const features = [
  {
    icon: Users,
    title: "Trusted by Thousands",
    description: "50,000+ happy customers across Cambodia trust MobileX for their tech.",
  },
  {
    icon: Tag,
    title: "Best Prices Guaranteed",
    description: "Transparent pricing with price-match on identical genuine products.",
  },
  {
    icon: Headset,
    title: "Expert Support 24/7",
    description: "Real technicians, real answers — before and after every purchase.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty & Genuine",
    description: "Official manufacturer warranty on 100% of the products we sell.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16 bg-surface border-y border-line">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="The MobileX Difference"
          title="Why Choose Us"
          subtitle="We're not just a store — we're your long-term technology partner."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={i * 80}>
                <div className="group h-full flex flex-col items-start bg-page border border-line rounded-2xl p-6 hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
                  <div className="p-3 bg-accent/10 rounded-xl text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300 mb-5">
                    <Icon className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-bold text-ink text-base leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
