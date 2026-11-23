import { Quote } from "lucide-react";
import { testimonials } from "../../data/products";
import Rating from "../ui/Rating";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const Testimonials = () => {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Loved by Tech Enthusiasts"
          subtitle="Real reviews from verified buyers who made the switch to MobileX."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 100}>
              <figure className="h-full flex flex-col bg-surface border border-line rounded-2xl p-6 shadow-card hover:shadow-lift transition-shadow duration-300">
                <Quote className="w-7 h-7 text-accent/30 mb-4" aria-hidden="true" />
                <blockquote className="text-sm text-ink leading-relaxed flex-grow">
                  “{t.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3 mt-6 pt-5 border-t border-line">
                  <span
                    className="w-10 h-10 rounded-full bg-accent/10 text-accent font-bold text-sm flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    {t.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-[11px] text-muted truncate">{t.role}</p>
                  </div>
                  <div className="ml-auto flex-shrink-0">
                    <Rating value={t.rating} />
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
