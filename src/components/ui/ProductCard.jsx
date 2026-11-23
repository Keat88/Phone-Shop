import { useState } from "react";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useStore } from "../../context/store-context";
import { discountPercent, formatPrice } from "../../data/products";
import Rating from "./Rating";

const StockIndicator = ({ stock }) => {
  if (stock === 0)
    return (
      <span className="flex items-center gap-1.5 text-[11px] font-medium text-red-500">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> Out of stock
      </span>
    );
  if (stock <= 8)
    return (
      <span className="flex items-center gap-1.5 text-[11px] font-medium text-amber-500">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> Only {stock} left
      </span>
    );
  return (
    <span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-500">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> In stock
    </span>
  );
};

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist, openQuickView } = useStore();
  const [imageLoaded, setImageLoaded] = useState(false);
  const inWishlist = wishlist.includes(product.id);
  const discount = discountPercent(product);
  const outOfStock = product.stock === 0;

  return (
    <article className="group flex flex-col bg-surface border border-line rounded-2xl p-4 shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
      <div className="relative w-full aspect-[4/3] mb-4 overflow-hidden rounded-xl bg-elevated">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-line/60" aria-hidden="true" />
        )}
        <button
          type="button"
          onClick={() => openQuickView(product.id)}
          className="absolute inset-0 w-full h-full cursor-pointer"
          aria-label={`Quick view ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover p-0 group-hover:scale-105 transition-all duration-500 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>

        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 pointer-events-none">
          {product.isNew && (
            <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full w-fit">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="bg-ink text-page text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full w-fit">
              -{discount}%
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-surface/90 backdrop-blur text-ink border border-line text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full w-fit">
              Best Seller
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={inWishlist}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full border backdrop-blur transition-all duration-200 active:scale-90 cursor-pointer ${
            inWishlist
              ? "bg-accent border-accent text-white"
              : "bg-surface/90 border-line text-muted hover:text-accent hover:border-accent"
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? "fill-current" : ""}`} />
        </button>

        <button
          type="button"
          onClick={() => openQuickView(product.id)}
          className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-ink/85 backdrop-blur text-white text-[11px] font-semibold px-3.5 py-1.5 rounded-full opacity-0 group-hover:opacity-100 focus-visible:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 cursor-pointer whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5" /> Quick View
        </button>

        {outOfStock && (
          <div className="absolute inset-0 bg-surface/60 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
            <span className="bg-ink text-page text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
              Sold Out
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted">
            {product.brand}
          </span>
          <StockIndicator stock={product.stock} />
        </div>

        <h3 className="font-semibold text-ink text-sm leading-tight mb-2 line-clamp-1">
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            className="text-left hover:text-accent transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <Rating value={product.rating} reviews={product.reviews} />

        <div className="flex items-baseline gap-2 mt-2 mb-3">
          <span className="font-bold text-ink text-base">
            ${formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-muted line-through">
              ${formatPrice(product.oldPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product.id)}
          disabled={outOfStock}
          className="mt-auto flex items-center justify-center gap-2 w-full bg-ink text-page text-xs font-semibold uppercase tracking-wider py-2.5 rounded-xl hover:bg-accent hover:text-white transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-ink disabled:hover:text-page cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          {outOfStock ? "Unavailable" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
