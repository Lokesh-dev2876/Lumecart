import { Star, Quote } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { TESTIMONIALS } from "@/constants/data";

export default function TestimonialsSection() {
  const ref = useScrollReveal();

  return (
    <section className="py-24 lg:py-32 bg-[hsl(240_8%_6%)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="reveal flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Testimonials
            </span>
            <div className="w-6 h-px bg-gold" />
          </div>
          <h2 className="reveal text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Loved by Thousands
          </h2>
          <p className="reveal text-[hsl(240_5%_50%)] leading-relaxed">
            Join over 50,000 satisfied customers who've made LuméCart their go-to destination.
          </p>
        </div>

        {/* Rating Summary */}
        <div className="reveal flex items-center justify-center gap-3 mb-12">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} className="fill-[hsl(40_60%_55%)] text-gold" />
            ))}
          </div>
          <span className="text-2xl font-bold text-gold">4.9</span>
          <span className="text-[hsl(240_5%_50%)] text-sm">/ 5.0 from 12,400+ reviews</span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className={`reveal reveal-delay-${i + 1} group relative p-6 rounded-2xl bg-[hsl(240_6%_9%)] border border-[hsl(240_5%_13%)] hover:border-[hsl(40_60%_55%/0.2)] transition-all duration-300 flex flex-col`}
            >
              {/* Quote icon */}
              <Quote
                size={28}
                className="text-[hsl(40_60%_55%/0.25)] mb-4 fill-[hsl(40_60%_55%/0.08)]"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={14} className="fill-[hsl(40_60%_55%)] text-gold" />
                ))}
              </div>

              {/* Message */}
              <p className="text-[hsl(40_10%_70%)] text-sm leading-relaxed flex-1 mb-6 italic">
                "{t.message}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[hsl(240_5%_13%)]">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-[hsl(40_60%_55%/0.2)]"
                />
                <div>
                  <p className="text-sm font-semibold text-[hsl(40_20%_90%)]">{t.name}</p>
                  <p className="text-xs text-[hsl(240_5%_45%)]">{t.role}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-xs text-gold font-medium">Verified ✓</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
