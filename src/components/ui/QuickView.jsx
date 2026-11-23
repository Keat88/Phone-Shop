import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Heart, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useStore } from "../../context/store-context";
import { discountPercent, formatPrice, getProductById } from "../../data/products";
import useFocusTrap from "../../hooks/useFocusTrap";
import Rating from "./Rating";
import SmartImage from "./SmartImage";

const QuickView = () => {
  const {
    quickViewId,
    closeQuickView,
    addToCart,
    toggleWishlist,
    wishlist,
    openCart,
  } = useStore();
  const [qtyState, setQtyState] = useState({ id: quickViewId, qty: 1 });
  const panelRef = useRef(null);
  const product = quickViewId !== null ? getProductById(quickViewId) : null;
  const qty = qtyState.id === quickViewId ? qtyState.qty : 1;
  const setQty = (updater) =>
    setQtyState({ id: quickViewId, qty: updater(qty) });

  useFocusTrap(panelRef, product !== null);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, closeQuickView]);

  if (!product) return null;

  const inWishlist = wishlist.includes(product.id);
  const discount = discountPercent(product);
  const outOfStock = product.stock === 0;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={closeQuickView}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} quick view`}
        tabIndex={-1}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface rounded-3xl shadow-lift animate-scale-in focus:outline-none"
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-surface/90 backdrop-blur border border-line text-muted hover:text-ink transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto md:min-h-[420px] bg-elevated overflow-hidden">
            <SmartImage
              src={product.image}
              alt={product.name}
              className="absolute inset-0 w-full h-full"
            />
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              {product.isNew && (
                <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full w-fit">
                  New
                </span>
              )}
              {discount > 0 && (
                <span className="bg-ink text-page text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full w-fit">
                  Save {discount}%
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-muted mb-1">
              {product.brand} · {product.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-ink tracking-tight mb-2">
              {product.name}
            </h2>
            <Rating value={product.rating} reviews={product.reviews} size="md" />

            <div className="flex items-baseline gap-2.5 mt-4">
              <span className="text-2xl font-bold text-ink">
                ${formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-sm text-muted line-through">
                  ${formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            <p className="text-sm text-muted leading-relaxed mt-4">
              {product.description}
            </p>

            <ul className="mt-4 space-y-1.5">
              {product.specs.slice(0, 4).map((spec) => (
                <li key={spec} className="flex items-center gap-2 text-xs text-ink">
                  <Check className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  {spec}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center border border-line rounded-xl">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={outOfStock}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-muted hover:text-ink disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-ink" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  disabled={outOfStock}
                  aria-label="Increase quantity"
                  className="p-2.5 text-muted hover:text-ink disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={inWishlist}
                aria-label={inWishlist ? "Remove from wishlist" : "Save to wishlist"}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                  inWishlist
                    ? "bg-accent border-accent text-white"
                    : "border-line text-muted hover:text-accent hover:border-accent"
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? "fill-current" : ""}`} />
              </button>
            </div>

            <button
              type="button"
              disabled={outOfStock}
              onClick={() => {
                addToCart(product.id, qty);
                closeQuickView();
                openCart();
              }}
              className="mt-4 flex items-center justify-center gap-2 w-full bg-ink text-page text-xs font-semibold uppercase tracking-wider py-3.5 rounded-xl hover:bg-accent hover:text-white transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {outOfStock ? "Out of Stock" : "Add to Cart"}
            </button>

            <p className="text-[11px] text-muted mt-3 text-center">
              {outOfStock
                ? "This item is currently unavailable."
                : "Free delivery · Official warranty · 14-day returns"}
            </p>

            <Link
              to={`/product/${product.id}`}
              onClick={closeQuickView}
              className="group mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent hover:text-accent-strong transition-colors"
            >
              View Full Details
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
