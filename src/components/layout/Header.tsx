'use client';

import Link from 'next/link';
import { HeartPulse, ShoppingCart, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetTrigger } from '@/components/ui/sheet';
import { useAppContext } from '@/context/AppContext';
import CartSheet from '@/components/cart/CartSheet';
import ComparisonSheet from '@/components/comparison/ComparisonSheet';
import { useEffect, useState } from 'react';

export default function Header() {
  const { cart, comparisonItems } = useAppContext();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const cartItemCount = isClient ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;
  const comparisonItemCount = isClient ? comparisonItems.length : 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-headline">MediMarketplace</span>
        </Link>

        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Scale className="h-6 w-6" />
                {comparisonItemCount > 0 && (
                  <Badge
                    variant="default"
                    className="absolute -top-2 -right-2 h-5 w-5 justify-center rounded-full p-0 bg-accent text-accent-foreground"
                  >
                    {comparisonItemCount}
                  </Badge>
                )}
                <span className="sr-only">Open comparison</span>
              </Button>
            </SheetTrigger>
            <ComparisonSheet />
          </Sheet>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <Badge
                    variant="default"
                    className="absolute -top-2 -right-2 h-5 w-5 justify-center rounded-full p-0"
                  >
                    {cartItemCount}
                  </Badge>
                )}
                <span className="sr-only">Open cart</span>
              </Button>
            </SheetTrigger>
            <CartSheet />
          </Sheet>
        </div>
      </div>
    </header>
  );
}
