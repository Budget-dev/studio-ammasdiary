"use client";

import Link from "next/link";
import { Menu, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CartSheet } from "./cart-sheet";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-2xl">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-primary/60 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 bg-primary/10">
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-foreground fill-primary/30" />
            </div>
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="font-headline font-black text-lg md:text-xl tracking-[0.1em] uppercase text-foreground leading-none">Ammas</span>
            <span className="font-headline font-light text-[9px] md:text-[11px] tracking-[0.4em] uppercase text-foreground/70 ml-0.5">Diary</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {["Catalog", "Stories", "About", "Contact"].map((item) => (
            <Link 
              key={item} 
              href={item === "Catalog" ? "/#catalog" : item === "About" ? "/about" : `/${item.toLowerCase().replace(" ", "-")}`} 
              className="text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/80 hover:text-foreground transition-all relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-foreground transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <CartSheet />
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-primary/20 text-foreground">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l-0 w-full sm:max-w-md p-10 flex flex-col">
              <SheetHeader className="mb-12">
                <SheetTitle className="text-left font-headline text-5xl font-black uppercase tracking-tighter">Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-8">
                {["Catalog", "Stories", "About Us", "Contact"].map((item) => (
                  <Link 
                    key={item}
                    onClick={() => setIsOpen(false)} 
                    href={item === "Catalog" ? "/#catalog" : item === "About Us" ? "/about" : `/${item.toLowerCase().replace(" ", "-")}`} 
                    className="text-4xl font-black uppercase tracking-tighter text-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </div>
              <div className="mt-auto pt-10 border-t space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Get in touch</p>
                <p className="text-lg font-bold">hello@ammasdiary.com</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}