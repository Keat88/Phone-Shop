import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { useStore } from "../../context/store-context";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Newsletter = ({ compact = false }) => {
  const { toast } = useStore();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setEmail("");
      toast("Subscribed! Watch your inbox for exclusive deals.");
    }, 800);
  };

  if (compact) {
    return (
      <form onSubmit={handleSubmit} noValidate className="w-full">
        <div className="flex gap-2">
          <label htmlFor="newsletter-compact" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-compact"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 min-w-0 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition-colors"
          />
          <button
            type="submit"
            disabled={sending}
            aria-label="Subscribe"
            className="p-2.5 px-4 bg-accent hover:bg-orange-600 text-white rounded-xl transition-colors disabled:opacity-60 cursor-pointer"
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
        {error && <p className="text-xs text-red-400 mt-2">{error}</p>}
      </form>
    );
  }

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16">
      <div className="max-w-7xl mx-auto bg-ink rounded-3xl px-6 sm:px-12 py-12 sm:py-16 relative overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent/20 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-lg text-center lg:text-left">
            <span className="inline-block text-accent text-[11px] font-semibold uppercase tracking-widest mb-3">
              Stay in the loop
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Get early access to drops & deals
            </h2>
            <p className="text-sm text-white/60 mt-3 leading-relaxed">
              Join 20,000+ subscribers. New arrivals, exclusive offers, and tech
              tips — straight to your inbox. No spam, ever.
            </p>
          </div>
          <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition-colors"
              />
              <button
                type="submit"
                disabled={sending}
                className="flex items-center justify-center gap-2 bg-accent hover:bg-orange-600 text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                {sending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                Subscribe
              </button>
            </div>
            {error && <p className="text-xs text-red-400 mt-2">{error}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
