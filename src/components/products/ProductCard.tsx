'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Scale, Star } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { getPlaceholderImage } from '@/lib/placeholder-images';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, addToComparison } = useAppContext();
  const placeholder = getPlaceholderImage(product.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/product/${product.id}`} className="block">
          <div className="aspect-w-4 aspect-h-3">
             {placeholder && (
                <Image
                    src={placeholder.imageUrl}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="object-cover w-full h-full"
                    data-ai-hint={placeholder.imageHint}
                />
            )}
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <Badge variant="secondary" className="mb-2">{product.category}</Badge>
        <Link href={`/product/${product.id}`}>
          <CardTitle className="text-lg font-bold leading-tight mb-2 h-12 hover:text-primary transition-colors">
            {product.name}
          </CardTitle>
        </Link>
        <p className="text-sm text-muted-foreground mb-4 h-10 overflow-hidden">{product.description}</p>
        <div className="flex justify-between items-center">
            <p className="text-2xl font-extrabold text-primary">${product.price.toFixed(2)}</p>
            <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-bold text-base text-muted-foreground">{product.rating}</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-secondary/30 flex gap-2">
        <Button onClick={() => addToCart(product)} className="w-full">
          <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
        </Button>
        <Button onClick={() => addToComparison(product)} variant="outline" size="icon">
          <Scale className="h-4 w-4" />
          <span className="sr-only">Add to comparison</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
