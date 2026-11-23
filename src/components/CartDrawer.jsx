import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "../context/store-context";
import { formatPrice, getProductById } from "../data/products";
import Drawer from "./ui/Drawer";
import SmartImage from "./ui/SmartImage";

const CartDrawer = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    setCartQty,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount,
  } = useStore();

  const close = () => setCartOpen(false);
  const freeShipping = cartTotal >= 500;

  return (
    <Drawer
      open={cartOpen}
      onClose={close}
      title={`Your Cart (${cartCount})`}
      footer={
        cart.length > 0 ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="text-lg font-bold text-ink">
                ${formatPrice(cartTotal)}
              </span>
            </div>
            <p className="text-[11px] text-muted">
              {freeShipping
                ? "You've unlocked free express delivery."
                : `Add $${formatPrice(500 - cartTotal)} more for free express delivery.`}
            </p>
            <Link
              to="/checkout"
              onClick={close}
              className="w-full flex items-center justify-center bg-accent hover:bg-accent-strong text-white text-xs font-semibold uppercase tracking-wider py-3.5 rounded-xl transition-all active:scale-95"
            >
              Checkout · ${formatPrice(cartTotal)}
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="w-full text-xs font-medium text-muted hover:text-red-500 transition-colors py-1 cursor-pointer"
            >
              Clear cart
            </button>
          </div>
        ) : null
      }
    >
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-16 gap-4">
          <span className="w-16 h-16 rounded-full bg-elevated flex items-center justify-center">
            <ShoppingBag className="w-7 h-7 text-muted" />
          </span>
          <div>
            <h3 className="font-semibold text-ink">Your cart is empty</h3>
            <p className="text-sm text-muted mt-1">
              Discover the latest tech in our shop.
            </p>
          </div>
          <Link
            to="/shop"
            onClick={close}
            className="bg-ink text-page text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-accent hover:text-white transition-colors"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col divide-y divide-line">
          {cart.map((item) => {
            const product = getProductById(item.id);
            if (!product) return null;
            return (
              <li key={item.id} className="flex gap-4 py-4 first:pt-0">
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
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${product.name} from cart`}
                      className="p-1.5 text-muted hover:text-red-500 transition-colors cursor-pointer flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-2">
                    <div className="flex items-center border border-line rounded-lg">
                      <button
                        type="button"
                        onClick={() => setCartQty(item.id, item.qty - 1)}
                        aria-label="Decrease quantity"
                        className="p-1.5 text-muted hover:text-ink cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold text-ink">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCartQty(item.id, item.qty + 1)}
                        disabled={item.qty >= product.stock}
                        aria-label="Increase quantity"
                        className="p-1.5 text-muted hover:text-ink disabled:opacity-40 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-ink">
                      ${formatPrice(product.price * item.qty)}
                    </span>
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

export default CartDrawer;
