# Task: Elevate the UI of "MobileX" — premium electronics storefront

You are working in an existing React project at `D:\Etec center\Web frontend\react\Mobile Shop`.
Read the codebase before changing anything. Improve the UI/UX to a polished, premium
e-commerce level WITHOUT rewriting the architecture or breaking existing behavior.

## Current stack & conventions (must keep)
- React 19 + Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), react-router-dom v7,
  lucide-react icons (react-icons/fa6 only in Footer socials). No UI kit, no framer-motion.
- Design tokens in `src/index.css` via CSS variables + `@theme inline`:
  `page, surface, elevated, ink, muted, line, accent (#f97316 orange)`.
  ALWAYS use these token classes (bg-surface, text-ink, border-line…), never hard-coded
  grays — dark mode (`.dark` class) must keep working everywhere.
- Font: Geist (Google Fonts, loaded in index.html). Animations: `animate-fade-in`,
  `animate-slide-up`, `animate-scale-in`, `animate-toast-in`, `.reveal` + `Reveal.jsx`
  (IntersectionObserver), shadows `shadow-card` / `shadow-lift`.
  `prefers-reduced-motion` is respected globally — keep it that way.
- Global state: `src/context/StoreContext.jsx` + `useStore()` from `store-context.js`.
  Cart, wishlist, user, theme, toasts, drawer/quick-view open state, body scroll-lock.
  Persisted to localStorage (`mobilex-*` keys). All actions go through this context.
- Data: `src/data/products.js` — 24 products, 6 categories, 10 brands, `maxPrice`,
  helpers `formatPrice`, `discountPercent`, `getProductById`, plus `testimonials`, `faqs`.
  All images are remote Unsplash URLs. No backend; axios is installed but unused.
- Routes (App.jsx): `/` Home, `/shop`, `/service`, `/about`, `/contact`, `/login`,
  `/register`, `*`→Home. Auth pages hide Navbar/Footer/BackToTop. `ScrollToTop` on route change.
- Existing components: Navbar (sticky, blur, live search dropdown, account menu, mobile
  Drawer menu), Footer, CartDrawer, WishlistDrawer, ui/{Drawer, QuickView, ProductCard,
  ProductSkeleton, Toasts, Reveal, Rating, SectionHeading, Newsletter, BackToTop},
  home/{Hero, Category, PopularSection, PromoBanner, NewArrivals, WhyChooseUs,
  Testimonials, FaQ}, shop/Shop (sidebar filters: category/brand/price slider/rating/
  stock, 6 sorts, chips, Load More, skeletons, mobile filter drawer; URL params only
  for q/category/sort), auth/AuthLayout (split-screen).
- Style rules: JSX function components, no comments in code, rounded-full pills for
  buttons/badges, rounded-2xl/3xl cards, uppercase tracking-wider micro-labels,
  accent-orange highlights on dark `bg-ink` sections. Match this language exactly.

## Known gaps — fix these as part of the UI pass (priority order)
1. **Product detail page**: there is no `/product/:id` route; QuickView modal is the only
   detail UI. Add a real PDP (gallery, full specs, description, rating/reviews, stock,
   qty stepper, add-to-cart/wishlist, related products from same category). Link
   ProductCard image/name to it; keep QuickView as secondary. Add breadcrumb + back link.
2. **Checkout flow UI**: CartDrawer checkout only fires a demo toast. Add a `/checkout`
   page (order summary, shipping form with the same validation style as Contact,
   payment method selector incl. ABA Pay/Wing/cards, mock place-order → success screen,
   clearCart). Keep it clearly demo, no real payment.
3. **Modal/drawer accessibility**: `Drawer.jsx` and `QuickView.jsx` lack focus trap and
   focus restore. Add both; keep Escape/backdrop close and existing scroll-lock behavior.
4. **Shop filters in URL**: brand/price/rating/stock are local state only — make all
   filters shareable via searchParams (replace: true, delete defaults), keep the
   chip/reset logic. Remove the duplicate body-overflow lock in Shop (StoreProvider owns it).
5. **Image resilience**: remote Unsplash images have no error fallback. Add a reusable
   image component or onError handling (branded placeholder, keep fade-in).
6. **Rating.jsx**: integer stars only — support half stars (data uses integers, but
   average displays like 4.9 exist in Hero/About).
7. **Consistency polish**: NewArrivals lacks the mobile "View All" link that
   Category/PopularSection have; About.jsx is a redundant wrapper; Footer social links
   point to generic platform homepages; Register's Terms/Privacy are plain text;
   "Remember me" checkbox in Login is collected but unused; catch-all `*` renders Home
   instead of a styled 404 page — add a proper NotFound page.
8. **Micro-interactions & depth**: subtle hover lift on cards (shadow-card → shadow-lift),
   animated cart-count badge when items change, skeleton→content crossfade, staggered
   Reveal delays on grids, sticky add-to-cart bar on mobile PDP, empty states with
   illustration/icon + CTA for cart/wishlist/shop-no-results.
9. **Meta/SEO**: index.html has no Open Graph/Twitter tags — add them.

## Hard constraints
- Do NOT add new dependencies (no framer-motion, no headlessui, no swiper) — CSS
  transitions/keyframes + existing patterns only.
- Do NOT introduce a backend or real network calls; keep setTimeout mocks where flows
  are simulated, clearly labeled as demo.
- Do NOT break: dark mode, localStorage persistence, reduced-motion, existing routes,
  context API shape, toast system.
- Fully responsive: 360px phones → 1440px+ desktop. Test every breakpoint mentally
  against existing sm/lg/xl usage.
- Accessibility: keep/extend aria labels, roles, keyboard support, visible focus states.
- No code comments. Follow existing file/folder conventions (pages in src/page,
  features in src/components/<feature>, primitives in src/components/ui).

## Verification (required before finishing)
- `npm run lint` and `npm run build` must pass.
- Manually reason through: add to cart from card/QuickView/PDP, wishlist toggle sync
  across Navbar badge + drawers, filter → URL → reload round-trip, theme toggle on
  every new surface, Escape/focus behavior in all overlays.

Work incrementally: PDP first, then checkout, then a11y/filters, then polish. After each
step run lint/build. Summarize changed files at the end.
