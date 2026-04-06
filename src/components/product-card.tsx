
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

  return (
    <div className="group relative flex flex-col bg-card border rounded-[2rem] overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
      <Link href={`/products/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-muted">
        {product.videoUrl ? (
          <video
            src={product.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
        ) : product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
            data-ai-hint={product.imageHint}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Heart className="w-12 h-12 text-primary/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
          <span className="text-primary-foreground flex items-center gap-2 text-sm font-black uppercase tracking-widest">
            View Heirloom Details <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
      
      <div className="p-8 flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground font-black mb-2">{product.type}</p>
            <h3 className="font-headline font-black text-2xl leading-none">{product.name}</h3>
          </div>
          <span className="font-code text-lg font-black text-foreground">₹{product.price.toFixed(0)}</span>
        </div>
        
        <div className="mt-4 flex items-center gap-3">
          <Button 
            className="flex-1 bg-foreground text-background hover:bg-primary hover:text-primary-foreground transition-all rounded-xl h-14 gap-2 font-black text-base uppercase tracking-widest"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="w-5 h-5" />
            Add to Bag
          </Button>
        </div>
      </div>
    </div>
  );
}
