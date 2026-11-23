import { Link } from "react-router-dom";
import { ArrowLeft, CircleAlert } from "lucide-react";
import Reveal from "../components/ui/Reveal";

const content = {
  terms: {
    eyebrow: "Legal",
    title: "Terms of Service",
    updated: "Last updated: January 2026",
    sections: [
      {
        heading: "1. About this demo",
        body: "MobileX is a demonstration storefront. Accounts, orders, and payments are simulated locally in your browser. No real products are sold, no real payments are processed, and no data is sent to a server.",
      },
      {
        heading: "2. Use of the site",
        body: "You may browse the catalog, manage a demo cart and wishlist, and place simulated orders. You agree not to misuse the site or attempt to disrupt its operation.",
      },
      {
        heading: "3. Products and pricing",
        body: "Product names, images, prices, and availability shown here are for demonstration purposes only and do not constitute a real offer of sale. Trademarks belong to their respective owners.",
      },
      {
        heading: "4. Demo accounts",
        body: "Sign-in accepts any valid-looking credentials. Account details are stored only in your browser's local storage and can be cleared at any time by clearing site data.",
      },
      {
        heading: "5. Limitation of liability",
        body: "This demo is provided as-is, without warranties of any kind. MobileX is not liable for any loss arising from the use of this demonstration site.",
      },
    ],
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    updated: "Last updated: January 2026",
    sections: [
      {
        heading: "1. Data we store",
        body: "MobileX stores your theme preference, demo cart, wishlist, and demo account details in your browser's local storage. This data never leaves your device.",
      },
      {
        heading: "2. Data we do not collect",
        body: "We do not collect payment card details, we do not run analytics or tracking scripts, and we do not send your form entries to any server. Contact and newsletter submissions are simulated.",
      },
      {
        heading: "3. Third-party content",
        body: "Product imagery is loaded from Unsplash and fonts from Google Fonts. These providers may receive standard request information such as your IP address when content loads.",
      },
      {
        heading: "4. Clearing your data",
        body: "You can remove all locally stored data at any time by clearing this site's data in your browser settings. Signing out removes the stored demo account.",
      },
      {
        heading: "5. Contact",
        body: "Questions about this demo policy can be sent through the contact page. Responses are simulated as part of the demonstration.",
      },
    ],
  },
};

const Legal = ({ variant }) => {
  const page = content[variant];
  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        <Link
          to="/register"
          className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted hover:text-accent transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Register
        </Link>
        <div>
          <span className="inline-block bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            {page.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            {page.title}
          </h1>
          <p className="text-xs text-muted mt-2">{page.updated}</p>
        </div>
        <div className="flex items-start gap-2.5 bg-accent/5 border border-accent/20 text-muted text-xs rounded-xl p-3">
          <CircleAlert className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
          This policy describes a demonstration project and is not legal advice.
        </div>
        <Reveal className="flex flex-col gap-6">
          {page.sections.map((section) => (
            <div
              key={section.heading}
              className="bg-surface border border-line rounded-2xl p-6 shadow-card"
            >
              <h2 className="text-base font-bold text-ink mb-2">{section.heading}</h2>
              <p className="text-sm text-muted leading-relaxed">{section.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Legal;
