import Link from "next/link";
import { Heart, Instagram, Twitter, Mail, ArrowRight } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-background border-t pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-1 space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <Heart className="w-6 h-6 text-background fill-background" />
              </div>
              <span className="font-headline font-bold text-2xl tracking-tight">AmmasDiary</span>
            </Link>
            <p className="text-foreground/70 text-base leading-relaxed font-medium">
              Timeless keepsakes for the modern parent. Crafted with archival materials to hold your most precious stories.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="rounded-2xl bg-muted hover:bg-primary hover:text-background transition-all">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-2xl bg-muted hover:bg-primary hover:text-background transition-all">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-secondary">Shop</h4>
            <ul className="space-y-5 text-sm font-bold text-foreground/60 uppercase tracking-widest">
              <li><Link href="/" className="hover:text-primary transition-colors">All Journals</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Pregnancy</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Baby Books</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Gift Sets</Link></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-secondary">Company</h4>
            <ul className="space-y-5 text-sm font-bold text-foreground/60 uppercase tracking-widest">
              <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="/stories" className="hover:text-primary transition-colors">Stories</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Sustainability</Link></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-secondary">Newsletter</h4>
            <p className="text-sm font-medium text-foreground/70">Join our journal for bonding tips and early access to new heirloom releases.</p>
            <div className="flex gap-2">
              <Input 
                placeholder="you@email.com" 
                className="bg-muted border-none rounded-2xl focus-visible:ring-primary h-14 px-6 font-medium"
              />
              <Button size="icon" className="shrink-0 bg-primary text-background hover:bg-primary/90 rounded-2xl w-14 h-14 shadow-lg shadow-primary/20">
                <ArrowRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-muted gap-6 text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-black">
          <p>© 2024 AmmasDiary Studio. Handcrafted in Norway.</p>
          <div className="flex gap-10">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
