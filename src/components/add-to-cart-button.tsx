
"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { Product } from "@/lib/data";
import { BabyPopup } from "./baby-popup";
import { useRouter } from "next/navigation";

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [showPopup, setShowPopup] = useState(false);
  const router = useRouter();

  const handleAdd = () => {
    addToCart(product);
    setShowPopup(true);
  };

  const handleClose = () => {
    setShowPopup(false);
    router.push('/cart');
  };

  return (
    <>
      <Button 
        onClick={handleAdd}
        className="w-full h-20 rounded-[2rem] bg-primary text-primary-foreground hover:bg-primary/90 font-black text-2xl gap-4 shadow-2xl transition-all hover:scale-[1.02] active:scale-95"
      >
        <ShoppingBag className="w-8 h-8" />
        Secure Your Heirloom
      </Button>
      <BabyPopup isOpen={showPopup} onClose={handleClose} />
    </>
  );
}
