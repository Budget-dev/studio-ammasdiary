
"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Twitter, Mail, Heart } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const footerColumns = [
  {
    title: 'Shop',
    links: [
      { name: 'All Journals', href: '/#catalog' },
      { name: 'Pregnancy', href: '/#catalog' },
      { name: 'Baby Books', href: '/#catalog' },
      { name: 'Gift Sets', href: '/#catalog' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Our Story', href: '/about' },
      { name: 'Stories', href: '/stories' },
      { name: 'Sustainability', href: '/about#sustainability' },
      { name: 'Journaling Tips', href: '/stories' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'Shipping Policy', href: '/shipping' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
    ],
  },
];

const legalLinks = [
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Shipping', href: '/shipping' },
];

const socialIcons = [
  { icon: <Instagram className="h-5 w-5" />, href: '#' },
  { icon: <Twitter className="h-5 w-5" />, href: '#' },
  { icon: <Mail className="h-5 w-5" />, href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-background text-foreground relative w-full pt-20 pb-10 border-t border-primary/20">
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full overflow-hidden">
        <div className="bg-primary absolute top-1/3 left-1/4 h-64 w-64 rounded-full opacity-10 blur-3xl" />
        <div className="bg-primary absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full opacity-10 blur-3xl" />
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="bg-primary/10 backdrop-blur-md border border-primary/20 mb-16 rounded-[2.5rem] p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-[10px] font-black tracking-widest uppercase mb-4">
                <Heart className="w-3 h-3 fill-primary" /> Join our family
              </div>
              <h3 className="mb-4 text-3xl font-headline font-black md:text-4xl tracking-tighter">
                Save the magic, Amma.
              </h3>
              <p className="text-foreground/70 mb-6 font-medium leading-relaxed">
                Join thousands of mothers who trust Amma's Diary to preserve their family's most precious stories. 
                <span className="block mt-1 font-bold text-foreground">Get 10% off your first heirloom.</span>
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white/50 border-primary/20 h-14 rounded-xl focus-visible:ring-primary px-6 placeholder:text-foreground/30"
                />
                <Button className="h-14 rounded-xl bg-primary text-primary-foreground font-black px-8 hover:bg-primary/90 shadow-lg shadow-primary/20">
                  Subscribe Now
                </Button>
              </div>
            </div>
            <div className="hidden justify-end md:flex">
              <div className="relative group">
                <div className="bg-primary/20 absolute inset-0 rotate-3 rounded-[2rem] transition-transform group-hover:rotate-6 duration-500" />
                <div className="relative w-80 aspect-[4/3] rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl">
                   <Image 
                    src="https://picsum.photos/seed/footer-mother/800/600" 
                    alt="The Amma's Diary Experience" 
                    fill 
                    className="object-cover"
                    data-ai-hint="mother child"
                   />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="mb-16 grid grid-cols-2 gap-12 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative h-16 w-16 md:h-20 md:w-20 transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="https://vennky.sirv.com/Screenshot%202026-04-05%20171853.png"
                  alt="Amma's Diary Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col -space-y-1">
                <h2 className="font-headline font-black text-2xl md:text-4xl tracking-tight text-foreground leading-none flex items-baseline">
                  <span className="text-primary-foreground italic mr-px">A</span>
                  <span>mma&apos;s</span>
                </h2>
                <span className="font-body font-bold text-[10px] md:text-xs tracking-[0.4em] uppercase text-foreground/50 ml-1">Diary</span>
              </div>
            </Link>
            <p className="text-foreground/60 max-w-xs font-medium leading-relaxed">
              Timeless keepsakes for the modern parent. We craft archival materials intended to hold your most precious stories for generations.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="bg-primary/10 backdrop-blur-sm hover:bg-primary/20 flex h-10 w-10 items-center justify-center rounded-full transition-all border border-primary/10"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-6 text-xs font-black uppercase tracking-widest text-primary-foreground">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-foreground/60 hover:text-foreground transition-colors font-medium text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/10 flex flex-col items-center justify-between pt-8 md:flex-row gap-6">
          <p className="text-foreground/40 text-[10px] font-black uppercase tracking-[0.3em]">
            © 2024 Amma&apos;s Diary Studio. Oslo, Norway.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-foreground/40 hover:text-foreground text-[10px] font-black uppercase tracking-[0.2em] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
