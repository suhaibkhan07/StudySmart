import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-muted/50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h5 className="text-xl font-light tracking-widest mb-4">MOIRA</h5>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Timeless design meets sustainable craftsmanship. 
              Creating wardrobe essentials for the conscious consumer.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h6 className="text-sm font-medium mb-4">Shop</h6>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/products?featured=true">
                  <a className="hover:text-foreground transition-colors" data-testid="link-footer-new-arrivals">
                    New Arrivals
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/products?category=Hoodies">
                  <a className="hover:text-foreground transition-colors" data-testid="link-footer-essentials">
                    Hoodies & Sweatshirts
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/products?category=T-Shirts">
                  <a className="hover:text-foreground transition-colors" data-testid="link-footer-tshirts">
                    Graphic Tees
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/products?category=Outerwear">
                  <a className="hover:text-foreground transition-colors" data-testid="link-footer-outerwear">
                    Jackets & Outerwear
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/products?category=Accessories">
                  <a className="hover:text-foreground transition-colors" data-testid="link-footer-accessories">
                    Accessories
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <a className="hover:text-foreground transition-colors" data-testid="link-footer-sale">
                    Sale
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h6 className="text-sm font-medium mb-4">Company</h6>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about">
                  <a className="hover:text-foreground transition-colors" data-testid="link-footer-about">
                    About Us
                  </a>
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-sustainability">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-careers">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-press">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-showrooms">
                  Showrooms
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h6 className="text-sm font-medium mb-4">Support</h6>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/contact">
                  <a className="hover:text-foreground transition-colors" data-testid="link-footer-contact">
                    Contact Us
                  </a>
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-size-guide">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-shipping">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-care">
                  Care Instructions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-faq">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © 2024 MOIRA. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-privacy">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-terms">
              Terms of Service
            </a>
            <a href="#" className="hover:text-foreground transition-colors" data-testid="link-footer-cookies">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
