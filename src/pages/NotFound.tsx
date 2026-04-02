import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-[hsl(240_10%_4%)] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-[hsl(40_60%_55%)] text-sm tracking-[0.3em] uppercase font-medium mb-4">
          404 — Page Not Found
        </p>
        <h1
          className="text-6xl sm:text-8xl font-bold text-[hsl(40_20%_95%)] mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Lost?
        </h1>
        <p className="text-[hsl(240_5%_50%)] text-base max-w-sm mx-auto mb-10 leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate("/")}
          className="group inline-flex items-center gap-3 bg-[hsl(40_60%_55%)] text-[hsl(240_10%_4%)] font-semibold px-8 py-4 rounded-full hover:bg-[hsl(42_72%_68%)] transition-all duration-300 tracking-wide"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform duration-200"
          />
          Back to Home
        </button>
      </div>
    </main>
  );
}
