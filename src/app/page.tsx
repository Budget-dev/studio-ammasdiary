import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section - Pushed Up */}
        <section className="relative pt-8 pb-16 md:pt-12 md:pb-24 lg:pt-16 lg:pb-32 overflow-hidden border-b bg-gradient-to-b from-background to-secondary/40">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,220,230,0.4)_0%,transparent_70%)] pointer-events-none" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/30 border border-primary/50 text-primary-foreground text-[10px] md:text-xs font-bold tracking-widest uppercase mx-auto">
                <Heart className="w-3.5 h-3.5 fill-primary-foreground/20" /> The Art of Memory
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-headline font-black tracking-tighter leading-[0.9] text-foreground">
                Documenting <br className="hidden md:block" /> the <span className="text-gradient italic">fleeting.</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-foreground/70 leading-relaxed max-w-2xl mx-auto font-medium">
                Minimalist journals handcrafted in Oslo. Designed to hold your most precious stories for generations to come.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/80 rounded-full h-14 md:h-16 px-10 font-bold text-lg shadow-xl shadow-primary/20 group">
                  <Link href="#catalog" className="flex items-center gap-2">
                    Explore Collection <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full h-14 md:h-16 px-10 border-primary/40 text-foreground/80 hover:bg-white/50 font-bold text-lg backdrop-blur-sm transition-all">
                  <Link href="/about">Our Philosophy</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <section id="catalog" className="py-20 md:py-32 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 md:mb-28">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-headline font-black tracking-tighter">The Collection</h2>
                <p className="text-foreground/60 text-lg md:text-xl max-w-lg font-medium leading-relaxed">Archival materials and thoughtful prompts, curated for the modern aesthetic.</p>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-4 md:pb-0 -mx-4 px-4 scrollbar-hide">
                <Button variant="secondary" className="rounded-full font-bold px-8 h-12 shadow-sm whitespace-nowrap">All Items</Button>
                <Button variant="ghost" className="rounded-full font-bold px-8 h-12 hover:bg-primary/20 whitespace-nowrap">Pregnancy</Button>
                <Button variant="ghost" className="rounded-full font-bold px-8 h-12 hover:bg-primary/20 whitespace-nowrap">Baby Books</Button>
                <Button variant="ghost" className="rounded-full font-bold px-8 h-12 hover:bg-primary/20 whitespace-nowrap">Gift Sets</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Story Section */}
        <section className="py-24 md:py-40 bg-secondary/20 border-y">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-32 items-center max-w-7xl mx-auto">
              <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] group">
                <Image 
                  src="https://picsum.photos/seed/editorial/1000/1200" 
                  alt="Motherhood moments" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint="mother child"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-12 left-12 right-12 text-white space-y-4">
                  <span className="text-xs font-bold tracking-[0.3em] uppercase opacity-80">Est. 2022</span>
                  <h3 className="text-4xl font-headline font-bold">The Ammas Standard</h3>
                  <p className="text-lg opacity-90 leading-relaxed font-medium">Every book is hand-sewn to last more than a lifetime.</p>
                </div>
              </div>
              <div className="space-y-12">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-headline font-black tracking-tighter leading-[0.9]">
                  A space for <br /> <span className="text-primary italic">your legacy.</span>
                </h2>
                <div className="space-y-8 text-lg md:text-xl text-foreground/70 leading-relaxed font-medium">
                  <p>
                    We believe the most important stories aren't written by authors, but by parents. Our journals provide the canvas for your raw, unedited, and beautiful journey.
                  </p>
                  <p>
                    Using traditional bookbinding techniques and European cardstock, we create objects that feel as significant as the memories they hold.
                  </p>
                </div>
                <div className="flex gap-4">
                  <Button asChild className="h-16 px-10 rounded-full bg-foreground text-background hover:bg-foreground/90 font-bold text-lg">
                    <Link href="/about">Read Our Story</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}