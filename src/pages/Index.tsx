import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/features/HeroSection";
import CategoriesSection from "@/components/features/CategoriesSection";
import ProductsSection from "@/components/features/ProductsSection";
import FeaturesSection from "@/components/features/FeaturesSection";
import OfferSection from "@/components/features/OfferSection";
import TestimonialsSection from "@/components/features/TestimonialsSection";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="min-h-screen bg-[hsl(240_10%_4%)] text-foreground">
      {/* Gold scroll progress bar — fixed at top */}
      <ScrollProgressBar />

      <Navbar onSearch={setSearchQuery} />
      <HeroSection />
      <CategoriesSection />
      <ProductsSection searchQuery={searchQuery} />
      <OfferSection />
      <FeaturesSection />
      <TestimonialsSection />

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-[hsl(240_5%_12%)] py-12 px-4"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gold rounded-sm flex items-center justify-center">
              <span className="text-[hsl(240_10%_4%)] font-bold text-xs">L</span>
            </div>
            <span
              className="text-lg font-bold tracking-[0.15em] text-gold-light"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              LuméCart
            </span>
          </div>
          <p className="text-[hsl(240_5%_45%)] text-sm text-center">
            © {new Date().getFullYear()} LuméCart. All rights reserved. Crafted with
            precision.
          </p>
          <div className="flex gap-6 text-[hsl(240_5%_45%)] text-sm">
            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms</a>
            <a href="#" className="hover:text-gold transition-colors">Support</a>
          </div>
        </div>
      </footer>

      {/* Back to Top button */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`
          fixed bottom-8 right-6 z-50
          w-11 h-11 rounded-full
          bg-[hsl(240_8%_10%)] border border-[hsl(40_60%_55%/0.3)]
          flex items-center justify-center
          text-gold hover:bg-gold hover:text-[hsl(240_10%_4%)]
          hover:border-gold hover:shadow-[0_0_24px_hsl(40_60%_55%/0.4)]
          transition-all duration-300
          ${showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
          }
        `}
      >
        <ArrowUp size={18} />
      </button>
    </main>
  );
}
