import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { products } from "../../data/products";
import ProductCard from "../ui/ProductCard";
import Reveal from "../ui/Reveal";

const NewArrivals = () => {
  const arrivals = products
    .filter((p) => p.isNew)
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
    .slice(0, 4);

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Just Landed
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop?sort=newest"
            className="group hidden sm:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink hover:text-accent transition-colors"
          >
            See What's New
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-5">
          {arrivals.map((product, i) => (
            <Reveal key={product.id} delay={i * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Link
          to="/shop?sort=newest"
          className="group sm:hidden flex items-center justify-center gap-1.5 mt-6 text-xs font-semibold uppercase tracking-wider text-ink hover:text-accent transition-colors"
        >
          See What's New
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};

export default NewArrivals;
