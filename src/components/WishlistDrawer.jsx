import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "../context/store-context";
import { formatPrice, getProductById } from "../data/products";
import Drawer from "./ui/Drawer";
import Rating from "./ui/Rating";
import SmartImage from "./ui/SmartImage";

const WishlistDrawer = () => {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    openCart,
  } = useStore();

  const close = () => setWishlistOpen(false);

  return (
    <Drawer
      open={wishlistOpen}
      onClose={close}
      title={`Wishlist (${wishlist.length})`}
    >
      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-16 gap-4">
          <span className="w-16 h-16 rounded-full bg-elevated flex items-center justify-center">
            <Heart className="w-7 h-7 text-muted" />
          </span>
          <div>
            <h3 className="font-semibold text-ink">Nothing saved yet</h3>
            <p className="text-sm text-muted mt-1">
              Tap the heart on any product to save it here.
            </p>
          </div>
          <Link
            to="/shop"
            onClick={close}
            className="bg-ink text-page text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-accent hover:text-white transition-colors"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col divide-y divide-line">
          {wishlist.map((id) => {
            const product = getProductById(id);
            if (!product) return null;
            return (
              <li key={id} className="flex gap-4 py-4 first:pt-0">
                <Link to={`/product/${product.id}`} onClick={close} className="flex-shrink-0">
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 rounded-xl"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                        {product.brand}
                      </p>
                      <h3 className="text-sm font-semibold text-ink truncate">
                        <Link
                          to={`/product/${product.id}`}
                          onClick={close}
                          className="hover:text-accent transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <Rating value={product.rating} />
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="p-1.5 text-muted hover:text-red-500 transition-colors cursor-pointer flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-2">
                    <span className="text-sm font-bold text-ink">
                      ${formatPrice(product.price)}
                    </span>
                    <button
                      type="button"
                      disabled={product.stock === 0}
                      onClick={() => {
                        addToCart(id);
                        setWishlistOpen(false);
                        openCart();
                      }}
                      className="flex items-center gap-1.5 bg-ink text-page text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 rounded-lg hover:bg-accent hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      {product.stock === 0 ? "Sold out" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
};

export default WishlistDrawer;
