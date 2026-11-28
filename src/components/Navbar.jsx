import { useState } from "react";
import { ShoppingCart, Search, MapPin, Store, Menu, ChevronDown, User, LogOut } from "lucide-react";
import { categoriesList } from "../data/products";

export default function Navbar({
  searchQuery,
  setSearchQuery,
  cartCount,
  onOpenCart,
  selectedCategory,
  onSelectCategory,
  user,
  onOpenAuth,
  onLogout,
}) {
  const [catDropdown, setCatDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Delivery Strip */}
      <div className="bg-teal-600 text-white text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2">
        <MapPin size={14} />
        <span>Express 60-Min Delivery across Karachi (Korangi, DHA, Clifton, Gulshan)</span>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="bg-teal-600 p-2 rounded-xl text-white">
            <Store size={22} />
          </div>
          <div>
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">
              Karachi<span className="text-teal-600">Mart</span>
            </span>
            <p className="text-[10px] text-slate-500 -mt-1 font-medium">Pharmacy & Superstore</p>
          </div>
        </div>

        {/*Categories Dropdown Button */}
        <div className="relative">
          <button
            onClick={() => setCatDropdown(!catDropdown)}
            className="flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold tracking-wide cursor-pointer"
          >
            <Menu size={16} />
            <span>CATEGORIES</span>
            <ChevronDown size={15} />
          </button>

          {catDropdown && (
            <div className="absolute left-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onSelectCategory(cat);
                    setCatDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex justify-between items-center hover:bg-teal-50 hover:text-teal-700 cursor-pointer ${
                    selectedCategory === cat ? "bg-teal-50 text-teal-700 font-bold" : "text-slate-700"
                  }`}
                >
                  <span>{cat}</span>
                  <span>›</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Input */}
        <div className="flex-1 max-w-lg relative hidden md:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search medicines, groceries, baby care..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 border border-slate-200 focus:bg-white focus:border-teal-600 text-sm focus:outline-none transition"
          />
        </div>

        {/* Account & Cart */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-xl">
              <User size={16} className="text-teal-600" />
              <div className="text-left hidden sm:block">
                <p className="text-[10px] text-slate-500 leading-none">Assalam-o-Alaikum,</p>
                <p className="text-xs font-bold text-slate-900">{user.name}</p>
              </div>
              <button
                onClick={onLogout}
                title="Logout"
                className="text-slate-400 hover:text-red-500 ml-1 cursor-pointer"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer"
            >
              <User size={16} />
              <span>Sign Up / Login</span>
            </button>
          )}

          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            <ShoppingCart size={17} />
            <span className="hidden sm:inline">Cart</span>
            <span className="bg-amber-400 text-slate-900 text-xs font-extrabold px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
