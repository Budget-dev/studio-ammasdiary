
"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/hooks/use-cart";
import { CartSheet } from "./cart-sheet";
import { useState } from "react";

export function Navbar() {
  const { itemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Heart className="w-5 h-5 text-background fill-background" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-gradient">AmmasDiary</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Catalog</Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
          <Link href="/marketing-tool" className="text-sm font-medium hover:text-primary transition-colors">AI Blurb Tool</Link>
        </nav>

        <div className="flex items-center gap-2">
          <CartSheet />
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l w-64">
              <SheetHeader>
                <SheetTitle className="text-left font-headline">Navigation</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 mt-8">
                <Link onClick={() => setIsOpen(false)} href="/" className="text-lg font-medium hover:text-primary">Catalog</Link>
                <Link onClick={() => setIsOpen(false)} href="/contact" className="text-lg font-medium hover:text-primary">Contact</Link>
                <Link onClick={() => setIsOpen(false)} href="/marketing-tool" className="text-lg font-medium hover:text-primary">AI Blurb Tool</Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
