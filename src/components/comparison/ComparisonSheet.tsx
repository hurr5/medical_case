'use client';

import { useAppContext } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, Scale } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export default function ComparisonSheet() {
  const { comparisonItems, dispatch, addToCart } = useAppContext();

  const removeFromComparison = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_COMPARISON', payload: productId });
  };

  return (
    <SheetContent className="flex flex-col sm:max-w-3xl">
      <SheetHeader>
        <SheetTitle className="text-2xl font-headline">Compare Products</SheetTitle>
      </SheetHeader>
      <Separator />
      {comparisonItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <Scale className="h-16 w-16 text-muted-foreground mb-4"/>
          <h3 className="text-xl font-semibold">Comparison list is empty</h3>
          <p className="text-muted-foreground mt-2">Add up to 3 products to compare them.</p>
        </div>
      ) : (
        <ScrollArea className="flex-1 -mx-6">
            <Table className="w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[150px]">Attribute</TableHead>
                  {comparisonItems.map(item => (
                    <TableHead key={item.id} className="text-center">
                        <div className='flex flex-col items-center gap-2'>
                        {getPlaceholderImage(item.imageId) && <Image src={getPlaceholderImage(item.imageId)!.imageUrl} alt={item.name} width={80} height={60} className="rounded-md object-cover" data-ai-hint={getPlaceholderImage(item.imageId)!.imageHint}/>}
                        {item.name}
                        </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Price</TableCell>
                  {comparisonItems.map(item => <TableCell key={item.id} className="text-center font-bold text-primary">${item.price.toFixed(2)}</TableCell>)}
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Rating</TableCell>
                  {comparisonItems.map(item => <TableCell key={item.id} className="text-center">{item.rating} / 5</TableCell>)}
                </TableRow>
                 <TableRow>
                  <TableCell className="font-medium">Manufacturer</TableCell>
                  {comparisonItems.map(item => <TableCell key={item.id} className="text-center">{item.manufacturer}</TableCell>)}
                </TableRow>
                 <TableRow>
                  <TableCell className="font-medium">Form</TableCell>
                  {comparisonItems.map(item => <TableCell key={item.id} className="text-center">{item.form}</TableCell>)}
                </TableRow>
                 <TableRow>
                  <TableCell className="font-medium">Ingredients</TableCell>
                  {comparisonItems.map(item => <TableCell key={item.id} className="text-center">{item.ingredients.join(', ')}</TableCell>)}
                </TableRow>
                <TableRow>
                  <TableCell></TableCell>
                   {comparisonItems.map(item => (
                    <TableCell key={item.id} className="text-center">
                        <div className='flex flex-col gap-2'>
                        <Button size="sm" onClick={() => addToCart(item)}>Add to Cart</Button>
                        <Button size="sm" variant="ghost" onClick={() => removeFromComparison(item.id)}>
                            <Trash2 className="h-4 w-4 mr-1" /> Remove
                        </Button>
                        </div>
                    </TableCell>
                   ))}
                </TableRow>
              </TableBody>
            </Table>
        </ScrollArea>
      )}
    </SheetContent>
  );
}
