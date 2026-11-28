import { useState } from "react";
import { X, Trash2, Plus, Minus, CheckCircle2 } from "lucide-react";

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onRemove, onClearCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal > 2000 || subtotal === 0 ? 0 : 150;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">Shopping Cart ({cart.length})</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <CheckCircle2 size={54} className="text-teal-600 mb-3" />
              <h3 className="text-xl font-bold text-slate-900">Order Confirmed!</h3>
              <p className="text-sm text-slate-500 mt-1">
                Your rider will deliver within 60 minutes. (Cash on Delivery)
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm">
              Your cart is empty. Add medicines or groceries!
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-contain bg-white p-1" />
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.name}</h4>
                    <p className="text-xs font-bold text-teal-600 mt-0.5">Rs. {item.price * item.qty}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="p-1 rounded bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-xs font-bold">{item.qty}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="p-1 rounded bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="text-slate-400 hover:text-red-500 cursor-pointer">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && !orderPlaced && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex justify-between text-xs text-slate-600">
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600">
              <span>Delivery Fee (Free above Rs. 2000)</span>
              <span>{deliveryFee === 0 ? "FREE" : `Rs. ${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
              <span>Total (COD)</span>
              <span>Rs. {total}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm transition cursor-pointer"
            >
              Confirm Order (Cash on Delivery)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
