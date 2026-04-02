import { useState, useEffect, useRef } from "react";
import { ArrowRight, Zap } from "lucide-react";
import offerBg from "@/assets/offer-bg.jpg";

// Simple countdown
function useCountdown(target: Date) {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTime({ h, m, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  return time;
}

export default function OfferSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);

  // Countdown: 8 hours from now
  const target = useRef(new Date(Date.now() + 8 * 3600 * 1000)).current;
  const { h, m, s } = useCountdown(target);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const relativeScroll = -rect.top * 0.35;
      setScrollY(relativeScroll);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[60vh] flex items-center justify-center overflow-hidden"
    >
      {/* Parallax BG */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translateY(${scrollY}px)`,
          backgroundImage: `url(${offerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          top: "-10%",
          height: "120%",
        }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-[hsl(240_10%_4%/0.8)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(240_10%_4%/0.6)] via-transparent to-[hsl(240_10%_4%/0.6)]" />

      {/* Decorative horizontal lines */}
      <div className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(40_60%_55%/0.4)] to-transparent" />
      <div className="absolute bottom-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(40_60%_55%/0.4)] to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto py-20">
        {/* Pill */}
        <div className="inline-flex items-center gap-2 bg-[hsl(40_60%_55%/0.15)] border border-[hsl(40_60%_55%/0.35)] text-gold text-xs font-medium px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
          <Zap size={12} className="fill-gold" />
          Limited Time Offer
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-[hsl(40_20%_95%)]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Up to{" "}
          <span className="gold-text italic">50% Off</span>
          <br />
          <span className="text-3xl sm:text-4xl lg:text-5xl">Premium Picks</span>
        </h2>

        <p className="text-[hsl(40_10%_65%)] text-base max-w-md mx-auto mb-10 leading-relaxed">
          Shop our curated sale selection — exclusive deals on fashion, electronics, and more.
        </p>

        {/* Countdown */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="text-xs text-[hsl(240_5%_50%)] tracking-wide uppercase mr-1">
            Ends in
          </span>
          {[
            { value: pad(h), label: "hrs" },
            { value: pad(m), label: "min" },
            { value: pad(s), label: "sec" },
          ].map((unit, i) => (
            <div key={unit.label} className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-[hsl(240_8%_10%)] border border-[hsl(40_60%_55%/0.25)] rounded-xl flex items-center justify-center">
                  <span className="text-xl font-bold text-gold font-mono">
                    {unit.value}
                  </span>
                </div>
                <span className="text-xs text-[hsl(240_5%_45%)] mt-1">{unit.label}</span>
              </div>
              {i < 2 && <span className="text-gold text-xl font-bold mb-4">:</span>}
            </div>
          ))}
        </div>

        <button
          onClick={scrollToProducts}
          className="group inline-flex items-center gap-3 bg-gold text-[hsl(240_10%_4%)] font-semibold px-10 py-4 rounded-full hover:bg-[hsl(42_72%_68%)] transition-all duration-300 hover:shadow-[0_0_50px_hsl(40_60%_55%/0.4)] tracking-wide"
        >
          Claim Deals
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
