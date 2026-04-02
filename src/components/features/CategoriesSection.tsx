import { useScrollReveal } from "@/hooks/useScrollReveal";
import { CATEGORIES } from "@/constants/data";
import { ArrowUpRight } from "lucide-react";

export default function CategoriesSection() {
  const ref = useScrollReveal();

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="categories" className="py-24 lg:py-32 bg-[hsl(240_10%_4%)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <div>
            <div className="reveal flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
                Explore
              </span>
            </div>
            <h2 className="reveal text-4xl lg:text-5xl font-bold leading-tight">
              Shop by Category
            </h2>
          </div>
          <p className="reveal text-[hsl(240_5%_50%)] text-sm max-w-xs leading-relaxed">
            From cutting-edge electronics to timeless fashion — find everything curated for your lifestyle.
          </p>
        </div>

        {/* Grid — 2 cols on mobile, 3 on md+ */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat.id}
              onClick={scrollToProducts}
              className={`reveal reveal-delay-${i + 1} group relative overflow-hidden rounded-2xl aspect-[4/3] text-left`}
            >
              {/* Real photo background */}
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Color tint overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cat.color} transition-opacity duration-300 group-hover:opacity-70`}
              />
              {/* Dark vignette for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(240_10%_4%/0.85)] via-[hsl(240_10%_4%/0.2)] to-transparent" />

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-2xl border border-[hsl(40_60%_55%/0)] group-hover:border-[hsl(40_60%_55%/0.45)] transition-colors duration-300" />

              {/* Content */}
              <div className="relative z-10 p-5 h-full flex flex-col justify-between">
                <div>
                  <span className="text-3xl lg:text-4xl drop-shadow-lg">{cat.icon}</span>
                </div>
                <div>
                  <h3 className="text-base lg:text-lg font-semibold text-white mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-white/60">
                    {cat.itemCount.toLocaleString()} items
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-[hsl(40_60%_55%/0.25)] transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <ArrowUpRight size={14} className="text-gold" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
