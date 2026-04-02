"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CartSheet } from "./cart-sheet";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-20 md:h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative flex items-center justify-center">
            <svg 
              width="40" 
              height="40" 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="group-hover:scale-110 transition-transform duration-500"
            >
              <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="1" className="text-primary/30" />
              <path 
                d="M50 25L30 75M50 25L70 75M40 55H60M50 25C50 25 65 35 65 50C65 65 50 75 50 75C50 75 35 65 35 50C35 35 50 25 50 25Z" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="text-foreground"
              />
            </svg>
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="font-headline font-black text-xl md:text-2xl tracking-[0.15em] uppercase text-foreground leading-none">Ammas</span>
            <span className="font-headline font-light text-[10px] md:text-sm tracking-[0.4em] uppercase text-primary-foreground/60 ml-0.5">Diary</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-12">
          {["Catalog", "Stories", "Our Story", "Contact"].map((item) => (
            <Link 
              key={item} 
              href={item === "Catalog" ? "/#catalog" : `/${item.toLowerCase().replace(" ", "-")}`} 
              className="text-[11px] font-black uppercase tracking-[0.25em] text-foreground/60 hover:text-foreground transition-all relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <CartSheet />
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-primary/10">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l-0 w-full sm:max-w-md p-12">
              <SheetHeader className="mb-16">
                <SheetTitle className="text-left font-headline text-5xl font-black uppercase tracking-widest">Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-10">
                {["Catalog", "Stories", "Our Story", "Contact"].map((item) => (
                  <Link 
                    key={item}
                    onClick={() => setIsOpen(false)} 
                    href={item === "Catalog" ? "/#catalog" : `/${item.toLowerCase().replace(" ", "-")}`} 
                    className="text-4xl font-black uppercase tracking-tighter hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
