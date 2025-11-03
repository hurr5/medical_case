'use client';

import { useAppContext } from "@/context/AppContext";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Scale } from "lucide-react";

export default function AddToCartButton({ product }: { product: Product }) {
    const { addToCart, addToComparison } = useAppContext();

    return (
        <div className="flex gap-4">
            <Button size="lg" onClick={() => addToCart(product)} className="flex-1 text-lg h-14">
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <Button size="lg" variant="outline" onClick={() => addToComparison(product)} className="h-14">
              <Scale className="mr-2 h-5 w-5" /> Compare
            </Button>
        </div>
    )
}
