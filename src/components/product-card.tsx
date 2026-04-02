
"use client";

import { Product } from "@/lib/data";
import { Button } from "./ui/button";
import { ShoppingBag, ArrowRight, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/use-cart";
import { toast } from "@/hooks/use-toast";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} is now in your cart.`,
    });
  };

  const hasValidImage = typeof product.imageUrl === 'string' && product.imageUrl.length > 0;

  return (
    <div className="group relative flex flex-col bg-card border rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/50 hover-glow">
      <Link href={`/products/${product.id}`} className="block relative aspect-[3/4] overflow-hidden">
        {hasValidImage ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={product.imageHint}
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <Heart className="w-12 h-12 text-primary/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <span className="text-primary flex items-center gap-2 text-sm font-medium">
            View Details <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
      
      <div className="p-5 flex flex-col gap-2">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">{product.type}</p>
            <h3 className="font-headline font-bold text-lg leading-none">{product.name}</h3>
          </div>
          <span className="font-code text-sm font-medium opacity-80">${product.price.toFixed(2)}</span>
        </div>
        
        <div className="mt-4 flex items-center gap-2">
          <Button 
            className="flex-1 bg-muted hover:bg-primary hover:text-background transition-colors rounded-xl h-10 gap-2 font-medium"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
