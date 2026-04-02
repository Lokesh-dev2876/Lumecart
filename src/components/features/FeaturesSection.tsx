import { Truck, ShieldCheck, Zap, RefreshCcw } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FEATURES = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Complimentary delivery on all orders above $50. No hidden fees, ever.",
    color: "from-sky-900/40 to-sky-950/20",
    iconColor: "text-sky-400",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "256-bit SSL encryption and fraud protection on every transaction.",
    color: "from-emerald-900/40 to-emerald-950/20",
    iconColor: "text-emerald-400",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Express 24-hour delivery available in select cities nationwide.",
    color: "from-amber-900/40 to-amber-950/20",
    iconColor: "text-amber-400",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "30-day hassle-free returns and exchanges, no questions asked.",
    color: "from-rose-900/40 to-rose-950/20",
    iconColor: "text-rose-400",
  },
];

export default function FeaturesSection() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-24 lg:py-32 bg-[hsl(240_10%_4%)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="reveal flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Why LuméCart
            </span>
            <div className="w-6 h-px bg-gold" />
          </div>
          <h2 className="reveal text-4xl lg:text-5xl font-bold leading-tight mb-4">
            The LuméCart Promise
          </h2>
          <p className="reveal text-[hsl(240_5%_50%)] leading-relaxed">
            Every aspect of our service is designed with you in mind — from browse to doorstep.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className={`reveal reveal-delay-${i + 1} group relative p-6 rounded-2xl border border-[hsl(240_5%_12%)] bg-gradient-to-br ${feature.color} hover:border-[hsl(40_60%_55%/0.2)] transition-all duration-300 overflow-hidden`}
            >
              {/* Subtle corner glow */}
              <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-[hsl(40_60%_55%/0.04)] group-hover:bg-[hsl(40_60%_55%/0.08)] transition-colors duration-500" />

              <div
                className={`w-12 h-12 rounded-xl bg-[hsl(240_10%_4%/0.5)] flex items-center justify-center mb-5 ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon size={22} />
              </div>

              <h3 className="font-semibold text-[hsl(40_20%_90%)] mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
                {feature.title}
              </h3>
              <p className="text-sm text-[hsl(240_5%_50%)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
