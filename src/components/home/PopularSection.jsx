import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp } from "lucide-react";
import { products } from "../../data/products";
import ProductCard from "../ui/ProductCard";
import Reveal from "../ui/Reveal";

const PopularSection = () => {
  const bestSellers = products
    .filter((p) => p.isBestSeller)
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 4);

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16 bg-surface border-y border-line">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
              <TrendingUp className="w-3.5 h-3.5" /> Trending Now
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/shop?sort=popular"
            className="group hidden sm:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink hover:text-accent transition-colors"
          >
            View All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellers.map((product, i) => (
            <Reveal key={product.id} delay={i * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Link
          to="/shop?sort=popular"
          className="group sm:hidden flex items-center justify-center gap-1.5 mt-6 text-xs font-semibold uppercase tracking-wider text-ink hover:text-accent transition-colors"
        >
          View All Products
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};

export default PopularSection;
