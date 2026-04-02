
import Link from "next/link";
import { Heart, Instagram, Twitter, Mail, ArrowRight } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-background border-t pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Heart className="w-6 h-6 text-background fill-background" />
              </div>
              <span className="font-headline font-bold text-2xl tracking-tight">AmmasDiary</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Designing the future of family memory. Minimalist, intentional, and timeless keepsakes for the modern parent.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="rounded-full bg-muted/50 hover:bg-secondary hover:text-background">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-muted/50 hover:bg-secondary hover:text-background">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-xs text-secondary">Shop</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Pregnancy Journals</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Baby Memory Books</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Gift Sets</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-xs text-secondary">Company</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Sustainability</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Wholesale</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-xs text-secondary">Newsletter</h4>
            <p className="text-sm text-muted-foreground">Join our community for weekly bonding tips and early access to new releases.</p>
            <div className="flex gap-2">
              <Input 
                placeholder="you@email.com" 
                className="bg-muted border-none rounded-xl focus-visible:ring-primary h-12"
              />
              <Button size="icon" className="shrink-0 bg-primary text-background hover:bg-primary/90 rounded-xl w-12 h-12">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-muted gap-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
          <p>© 2024 AmmasDiary Studio. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
