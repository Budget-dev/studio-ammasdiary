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
        {/* Hero Section */}
        <section className="relative pt-12 pb-16 md:pt-20 md:pb-28 lg:pt-24 lg:pb-40 overflow-hidden border-b bg-gradient-to-b from-background to-secondary/30">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[400px] bg-primary/30 blur-[60px] md:blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 rounded-full bg-primary/20 border border-primary/40 text-primary-foreground text-[10px] md:text-xs font-bold tracking-widest uppercase">
                <Heart className="w-3 md:w-3.5 h-3 md:h-3.5" /> Handcrafted Legacies
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-headline font-bold tracking-tight leading-[1.1] md:leading-[0.9] text-foreground">
                Documenting the <span className="text-gradient italic">extraordinary</span> in the every day.
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-foreground/90 leading-relaxed max-w-2xl font-medium">
                Minimalist journals designed to hold your most precious memories. From the first flutter to the first step, we create the vessels for your family's story.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 md:gap-5 pt-4">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl h-14 md:h-16 px-8 md:px-10 font-bold text-lg md:text-xl shadow-xl shadow-primary/20 group w-full sm:w-auto">
                  <Link href="#catalog" className="flex items-center justify-center gap-2">
                    Explore Collection <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-2xl h-14 md:h-16 px-8 md:px-10 border-primary/50 text-foreground/80 hover:bg-white/50 font-bold text-lg md:text-xl backdrop-blur-sm transition-all w-full sm:w-auto">
                  <Link href="/about" className="flex items-center justify-center">Our Story</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <section id="catalog" className="py-16 md:py-24 lg:py-32 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-10 mb-12 md:mb-24">
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-headline font-bold">The Collection</h2>
                <p className="text-foreground/80 text-lg md:text-xl max-w-lg font-medium leading-relaxed">Archival materials and thoughtful prompts, curated for the modern aesthetic.</p>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-4 md:pb-0 -mx-4 px-4 scrollbar-hide">
                <Button variant="secondary" className="rounded-xl md:rounded-2xl font-bold px-6 md:px-8 h-10 md:h-12 shadow-sm whitespace-nowrap">All</Button>
                <Button variant="ghost" className="rounded-xl md:rounded-2xl font-bold px-6 md:px-8 h-10 md:h-12 hover:bg-primary/20 whitespace-nowrap">Pregnancy</Button>
                <Button variant="ghost" className="rounded-xl md:rounded-2xl font-bold px-6 md:px-8 h-10 md:h-12 hover:bg-primary/20 whitespace-nowrap">Baby Books</Button>
                <Button variant="ghost" className="rounded-xl md:rounded-2xl font-bold px-6 md:px-8 h-10 md:h-12 hover:bg-primary/20 whitespace-nowrap">Gift Sets</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Storytelling Section */}
        <section className="py-16 md:py-24 lg:py-40 border-y bg-background relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
              <div className="space-y-8 md:space-y-12">
                <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-headline font-bold leading-[1.2] md:leading-[1.1]">
                  A physical space for <span className="text-primary italic">fleeting moments.</span>
                </h2>
                <p className="text-lg md:text-xl text-foreground/80 font-medium leading-relaxed">
                  We believe that in a digital world, the weight of a physical book and the stroke of a pen hold a different kind of magic. Our journals are designed to be heirloom pieces that stand the test of time.
                </p>
                <div className="space-y-6 md:space-y-10">
                  <div className="p-6 md:p-14 rounded-[2rem] md:rounded-[3rem] bg-card border shadow-2xl shadow-primary/10 relative overflow-hidden group hover:border-primary/50 transition-all duration-500">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity hidden sm:block">
                      <Heart className="w-24 h-24 text-primary fill-primary" />
                    </div>
                    <p className="text-xl md:text-3xl italic leading-relaxed text-foreground font-medium relative z-10">
                      "I write in my journal every Sunday. It's my quiet time to reflect on how much we've both grown this week."
                    </p>
                    <div className="mt-8 md:mt-12 flex items-center gap-4 md:gap-6">
                      <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary/20 border-2 border-primary/40" />
                      <div>
                        <p className="font-bold text-lg md:text-xl">Sarah Jenkins</p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Expectant Mother</p>
                      </div>
                    </div>
                  </div>
                </div>
                <Button asChild variant="link" className="text-primary font-bold text-lg p-0 group h-auto">
                  <Link href="/stories" className="flex items-center gap-2">
                    Read Motherhood Stories <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
              
              <div className="relative aspect-[4/5] rounded-[2rem] md:rounded-[4rem] overflow-hidden border-[6px] md:border-[12px] border-white shadow-[0_16px_32px_-12px_rgba(0,0,0,0.15)] md:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)]">
                <Image 
                  src="https://picsum.photos/seed/motherhood/800/1000" 
                  alt="Mother and newborn" 
                  fill 
                  className="object-cover"
                  data-ai-hint="mother baby"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 md:bottom-10 md:left-10 md:right-10 p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] bg-white/30 backdrop-blur-2xl border border-white/20">
                  <h3 className="text-xl md:text-3xl font-headline font-bold mb-2 md:mb-4 text-white">Our Heritage</h3>
                  <p className="text-sm md:text-lg text-white font-medium leading-relaxed">
                    AmmasDiary began with a single hand-bound book. Today, we are a studio dedicated to the art of family legacy.
                  </p>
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
