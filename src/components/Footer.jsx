import { Store, ShieldCheck, Truck, Banknote, PhoneCall, MapPin } from "lucide-react";

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-12">
      {/* Top Trust Strip */}
      <div className="border-b border-slate-800 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-600/20 text-teal-400">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Genuine Products</h4>
              <p className="text-xs text-slate-400">DRAP certified medicines & fresh groceries</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-400">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">60-Minute Express Delivery</h4>
              <p className="text-xs text-slate-400">Across all major areas of Karachi</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Banknote size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Cash on Delivery</h4>
              <p className="text-xs text-slate-400">Pay easily at your doorstep</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 text-white mb-4">
            <div className="bg-teal-600 p-2 rounded-xl">
              <Store size={20} />
            </div>
            <span className="text-xl font-extrabold">
              Karachi<span className="text-teal-400">Mart</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Karachi’s trusted online pharmacy and monthly grocery superstore delivering authentic medicines and household essentials right to your door.
          </p>
          <div className="flex items-center gap-2 text-xs text-teal-400 font-semibold">
            <PhoneCall size={15} />
            <span>24/7 Helpline: 021-111-555-999</span>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold mb-4">Shop Categories</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            {["All", "Pharmacy", "Groceries", "Personal Care"].map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => {
                    onSelectCategory(cat);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-teal-400 transition cursor-pointer"
                >
                  {cat === "All" ? "All Products" : cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Delivery Zones */}
        <div>
          <h4 className="text-white font-bold mb-4">Karachi Delivery Zones</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li className="flex items-center gap-1.5"><MapPin size={13} className="text-teal-500" /> Korangi & Landhi</li>
            <li className="flex items-center gap-1.5"><MapPin size={13} className="text-teal-500" /> DHA & Clifton</li>
            <li className="flex items-center gap-1.5"><MapPin size={13} className="text-teal-500" /> Gulshan-e-Iqbal & Johar</li>
            <li className="flex items-center gap-1.5"><MapPin size={13} className="text-teal-500" /> PECHS & Bahadurabad</li>
            <li className="flex items-center gap-1.5"><MapPin size={13} className="text-teal-500" /> North Nazimabad</li>
          </ul>
        </div>

        {/* Payment & App Info */}
        <div>
          <h4 className="text-white font-bold mb-4">Payment Methods</h4>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-semibold text-white">
              Cash on Delivery
            </span>
            <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-400">
              JazzCash
            </span>
            <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-semibold text-teal-400">
              EasyPaisa
            </span>
            <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-semibold text-amber-400">
              Visa / MasterCard
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Licensed Pharmacy Partner • ISO Certified Cold-Chain Delivery
          </p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} KarachiMart Online Pharmacy & Superstore. Built with React & Tailwind CSS.
      </div>
    </footer>
  );
}
