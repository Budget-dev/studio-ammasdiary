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
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
            <Heart className="w-6 h-6 text-primary-foreground fill-primary-foreground" />
          </div>
          <span className="font-headline font-bold text-2xl tracking-tight text-gradient">AmmasDiary</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-sm font-bold uppercase tracking-widest text-foreground/80 hover:text-primary-foreground transition-colors">Catalog</Link>
          <Link href="/stories" className="text-sm font-bold uppercase tracking-widest text-foreground/80 hover:text-primary-foreground transition-colors">Stories</Link>
          <Link href="/about" className="text-sm font-bold uppercase tracking-widest text-foreground/80 hover:text-primary-foreground transition-colors">Our Story</Link>
          <Link href="/contact" className="text-sm font-bold uppercase tracking-widest text-foreground/80 hover:text-primary-foreground transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          <CartSheet />
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl hover:bg-primary/10">
                <Menu className="w-7 h-7" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l-4 border-primary/20 w-80">
              <SheetHeader className="mb-8">
                <SheetTitle className="text-left font-headline text-3xl">Navigation</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-8">
                <Link onClick={() => setIsOpen(false)} href="/" className="text-2xl font-bold hover:text-primary-foreground">Catalog</Link>
                <Link onClick={() => setIsOpen(false)} href="/stories" className="text-2xl font-bold hover:text-primary-foreground">Stories</Link>
                <Link onClick={() => setIsOpen(false)} href="/about" className="text-2xl font-bold hover:text-primary-foreground">Our Story</Link>
                <Link onClick={() => setIsOpen(false)} href="/contact" className="text-2xl font-bold hover:text-primary-foreground">Contact</Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
