import Link from "next/link";
import { Instagram, Twitter, Mail, ArrowRight } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-background border-t pt-16 md:pt-32 pb-8 md:pb-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 md:gap-20 mb-16 md:mb-32">
          <div className="lg:col-span-5 space-y-6 md:space-y-10">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative flex items-center justify-center">
                <svg 
                  width="40" 
                  height="40" 
                  viewBox="0 0 100 100" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="1" className="text-primary/30" />
                  <path 
                    d="M50 25L30 75M50 25L70 75M40 55H60M50 25C50 25 65 35 65 50C65 65 50 75 50 75C50 75 35 65 35 50C35 35 50 25 50 25Z" 
                    stroke="currentColor" 
                    strokeWidth="3" 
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
            <p className="text-foreground/70 text-base md:text-lg leading-relaxed font-medium max-w-md">
              Timeless keepsakes for the modern parent. We design and craft archival materials intended to hold your most precious family stories for generations.
            </p>
            <div className="flex gap-4 md:gap-6">
              {[Instagram, Twitter, Mail].map((Icon, i) => (
                <Button key={i} variant="ghost" size="icon" className="rounded-full bg-muted w-10 h-10 md:w-12 md:h-12 hover:bg-primary hover:text-background transition-all duration-300">
                  <Icon className="w-4 md:w-5 h-4 md:h-5" />
                </Button>
              ))}
            </div>
          </div>

          <div className="hidden lg:col-span-2 lg:block space-y-8">
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-primary">Shop</h4>
            <ul className="space-y-6 text-[10px] font-black text-foreground/50 uppercase tracking-[0.2em]">
              {["All Journals", "Pregnancy", "Baby Books", "Gift Sets"].map((item) => (
                <li key={item}><Link href="/" className="hover:text-foreground transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:col-span-2 lg:block space-y-8">
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-primary">Explore</h4>
            <ul className="space-y-6 text-[10px] font-black text-foreground/50 uppercase tracking-[0.2em]">
              {["Our Story", "Stories", "Sustainability", "Contact"].map((item) => (
                <li key={item}>
                  <Link 
                    href={item === "Our Story" ? "/about" : `/${item.toLowerCase().replace(" ", "-")}`} 
                    className="hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-6 md:space-y-8">
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-primary">Journaling</h4>
            <p className="text-sm font-medium text-foreground/70 leading-relaxed">Join our mailing list for bonding tips and early access to new heirloom releases.</p>
            <div className="flex gap-2">
              <Input 
                placeholder="EMAIL ADDRESS" 
                className="bg-muted border-none rounded-xl md:rounded-2xl focus-visible:ring-primary h-12 md:h-14 px-4 md:px-6 font-bold text-[10px] tracking-widest uppercase"
              />
              <Button size="icon" className="shrink-0 bg-primary text-background hover:bg-primary/90 rounded-xl md:rounded-2xl w-12 h-12 md:w-14 md:h-14 shadow-xl shadow-primary/10">
                <ArrowRight className="w-5 md:w-6 h-5 md:h-6" />
              </Button>
            </div>
          </div>
          
          {/* Mobile visible links */}
          <div className="md:hidden grid grid-cols-2 gap-8 pt-8 border-t border-muted">
            <div className="space-y-4">
              <h4 className="font-black uppercase tracking-[0.3em] text-[8px] text-primary">Shop</h4>
              <ul className="space-y-3 text-[10px] font-black text-foreground/50 uppercase tracking-[0.2em]">
                {["All Journals", "Pregnancy", "Baby Books"].map((item) => (
                  <li key={item}><Link href="/">{item}</Link></li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-black uppercase tracking-[0.3em] text-[8px] text-primary">Explore</h4>
              <ul className="space-y-3 text-[10px] font-black text-foreground/50 uppercase tracking-[0.2em]">
                {["Our Story", "Stories", "Contact"].map((item) => (
                  <li key={item}>
                    <Link href={item === "Our Story" ? "/about" : `/${item.toLowerCase()}`}>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 md:pt-16 border-t border-muted gap-6 md:gap-8 text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-muted-foreground font-black text-center md:text-left">
          <p>© 2024 AMMASDIARY STUDIO. OSLO, NORWAY.</p>
          <div className="flex gap-8 md:gap-12">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
