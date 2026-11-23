import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTelegram, FaYoutube } from "react-icons/fa6";
import { categories } from "../data/products";
import { siteInfo, socialLinks } from "../data/site";
import Newsletter from "./ui/Newsletter";

const socialIcons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  telegram: FaTelegram,
  youtube: FaYoutube,
};

const companyLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Services", to: "/service" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const supportLinks = [
  { label: "Create Account", to: "/register" },
  { label: "Sign In", to: "/login" },
  { label: "Delivery & Warranty", to: "/service" },
  { label: "Trade-In Quote", to: "/contact" },
  { label: "Get Support", to: "/contact" },
];

const payments = ["VISA", "Mastercard", "AMEX", "ABA Pay", "Wing"];

const Footer = () => {
  return (
    <footer className="bg-invert text-on-invert/70 border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-on-invert/10">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5" aria-label="MobileX home">
              <span className="w-9 h-9 rounded-xl bg-on-invert/10 flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-accent" />
              </span>
              <span className="text-xl font-bold tracking-tight text-on-invert">
                Mobile<span className="text-accent">X</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mt-5 max-w-xs">
              Your premium destination for genuine smartphones, tablets,
              wearables, and accessories — backed by official warranties and
              expert support.
            </p>
            <div className="flex items-center gap-2 mt-6">
              {socialLinks.map(({ label, href, key }) => {
                const Icon = socialIcons[key];
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`MobileX on ${label}`}
                    className="w-9 h-9 rounded-full border border-on-invert/15 flex items-center justify-center text-on-invert/60 hover:text-white hover:bg-accent hover:border-accent transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Shop categories">
            <h2 className="text-on-invert text-sm font-semibold uppercase tracking-wider mb-4">
              Shop
            </h2>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-accent transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Company">
            <h2 className="text-on-invert text-sm font-semibold uppercase tracking-wider mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Support">
            <h2 className="text-on-invert text-sm font-semibold uppercase tracking-wider mb-4">
              Support
            </h2>
            <ul className="space-y-2.5 text-sm">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-on-invert text-sm font-semibold uppercase tracking-wider mb-4">
              Newsletter
            </h2>
            <p className="text-sm mb-4">Exclusive deals, right to your inbox.</p>
            <Newsletter compact />
            <ul className="mt-6 space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                <a href={siteInfo.phoneHref} className="hover:text-accent transition-colors">
                  {siteInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                <a href={siteInfo.emailHref} className="truncate hover:text-accent transition-colors">
                  {siteInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
                {siteInfo.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-on-invert/50 text-center sm:text-left">
            © {new Date().getFullYear()} MobileX. All rights reserved. Crafted with
            care in Phnom Penh.
          </p>
          <ul className="flex items-center gap-2" aria-label="Accepted payment methods">
            {payments.map((p) => (
              <li
                key={p}
                className="text-[10px] font-semibold text-on-invert/60 border border-on-invert/15 rounded-md px-2 py-1"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
