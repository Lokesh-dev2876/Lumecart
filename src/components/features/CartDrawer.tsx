import { X, ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    toast.success("Order placed successfully!", {
      description: `Your order of $${totalPrice.toFixed(2)} is confirmed.`,
    });
    clearCart();
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full z-50 w-full max-w-md bg-[hsl(240_8%_7%)] border-l border-[hsl(40_60%_55%/0.15)] shadow-2xl transition-transform duration-400 ease-in-out flex flex-col ${open ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[hsl(240_5%_14%)]">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-gold" />
            <h2 className="text-lg font-semibold tracking-wide" style={{ fontFamily: "Poppins, sans-serif" }}>
              Your Cart
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[hsl(240_6%_14%)] text-[hsl(240_5%_55%)] hover:text-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
              <ShoppingBag size={48} className="text-[hsl(240_5%_30%)]" />
              <p className="text-[hsl(240_5%_50%)] text-sm">Your cart is empty</p>
              <button
                onClick={onClose}
                className="text-gold text-sm hover:underline"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-[hsl(240_6%_10%)] border border-[hsl(240_5%_16%)]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium truncate">{item.name}</h4>
                  <p className="text-gold text-sm font-semibold mt-0.5">${item.price}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-[hsl(240_6%_14%)] hover:bg-[hsl(40_60%_55%/0.15)] flex items-center justify-center transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-[hsl(240_6%_14%)] hover:bg-[hsl(40_60%_55%/0.15)] flex items-center justify-center transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-[hsl(240_5%_40%)] hover:text-destructive transition-colors self-start"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[hsl(240_5%_14%)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[hsl(240_5%_55%)] text-sm">Subtotal</span>
              <span className="text-xl font-bold text-gold">${totalPrice.toFixed(2)}</span>
            </div>
            <p className="text-xs text-[hsl(240_5%_45%)]">Shipping calculated at checkout</p>
            <button
              onClick={handleCheckout}
              className="w-full bg-gold text-[hsl(240_10%_4%)] font-semibold py-3.5 rounded-xl hover:bg-[hsl(42_72%_68%)] transition-colors duration-200 tracking-wide"
            >
              Checkout — ${totalPrice.toFixed(2)}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
