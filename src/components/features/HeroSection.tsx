import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCategories = () => {
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translateY(${scrollY * 0.4}px)`,
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          top: "-10%",
          height: "120%",
        }}
      />

      {/* Layered Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(240_10%_4%/0.7)] via-[hsl(240_10%_4%/0.5)] to-[hsl(240_10%_4%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(240_10%_4%/0.6)] via-transparent to-transparent" />

      {/* Decorative accent lines */}
      <div className="absolute left-0 top-1/3 w-32 h-px bg-gradient-to-r from-gold to-transparent opacity-60" />
      <div className="absolute right-0 bottom-1/3 w-48 h-px bg-gradient-to-l from-gold to-transparent opacity-40" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div
            className={`flex items-center gap-3 mb-8 transition-all duration-700 delay-200 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="w-8 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Premium Collection 2026
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] mb-6 transition-all duration-700 delay-300 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-[hsl(40_20%_95%)]">Shop</span>
            <br />
            <span className="italic text-[hsl(40_20%_95%)]">Smart.</span>
            <br />
            <span className="gold-text">Live Better.</span>
          </h1>

          {/* Subheading */}
          <p
            className={`text-base sm:text-lg text-[hsl(40_10%_65%)] max-w-lg leading-relaxed mb-10 font-light transition-all duration-700 delay-400 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Discover a curated selection of premium products crafted for those
            who value quality, design, and the finer things in life.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-500 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <button
              onClick={scrollToProducts}
              className="group flex items-center gap-3 bg-gold text-[hsl(240_10%_4%)] font-semibold px-8 py-4 rounded-full hover:bg-[hsl(42_72%_68%)] transition-all duration-300 glow-pulse tracking-wide"
            >
              Shop Now
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </button>
            <button
              onClick={scrollToCategories}
              className="flex items-center gap-3 text-[hsl(40_20%_85%)] border border-[hsl(40_60%_55%/0.3)] px-8 py-4 rounded-full hover:border-gold hover:text-gold transition-all duration-300 tracking-wide font-medium"
            >
              Browse Categories
            </button>
          </div>

          {/* Stats */}
          <div
            className={`flex flex-wrap gap-8 mt-16 transition-all duration-700 delay-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {[
              { value: "50K+", label: "Happy Customers" },
              { value: "4.9★", label: "Average Rating" },
              { value: "2K+", label: "Products" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-bold text-gold">{stat.value}</span>
                <span className="text-xs text-[hsl(240_5%_50%)] tracking-wide mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToCategories}
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[hsl(240_5%_40%)] hover:text-gold transition-colors bounce-y"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} />
      </button>
    </section>
  );
}
