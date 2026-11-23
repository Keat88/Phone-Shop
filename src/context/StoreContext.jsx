import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { StoreContext } from "./store-context";
import { getProductById } from "../data/products";

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

const StoreProvider = ({ children }) => {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );
  const [cart, setCart] = useState(() => readStorage("mobilex-cart", []));
  const [wishlist, setWishlist] = useState(() => readStorage("mobilex-wishlist", []));
  const [user, setUser] = useState(() => readStorage("mobilex-user", null));
  const [toasts, setToasts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState(null);
  const toastId = useRef(0);

  useEffect(() => writeStorage("mobilex-cart", cart), [cart]);
  useEffect(() => writeStorage("mobilex-wishlist", wishlist), [wishlist]);
  useEffect(() => writeStorage("mobilex-user", user), [user]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("mobilex-theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  useEffect(() => {
    const locked = cartOpen || wishlistOpen || quickViewId !== null;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, wishlistOpen, quickViewId]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message, type = "success") => {
      const id = ++toastId.current;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      setTimeout(() => dismissToast(id), 3200);
    },
    [dismissToast]
  );

  const addToCart = useCallback(
    (productId, qty = 1) => {
      const product = getProductById(productId);
      if (!product || product.stock === 0) return;
      setCart((prev) => {
        const existing = prev.find((item) => item.id === productId);
        if (existing) {
          return prev.map((item) =>
            item.id === productId
              ? { ...item, qty: Math.min(item.qty + qty, product.stock) }
              : item
          );
        }
        return [...prev, { id: productId, qty: Math.min(qty, product.stock) }];
      });
      toast(`${product.name} added to cart`);
    },
    [toast]
  );

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const setCartQty = useCallback((productId, qty) => {
    const product = getProductById(productId);
    if (!product) return;
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, qty: Math.min(qty, product.stock) } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId) => {
      const product = getProductById(productId);
      if (!product) return;
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        toast(
          exists ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`,
          exists ? "info" : "success"
        );
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [toast]
  );

  const login = useCallback(
    (userData) => {
      setUser(userData);
      toast(`Welcome back, ${userData.name.split(" ")[0]}!`);
    },
    [toast]
  );

  const logout = useCallback(() => {
    setUser(null);
    toast("You have been signed out", "info");
  }, [toast]);

  const openCart = useCallback(() => {
    setWishlistOpen(false);
    setCartOpen(true);
  }, []);

  const openWishlist = useCallback(() => {
    setCartOpen(false);
    setWishlistOpen(true);
  }, []);

  const openQuickView = useCallback((id) => setQuickViewId(id), []);
  const closeQuickView = useCallback(() => setQuickViewId(null), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = getProductById(item.id);
        return sum + (product ? product.price * item.qty : 0);
      }, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      setCartQty,
      clearCart,
      wishlist,
      toggleWishlist,
      user,
      login,
      logout,
      toasts,
      toast,
      dismissToast,
      cartOpen,
      setCartOpen,
      openCart,
      wishlistOpen,
      setWishlistOpen,
      openWishlist,
      quickViewId,
      openQuickView,
      closeQuickView,
    }),
    [
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      setCartQty,
      clearCart,
      wishlist,
      toggleWishlist,
      user,
      login,
      logout,
      toasts,
      toast,
      dismissToast,
      cartOpen,
      openCart,
      wishlistOpen,
      openWishlist,
      quickViewId,
      openQuickView,
      closeQuickView,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export default StoreProvider;
