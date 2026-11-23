# Mobile Shop - Full Project Source

Stack: React + Vite + Tailwind CSS. Binary assets not included: src/assets/hero.png, src/assets/vite.svg, src/assets/react.svg, public/.

## package.json
```json
{
  "name": "moview-website",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.3.3",
    "axios": "^1.19.0",
    "lucide-react": "^1.31.0",
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "react-icons": "^5.7.0",
    "react-router-dom": "^7.18.2",
    "tailwindcss": "^4.3.3"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.4",
    "eslint": "^10.8.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.3",
    "globals": "^17.7.0",
    "vite": "^8.2.1"
  }
}
```

## vite.config.js
```jsx
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
})
```

## index.html
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="https://i.pinimg.com/736x/4c/92/7b/4c927b48a896626d70b6d60d374e5115.jpg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Elect tronic shop</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## eslint.config.js
```jsx
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
```

## versel.json
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## src/App.jsx
```jsx
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./page/Home";
import Shop from "./components/shop/Shop";
import Service from "./components/service/Service";
import About from "./page/About";
import Contact from "./components/contact/Contact";
import { useLocation } from "react-router-dom";
import Login from "./page/Login";
import Register from "./page/Register";

const App = () => {
  const location = useLocation();
  const NottopBottom =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {!NottopBottom && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Routes>
      {!NottopBottom && <Footer />}
    </>
  );
};

export default App;
```

## src/index.css
```css
@import "tailwindcss";
```

## src/main.jsx
```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
```

## src/components/Footer.jsx
```jsx
import { MdPhonelinkSetup } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="px-6 pt-8 bg-slate-800 md:px-16 lg:px-36 w-full text-gray-300">
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500 pb-10">
        <div className="md:max-w-96">
         <div className="flex">
           <MdPhonelinkSetup size={'32'}/>
           <h3 className="text-2xl font-bold ">
            Mobile<span className="text-orange-400">X</span>
           </h3>
         </div>
          <p className="mt-6 text-sm">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Totam
            eaque nesciunt repellat officiis aliquam possimus molestiae rem,
            nisi, reiciendis ut, deserunt veritatis maiores eum et corporis
            porro dolore exercitationem. Odio?
          </p>
          <div className="flex items-center gap-2 mt-4">
            <img
              src="https://i.pinimg.com/736x/13/b8/73/13b8738f3c72db2bb07caacf8a8e5db2.jpg"
              alt="google play"
              className="h-10 w-auto border border-white rounded"
            />
            <img
              src="https://i.pinimg.com/1200x/9d/9e/82/9d9e82055328feaab2b512303f875195.jpg"
              alt="app store"
              className="h-10 w-auto border border-white rounded"
            />
          </div>
        </div>
        <div className="flex-1 flex items-start md:justify-end gap-20 md:gap-40">
          <div>
            <h2 className="font-semibold mb-5">Company</h2>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Shop</a>
              </li>
              <li>
                <a href="#">Contact us</a>
              </li>
              <li>
                <a href="#">Service</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold mb-5">Get in touch</h2>
            <div className="text-sm space-y-2">
              <p>+885965757413</p>
              <p>Vabdyvavdy929@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      <p className="pt-4 text-center text-sm pb-5">
        Copyright {new Date().getFullYear()} Â© Don't forget me ? I'm Keat
      </p>
    </footer>
  );
};

export default Footer;
```

## src/components/Navbar.jsx
```jsx
import { useState } from "react";
import { FaSearch, FaShoppingBag, FaUser } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

import { MdPhonelinkSetup } from "react-icons/md";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    {id:1, label: "Home", value: "/" },
    { id:2, label: "Shop", value: "/shop" },
    { id:3, label: "Service", value: "/service" },
    { id:4, label: "About", value: "/about" },
    { id:5, label: "Contact", value: "/contact" },
  ];

  return (
    <>
      <style>
        {`
                    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
                    *{
                        font-family: "Geist", sans-serif;
                    }
                `}
      </style>
      <div className="fixed w-full bg-white z-[9999]">
        <nav className="bg-white/40  px-6 md:px-12 lg:px-24 z-100 shadow-lg xl:px-40 py-4 flex items-center justify-between relative">
          <div className="flex gap-x-2 items-center">
            <MdPhonelinkSetup size={"35"} />
            <div className="flex flex-col space-y-0 ">
              <h1 className="md:text-2xl font-bold font-sans">
                Mobile<span className="text-orange-400 text-3xl">X</span>{" "}
              </h1>
              <p className="text-slate-500 uppercase">your world connected ?</p>
            </div>
          </div>

          <div className="hidden md:flex items-center bg-zinc-50 border border-zinc-200 rounded-lg px-1 py-1 gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.value}
                href="#"
                className={`px-4 font-bold py-1.5 rounded-full text-sm transition-colors ${item.label === "Products" ? "bg-white border border-zinc-200 font-medium text-zinc-800 hover:text-zinc-600" : "text-zinc-500 hover:text-zinc-400"}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-4 max-md:hidden">
            <div className="relative cursor-pointer">
              <FaShoppingBag size={"20"} />
              <button className="absolute -top-2 -right-3 text-xs text-white bg-blue-400 w-[18px] h-[18px] rounded-full">
                3
              </button>
            </div>
            <FaSearch size={"20"} />
            <FaUser size={"20"} />
          </div>
          <Link to={'/login'} className="cursor-pointer max-md:hidden px-7 py-2 bg-slate-500 hover:bg-slate-400 transition text-white duration-200 transition font-sans font-bold rounded-full">
            Login
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1"
          >
            <span
              className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-zinc-800 transition-opacity ${menuOpen ? "opacity-0" : ""}`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-zinc-800 transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            ></span>
          </button>

          {menuOpen && (
            <div className="absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50">
              {navItems.map((item) => (
                <NavLink
                onClick={()=> setMenuOpen(false) }
                  key={item.id}
                  to={item.value}
                  className={`px-4 py-2.5 rounded-lg text-sm ${item.label === "Products" ? "bg-zinc-50 font-medium text-zinc-800" : "text-zinc-500 hover:bg-zinc-50"}`}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link to={'/login'} className="cursor-pointer  px-7 py-2 bg-slate-500 hover:bg-slate-400 transition text-white duration-200 transition font-sans font-bold rounded-full">
                Login
              </Link>
            </div>
          )}
        </nav>
      </div>
    </>
  );
};

export default Navbar;
```

## src/components/Sidebar.jsx
```jsx
(empty file)
```

## src/components/about/ContentAbout.jsx
```jsx
const stats = [
  { label: "Happy Customers", value: "50K+" },
  { label: "Products Available", value: "1,200+" },
  { label: "Official Brands", value: "25+" },
  { label: "Years Experience", value: "8+" },
];
const ContentAbout = () => {
  return (
    <section className="w-full bg-white py-30 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Top Section: Heading & Grid Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Text Column */}
          <div className="flex flex-col items-start space-y-6">
            <span className="inline-block  text-orange-400 border border-orange-200/60 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
              About Our Store
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Your Premier Destination for{" "}
              <span className="text-orange-400">Next-Gen Tech</span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Founded with a passion for innovation, we deliver original
              smartphones, gadgets, and accessories right to your doorstep. We
              believe in high performance, transparent pricing, and customer
              service that goes above and beyond.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-2">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 rounded-full border border-orange-100 flex items-center justify-center text-orange-400 font-bold text-xs">
                  âœ“
                </div>
                <span className="text-sm font-semibold text-gray-800">
                  100% Genuine Items
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 rounded-full border border-orange-100 flex items-center justify-center text-orange-400 font-bold text-xs">
                  âœ“
                </div>
                <span className="text-sm font-semibold text-gray-800">
                  Fast Doorstep Delivery
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 rounded-full border border-orange-100 flex items-center justify-center text-orange-400 font-bold text-xs">
                  âœ“
                </div>
                <span className="text-sm font-semibold text-gray-800">
                  Official Brand Warranty
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 rounded-full border border-orange-100 flex items-center justify-center text-orange-400 font-bold text-xs">
                  âœ“
                </div>
                <span className="text-sm font-semibold text-gray-800">
                  24/7 Expert Assistance
                </span>
              </div>
            </div>
          </div>

          <div className="relative group flex justify-center items-center">
            <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-2xl bg-gray-100 border border-gray-100">
              <img
                src="https://i.pinimg.com/1200x/aa/d8/47/aad8479ecb799a1f02221a25adf10fe7.jpg"
                alt="Our Tech Store Showcase"
                className="w-full h-full object-cover hover:scale-105 duration-200 transition-transform"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 sm:left-4 bg-white/95 backdrop-blur-md border duration-200 transition-transform hover:-translate-x-1 border-gray-100 p-5 rounded-lg shadow-xl max-w-xs hidden sm:flex items-center space-x-4">
              <div className="p-3 bg-orange-50 rounded-xl text-orange-400">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">
                  Guaranteed Quality
                </p>
                <p className="text-sm font-bold text-gray-900">
                  Verified Retailer
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-50 border border-gray-100 rounded-3xl p-8 text-center">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center"
            >
              <span className="text-3xl sm:text-3xl font-extrabold text-orange-400 tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentAbout;
```

## src/components/contact/Contact.jsx
```jsx
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="w-full bg-white py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <span className="inline-block text-orange-400 border border-orange-200/60 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            Contact Us
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-gray-900">
            Get In Touch With Us
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mt-3 leading-relaxed">
            Have questions about our smartphones, delivery, or warranty? Send us a message or reach out using the info below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Info Cards */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            {/* Phone */}
            <div className="flex items-start space-x-4 bg-gray-50 border border-gray-100 rounded-lg hover:-translate-y-0.5 duration-200 transition-transform p-5">
              <div className="p-3 bg-orange-50 rounded-xl text-orange-300 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.826-1.47-5.11-3.754-6.58-6.58l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Call Us</h3>
                <p className="text-xs text-gray-500 mt-0.5">Monâ€“Sat, 9am to 6pm</p>
                <p className="text-sm font-semibold text-gray-800 mt-2">+885965757413</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4 bg-gray-50 border border-gray-100 hover:-translate-y-0.5 duration-200 transition-transform rounded-lg p-5">
              <div className="p-3 bg-orange-50 rounded-xl text-orange-300 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Email Us</h3>
                <p className="text-xs text-gray-500 mt-0.5">Our team will respond in 24h</p>
                <p className="text-sm font-semibold text-gray-800 mt-2">vabdyvavdy929@gmail.com</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start space-x-4 bg-gray-50 border border-gray-100 rounded-lg hover:-translate-y-0.5 duration-200 transition-transform p-5">
              <div className="p-3 bg-orange-50 rounded-xl text-orange-400 flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Visit Our Store</h3>
                <p className="text-xs text-gray-500 mt-0.5">Come say hello at our location</p>
                <p className="text-sm font-semibold text-gray-800 mt-2">#32 .58P Sen Sok, Phonm Penh</p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-2 bg-gray-50/50 border border-gray-100 rounded-lg p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center h-full py-12 space-y-4">
                <div className="w-16 h-16 bg-orange-100 text-orange-400 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Message Sent!</h3>
                <p className="text-sm text-gray-500 max-w-md">
                  Thank you for reaching out. A customer support representative will get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="mt-4 bg-orange-300 hover:bg-orange-400 text-white font-semibold text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-gray-700">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-orange-300 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-gray-700">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-orange-300 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry about product warranty..."
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-orange-300 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..."
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-orange-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full sm:w-auto self-start bg-orange-400 hover:bg-orange-500 text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg shadow-md shadow-orange-500/20 transition-all duration-200 active:scale-95"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
```

## src/components/home/Category.jsx
```jsx
const categories = [
  {
    id: 1,
    name: "Smartphones",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    name: "Tablets",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    name: "Smartwatches",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 4,
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 5,
    name: "Cases & Covers",
    image:
      "https://images.unsplash.com/photo-1601593378579-2d93e2501d54?w=400&auto=format&fit=crop&q=60",
  },
  {
    id: 6,
    name: "Chargers",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&auto=format&fit=crop&q=60",
  },
];
const Category = () => {
  return (
    <section className="w-full bg-white py-12 px-6 sm:px-12 lg:px-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 max-w-7xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wider text-gray-900">
          Shop by Category
        </h2>
        <a
          href="#"
          className="flex items-center space-x-1 text-xs sm:text-sm font-bold uppercase tracking-wide text-gray-900 hover:text-orange-500 transition-colors"
        >
          <span>View All Categories</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </a>
      </div>

    
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((category) => (
            <a
              key={category.id}
              href="#"
              className="group flex flex-col items-center justify-between bg-white border border-gray-100 rounded-md shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-full h-45 flex items-center justify-center p-2 mb-3 rounded-xl bg-gray-50 group-hover:bg-gray-100/70 transition-colors overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <span className="font-semibold text-gray-900 text-xs sm:text-sm text-center leading-tight group-hover:text-orange-500 transition-colors">
                {category.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
```

## src/components/home/FaQ.jsx
```jsx
import  { useState } from "react";

const FaQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqsData = [
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept major credit cards (Visa, MasterCard, American Express), digital wallets, and secure online payment options.",
    },
    {
      question: "How long does shipping take?",
      answer:
        "Standard delivery typically takes 2-5 business days. Express shipping options are available at checkout.",
    },
    {
      question: "Are all products original with warranty?",
      answer:
        "Yes, 100% of our products are genuine and come with official brand manufacturer warranties.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 14-day hassle-free return policy for unused items in original packaging.",
    },
    {
      question: "How can I track my order status?",
      answer:
        "Once your order is shipped, you will receive an email with a tracking code to follow your package in real time.",
    },
    {
      question: "Do you offer installment or 0% financing plans?",
      answer:
        "Yes, we offer 0% interest installment plans for 3, 6, and 12 months with selected partner banks at checkout.",
    },
    {
      question: "Can I trade in my old phone for a discount?",
      answer:
        "Absolutely. Bring your device to any store or request an online quote, and its trade-in value is applied instantly to your new purchase.",
    },
    {
      question: "Do you repair devices that were not purchased here?",
      answer:
        "Yes, our certified technicians service all major brands, regardless of where the device was originally purchased.",
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Badge & Header */}
        <span className="inline-block bg-orange-50 text-orange-500 border border-orange-200/60 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
          FAQ
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-gray-900">
          Frequently Asked Questions
        </h2>
        <p className="text-sm sm:text-base text-gray-500 mt-3 max-w-lg leading-relaxed">
          Everything you need to know about our products, delivery, warranties, and store policies.
        </p>

       
        <div className="w-full mt-10 flex flex-col gap-3 text-left">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-lg transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-orange-300 bg-orange-50/20 shadow-sm"
                    : "border-gray-100 bg-gray-50/50 hover:border-gray-200 hover:bg-gray-50"
                }`}
              >
                {/* Header Button */}
                <button
                  type="button"
                  className="flex items-center justify-between w-full p-5 text-left cursor-pointer focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span
                    className={`text-sm sm:text-base font-semibold transition-colors duration-200 ${
                      isOpen ? "text-orange-400" : "text-gray-900"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "bg-orange-400 border-orange-400 text-white rotate-180"
                        : "bg-white border-gray-200 text-gray-500"
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                  </span>
                </button>

                {/* Animated Body Content */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-5"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden px-5">
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-1 border-t border-orange-100/60">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaQ;
```

## src/components/home/Hero.jsx
```jsx

const Hero = () => {
  return (
    <div className="relative w-full min-h-[550px] flex items-center bg-cover bg-center bg-no-repeat bg-[url('https://i.pinimg.com/1200x/f6/6d/5c/f66d5ca01e3b4e493a341c6ea95ae4c5.jpg')] px-6 sm:px-12 lg:px-24 py-16">
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

      {/* Content Container */}
      <div className="relative z-10 max-w-2xl flex flex-col items-start space-y-6 text-white">
        {/* Badge */}
        <span className="inline-block  text-orange-400 border border-orange-400/40 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
          New Arrival
        </span>

        {/* Heading */}
        <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight hover:bg-amber-300 leading-tight text-white">
          Latest Smartphone{' '}
          <span className="text-orange-400/80">Unlimited Performance</span>
        </h1>

        {/* Description */}
        <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-xl">
          Experience cutting-edge technology, sleek designs, and top-tier processing speeds tailored to keep you ahead of the curve.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          <button className="bg-orange-400 hover:bg-orange-500 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg shadow-orange-500/30 hover:scale-105 active:scale-95">
            Shop Now
          </button>
          <button className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95">
            Explore More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
```

## src/components/home/PopularSection.jsx
```jsx


const products = [
  {
    id: 1,
    name: 'Apple iPhone 15 Pro',
    price: '999.00',
    rating: 5,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    price: '1,199.00',
    rating: 5,
    reviews: 99,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 3,
    name: 'OnePlus 12R 5G',
    price: '549.00',
    rating: 4,
    reviews: 75,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 4,
    name: 'Xiaomi 14 Ultra',
    price: '899.00',
    rating: 5,
    reviews: 80,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 5,
    name: 'Google Pixel 8 Pro',
    price: '799.00',
    rating: 4,
    reviews: 45,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 6,
    name: 'iPad Pro 12.9"',
    price: '1,099.00',
    rating: 5,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 7,
    name: 'Apple Watch Series 9',
    price: '399.00',
    rating: 4,
    reviews: 82,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 8,
    name: 'AirPods Pro (2nd Gen)',
    price: '249.00',
    rating: 5,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 9,
    name: 'Sony WH-1000XM5',
    price: '399.00',
    rating: 5,
    reviews: 187,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 10,
    name: 'Samsung Galaxy Z Flip 5',
    price: '999.00',
    rating: 4,
    reviews: 58,
    image: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=500&auto=format&fit=crop&q=60',
  },
];

const PopularSection = () => {
  return (
   <section className="w-full bg-white py-12 px-6 sm:px-12 lg:px-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 max-w-7xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-wider text-gray-900">
          Popular Products
        </h2>
        <a
          href="#"
          className="flex items-center space-x-1 text-xs sm:text-sm font-bold uppercase tracking-wide text-gray-900 hover:text-orange-500 transition-colors"
        >
          <span>View All Products</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="group relative flex flex-col justify-between bg-white border border-gray-100 rounded-lg p-4 shadow-sm hover:shadow-lg transition-all duration-300"
          >
            {/* Image Box */}
            <div className="w-full h-48 flex items-center justify-center  mb-4 overflow-hidden rounded-xl bg-gray-50 group-hover:bg-gray-100/60 transition-colors">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content Box */}
            <div className="flex flex-col flex-grow">
          
              <div className="w-6 h-[2px] bg-orange-500 mb-2" />

              <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-2 line-clamp-1">
                {product.name}
              </h3>

              <p className="text-xs text-gray-500 font-medium mb-3">
                From <span className="font-bold text-gray-900 text-sm">${product.price}</span>
              </p>

              {/* Rating & Cart Footer */}
              <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                <div className="flex items-center space-x-1">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-3.5 h-3.5 ${i < product.rating ? 'fill-current' : 'text-gray-200 fill-current'}`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400">({product.reviews})</span>
                </div>

                {/* Cart Button */}
                <button
                  aria-label="Add to Cart"
                  className="p-2 rounded-full border border-gray-200 text-gray-600 hover:text-white hover:bg-orange-400 hover:border-orange-300 transition-all duration-200 active:scale-90"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119.993z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PopularSection
```

## src/components/home/WhyChooseUs.jsx
```jsx
import { Headset, ShieldCheck, Tag, Users } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Trusted by Thousands",
    description: "50,000+ happy customers trust our service.",
  },
  {
    icon: Tag,
    title: "Best Prices Guaranteed",
    description: "Find the best prices on the latest mobiles.",
  },
  {
    icon: Headset,
    title: "Expert Support",
    description: "Get help from our experts anytime you need.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty & Genuine",
    description: "Official warranty on all products.",
  },
];
const WhyChooseUs = () => {
  return (
    <section className="w-full bg-white py-12 px-6 sm:px-12 lg:px-24">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-gray-800">
          Why Choose Us?
        </h2>
      </div>

      {/* Grid Cards Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="flex items-center space-x-4 bg-gray-50 border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex-shrink-0 p-3 bg-orange-50 rounded-xl text-orange-400">
                <Icon className="w-8 h-8 stroke-[1.75]" />
              </div>

              <div className="flex flex-col">
                <h3 className="font-bold text-gray-600 text-sm sm:text-base leading-snug">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChooseUs;
```

## src/components/service/Service.jsx
```jsx
const servicesList = [
  {
    id: 1,
    title: 'Express Doorstep Delivery',
    description: 'Fast, secure shipping on all smartphone orders with real-time GPS package tracking.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM18.75 18.75a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Official Manufacturer Warranty',
    description: 'Every device comes with genuine brand guarantees and hassle-free warranty claim support.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Trade-In & Upgrades',
    description: 'Upgrade to the latest flagship by trading in your existing phone for competitive instant credit.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Device Repair & Service',
    description: 'Certified technicians providing fast screen repairs, battery swaps, and software tune-ups.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l5.654-4.654m0 0l3.03-2.496c.14-.468.382-.89.766-1.208l5.877-5.877A2.652 2.652 0 0017.25 3l-5.877 5.877" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Flexible Payment Plans',
    description: 'Pay over time with 0% interest installment options available at checkout.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5pt1.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
  },
  {
    id: 6,
    title: '24/7 Tech Consultation',
    description: 'Our mobile experts are ready anytime to guide you toward the best tech choices.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a.596.596 0 01-.743-.362.596.596 0 01.037-.537l1.026-1.54C4.205 16.924 3 14.598 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
  },
];

const Service = () => {
  return (
    <section className="w-full  bg-white py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col mt-10 items-center text-center max-w-2xl mx-auto">
          <span className="inline-block bg-orange-50 text-orange-400 border border-orange-200/60 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            Our Services
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-gray-900">
            What We Offer
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mt-3 leading-relaxed">
            From seamless buying experiences to full after-sales care, explore our complete range of smartphone services.
          </p>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between bg-gray-50/50 border border-gray-100 rounded-lg p-6 hover:bg-white hover:border-orange-100 hover:shadow-lg transition-all duration-300"
            >
              <div>
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-400 flex items-center justify-center mb-5 group-hover:bg-orange-400 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-200 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100/80 flex items-center text-xs font-bold uppercase tracking-wider text-orange-400 group-hover:translate-x-1 transition-transform">
                <span>Learn More</span>
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
```

## src/components/shop/Shop.jsx
```jsx
import  { useState } from 'react';

const initialProducts = [
  {
    id: 1,
    name: 'Apple iPhone 15 Pro',
    category: 'Smartphones',
    price: 999,
    rating: 5,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Smartphones',
    price: 1199,
    rating: 5,
    reviews: 99,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 3,
    name: 'iPad Pro 12.9"',
    category: 'Tablets',
    price: 1099,
    rating: 5,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 4,
    name: 'Apple Watch Series 9',
    category: 'Smartwatches',
    price: 399,
    rating: 4,
    reviews: 82,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 5,
    name: 'AirPods Pro (2nd Gen)',
    category: 'Accessories',
    price: 249,
    rating: 5,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 6,
    name: '65W Fast Wall Charger',
    category: 'Chargers',
    price: 49,
    rating: 4,
    reviews: 45,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 7,
    name: 'OnePlus 12R 5G',
    category: 'Smartphones',
    price: 549,
    rating: 4,
    reviews: 75,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 8,
    name: 'Xiaomi 14 Ultra',
    category: 'Smartphones',
    price: 899,
    rating: 5,
    reviews: 80,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 9,
    name: 'Google Pixel 8 Pro',
    category: 'Smartphones',
    price: 799,
    rating: 4,
    reviews: 45,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 10,
    name: 'Samsung Galaxy Z Flip 5',
    category: 'Smartphones',
    price: 999,
    rating: 4,
    reviews: 58,
    image: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 11,
    name: 'Nothing Phone (2)',
    category: 'Smartphones',
    price: 599,
    rating: 4,
    reviews: 37,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 12,
    name: 'Samsung Galaxy Tab S9',
    category: 'Tablets',
    price: 799,
    rating: 4,
    reviews: 52,
    image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 13,
    name: 'iPad Air (5th Gen)',
    category: 'Tablets',
    price: 599,
    rating: 5,
    reviews: 91,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 14,
    name: 'Samsung Galaxy Watch 6',
    category: 'Smartwatches',
    price: 299,
    rating: 4,
    reviews: 66,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 15,
    name: 'Garmin Venu 3',
    category: 'Smartwatches',
    price: 449,
    rating: 5,
    reviews: 41,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 16,
    name: 'Sony WH-1000XM5',
    category: 'Accessories',
    price: 399,
    rating: 5,
    reviews: 187,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 17,
    name: 'JBL Flip 6 Speaker',
    category: 'Accessories',
    price: 129,
    rating: 4,
    reviews: 143,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 18,
    name: 'Anker PowerCore 20000mAh',
    category: 'Accessories',
    price: 59,
    rating: 5,
    reviews: 230,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 19,
    name: 'MagSafe Wireless Charger',
    category: 'Chargers',
    price: 39,
    rating: 4,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 20,
    name: '100W USB-C GaN Charger',
    category: 'Chargers',
    price: 79,
    rating: 5,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 21,
    name: 'iPhone 15 Silicone Case',
    category: 'Cases & Covers',
    price: 29,
    rating: 4,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1601593378579-2d93e2501d54?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 22,
    name: 'Galaxy S24 Clear Case',
    category: 'Cases & Covers',
    price: 19,
    rating: 4,
    reviews: 92,
    image: 'https://images.unsplash.com/photo-1601593378579-2d93e2501d54?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 23,
    name: 'iPad Pro Leather Folio',
    category: 'Cases & Covers',
    price: 89,
    rating: 5,
    reviews: 34,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: 24,
    name: 'AirPods Max',
    category: 'Accessories',
    price: 549,
    rating: 4,
    reviews: 73,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&auto=format&fit=crop&q=60',
  },
];

const categories = ['All', 'Smartphones', 'Tablets', 'Smartwatches', 'Accessories', 'Chargers', 'Cases & Covers'];

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Filter products by category and search query
  const filteredProducts = initialProducts
    .filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.id - b.id;
    });

  return (
    <section className="w-full bg-white  py-25 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col  gap-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <span className="inline-block  text-orange-400 border border-orange-200/60 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-gray-900">
            Shop All Products
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mt-2">
            Explore our complete lineup of genuine smartphones, wearables, and accessories.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50 border border-gray-100 p-4 rounded-lg">
          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-900 focus:outline-none focus:border-orange-500 transition-colors"
            />
            <svg
              className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold text-gray-800 focus:outline-none  transition-colors"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

    
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
  
          <aside className="lg:col-span-1 bg-gray-50/50 border border-gray-100 p-5 rounded-lg h-fit">
            <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-4 pb-2 border-b border-gray-200/60">
              Categories
            </h3>
            <div className="flex md:flex-col max-md:flex-wrap max-md:justify-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all text-left ${
                    selectedCategory === cat
                      ? 'bg-orange-400 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      selectedCategory === cat ? 'bg-orange-400 text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {cat === 'All'
                      ? initialProducts.length
                      : initialProducts.filter((p) => p.category === cat).length}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          {/* Product Grid */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 bg-gray-50/50 border border-gray-100 rounded-2xl text-center">
                <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
                <h4 className="font-bold text-gray-800 text-base">No Products Found</h4>
                <p className="text-xs text-gray-500 mt-1">Try adjusting your category selection or search query.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group flex flex-col justify-between bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    {/* Image Container */}
                    <div className="w-full h-48 flex items-center justify-center p-2 mb-4 overflow-hidden rounded-xl bg-gray-50 group-hover:bg-gray-100/60 transition-colors">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Content Box */}
                    <div className="flex flex-col flex-grow">
                      <div className="w-6 h-[2px] bg-orange-400 mb-2" />
                      <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-2 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 font-medium mb-3">
                        From <span className="font-bold text-gray-900 text-sm">${product.price.toFixed(2)}</span>
                      </p>

                      {/* Footer Rating & Cart */}
                      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                        <div className="flex items-center space-x-1">
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < product.rating ? 'fill-current' : 'text-gray-200 fill-current'
                                }`}
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-[11px] text-gray-400">({product.reviews})</span>
                        </div>

                        <button
                          aria-label="Add to Cart"
                          className="p-2 rounded-full border border-gray-200 text-gray-600 hover:text-white hover:bg-orange-400 hover:border-orange-400 transition-all duration-200 active:scale-90"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119.993z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
};

export default Shop;
```

## src/page/About.jsx
```jsx
import ContentAbout from "../components/about/ContentAbout";


const About = () => {
  return (
    <>
    <ContentAbout/>
    </>
  );
};

export default About;
```

## src/page/Home.jsx
```jsx
import Category from "../components/home/Category"
import FaQ from "../components/home/FaQ"
import Hero from "../components/home/Hero"
import PopularSection from "../components/home/PopularSection"
import WhyChooseUs from "../components/home/WhyChooseUs"


const Home = () => {
  return (
    <div className="py-20">
    <Hero/>
    <Category/>
    <PopularSection/>
    <WhyChooseUs/>
    <FaQ/>
    </div>
  )
}

export default Home
```

## src/page/Login.jsx
```jsx
import { useState } from "react";
import { FaArrowCircleLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }

    // Submit login credentials to your API
    console.log("Login Submitted:", formData);
  };

  return (
    <section className="bg-center bg-cover bg-no-repeat md:bg-[url('https://i.pinimg.com/1200x/bc/eb/2a/bceb2ab8f67dac92e31bab47da59c946.jpg')] min-h-screen w-full  py-16 px-6 sm:px-12 lg:px-24 flex items-center justify-center">
      <div className="w-full max-w-md  border max-md:bg-white/30 border-gray-100 rounded-lg p-4 sm:p-8 shadow-sm">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <span className="inline-block  text-orange-400 border border-orange-200/60 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            Welcome Back
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight max-md:text-gray-900 text-white">
            Sign In To Account
          </h1>
          <p className="text-xs sm:text-sm text-white max-md:text-gray-400 mt-1">
            Access your orders, saved items, and personalized account details.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-white text-xs rounded-xl p-3 font-medium text-center">
              {error}
            </div>
          )}

          {/* Email Address */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="text-xs font-bold uppercase tracking-wider text-white"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="text-xs font-bold uppercase tracking-wider text-white"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                className="w-full bg-white border border-gray-200 rounded-xl pl-4 pr-10 py-2.5 text-sm text-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  {showPassword ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.036 12.322a10.12 10.12 0 01-1.121-1.42 1.002 1.002 0 010-1.803C2.208 8.01 6.242 4.5 12 4.5c5.758 0 9.792 3.51 11.085 4.599.378.318.378.985 0 1.303-1.293 1.09-5.327 4.598-11.085 4.598-1.92 0-3.69-.39-5.236-1.078M12 15a3 3 0 100-6 3 3 0 000 6z"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
              <label
                htmlFor="rememberMe"
                className="text-xs text-white font-medium select-none"
              >
                Remember me
              </label>
            </div>
            <a
              href="#"
              className="text-xs text-orange-500 font-semibold hover:underline"
            >
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <Link
            type="submit"
            className="mt-2 w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-lg shadow-md shadow-orange-500/20 transition-all duration-200 active:scale-105"
          >
            Sign In
          </Link>

          {/* New User Link */}
          <p className="text-xs text-center text-gray-600 mt-3">
            Don't have an account?{" "}
            <Link
              to={"/register"}
              className="font-bold text-orange-500 hover:underline"
            >
              Create Account
            </Link>
          </p>
        </form>
         <Link to={'/'} className="flex gap-1 items-center max-md:text-black text-white group  hover:text-orange-600 duration-200 transition-transform"><FaArrowCircleLeft className="text-white max-md:text-black group-hover:-translate-x-0.5 group-hover:text-orange-400" size={'30'}/>Back Home</Link>
      </div>
    </section>
  );
};

export default Login;
```

## src/page/Register.jsx
```jsx
import { useState } from "react";
import { Link } from "react-router-dom";
const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!formData.agreeTerms) {
      setError("Please accept the Terms of Service to continue.");
      return;
    }

    // Submit registration API call
    setIsSuccess(true);
  };

  return (
    <section className="w-full bg-center bg-cover bg-no-repeat md:bg-[url('https://i.pinimg.com/1200x/bc/eb/2a/bceb2ab8f67dac92e31bab47da59c946.jpg')] min-h-screen   py-16 px-6 sm:px-12 lg:px-24 flex items-center justify-center">
      <div className="w-full max-w-md max-md:bg-white/30  border border-gray-100 rounded-lg p-4 sm:p-8 shadow-sm">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <span className="inline-block  text-orange-400 border border-orange-200/60 text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            Account
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white max-md:text-gray-900">
            Create An Account
          </h1>
          <p className="text-xs sm:text-sm text-white max-md:text-gray-400 mt-1">
            Join us to track orders, earn rewards, and check out faster.
          </p>
        </div>

        {isSuccess ? (
          <div className="flex flex-col items-center text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-orange-100 text-orange-400 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900">Welcome Aboard!</h3>
            <p className="text-xs sm:text-sm text-white max-md:text-gray-400 max-w-xs">
              Your account has been created successfully. You can now log in and
              start shopping.
            </p>
            <a
              href="#"
              className="mt-2 inline-block bg-orange-300 hover:bg-orange-400 text-white  font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow-md shadow-orange-500/20"
            >
              Go to Login
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-300 text-xs rounded-xl p-3 font-medium text-center">
                {error}
              </div>
            )}

            {/* Full Name */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="fullName"
                className="text-xs font-bold uppercase tracking-wider text-white"
              >
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
              />
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="email"
                className="text-xs font-bold uppercase tracking-wider text-white"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="password"
                className="text-xs font-bold uppercase tracking-wider text-white"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                  className="w-full bg-white border border-gray-200 rounded-xl pl-4 pr-10 py-2.5 text-sm text-gray-400 focus:outline-none focus:border-orange-400 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    {showPassword ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.036 123c1.291 4.338 5.308 7.5 10.064 7.5 4.756 0 8.773-3.162 10.065-7.5C20.875 7.662 16.857 4.5 12 4.5c-4.756 0-8.773 3.162-10.064 7.5zM12 15a3 3 0 100-6 3 3 0 000 6z"
                      />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="confirmPassword"
                className="text-xs font-bold uppercase tracking-wider text-gray-400"
              >
                Confirm Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-orange-400 transition-colors"
              />
            </div>

            {/* Terms Agreement Checkbox */}
            <div className="flex items-start space-x-2.5 pt-1">
              <input
                type="checkbox"
                id="agreeTerms"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="mt-0.5 w-4 h-4 rounded border-gray-300 text-orange-400 focus:ring-orange-600"
              />
              <label
                htmlFor="agreeTerms"
                className="text-xs text-gray-600 leading-tight"
              >
                I agree to the{" "}
                <a
                  href="#"
                  className="text-orange-400 font-semibold hover:underline"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  className="text-orange-400 font-semibold hover:underline"
                >
                  Privacy Policy
                </a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-2 text-center w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-md shadow-orange-500/20 transition-all duration-200 active:scale-105"
            >
              Sign Up
            </button>

            {/* Existing User Link */}
            <p className="text-xs text-center text-gray-600 mt-3">
              Already have an account?{" "}
              <Link
                to={"/login"}
                className="font-bold text-orange-400 hover:underline"
              >
                Sign In
              </Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
};

export default Register;
```

