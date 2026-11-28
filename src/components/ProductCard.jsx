import { Plus } from "lucide-react";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-teal-500/40 transition duration-300 flex flex-col justify-between group">
      <div>
        <div className="relative h-44 bg-white p-2 overflow-hidden border-b border-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-amber-400 text-slate-900 text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-xs">
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-4">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">
            {product.category}
          </span>
          <h3 className="font-bold text-slate-900 text-sm mt-1 line-clamp-2 min-h-[40px]">
            {product.name}
          </h3>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-slate-100">
        <div>
          <span className="text-base font-extrabold text-slate-900">Rs. {product.price}</span>
          {product.oldPrice && (
            <span className="text-xs text-slate-400 line-through ml-2">Rs. {product.oldPrice}</span>
          )}
        </div>

        <button
          onClick={() => onAddToCart(product)}
          className="flex items-center gap-1 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-xs transition cursor-pointer"
        >
          <Plus size={15} /> Add
        </button>
      </div>
    </div>
  );
}
