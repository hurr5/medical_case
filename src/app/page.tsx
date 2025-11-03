'use client';

import { useState, useMemo } from 'react';
import { products, categories, manufacturers } from '@/lib/data';
import type { Product } from '@/types';
import ProductCard from '@/components/products/ProductCard';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [symptomQuery, setSymptomQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedManufacturer, setSelectedManufacturer] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);

  const filteredProducts = useMemo(() => {
    return products.filter((product: Product) => {
      const matchesSymptom =
        symptomQuery.length < 3
          ? true
          : product.tags.some((tag) =>
              tag.toLowerCase().includes(symptomQuery.toLowerCase())
            );

      const matchesSearch =
        searchQuery.length < 3
          ? true
          : product.name.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      const matchesManufacturer =
        selectedManufacturer === 'all' ||
        product.manufacturer === selectedManufacturer;

      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];

      return (
        matchesSymptom &&
        matchesSearch &&
        matchesCategory &&
        matchesManufacturer &&
        matchesPrice
      );
    });
  }, [
    symptomQuery,
    searchQuery,
    selectedCategory,
    selectedManufacturer,
    priceRange,
  ]);
  
  const resetFilters = () => {
    setSymptomQuery('');
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedManufacturer('all');
    setPriceRange([0, 1000]);
  }


  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12 text-center bg-card p-8 rounded-xl shadow-md">
        <h1 className="text-4xl font-bold mb-4 font-headline text-primary">
          What's bothering you?
        </h1>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Describe your symptom or health concern to find the right products for your needs.
        </p>
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="e.g., headache, fever, dry skin..."
            value={symptomQuery}
            onChange={(e) => setSymptomQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-6 text-lg rounded-full shadow-inner"
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 bg-card p-6 rounded-xl shadow-md h-fit lg:sticky lg:top-24">
          <h2 className="text-2xl font-bold mb-6 font-headline">Filters</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Search by name</label>
              <Input
                type="text"
                placeholder="Product name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="category-select" className="block text-sm font-medium mb-2">Category</label>
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger id="category-select">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label htmlFor="manufacturer-select" className="block text-sm font-medium mb-2">Manufacturer</label>
              <Select
                value={selectedManufacturer}
                onValueChange={setSelectedManufacturer}
              >
                <SelectTrigger id="manufacturer-select">
                  <SelectValue placeholder="All Manufacturers" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Manufacturers</SelectItem>
                  {manufacturers.map((man) => (
                    <SelectItem key={man} value={man}>
                      {man}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Price Range</label>
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
              <Slider
                min={0}
                max={1000}
                step={10}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value)}
                className="w-full"
              />
            </div>
            <Separator />
             <Button variant="ghost" onClick={resetFilters} className="w-full">
              <X className="mr-2 h-4 w-4" /> Reset Filters
            </Button>
          </div>
        </aside>

        <main className="lg:col-span-3">
           {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center h-full bg-card p-8 rounded-xl shadow-md">
                <Search className="h-16 w-16 text-muted-foreground mb-4"/>
                <h3 className="text-xl font-semibold">No Products Found</h3>
                <p className="text-muted-foreground mt-2">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
