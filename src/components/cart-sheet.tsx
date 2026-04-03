
"use client";

import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet";
import { useCart } from "@/hooks/use-cart";
import Image from "next/image";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { useState, useEffect } from "react";

export function CartSheet() {
  const { cart, removeFromCart, updateQuantity, total, itemCount } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-full">
        <ShoppingBag className="w-6 h-6 text-foreground" />
      </Button>
    );
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-full hover:bg-primary/20 transition-colors">
          <ShoppingBag className="w-6 h-6 text-foreground" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary-foreground text-primary text-[10px] font-black flex items-center justify-center animate-in zoom-in shadow-sm border border-primary/20">
              {itemCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="bg-background border-l flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-headline text-3xl font-black uppercase tracking-tighter flex items-center gap-2 text-foreground">
            Your Cart <span className="text-foreground/40 text-sm font-bold tracking-widest">({itemCount})</span>
          </SheetTitle>
        </SheetHeader>
        
        <Separator className="my-6" />

        <ScrollArea className="flex-1 -mr-4 pr-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20 gap-6">
              <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-foreground/20" />
              </div>
              <div className="space-y-2">
                <p className="text-xl font-bold text-foreground">Your cart is empty</p>
                <p className="text-sm text-foreground/60 font-medium">Start adding some memories to it.</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 group">
                  <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-secondary border shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="space-y-1">
                      <h4 className="font-bold text-base leading-tight text-foreground">{item.name}</h4>
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary-foreground">{item.type}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-xl bg-secondary/30 p-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="w-7 h-7 hover:bg-primary/20"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-3 h-3 text-foreground" />
                        </Button>
                        <span className="text-xs font-black px-3 text-foreground">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="w-7 h-7 hover:bg-primary/20"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3 text-foreground" />
                        </Button>
                      </div>
                      <p className="text-base font-black font-code text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-foreground/40 hover:text-destructive hover:bg-destructive/10 shrink-0 self-start"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {cart.length > 0 && (
          <div className="pt-8 space-y-6">
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-foreground/60 font-bold uppercase tracking-widest text-xs">Subtotal</span>
              <span className="text-3xl font-black font-code text-foreground">${total.toFixed(2)}</span>
            </div>
            <Button className="w-full h-16 rounded-2xl bg-foreground text-background hover:bg-foreground/90 font-black text-lg uppercase tracking-widest shadow-xl">
              Checkout Now
            </Button>
            <p className="text-center text-[9px] text-foreground/40 font-black uppercase tracking-[0.3em]">Secure Payment • Amma's Diary Studio</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
