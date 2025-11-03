'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAppContext } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, ShoppingCart } from 'lucide-react';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export default function CartSheet() {
  const { cart, dispatch } = useAppContext();

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity: Math.max(0, quantity) } });
  };

  const removeFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  return (
    <SheetContent className="flex flex-col">
      <SheetHeader>
        <SheetTitle className="text-2xl font-headline">Shopping Cart</SheetTitle>
      </SheetHeader>
      <Separator />
      {cart.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4"/>
            <h3 className="text-xl font-semibold">Your cart is empty</h3>
            <p className="text-muted-foreground mt-2">Add some products to get started.</p>
        </div>
      ) : (
        <>
          <ScrollArea className="flex-1 -mx-6">
            <div className="px-6 space-y-4">
              {cart.map(({ product, quantity }) => {
                const placeholder = getPlaceholderImage(product.imageId);
                return (
                  <div key={product.id} className="flex items-center gap-4">
                    {placeholder && (
                        <Image
                            src={placeholder.imageUrl}
                            alt={product.name}
                            width={64}
                            height={64}
                            className="rounded-md object-cover"
                            data-ai-hint={placeholder.imageHint}
                        />
                    )}
                    <div className="flex-1">
                      <h4 className="font-semibold">{product.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) =>
                          updateQuantity(product.id, parseInt(e.target.value))
                        }
                        className="w-16 h-8 text-center"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(product.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
          <Separator />
          <SheetFooter className="mt-auto">
            <div className="w-full space-y-4">
                <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                <SheetClose asChild>
                    <Link href="/checkout" className='w-full'>
                        <Button className="w-full text-lg h-12">
                            Proceed to Checkout
                        </Button>
                    </Link>
                </SheetClose>
            </div>
          </SheetFooter>
        </>
      )}
    </SheetContent>
  );
}
