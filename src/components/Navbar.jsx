import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Heart,
  LogOut,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Smartphone,
  Sun,
  User,
} from "lucide-react";
import { useStore } from "../context/store-context";
import { formatPrice, products } from "../data/products";
import useScrollLock from "../hooks/useScrollLock";
import Drawer from "./ui/Drawer";
import SmartImage from "./ui/SmartImage";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Service", to: "/service" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const SearchBox = ({ onDone, autoFocus = false }) => {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const { openQuickView } = useStore();
  const navigate = useNavigate();
  const boxRef = useRef(null);

  const results = query.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 5)
    : [];

  useEffect(() => {
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setFocused(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
    setFocused(false);
    onDone?.();
  };

  return (
    <div ref={boxRef} className="relative w-full">
      <form onSubmit={submit} role="search">
        <label htmlFor={autoFocus ? "search-mobile" : "search-desktop"} className="sr-only">
          Search products
        </label>
        <input
          id={autoFocus ? "search-mobile" : "search-desktop"}
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={(e) => e.key === "Escape" && setFocused(false)}
          placeholder="Search products, brands..."
          autoComplete="off"
          className="w-full bg-elevated border border-transparent rounded-full pl-10 pr-4 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-accent focus:bg-surface transition-colors"
        />
        <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </form>

      {focused && query.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-line rounded-2xl shadow-lift overflow-hidden animate-scale-in z-50">
          {results.length === 0 ? (
            <p className="px-4 py-4 text-sm text-muted">
              No products match “{query}”.
            </p>
          ) : (
            <ul>
              {results.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      openQuickView(p.id);
                      setQuery("");
                      setFocused(false);
                      onDone?.();
                    }}
                    className="flex items-center gap-3 w-full px-3 py-2.5 hover:bg-elevated transition-colors text-left cursor-pointer"
                  >
                    <SmartImage
                      src={p.image}
                      alt=""
                      className="w-10 h-10 rounded-lg flex-shrink-0"
                    />
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-medium text-ink truncate">
                        {p.name}
                      </span>
                      <span className="block text-[11px] text-muted">
                        {p.category}
                      </span>
                    </span>
                    <span className="text-sm font-semibold text-ink flex-shrink-0">
                      ${formatPrice(p.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            onClick={submit}
            className="w-full px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-accent border-t border-line hover:bg-elevated transition-colors text-left cursor-pointer"
          >
            See all results for “{query}”
          </button>
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const {
    theme,
    toggleTheme,
    cartCount,
    wishlist,
    openCart,
    openWishlist,
    user,
    logout,
  } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target))
        setAccountOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useScrollLock(menuOpen);

  const iconButton =
    "relative p-2.5 rounded-full text-ink hover:bg-elevated transition-colors cursor-pointer";

  const linkClass = ({ isActive }) =>
    `relative px-3.5 py-2 text-sm font-medium transition-colors rounded-full ${
      isActive ? "text-ink bg-elevated" : "text-muted hover:text-ink hover:bg-elevated/60"
    }`;

  return (
    <>
      <div className="bg-invert text-on-invert/80 text-center text-[11px] sm:text-xs font-medium px-4 py-2">
        Free express delivery on orders over $500 · 0% installment plans available
      </div>

      <header className="sticky top-0 z-[80] bg-surface/85 backdrop-blur-lg border-b border-line">
        <nav
          className="max-w-7xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-8 lg:px-16 h-16"
          aria-label="Main navigation"
        >
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="MobileX home">
            <span className="w-9 h-9 rounded-xl bg-invert flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-accent" />
            </span>
            <span className="text-xl font-bold tracking-tight text-ink">
              Mobile<span className="text-accent">X</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1 h-1 rounded-full bg-accent transition-opacity ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden xl:block w-64">
            <SearchBox />
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => setMobileSearch((v) => !v)}
              className={`${iconButton} xl:hidden`}
              aria-label="Toggle search"
              aria-expanded={mobileSearch}
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className={iconButton}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={openWishlist}
              className={`${iconButton} hidden sm:block`}
              aria-label={`Wishlist, ${wishlist.length} items`}
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span
                  key={wishlist.length}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold text-white bg-accent rounded-full animate-badge-pop"
                >
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              className={iconButton}
              aria-label={`Cart, ${cartCount} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold text-white bg-accent rounded-full animate-badge-pop"
                >
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div ref={accountRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setAccountOpen((v) => !v)}
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                  aria-label="Account menu"
                  className="ml-1 w-9 h-9 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center cursor-pointer hover:bg-accent-strong transition-colors"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>
                {accountOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full mt-2 w-56 bg-surface border border-line rounded-2xl shadow-lift overflow-hidden animate-scale-in"
                  >
                    <div className="px-4 py-3 border-b border-line">
                      <p className="text-sm font-semibold text-ink truncate">{user.name}</p>
                      <p className="text-xs text-muted truncate">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountOpen(false);
                        openWishlist();
                      }}
                      className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-ink hover:bg-elevated transition-colors cursor-pointer"
                    >
                      <Heart className="w-4 h-4 text-muted" /> My Wishlist
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountOpen(false);
                        logout();
                      }}
                      className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-elevated transition-colors border-t border-line cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-2 ml-1 bg-ink text-page text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <User className="w-3.5 h-3.5" /> Login
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`${iconButton} lg:hidden`}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>

        {mobileSearch && (
          <div className="xl:hidden border-t border-line px-4 sm:px-8 py-3 animate-fade-in">
            <SearchBox autoFocus onDone={() => setMobileSearch(false)} />
          </div>
        )}
      </header>

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} title="Menu" side="left">
        <div className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-accent/10 text-accent"
                    : "text-ink hover:bg-elevated"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="border-t border-line mt-3 pt-3 flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openWishlist();
              }}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-ink hover:bg-elevated transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-muted" /> Wishlist
              </span>
              <span className="text-xs text-muted">{wishlist.length}</span>
            </button>

            {user ? (
              <>
                <div className="px-4 py-3">
                  <p className="text-sm font-semibold text-ink">{user.name}</p>
                  <p className="text-xs text-muted">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    logout();
                  }}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-elevated transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 mt-2 bg-ink text-page text-xs font-semibold uppercase tracking-wider px-5 py-3.5 rounded-xl hover:bg-accent hover:text-white transition-colors"
              >
                <User className="w-4 h-4" /> Login / Register
              </Link>
            )}
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default Navbar;
