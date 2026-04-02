
"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CartSheet } from "./cart-sheet";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-3xl">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative flex items-center justify-center">
            <div className="w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-primary/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 bg-primary/20 shadow-sm">
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 100 100" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M50 25L30 75M50 25L70 75M40 55H60M50 25C50 25 65 35 65 50C65 65 50 75 50 75C50 75 35 65 35 50C35 35 50 25 50 25Z" 
                  stroke="currentColor" 
                  strokeWidth="8" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-foreground"
                />
              </svg>
            </div>
          </div>
          <div className="flex flex-col -space-y-1.5">
            <span className="font-headline font-black text-xl md:text-2xl tracking-[0.1em] uppercase text-foreground leading-none">Amma&apos;s</span>
            <span className="font-headline font-light text-[10px] md:text-[13px] tracking-[0.45em] uppercase text-foreground/80 ml-0.5">Diary</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {["Catalog", "Stories", "About", "Contact"].map((item) => (
            <Link 
              key={item} 
              href={item === "Catalog" ? "/#catalog" : item === "About" ? "/about" : `/${item.toLowerCase().replace(" ", "-")}`} 
              className="text-[11px] font-black uppercase tracking-[0.3em] text-foreground hover:text-primary-foreground transition-all relative group"
            >
              {item}
              <span className="absolute -bottom-1.5 left-0 w-0 h-1 bg-primary-foreground transition-all group-hover:w-full rounded-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <CartSheet />
          
          {mounted && (
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-primary/20 text-foreground">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background border-l-0 w-full sm:max-w-md p-10 flex flex-col">
                <SheetHeader className="mb-12">
                  <SheetTitle className="text-left font-headline text-5xl font-black uppercase tracking-tighter text-foreground">Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-10">
                  {["Catalog", "Stories", "About Us", "Contact"].map((item) => (
                    <Link 
                      key={item}
                      onClick={() => setIsOpen(false)} 
                      href={item === "Catalog" ? "/#catalog" : item === "About Us" ? "/about" : `/${item.toLowerCase().replace(" ", "-")}`} 
                      className="text-5xl font-black uppercase tracking-tighter text-foreground hover:text-primary-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto pt-10 border-t border-foreground/10 space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/40">Get in touch</p>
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
