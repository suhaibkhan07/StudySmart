import { useEffect, useState } from "react";
import { useLocation, useSearch } from "wouter";
import ProductGrid from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Products() {
  const [location, setLocation] = useLocation();
  const search = useSearch();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("name");

  const params = new URLSearchParams(search);
  const category = params.get('category') || "";
  const featured = params.get('featured') === 'true';

  useEffect(() => {
    setSelectedCategory(category);
  }, [category]);

  const categories = [
    "All",
    "Hoodies", 
    "T-Shirts",
    "Bottoms",
    "Outerwear",
    "Footwear",
    "Accessories"
  ];

  const handleCategoryChange = (newCategory: string) => {
    const params = new URLSearchParams();
    if (newCategory !== "All") {
      params.set('category', newCategory);
    }
    setLocation(`/products${params.toString() ? '?' + params.toString() : ''}`);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-light tracking-wide mb-4" data-testid="text-products-title">
            {featured ? "New Arrivals" : category ? `${category} Collection` : "All Products"}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-products-subtitle">
            {featured 
              ? "Discover our latest arrivals and trending pieces"
              : "Explore our curated collection of timeless fashion essentials"
            }
          </p>
        </div>

        {/* Filters */}
        {!featured && (
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === (cat === "All" ? "" : cat) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(cat)}
                  data-testid={`button-category-${cat.toLowerCase()}`}
                >
                  {cat}
                </Button>
              ))}
            </div>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-[180px]" data-testid="select-sort-by">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Products Grid */}
        <ProductGrid 
          category={category || undefined} 
          featured={featured}
        />
      </div>
    </div>
  );
}
