import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ProductGrid from "@/components/product/product-grid";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Home() {
  const { toast } = useToast();
  const observerRef = useRef<IntersectionObserver>();

  useEffect(() => {
    // Animation observer for fade-in effects
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;

    try {
      await apiRequest('POST', '/api/newsletter', { email });
      toast({
        title: "Subscribed successfully!",
        description: "Thank you for subscribing to our newsletter.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast({
        title: "Subscription failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center hero-parallax" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&h=1380')"
      }}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wide mb-6 fade-in" data-testid="text-hero-title">
            Timeless Elegance
          </h2>
          <p className="text-lg md:text-xl font-light mb-8 max-w-2xl mx-auto fade-in" style={{ animationDelay: '0.2s' }} data-testid="text-hero-subtitle">
            Discover our curated collection of minimalist designs that transcend seasons and trends
          </p>
          <Link href="/products">
            <Button 
              variant="default" 
              size="lg"
              className="fade-in" 
              style={{ animationDelay: '0.4s' }}
              data-testid="button-explore-collection"
            >
              Explore Collection
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Collections */}
      <section id="collections" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-light tracking-wide mb-4" data-testid="text-collections-title">
              Featured Collections
            </h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-collections-subtitle">
              Carefully crafted pieces that embody our philosophy of understated luxury and timeless design
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="group cursor-pointer fade-in">
              <Link href="/products?category=Essentials">
                <div className="relative overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1200" 
                    alt="Essential Basics Collection" 
                    className="w-full h-96 lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
                <h4 className="text-xl font-medium mb-2" data-testid="text-collection-essentials-title">
                  Essential Basics
                </h4>
                <p className="text-muted-foreground mb-4" data-testid="text-collection-essentials-desc">
                  Foundational pieces for the modern wardrobe
                </p>
                <span className="text-sm font-medium border-b border-foreground pb-1 hover:border-muted-foreground transition-colors">
                  View Collection
                </span>
              </Link>
            </div>

            <div className="group cursor-pointer fade-in" style={{ animationDelay: '0.1s' }}>
              <Link href="/products?category=Outerwear">
                <div className="relative overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1200" 
                    alt="Evening Essentials Collection" 
                    className="w-full h-96 lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
                <h4 className="text-xl font-medium mb-2" data-testid="text-collection-evening-title">
                  Evening Essentials
                </h4>
                <p className="text-muted-foreground mb-4" data-testid="text-collection-evening-desc">
                  Refined pieces for special occasions
                </p>
                <span className="text-sm font-medium border-b border-foreground pb-1 hover:border-muted-foreground transition-colors">
                  View Collection
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section id="new-arrivals" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-16">
            <h3 className="text-3xl md:text-4xl font-light tracking-wide" data-testid="text-new-arrivals-title">
              New Arrivals
            </h3>
            <Link href="/products?featured=true">
              <a className="text-sm font-medium border-b border-foreground pb-1 hover:border-muted-foreground transition-colors" data-testid="link-view-all-arrivals">
                View All
              </a>
            </Link>
          </div>

          <ProductGrid featured={true} limit={4} />
        </div>
      </section>

      {/* Brand Story */}
      <section id="about" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="fade-in">
              <img 
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1200" 
                alt="Moira brand craftsmanship" 
                className="w-full h-96 lg:h-[600px] object-cover" 
              />
            </div>
            
            <div className="fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-3xl md:text-4xl font-light tracking-wide mb-6" data-testid="text-philosophy-title">
                Our Philosophy
              </h3>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p data-testid="text-philosophy-p1">
                  MOIRA was born from a desire to create clothing that transcends fleeting trends. 
                  We believe in the power of simplicity, the beauty of quality craftsmanship, 
                  and the importance of mindful consumption.
                </p>
                <p data-testid="text-philosophy-p2">
                  Each piece in our collection is thoughtfully designed and ethically produced, 
                  using only the finest sustainable materials. We partner with artisans who 
                  share our commitment to excellence and environmental responsibility.
                </p>
                <p data-testid="text-philosophy-p3">
                  Our minimalist aesthetic isn't just about style—it's a way of life. 
                  We create versatile pieces that work together seamlessly, allowing you 
                  to build a curated wardrobe that reflects your values and personal style.
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-2xl font-light mb-2" data-testid="text-stat-sustainable">100%</div>
                  <div className="text-sm text-muted-foreground">Sustainable</div>
                </div>
                <div>
                  <div className="text-2xl font-light mb-2" data-testid="text-stat-partners">50+</div>
                  <div className="text-sm text-muted-foreground">Artisan Partners</div>
                </div>
                <div>
                  <div className="text-2xl font-light mb-2" data-testid="text-stat-customers">5k+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-24 bg-accent/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl md:text-4xl font-light tracking-wide mb-4 fade-in" data-testid="text-newsletter-title">
            Stay Connected
          </h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto fade-in" style={{ animationDelay: '0.1s' }} data-testid="text-newsletter-subtitle">
            Be the first to know about new collections, exclusive events, and sustainable fashion insights
          </p>
          
          <form 
            className="max-w-md mx-auto fade-in" 
            style={{ animationDelay: '0.2s' }}
            onSubmit={handleNewsletterSubmit}
          >
            <div className="flex">
              <Input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="flex-1 rounded-r-none focus:z-10"
                required
                data-testid="input-newsletter-email"
              />
              <Button 
                type="submit" 
                className="rounded-l-none"
                data-testid="button-newsletter-subscribe"
              >
                Subscribe
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
