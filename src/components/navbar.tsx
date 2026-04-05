
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, ShoppingBag, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import { useCart } from "@/hooks/use-cart";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-secondary/95 backdrop-blur-3xl">
      <div className="container mx-auto px-4 h-20 md:h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-14 w-14 md:h-16 md:w-16 transition-transform duration-500 group-hover:scale-105">
            <Image
              src="https://vennky.sirv.com/Screenshot%202026-04-05%20171853.png"
              alt="Amma's Diary Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col -space-y-1 relative">
            <h1 className="font-headline font-black text-2xl md:text-4xl tracking-tight text-foreground leading-none flex items-baseline">
              <span className="text-primary-foreground italic mr-px">A</span>
              <span>mma&apos;s</span>
            </h1>
            <span className="font-body font-bold text-[10px] md:text-xs tracking-[0.4em] uppercase text-foreground/50 ml-1">Diary</span>
            <Heart className="absolute -top-1 -right-3 w-3 h-3 text-primary fill-primary animate-pulse opacity-80" />
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {["Catalog", "Stories", "About Us", "Contact"].map((item) => (
            <Link 
              key={item} 
              href={item === "Catalog" ? "/#catalog" : item === "About Us" ? "/about" : `/${item.toLowerCase().replace(" ", "-")}`} 
              className="text-[11px] font-black uppercase tracking-[0.3em] text-foreground hover:text-primary-foreground transition-all relative group"
            >
              {item}
              <span className="absolute -bottom-1.5 left-0 w-0 h-1 bg-primary-foreground transition-all group-hover:w-full rounded-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative group p-2">
            <ShoppingBag className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
            {mounted && itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary-foreground text-primary text-[10px] font-black flex items-center justify-center animate-in zoom-in shadow-sm border border-primary/20">
                {itemCount}
              </span>
            )}
          </Link>
          
          {mounted && (
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-primary/20 text-foreground">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background border-l-0 w-full sm:max-w-md p-10 flex flex-col">
                <SheetHeader className="mb-12">
                  <SheetTitle className="text-left font-headline text-5xl font-black uppercase tracking-tighter text-foreground flex items-center gap-4">
                    Menu <Heart className="w-8 h-8 text-primary fill-primary/20" />
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-10">
                  {["Catalog", "Stories", "About Us", "Contact", "Cart"].map((item) => (
                    <Link 
                      key={item}
                      onClick={() => setIsOpen(false)} 
                      href={item === "Catalog" ? "/#catalog" : item === "About Us" ? "/about" : `/${item.toLowerCase().replace(" ", "-")}`} 
                      className="text-5xl font-black uppercase tracking-tighter text-foreground hover:text-primary-foreground transition-colors flex items-center justify-between group"
                    >
                      {item}
                      <Heart className="w-6 h-6 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
                <div className="mt-auto pt-10 border-t border-foreground/10 space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/40 flex items-center gap-2">
                    Get in touch <Heart className="w-2 h-2 fill-primary text-primary" />
                  </p>
                  <p className="text-xl font-bold text-foreground">hello@ammasdiary.com</p>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}
