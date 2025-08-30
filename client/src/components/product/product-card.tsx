import { useState } from "react";
import { Link } from "wouter";
import type { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export default function ProductCard({ product, featured = false }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [isHovered, setIsHovered] = useState(false);
  const { addItem, openCart } = useCartStore();
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        description: "Choose a size before adding to cart",
        variant: "destructive",
      });
      return;
    }

    addItem(product, selectedSize);
    toast({
      title: "Added to cart",
      description: `${product.name} in size ${selectedSize} has been added to your cart.`,
    });
    openCart();
  };

  return (
    <div
      className="group product-hover-effect fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`product-card-${product.id}`}
    >
      <div className="relative overflow-hidden mb-4">
        <Link href={`/product/${product.id}`}>
          <a>
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-80 lg:h-96 object-cover transition-opacity duration-300"
            />
            {product.images[1] && (
              <img
                src={product.images[1]}
                alt={`${product.name} alternative view`}
                className="absolute inset-0 w-full h-80 lg:h-96 object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            )}
          </a>
        </Link>

        {/* Quick Add Section */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-background/95 backdrop-blur-sm p-3 space-y-2">
            <Select value={selectedSize} onValueChange={setSelectedSize}>
              <SelectTrigger className="w-full text-sm">
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {product.sizes.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              onClick={handleAddToCart}
              className="w-full text-sm"
              data-testid={`button-add-to-cart-${product.id}`}
            >
              Add to Cart - {formatPrice(product.price)}
            </Button>
          </div>
        </div>
      </div>

      <div>
        <Link href={`/product/${product.id}`}>
          <a>
            <h4 className="text-base font-medium mb-1 hover:underline" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h4>
          </a>
        </Link>
        <p className="text-muted-foreground text-sm mb-2" data-testid={`text-product-category-${product.id}`}>
          {product.category}
        </p>
        <p className="text-base font-medium" data-testid={`text-product-price-${product.id}`}>
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
}
