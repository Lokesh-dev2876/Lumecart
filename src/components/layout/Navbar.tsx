import { useState, useEffect } from "react";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import CartDrawer from "@/components/features/CartDrawer";
import { useCart } from "@/hooks/useCart";

interface NavbarProps {
  onSearch: (query: string) => void;
}

const NAV_LINKS = ["Home", "Products", "About", "Contact"];

export default function Navbar({ onSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (mobileOpen) {
      const close = () => setMobileOpen(false);
      window.addEventListener("scroll", close, { once: true, passive: true });
      return () => window.removeEventListener("scroll", close);
    }
  }, [mobileOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSearchOpen(false);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const clearSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
    onSearch("");
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "navbar-blur bg-[hsl(240_10%_4%/0.88)] border-b border-[hsl(40_60%_55%/0.12)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search bar overlay on mobile */}
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center gap-3 py-1">
              <input
                autoFocus
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-[hsl(240_8%_10%)] border border-[hsl(40_60%_55%/0.25)] rounded-full px-5 py-2.5 text-sm text-foreground placeholder:text-[hsl(240_5%_45%)] focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="button"
                onClick={clearSearch}
                className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-[hsl(240_5%_55%)] hover:text-gold transition-colors rounded-full hover:bg-[hsl(240_6%_14%)]"
              >
                <X size={18} />
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-between">
              {/* Logo */}
              <a
                href="#home"
                className="flex items-center gap-2 group"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("home");
                }}
              >
                <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center">
                  <span className="text-[hsl(240_10%_4%)] font-bold text-sm font-sans tracking-tight">
                    L
                  </span>
                </div>
                <span
                  className="text-xl font-bold tracking-[0.15em] text-gold-light"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  LuméCart
                </span>
              </a>

              {/* Desktop Nav Links */}
              <nav className="hidden md:flex items-center gap-8">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link}
                    onClick={() =>
                      scrollTo(link === "Home" ? "home" : link.toLowerCase())
                    }
                    className="text-sm font-medium text-[hsl(40_10%_70%)] hover:text-gold transition-colors duration-200 tracking-wide"
                  >
                    {link}
                  </button>
                ))}
              </nav>

              {/* Actions */}
              <div className="flex items-center gap-1 sm:gap-2">
                {/* Search */}
                <button
                  onClick={() => setSearchOpen(true)}
                  className="w-10 h-10 flex items-center justify-center text-[hsl(40_10%_70%)] hover:text-gold transition-colors rounded-full hover:bg-[hsl(240_6%_14%)]"
                  aria-label="Search"
                >
                  <Search size={20} />
                </button>

                {/* Cart */}
                <button
                  onClick={() => setCartOpen(true)}
                  className="relative w-10 h-10 flex items-center justify-center text-[hsl(40_10%_70%)] hover:text-gold transition-colors rounded-full hover:bg-[hsl(240_6%_14%)]"
                  aria-label="Cart"
                >
                  <ShoppingBag size={20} />
                  {totalItems > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gold text-[hsl(240_10%_4%)] text-xs font-bold rounded-full flex items-center justify-center">
                      {totalItems > 9 ? "9+" : totalItems}
                    </span>
                  )}
                </button>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="md:hidden w-10 h-10 flex items-center justify-center text-[hsl(40_10%_70%)] hover:text-gold transition-colors rounded-full hover:bg-[hsl(240_6%_14%)]"
                  aria-label="Menu"
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          )}

          {/* Mobile Nav Dropdown */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              mobileOpen && !searchOpen
                ? "max-h-64 opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <nav className="flex flex-col gap-1 pt-4 pb-3 border-t border-[hsl(40_60%_55%/0.12)] mt-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  onClick={() =>
                    scrollTo(link === "Home" ? "home" : link.toLowerCase())
                  }
                  className="text-left text-sm font-medium text-[hsl(40_10%_70%)] hover:text-gold hover:bg-[hsl(240_6%_10%)] transition-colors tracking-wide px-3 py-2.5 rounded-lg"
                >
                  {link}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
