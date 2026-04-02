import { useState, useMemo } from "react";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCart } from "@/hooks/useCart";
import { PRODUCTS } from "@/constants/data";
import type { Product } from "@/types";
import { toast } from "sonner";

interface ProductsSectionProps {
  searchQuery: string;
}

const CATEGORIES = ["All", "Accessories", "Electronics", "Fashion", "Home"];

// Fallback placeholder per category
const FALLBACK_IMAGES: Record<string, string> = {
  Accessories: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=75",
  Electronics: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=75",
  Fashion: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=75",
  Home: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=75",
};

function ProductImage({ src, alt, category }: { src: string; alt: string; category: string }) {
  const [imgSrc, setImgSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full">
      {/* Skeleton shimmer while loading */}
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(240_6%_10%)] via-[hsl(240_6%_14%)] to-[hsl(240_6%_10%)] animate-pulse" />
      )}
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => {
          const fallback = FALLBACK_IMAGES[category] || FALLBACK_IMAGES.Accessories;
          if (imgSrc !== fallback) setImgSrc(fallback);
        }}
        className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export default function ProductsSection({ searchQuery }: ProductsSectionProps) {
  const ref = useScrollReveal();
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart`, {
      description: `$${product.price} · ${product.category}`,
    });
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        toast.info("Removed from wishlist");
      } else {
        next.add(id);
        toast.success("Added to wishlist");
      }
      return next;
    });
  };

  return (
    <section id="products" className="py-20 lg:py-28 bg-[hsl(240_8%_6%)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-6">
          <div>
            <div className="reveal flex items-center gap-3 mb-3">
              <div className="w-6 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
                Curated
              </span>
            </div>
            <h2
              className="reveal text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Featured Products
            </h2>
          </div>

          {/* Filter tabs — horizontally scrollable on mobile */}
          <div className="reveal flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-gold text-[hsl(240_10%_4%)]"
                    : "bg-[hsl(240_6%_12%)] text-[hsl(240_5%_55%)] hover:bg-[hsl(240_6%_16%)] hover:text-foreground border border-[hsl(240_5%_16%)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Search result indicator */}
        {searchQuery && (
          <p className="text-[hsl(240_5%_50%)] text-sm mb-6">
            Showing results for{" "}
            <span className="text-gold font-medium">"{searchQuery}"</span>{" "}
            — {filteredProducts.length} product
            {filteredProducts.length !== 1 ? "s" : ""}
          </p>
        )}

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {filteredProducts.map((product, i) => (
              <div
                key={product.id}
                className={`reveal reveal-delay-${Math.min(i + 1, 6)} product-card group bg-[hsl(240_6%_8%)] rounded-xl sm:rounded-2xl overflow-hidden border border-[hsl(240_5%_12%)]`}
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-[hsl(240_6%_10%)]">
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    category={product.category}
                  />

                  {/* Discount Badge */}
                  {product.discount > 0 && (
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-gold text-[hsl(240_10%_4%)] text-xs font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full">
                      -{product.discount}%
                    </div>
                  )}

                  {/* Custom Badge */}
                  {product.badge && (
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-[hsl(240_10%_4%/0.85)] backdrop-blur-sm text-gold text-xs font-medium px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-[hsl(40_60%_55%/0.3)]">
                      {product.badge}
                    </div>
                  )}

                  {/* Wishlist — always visible on mobile, hover on desktop */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[hsl(240_10%_4%/0.8)] backdrop-blur-sm flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 opacity-100 transition-all duration-200 active:scale-95"
                    aria-label="Toggle wishlist"
                  >
                    <Heart
                      size={14}
                      className={
                        wishlist.has(product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-white"
                      }
                    />
                  </button>
                </div>

                {/* Info */}
                <div className="p-3 sm:p-4">
                  <p className="text-xs text-[hsl(240_5%_45%)] mb-1 tracking-wide uppercase">
                    {product.category}
                  </p>
                  <h3
                    className="font-semibold text-[hsl(40_20%_90%)] text-sm leading-snug mb-2 line-clamp-2"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          size={10}
                          className={
                            idx < Math.floor(product.rating)
                              ? "fill-[hsl(40_60%_55%)] text-gold"
                              : "text-[hsl(240_5%_30%)]"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[hsl(240_5%_45%)] hidden sm:inline">
                      {product.rating} ({product.reviews})
                    </span>
                    <span className="text-xs text-[hsl(240_5%_45%)] sm:hidden">
                      {product.rating}
                    </span>
                  </div>

                  {/* Price + CTA */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base sm:text-lg font-bold text-gold">
                        ${product.price}
                      </span>
                      <span className="text-xs text-[hsl(240_5%_40%)] line-through hidden sm:inline">
                        ${product.originalPrice}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center gap-1 sm:gap-1.5 bg-[hsl(240_6%_14%)] hover:bg-gold hover:text-[hsl(240_10%_4%)] active:scale-95 text-[hsl(40_10%_70%)] text-xs font-medium px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full transition-all duration-200 border border-[hsl(240_5%_18%)] hover:border-gold whitespace-nowrap"
                    >
                      <ShoppingCart size={12} />
                      <span className="hidden sm:inline">Add</span>
                      <span className="sm:hidden">+</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <span className="text-4xl">🔍</span>
            <p className="text-[hsl(240_5%_50%)]">No products found</p>
            <button
              onClick={() => setActiveCategory("All")}
              className="text-gold text-sm hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
