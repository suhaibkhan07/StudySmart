import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { X, Plus, Minus } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getTotalPrice } = useCartStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={closeCart} data-testid="overlay-cart-close"></div>
      <div className={`cart-drawer absolute top-0 right-0 h-full w-full max-w-md bg-background shadow-xl ${isOpen ? 'open' : ''}`}>
        <div className="flex flex-col h-full">
          {/* Cart Header */}
          <div className="flex justify-between items-center p-6 border-b border-border">
            <h3 className="text-lg font-medium" data-testid="text-cart-title">Shopping Cart</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={closeCart}
              data-testid="button-close-cart"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-12" data-testid="empty-cart-state">
                <p className="text-muted-foreground mb-4">Your cart is empty</p>
                <Button
                  variant="outline"
                  onClick={closeCart}
                  data-testid="button-continue-shopping"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex space-x-4" data-testid={`cart-item-${item.id}`}>
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-20 object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium" data-testid={`text-item-name-${item.id}`}>
                        {item.product.name}
                      </h4>
                      <p className="text-sm text-muted-foreground" data-testid={`text-item-size-${item.id}`}>
                        Size: {item.size}
                      </p>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="w-6 h-6"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            data-testid={`button-decrease-quantity-${item.id}`}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="text-sm" data-testid={`text-item-quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="w-6 h-6"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            data-testid={`button-increase-quantity-${item.id}`}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="flex items-center space-x-2">
                          <p className="text-sm font-medium" data-testid={`text-item-price-${item.id}`}>
                            {formatPrice(parseFloat(item.product.price) * item.quantity)}
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            className="text-destructive hover:text-destructive"
                            data-testid={`button-remove-item-${item.id}`}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {items.length > 0 && (
            <div className="border-t border-border p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-base font-medium">Subtotal</span>
                <span className="text-base font-medium" data-testid="text-cart-total">
                  {formatPrice(getTotalPrice())}
                </span>
              </div>
              <Button
                className="w-full mb-3"
                data-testid="button-checkout"
              >
                Checkout
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={closeCart}
                data-testid="button-view-cart"
              >
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
