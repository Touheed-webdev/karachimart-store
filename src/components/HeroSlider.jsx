import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X, Sparkles, Eye } from "lucide-react";

const slides = [
  {
    badge: "SUPER SAVER OFFER",
    title: "Medicines & Monthly Rashan at Your Doorstep",
    subtitle: "Free 60-minute express delivery across Karachi on orders above Rs. 2,000.",
    code: "KARACHI15",
    discount: "FLAT 15% OFF",
    bg: "from-teal-700 via-teal-600 to-emerald-600",
  },
  {
    badge: "PHARMACY DEALS",
    title: "100% Genuine Medicines & Immunity Boosters",
    subtitle: "Temperature-controlled delivery for insulin, vitamins & daily healthcare.",
    code: "HEALTH20",
    discount: "UP TO 20% OFF",
    bg: "from-sky-700 via-teal-700 to-cyan-600",
  },
  {
    badge: "MEGA ITEM DEALS ",
    title: "Monthly Grocery Bundles at Wholesale Rates",
    subtitle: "Basmati Rice, Cooking Oil, Tea & Household essentials delivered fast.",
    code: "RASHAN500",
    discount: "SAVE RS. 500",
    bg: "from-emerald-800 via-teal-700 to-amber-600",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isVisible]);

  if (!isVisible) {
    return (
      <div className="mb-6 flex justify-end">
        <button
          onClick={() => setIsVisible(true)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-3 py-1.5 rounded-lg transition cursor-pointer"
        >
          <Eye size={14} /> Show Promo Slider
        </button>
      </div>
    );
  }

  const slide = slides[current];

  return (
    <div className={`relative bg-gradient-to-r ${slide.bg} rounded-2xl p-6 sm:p-8 text-white shadow-md mb-8 transition-all duration-500`}>
      {/* Remove / Hide Slider Button */}
      <button
        onClick={() => setIsVisible(false)}
        title="Remove Slider"
        className="absolute top-3 right-3 bg-black/25 hover:bg-black/40 text-white p-1.5 rounded-full transition cursor-pointer"
      >
        <X size={16} />
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2">
          <span className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-900 text-xs font-extrabold px-3 py-1 rounded-full">
            <Sparkles size={13} /> {slide.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-3 leading-tight">
            {slide.title}
          </h1>
          <p className="text-teal-100 text-sm mt-2 max-w-xl">{slide.subtitle}</p>
        </div>

        {/* Right Side Promo Voucher Box */}
        <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-xl p-4 text-center mr-4">
          <p className="text-xs uppercase tracking-wider text-teal-100 font-semibold">Promo Voucher</p>
          <p className="text-2xl font-extrabold text-amber-300 my-1">{slide.discount}</p>
          <div className="inline-block bg-slate-900/60 border border-dashed border-amber-300 px-3 py-1 rounded-lg text-xs font-mono font-bold">
            Code: {slide.code}
          </div>
        </div>
      </div>

      {/* Slider Controls & Dots */}
      <div className="flex items-center justify-between mt-6 pt-3 border-t border-white/15">
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                current === idx ? "w-6 bg-amber-400" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
            className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
            className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
