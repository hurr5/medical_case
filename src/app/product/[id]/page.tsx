import { notFound } from 'next/navigation';
import { getProductById, getProductsByIds } from '@/lib/data';
import Image from 'next/image';
import { Star, ShoppingCart, Scale } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ProductCard from '@/components/products/ProductCard';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import AddToCartButton from './_components/AddToCartButton';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const analogs = getProductsByIds(product.analogs);
  const placeholder = getPlaceholderImage(product.imageId);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={product.name}
              width={600}
              height={500}
              className="rounded-xl shadow-lg object-cover w-full aspect-square"
              data-ai-hint={placeholder.imageHint}
            />
          )}
        </div>
        
        <div className="space-y-6">
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="text-4xl font-bold font-headline">{product.name}</h1>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-6 h-6 ${i < Math.round(product.rating) ? 'fill-current' : 'text-gray-300'}`}/>
                ))}
            </div>
            <span className="text-muted-foreground font-semibold">{product.rating} / 5</span>
          </div>

          <p className="text-3xl font-extrabold text-primary">${product.price.toFixed(2)}</p>
          
          <p className="text-lg text-muted-foreground">{product.longDescription}</p>

          <AddToCartButton product={product} />

          <Separator />

          <div className="space-y-3">
            <p><strong className='w-24 inline-block'>Form:</strong> {product.form}</p>
            <p><strong className='w-24 inline-block'>Manufacturer:</strong> {product.manufacturer}</p>
            <p><strong className='w-24 inline-block'>Ingredients:</strong> {product.ingredients.join(', ')}</p>
            <p><strong className='w-24 inline-block'>Indications:</strong> {product.indications.join(', ')}</p>
          </div>
        </div>
      </div>

      {analogs.length > 0 && (
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8 font-headline text-center">Similar Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {analogs.map((analog) => (
              <ProductCard key={analog.id} product={analog} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
