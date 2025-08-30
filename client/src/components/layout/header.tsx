import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openCart, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <h1 className="text-2xl font-light tracking-widest cursor-pointer" data-testid="link-home">
                MOIRA
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/products">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-collections">
                Collections
              </a>
            </Link>
            <Link href="/products?featured=true">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-new-arrivals">
                New Arrivals
              </a>
            </Link>
            <Link href="/about">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">
                About
              </a>
            </Link>
            <Link href="/contact">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">
                Contact
              </a>
            </Link>
          </div>

          {/* Cart and Menu Icons */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={openCart}
              data-testid="button-open-cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center" data-testid="text-cart-count">
                  {totalItems}
                </span>
              )}
              <span className="sr-only">Shopping cart</span>
            </Button>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-toggle-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-menu md:hidden bg-background border-b border-border ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="px-4 py-6 space-y-4">
          <Link href="/products">
            <a className="block text-base font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-mobile-collections">
              Collections
            </a>
          </Link>
          <Link href="/products?featured=true">
            <a className="block text-base font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-mobile-new-arrivals">
              New Arrivals
            </a>
          </Link>
          <Link href="/about">
            <a className="block text-base font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-mobile-about">
              About
            </a>
          </Link>
          <Link href="/contact">
            <a className="block text-base font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-mobile-contact">
              Contact
            </a>
          </Link>
        </div>
      </div>
    </nav>
  );
}
