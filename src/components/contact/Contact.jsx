import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useStore } from "../../context/store-context";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const infoCards = [
  {
    icon: Phone,
    title: "Call Us",
    subtitle: "Mon–Sat, 9am to 6pm",
    value: "+855 96 575 7413",
    href: "tel:+855965757413",
  },
  {
    icon: Mail,
    title: "Email Us",
    subtitle: "We respond within 24 hours",
    value: "vabdyvavdy929@gmail.com",
    href: "mailto:vabdyvavdy929@gmail.com",
  },
  {
    icon: MapPin,
    title: "Visit Our Store",
    subtitle: "Come say hello",
    value: "#32, St. 58P, Sen Sok, Phnom Penh",
  },
  {
    icon: Clock,
    title: "Opening Hours",
    subtitle: "Weekend support available",
    value: "Mon–Sat 9:00–18:00 · Sun 10:00–16:00",
  },
];

const initialForm = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const { toast } = useStore();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (formData.name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(formData.email)) next.email = "Please enter a valid email address.";
    if (formData.subject.trim().length < 3) next.subject = "Please add a short subject.";
    if (formData.message.trim().length < 10)
      next.message = "Message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      toast("Message sent! We'll get back to you within 24 hours.");
    }, 1000);
  };

  const inputClass = (field) =>
    `w-full bg-page border rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none transition-colors ${
      errors[field] ? "border-red-400 focus:border-red-500" : "border-line focus:border-accent"
    }`;

  return (
    <section className="w-full py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <SectionHeading
          eyebrow="Contact Us"
          title="Get In Touch"
          subtitle="Questions about products, delivery, or warranty? Send us a message or reach out directly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="flex flex-col gap-4 lg:col-span-1">
            {infoCards.map((card, i) => {
              const Icon = card.icon;
              const Wrapper = card.href ? "a" : "div";
              return (
                <Reveal key={card.title} delay={i * 70}>
                  <Wrapper
                    {...(card.href ? { href: card.href } : {})}
                    className="flex items-start gap-4 bg-surface border border-line rounded-2xl p-5 shadow-card hover:shadow-lift hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <div className="p-3 bg-accent/10 rounded-xl text-accent flex-shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-ink text-sm">{card.title}</h3>
                      <p className="text-xs text-muted mt-0.5">{card.subtitle}</p>
                      <p className="text-sm font-semibold text-ink mt-2 break-words">
                        {card.value}
                      </p>
                    </div>
                  </Wrapper>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={100} className="lg:col-span-2">
            <div className="h-full bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-card">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center h-full py-12 gap-4 animate-scale-in">
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-ink">Message Sent!</h3>
                  <p className="text-sm text-muted max-w-md">
                    Thank you for reaching out. A customer support representative
                    will get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData(initialForm);
                    }}
                    className="mt-2 bg-ink text-page text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-accent hover:text-white transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-ink">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        aria-invalid={!!errors.name}
                        className={inputClass("name")}
                      />
                      {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-ink">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        aria-invalid={!!errors.email}
                        className={inputClass("email")}
                      />
                      {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-bold uppercase tracking-wider text-ink">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Inquiry about product warranty..."
                      aria-invalid={!!errors.subject}
                      className={inputClass("subject")}
                    />
                    {errors.subject && <p className="text-xs text-red-500">{errors.subject}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-ink">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Type your message here..."
                      aria-invalid={!!errors.message}
                      className={`${inputClass("message")} resize-none`}
                    />
                    {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-1 w-full sm:w-auto self-start inline-flex items-center justify-center gap-2 bg-accent hover:bg-orange-600 text-white text-xs font-semibold uppercase tracking-wider px-8 py-3.5 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-60 cursor-pointer"
                  >
                    {sending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {sending ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
