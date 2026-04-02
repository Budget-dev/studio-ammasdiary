
"use client";

import { Button } from "./ui/button";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { Product } from "@/lib/data";
import { toast } from "@/hooks/use-toast";

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    toast({
      title: "Success",
      description: `${product.name} added to your collection.`,
    });
  };

  return (
    <Button 
      onClick={handleAdd}
      className="w-full h-16 rounded-2xl bg-primary text-background hover:bg-primary/90 font-bold text-lg gap-3"
    >
      <ShoppingBag className="w-6 h-6" />
      Secure Yours Now
    </Button>
  );
}
