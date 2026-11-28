import { useState } from "react";
import { products, categoriesList } from "./data/products";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import AuthModal from "./components/AuthModal";
import Footer from "./components/Footer";
import { SlidersHorizontal, MessageCircle, FileText } from "lucide-react";

const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under Rs. 500", min: 0, max: 500 },
  { label: "Rs. 500 – Rs. 2,000", min: 500, max: 2000 },
  { label: "Above Rs. 2,000", min: 2000, max: Infinity },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // User Auth State (Sign up required before shopping)
  const [user, setUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const currentRange = priceRanges[selectedPrice];

  const filteredProducts = products.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = item.price >= currentRange.min && item.price <= currentRange.max;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Add to cart se pehle check karein ke user logged-in hai ya nahi
  const handleAddToCart = (product) => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, amount) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + amount } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={() => {
          setUser(null);
          setCart([]);
        }}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {/* Removable Auto-Playing Hero Slider */}
        <HeroSlider />

        {/* Main Layout: Left Sidebar + Right Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm mb-4 pb-3 border-b border-slate-100">
                <SlidersHorizontal size={16} className="text-teal-600" />
                <span>All Categories</span>
              </div>
              <div className="flex lg:flex-col flex-wrap gap-1.5">
                {categoriesList.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer flex justify-between items-center ${
                      selectedCategory === cat
                        ? "bg-teal-600 text-white"
                        : "bg-slate-50 text-slate-700 hover:bg-teal-50 hover:text-teal-700"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        selectedCategory === cat ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {cat === "All" ? products.length : products.filter((p) => p.category === cat).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="font-extrabold text-slate-900 text-sm mb-3 pb-2 border-b border-slate-100">
                Filter by Price
              </h3>
              <div className="space-y-2">
                {priceRanges.map((range, idx) => (
                  <label key={idx} className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer py-1">
                    <input
                      type="radio"
                      name="price"
                      checked={selectedPrice === idx}
                      onChange={() => setSelectedPrice(idx)}
                      className="accent-teal-600 w-4 h-4 cursor-pointer"
                    />
                    <span>{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Prescription Card */}
            <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
              <div className="flex items-center gap-2 text-amber-800 font-extrabold text-sm mb-1.5">
                <FileText size={18} className="text-amber-600" />
                <span>Have a Prescription?</span>
              </div>
              <p className="text-xs text-amber-700 leading-relaxed mb-3">
                Send your doctor’s prescription on WhatsApp and get medicines delivered in 60 mins.
              </p>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noreferrer"
                className="block text-center bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs py-2.5 rounded-xl transition"
              >
                Order via WhatsApp
              </a>
            </div>
          </aside>

          {/* RIGHT SIDE: Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900">
                {selectedCategory === "All" ? "Popular Products" : selectedCategory}
                <span className="text-xs font-medium text-slate-500 ml-2">
                  ({filteredProducts.length} items)
                </span>
              </h2>
              {!user && (
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full cursor-pointer"
                >
                  Sign up required to add items
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Floating Pharmacist Support */}
      <a
        href="https://wa.me"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg font-bold text-xs transition hover:scale-105"
      >
        <MessageCircle size={18} />
        <span className="hidden sm:inline">Pharmacist Help</span>
      </a>

      <Footer onSelectCategory={setSelectedCategory} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearCart={() => setCart([])}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(userData) => setUser(userData)}
      />
    </div>
  );
}
