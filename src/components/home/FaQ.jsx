import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../../data/products";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const FaQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16 bg-surface border-y border-line">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about products, delivery, warranties, and store policies."
        />

        <Reveal className="mt-10 flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-accent/40 bg-accent/5 shadow-card"
                    : "border-line bg-page hover:border-muted/40"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-button-${index}`}
                  className="flex items-center justify-between gap-4 w-full p-5 text-left cursor-pointer"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span
                    className={`text-sm sm:text-base font-semibold transition-colors ${
                      isOpen ? "text-accent" : "text-ink"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "bg-accent border-accent text-white rotate-180"
                        : "bg-surface border-line text-muted"
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden px-5">
                    <p className="text-sm text-muted leading-relaxed pt-3 border-t border-accent/20">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};

export default FaQ;
