import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories, products } from "../../data/products";
import Reveal from "../ui/Reveal";
import SmartImage from "../ui/SmartImage";

const Category = () => {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="inline-block bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
              Collections
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="group hidden sm:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink hover:text-accent transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, i) => {
            const count = products.filter((p) => p.category === category.name).length;
            return (
              <Reveal key={category.id} delay={i * 60}>
                <Link
                  to={`/shop?category=${encodeURIComponent(category.name)}`}
                  className="group flex flex-col bg-surface border border-line rounded-2xl overflow-hidden shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative w-full aspect-square overflow-hidden bg-elevated">
                    <SmartImage
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                  <div className="p-3.5 text-center">
                    <h3 className="text-sm font-semibold text-ink group-hover:text-accent transition-colors leading-tight">
                      {category.name}
                    </h3>
                    <p className="text-[11px] text-muted mt-0.5">
                      {count} {count === 1 ? "product" : "products"}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Link
          to="/shop"
          className="group sm:hidden flex items-center justify-center gap-1.5 mt-6 text-xs font-semibold uppercase tracking-wider text-ink hover:text-accent transition-colors"
        >
          View All Categories
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};

export default Category;
