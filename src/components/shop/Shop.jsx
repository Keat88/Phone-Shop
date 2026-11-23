import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Star, X } from "lucide-react";
import { brands, categories, maxPrice, products } from "../../data/products";
import useScrollLock from "../../hooks/useScrollLock";
import ProductCard from "../ui/ProductCard";
import ProductSkeleton from "../ui/ProductSkeleton";
import Drawer from "../ui/Drawer";

const PAGE_SIZE = 9;

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "popular", label: "Most Popular" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

const FilterPanel = ({
  category,
  onCategory,
  selectedBrands,
  onToggleBrand,
  priceCap,
  onPriceCap,
  minRating,
  onMinRating,
  inStockOnly,
  onInStockOnly,
}) => (
  <div className="flex flex-col gap-7">
    <div>
      <h3 className="font-bold text-ink text-xs uppercase tracking-wider mb-3 pb-2 border-b border-line">
        Categories
      </h3>
      <div className="flex flex-col gap-1">
        {["All", ...categories.map((c) => c.name)].map((cat) => {
          const count =
            cat === "All"
              ? products.length
              : products.filter((p) => p.category === cat).length;
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategory(cat)}
              aria-pressed={active}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all text-left cursor-pointer ${
                active
                  ? "bg-accent text-white"
                  : "text-muted hover:bg-elevated hover:text-ink"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full ${
                  active ? "bg-white/20 text-white" : "bg-elevated text-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>

    <div>
      <h3 className="font-bold text-ink text-xs uppercase tracking-wider mb-3 pb-2 border-b border-line">
        Brands
      </h3>
      <div className="flex flex-col gap-2">
        {brands.map((brand) => (
          <label
            key={brand}
            className="flex items-center gap-2.5 text-sm text-ink cursor-pointer select-none"
          >
            <input
              type="checkbox"
              checked={selectedBrands.includes(brand)}
              onChange={() => onToggleBrand(brand)}
              className="w-4 h-4 rounded accent-accent"
            />
            {brand}
          </label>
        ))}
      </div>
    </div>

    <div>
      <h3 className="font-bold text-ink text-xs uppercase tracking-wider mb-3 pb-2 border-b border-line">
        Max Price
      </h3>
      <input
        type="range"
        min={50}
        max={maxPrice}
        step={50}
        value={priceCap}
        onChange={(e) => onPriceCap(Number(e.target.value))}
        aria-label="Maximum price"
        className="w-full cursor-pointer"
      />
      <div className="flex justify-between text-xs text-muted mt-1.5">
        <span>$50</span>
        <span className="font-semibold text-ink">Up to ${priceCap.toLocaleString()}</span>
      </div>
    </div>

    <div>
      <h3 className="font-bold text-ink text-xs uppercase tracking-wider mb-3 pb-2 border-b border-line">
        Rating
      </h3>
      <div className="flex flex-col gap-1">
        {[0, 3, 4, 5].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => onMinRating(r)}
            aria-pressed={minRating === r}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              minRating === r
                ? "bg-accent/10 text-accent"
                : "text-muted hover:bg-elevated hover:text-ink"
            }`}
          >
            {r === 0 ? (
              "Any rating"
            ) : (
              <>
                <span className="flex text-amber-400" aria-hidden="true">
                  {[...Array(r)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" strokeWidth={0} />
                  ))}
                </span>
                {r === 5 ? "5 stars" : `${r}+ stars`}
              </>
            )}
          </button>
        ))}
      </div>
    </div>

    <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer select-none">
      <input
        type="checkbox"
        checked={inStockOnly}
        onChange={(e) => onInStockOnly(e.target.checked)}
        className="w-4 h-4 rounded accent-accent"
      />
      In stock only
    </label>
  </div>
);

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "All";
  const sort = searchParams.get("sort") ?? "featured";
  const brandsParam = searchParams.get("brands") ?? "";
  const selectedBrands = useMemo(
    () => brandsParam.split(",").filter((b) => brands.includes(b)),
    [brandsParam]
  );
  const priceCap = Math.min(
    maxPrice,
    Math.max(50, Number(searchParams.get("price")) || maxPrice)
  );
  const ratingParam = Number(searchParams.get("rating"));
  const minRating = [3, 4, 5].includes(ratingParam) ? ratingParam : 0;
  const inStockOnly = searchParams.get("stock") === "1";

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  useScrollLock(filtersOpen);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const updateParam = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        if (category !== "All" && p.category !== category) return false;
        if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
        if (p.price > priceCap) return false;
        if (p.rating < minRating) return false;
        if (inStockOnly && p.stock === 0) return false;
        if (query) {
          const q = query.toLowerCase();
          if (
            !p.name.toLowerCase().includes(q) &&
            !p.brand.toLowerCase().includes(q) &&
            !p.category.toLowerCase().includes(q)
          )
            return false;
        }
        return true;
      })
      .sort((a, b) => {
        switch (sort) {
          case "price-low":
            return a.price - b.price;
          case "price-high":
            return b.price - a.price;
          case "rating":
            return b.rating - a.rating || b.reviews - a.reviews;
          case "popular":
            return b.reviews - a.reviews;
          case "newest":
            return new Date(b.dateAdded) - new Date(a.dateAdded);
          default:
            return a.id - b.id;
        }
      });
  }, [category, selectedBrands, priceCap, minRating, inStockOnly, query, sort]);

  const filterKey = [
    category,
    query,
    sort,
    selectedBrands.join(","),
    priceCap,
    minRating,
    inStockOnly,
  ].join("|");
  const [pageState, setPageState] = useState({ key: filterKey, visible: PAGE_SIZE });
  const visible = pageState.key === filterKey ? pageState.visible : PAGE_SIZE;

  const toggleBrand = (brand) => {
    const next = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand];
    updateParam("brands", next.join(","), "");
  };

  const setPriceCap = (value) => updateParam("price", String(value), String(maxPrice));
  const setMinRating = (value) => updateParam("rating", String(value), "0");
  const setInStockOnly = (value) => updateParam("stock", value ? "1" : "", "");

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const activeChips = [
    category !== "All" && {
      label: category,
      clear: () => updateParam("category", "", "All"),
    },
    query && { label: `“${query}”`, clear: () => updateParam("q", "", "") },
    ...selectedBrands.map((b) => ({ label: b, clear: () => toggleBrand(b) })),
    minRating > 0 && { label: `${minRating}+ stars`, clear: () => setMinRating(0) },
    priceCap < maxPrice && {
      label: `Under $${priceCap}`,
      clear: () => setPriceCap(maxPrice),
    },
    inStockOnly && { label: "In stock", clear: () => setInStockOnly(false) },
  ].filter(Boolean);

  const filterProps = {
    category,
    onCategory: (cat) => updateParam("category", cat, "All"),
    selectedBrands,
    onToggleBrand: toggleBrand,
    priceCap,
    onPriceCap: setPriceCap,
    minRating,
    onMinRating: setMinRating,
    inStockOnly,
    onInStockOnly: setInStockOnly,
  };

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <span className="inline-block bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
            Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Shop All Products
          </h1>
          <p className="text-sm sm:text-base text-muted mt-3">
            Explore our complete lineup of genuine smartphones, wearables, and
            accessories.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-surface border border-line rounded-2xl p-3.5 shadow-card">
          <div className="relative flex-1 sm:max-w-xs">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <input
              id="shop-search"
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => updateParam("q", e.target.value, "")}
              className="w-full bg-page border border-line rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
            />
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-page border border-line rounded-xl px-4 py-2.5 text-xs font-semibold text-ink hover:border-accent transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeChips.length > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-bold text-white bg-accent rounded-full">
                  {activeChips.length}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2 flex-1 sm:flex-none justify-end">
              <label
                htmlFor="shop-sort"
                className="text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(e) => updateParam("sort", e.target.value, "featured")}
                className="bg-page border border-line rounded-xl px-3 py-2.5 text-xs font-semibold text-ink focus:outline-none focus:border-accent transition-colors cursor-pointer"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 -mt-3">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.clear}
                className="flex items-center gap-1.5 bg-accent/10 text-accent text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-accent hover:text-white transition-colors cursor-pointer"
              >
                {chip.label}
                <X className="w-3 h-3" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-muted hover:text-ink underline underline-offset-2 transition-colors cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="hidden lg:block lg:col-span-1 bg-surface border border-line rounded-2xl p-5 h-fit sticky top-24 shadow-card">
            <FilterPanel {...filterProps} />
          </aside>

          <div className="lg:col-span-3">
            <p className="text-xs text-muted mb-4" aria-live="polite">
              {loading
                ? "Loading products..."
                : `Showing ${Math.min(visible, filtered.length)} of ${filtered.length} products`}
            </p>

            {loading ? (
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-3 gap-5">
                {[...Array(6)].map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-surface border border-line rounded-2xl text-center px-6">
                <span className="w-16 h-16 rounded-full bg-elevated flex items-center justify-center mb-4">
                  <Search className="w-7 h-7 text-muted" />
                </span>
                <h2 className="font-bold text-ink text-lg">No products found</h2>
                <p className="text-sm text-muted mt-1 max-w-sm">
                  Try adjusting your filters or search query to find what you're
                  looking for.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 bg-ink text-page text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-accent hover:text-white transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-3 gap-5 animate-fade-in">
                  {filtered.slice(0, visible).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {visible < filtered.length && (
                  <div className="flex justify-center mt-10">
                    <button
                      type="button"
                      onClick={() =>
                        setPageState({ key: filterKey, visible: visible + PAGE_SIZE })
                      }
                      className="bg-surface border border-line text-ink text-xs font-semibold uppercase tracking-wider px-8 py-3.5 rounded-full shadow-card hover:border-accent hover:text-accent transition-all active:scale-95 cursor-pointer"
                    >
                      Load More ({filtered.length - visible} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Filters"
        side="left"
        footer={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="flex-1 border border-line text-ink text-xs font-semibold uppercase tracking-wider py-3 rounded-xl hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="flex-1 bg-accent text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-xl hover:bg-accent-strong transition-colors cursor-pointer"
            >
              Show {filtered.length} Results
            </button>
          </div>
        }
      >
        <FilterPanel {...filterProps} />
      </Drawer>
    </section>
  );
};

export default Shop;
