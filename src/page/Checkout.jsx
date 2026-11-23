import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  Loader2,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";
import { useStore } from "../context/store-context";
import { formatPrice, getProductById } from "../data/products";
import SmartImage from "../components/ui/SmartImage";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FREE_SHIPPING_THRESHOLD = 500;
const SHIPPING_FEE = 5;

const paymentMethods = [
  { id: "aba", label: "ABA Pay", description: "Pay with your ABA mobile app", Icon: Smartphone },
  { id: "wing", label: "Wing", description: "Pay from your Wing wallet", Icon: Wallet },
  { id: "card", label: "Bank Card", description: "Visa, Mastercard or AMEX", Icon: CreditCard },
  { id: "cod", label: "Cash on Delivery", description: "Pay when your order arrives", Icon: Banknote },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  notes: "",
};

const Checkout = () => {
  const { cart, cartTotal, cartCount, setCartQty, clearCart, toast, user } = useStore();
  const [formData, setFormData] = useState(() => ({
    ...initialForm,
    name: user?.name ?? "",
    email: user?.email ?? "",
  }));
  const [payment, setPayment] = useState("aba");
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null);
  const successRef = useRef(null);

  useEffect(() => {
    if (order && successRef.current) successRef.current.focus();
  }, [order]);

  const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD || cart.length === 0 ? 0 : SHIPPING_FEE;
  const total = cartTotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (formData.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!EMAIL_RE.test(formData.email)) next.email = "Please enter a valid email address.";
    if (formData.phone.trim().replace(/\D/g, "").length < 8)
      next.phone = "Please enter a valid phone number.";
    if (formData.address.trim().length < 5) next.address = "Please enter your street address.";
    if (formData.city.trim().length < 2) next.city = "Please enter your city.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0 || !validate()) return;
    setPlacing(true);
    const snapshot = {
      ref: `MX-${Date.now().toString(36).toUpperCase()}`,
      total,
      items: cartCount,
      email: formData.email,
      payment: paymentMethods.find((m) => m.id === payment)?.label ?? "",
    };
    setTimeout(() => {
      setPlacing(false);
      setOrder(snapshot);
      clearCart();
      toast("Demo order placed — no real payment was processed.");
    }, 1200);
  };

  const inputClass = (field) =>
    `w-full bg-page border rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none transition-colors ${
      errors[field] ? "border-red-400 focus:border-red-500" : "border-line focus:border-accent"
    }`;

  if (order) {
    return (
      <section className="w-full px-4 sm:px-8 lg:px-16 py-20">
        <div className="max-w-lg mx-auto flex flex-col items-center text-center gap-5 animate-scale-in">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1
            ref={successRef}
            tabIndex={-1}
            className="text-3xl font-bold tracking-tight text-ink focus:outline-none"
          >
            Order confirmed!
          </h1>
          <p className="text-sm text-muted leading-relaxed max-w-md">
            Thanks for shopping with MobileX. A confirmation email would be sent
            to <span className="font-semibold text-ink">{order.email}</span> in a
            real store — this checkout is a demo.
          </p>
          <dl className="w-full bg-surface border border-line rounded-2xl p-6 shadow-card text-sm">
            <div className="flex items-center justify-between py-2 border-b border-line">
              <dt className="text-muted">Order reference</dt>
              <dd className="font-bold text-ink tracking-wider">{order.ref}</dd>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-line">
              <dt className="text-muted">Items</dt>
              <dd className="font-semibold text-ink">{order.items}</dd>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-line">
              <dt className="text-muted">Payment method</dt>
              <dd className="font-semibold text-ink">{order.payment}</dd>
            </div>
            <div className="flex items-center justify-between py-2">
              <dt className="text-muted">Total paid (demo)</dt>
              <dd className="text-lg font-bold text-accent">${formatPrice(order.total)}</dd>
            </div>
          </dl>
          <Link
            to="/shop"
            className="mt-2 inline-flex items-center gap-2 bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider px-8 py-4 rounded-full transition-all active:scale-95"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="w-full px-4 sm:px-8 lg:px-16 py-24">
        <div className="max-w-md mx-auto flex flex-col items-center text-center gap-4">
          <span className="w-16 h-16 rounded-full bg-elevated flex items-center justify-center">
            <ShoppingBag className="w-7 h-7 text-muted" />
          </span>
          <h1 className="text-2xl font-bold text-ink">Your cart is empty</h1>
          <p className="text-sm text-muted">
            Add some products before checking out.
          </p>
          <Link
            to="/shop"
            className="mt-2 bg-ink text-page text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-full hover:bg-accent hover:text-white transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted hover:text-accent transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Continue Shopping
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">Checkout</h1>
          <div className="flex items-start gap-2.5 bg-accent/5 border border-accent/20 text-muted text-xs rounded-xl p-3 mt-4 max-w-2xl">
            <CircleAlert className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
            Demo checkout: payments are fully simulated. No real payment requests
            are made and no card details are collected.
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-3 flex flex-col gap-6">
            <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-card">
              <h2 className="text-base font-bold text-ink mb-5">Shipping Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-name" className="text-xs font-bold uppercase tracking-wider text-ink">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="checkout-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    className={inputClass("name")}
                  />
                  {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-email" className="text-xs font-bold uppercase tracking-wider text-ink">
                    Email
                  </label>
                  <input
                    type="email"
                    id="checkout-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    className={inputClass("email")}
                  />
                  {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-phone" className="text-xs font-bold uppercase tracking-wider text-ink">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="checkout-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+855 12 345 678"
                    autoComplete="tel"
                    aria-invalid={!!errors.phone}
                    className={inputClass("phone")}
                  />
                  {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="checkout-city" className="text-xs font-bold uppercase tracking-wider text-ink">
                    City
                  </label>
                  <input
                    type="text"
                    id="checkout-city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Phnom Penh"
                    autoComplete="address-level2"
                    aria-invalid={!!errors.city}
                    className={inputClass("city")}
                  />
                  {errors.city && <p className="text-xs text-red-500">{errors.city}</p>}
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="checkout-address" className="text-xs font-bold uppercase tracking-wider text-ink">
                    Street Address
                  </label>
                  <input
                    type="text"
                    id="checkout-address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House #, street, district"
                    autoComplete="street-address"
                    aria-invalid={!!errors.address}
                    className={inputClass("address")}
                  />
                  {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="checkout-notes" className="text-xs font-bold uppercase tracking-wider text-ink">
                    Delivery Notes <span className="text-muted font-medium normal-case">(optional)</span>
                  </label>
                  <textarea
                    id="checkout-notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Landmark, preferred delivery time..."
                    className={`${inputClass("notes")} resize-none`}
                  />
                </div>
              </div>
            </div>

            <fieldset className="bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-card">
              <legend className="sr-only">Payment method</legend>
              <h2 className="text-base font-bold text-ink mb-5" aria-hidden="true">Payment Method</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {paymentMethods.map(({ id, label, description, Icon }) => {
                  const active = payment === id;
                  return (
                    <label
                      key={id}
                      className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-all has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent has-[:focus-visible]:outline-offset-2 ${
                        active
                          ? "border-accent bg-accent/5 shadow-card"
                          : "border-line hover:border-muted"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={id}
                        checked={active}
                        onChange={() => setPayment(id)}
                        className="sr-only"
                      />
                      <span
                        className={`p-2 rounded-lg flex-shrink-0 transition-colors ${
                          active ? "bg-accent text-white" : "bg-elevated text-muted"
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-sm font-semibold ${active ? "text-accent" : "text-ink"}`}>
                          {label}
                        </span>
                        <span className="block text-[11px] text-muted mt-0.5">{description}</span>
                      </span>
                      <span
                        className={`ml-auto mt-1 w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all ${
                          active ? "border-accent bg-accent" : "border-line"
                        }`}
                        aria-hidden="true"
                      />
                    </label>
                  );
                })}
              </div>
              <p className="flex items-center gap-2 text-[11px] text-muted mt-4">
                <Lock className="w-3.5 h-3.5 text-accent" />
                Simulated payment — nothing is charged and no card data is stored.
              </p>
            </fieldset>

            <button
              type="submit"
              disabled={placing}
              className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider py-4 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-60 cursor-pointer"
            >
              {placing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              {placing ? "Placing Order..." : `Place Demo Order · $${formatPrice(total)}`}
            </button>
          </form>

          <aside className="lg:col-span-2 bg-surface border border-line rounded-2xl p-6 shadow-card lg:sticky lg:top-24">
            <h2 className="text-base font-bold text-ink mb-4">
              Order Summary ({cartCount} {cartCount === 1 ? "item" : "items"})
            </h2>
            <ul className="flex flex-col divide-y divide-line max-h-80 overflow-y-auto">
              {cart.map((item) => {
                const product = getProductById(item.id);
                if (!product) return null;
                return (
                  <li key={item.id} className="flex gap-3 py-3 first:pt-0">
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-14 rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-ink truncate">{product.name}</p>
                      <p className="text-[11px] text-muted">${formatPrice(product.price)} each</p>
                      <div className="flex items-center justify-between mt-1.5">
                        <div className="flex items-center border border-line rounded-lg">
                          <button
                            type="button"
                            onClick={() => setCartQty(item.id, item.qty - 1)}
                            aria-label={`Decrease ${product.name} quantity`}
                            className="p-1 text-muted hover:text-ink cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-[11px] font-semibold text-ink">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setCartQty(item.id, item.qty + 1)}
                            disabled={item.qty >= product.stock}
                            aria-label={`Increase ${product.name} quantity`}
                            className="p-1 text-muted hover:text-ink disabled:opacity-40 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-bold text-ink">
                          ${formatPrice(product.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-4 pt-4 border-t border-line text-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-semibold text-ink">${formatPrice(cartTotal)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5" /> Express delivery
                </dt>
                <dd className={`font-semibold ${shipping === 0 ? "text-emerald-500" : "text-ink"}`}>
                  {shipping === 0 ? "Free" : `$${formatPrice(shipping)}`}
                </dd>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-line">
                <dt className="font-bold text-ink">Total</dt>
                <dd className="text-xl font-bold text-ink">${formatPrice(total)}</dd>
              </div>
            </dl>
            {shipping > 0 && (
              <p className="text-[11px] text-muted mt-3">
                Add ${formatPrice(FREE_SHIPPING_THRESHOLD - cartTotal)} more for free express delivery.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
