import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useStore } from "../context/store-context";
import {
  discountPercent,
  formatPrice,
  getProductById,
  getProductGallery,
  getRelatedProducts,
} from "../data/products";
import Rating from "../components/ui/Rating";
import SmartImage from "../components/ui/SmartImage";
import ProductCard from "../components/ui/ProductCard";
import Reveal from "../components/ui/Reveal";

const StockStatus = ({ stock }) => {
  if (stock === 0)
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> Out of stock
      </span>
    );
  if (stock <= 8)
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-500">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Only {stock} left — order soon
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> In stock and ready to ship
    </span>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const productId = Number(id);
  const product = getProductById(productId);
  const { addToCart, toggleWishlist, wishlist } = useStore();

  const [qtyState, setQtyState] = useState({ id: productId, qty: 1 });
  const [galleryState, setGalleryState] = useState({ id: productId, index: 0 });
  const qty = qtyState.id === productId ? qtyState.qty : 1;
  const activeImage = galleryState.id === productId ? galleryState.index : 0;

  if (!product) {
    return (
      <section className="w-full px-4 sm:px-8 lg:px-16 py-24">
        <div className="max-w-md mx-auto flex flex-col items-center text-center gap-4">
          <span className="w-16 h-16 rounded-full bg-elevated flex items-center justify-center">
            <ShoppingBag className="w-7 h-7 text-muted" />
          </span>
          <h1 className="text-2xl font-bold text-ink">Product not found</h1>
          <p className="text-sm text-muted">
            This product doesn't exist or is no longer available.
          </p>
          <Link
            to="/shop"
            className="mt-2 bg-ink text-page text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-full hover:bg-accent hover:text-white transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  const gallery = getProductGallery(product);
  const related = getRelatedProducts(product);
  const inWishlist = wishlist.includes(product.id);
  const discount = discountPercent(product);
  const outOfStock = product.stock === 0;
  const setQty = (next) => setQtyState({ id: productId, qty: next });
  const setActiveImage = (index) => setGalleryState({ id: productId, index });

  const handleAdd = () => addToCart(product.id, qty);

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 pt-8 pb-28 lg:pb-16">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-3 h-3" /></li>
              <li>
                <Link to="/shop" className="hover:text-accent transition-colors">Shop</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-3 h-3" /></li>
              <li>
                <Link
                  to={`/shop?category=${encodeURIComponent(product.category)}`}
                  className="hover:text-accent transition-colors"
                >
                  {product.category}
                </Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="w-3 h-3" /></li>
              <li aria-current="page" className="text-ink font-medium truncate max-w-[160px] sm:max-w-none">
                {product.name}
              </li>
            </ol>
          </nav>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted hover:text-accent transition-colors w-fit"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Shop
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="flex flex-col gap-4 animate-fade-in">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-line bg-elevated shadow-card">
              <SmartImage
                key={gallery[activeImage]}
                src={gallery[activeImage]}
                alt={product.name}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 pointer-events-none">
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
                {product.isBestSeller && (
                  <span className="bg-surface/90 backdrop-blur text-ink border border-line text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full w-fit">
                    Best Seller
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3" role="group" aria-label="Product images">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-pressed={activeImage === i}
                  aria-label={`Show image ${i + 1} of ${gallery.length}`}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImage === i
                      ? "border-accent shadow-card"
                      : "border-line hover:border-muted opacity-70 hover:opacity-100"
                  }`}
                >
                  <SmartImage src={src} alt="" className="w-full h-full" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col animate-slide-up">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-muted mb-2">
              {product.brand} · {product.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
              {product.name}
            </h1>
            <div className="mt-3">
              <Rating value={product.rating} reviews={product.reviews} size="md" />
            </div>

            <div className="flex flex-wrap items-baseline gap-3 mt-5">
              <span className="text-3xl font-bold text-ink">
                ${formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <>
                  <span className="text-base text-muted line-through">
                    ${formatPrice(product.oldPrice)}
                  </span>
                  <span className="bg-accent/10 text-accent text-xs font-bold px-2.5 py-1 rounded-full">
                    −{discount}%
                  </span>
                </>
              )}
            </div>
            <div className="mt-3">
              <StockStatus stock={product.stock} />
            </div>

            <p className="text-sm sm:text-base text-muted leading-relaxed mt-6">
              {product.description}
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-center gap-2.5 bg-surface border border-line rounded-xl px-3.5 py-2.5 text-xs font-medium text-ink"
                >
                  <Check className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  {spec}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex items-center border border-line rounded-xl bg-surface">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  disabled={outOfStock || qty <= 1}
                  aria-label="Decrease quantity"
                  className="p-3 text-muted hover:text-ink disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-ink" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  disabled={outOfStock || qty >= product.stock}
                  aria-label="Increase quantity"
                  className="p-3 text-muted hover:text-ink disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                disabled={outOfStock}
                className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider py-4 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {outOfStock ? "Out of Stock" : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={inWishlist}
                aria-label={inWishlist ? "Remove from wishlist" : "Save to wishlist"}
                className={`p-3.5 rounded-xl border transition-all active:scale-90 cursor-pointer ${
                  inWishlist
                    ? "bg-accent border-accent text-white"
                    : "border-line text-muted hover:text-accent hover:border-accent"
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-line">
              {[
                [Truck, "Free express delivery", "On orders over $500"],
                [ShieldCheck, "Official warranty", "Every product, every brand"],
                [BadgeCheck, "14-day returns", "No questions asked"],
              ].map(([Icon, title, sub]) => (
                <div key={title} className="flex items-start gap-2.5">
                  <Icon className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-ink">{title}</p>
                    <p className="text-[11px] text-muted mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="inline-block bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
                  You May Also Like
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Related Products
                </h2>
              </div>
              <Link
                to={`/shop?category=${encodeURIComponent(product.category)}`}
                className="hidden sm:block text-xs font-semibold uppercase tracking-wider text-ink hover:text-accent transition-colors"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 80}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 inset-x-0 z-[70] lg:hidden bg-surface/95 backdrop-blur-lg border-t border-line px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-widest text-muted truncate">
            {product.brand}
          </p>
          <p className="text-base font-bold text-ink">
            ${formatPrice(product.price * qty)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          disabled={outOfStock}
          className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex-shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          {outOfStock ? "Sold Out" : "Add to Cart"}
        </button>
      </div>
    </section>
  );
};

export default ProductDetail;
