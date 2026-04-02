
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden border-b">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
                <Sparkles className="w-3 h-3" /> Modern Motherhood Keepsakes
              </div>
              <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight leading-[1.1]">
                Every flutter, every milestone, <span className="text-gradient">forever captured.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Minimalist journals and memory books designed for the modern mother. 
                Focus on the moments that matter with our tech-inspired, archival-quality collection.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="bg-primary text-background hover:bg-primary/90 rounded-2xl h-14 px-8 font-bold text-lg">
                  <Link href="#catalog">Shop the Collection</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-2xl h-14 px-8 border-secondary/50 text-secondary hover:bg-secondary hover:text-background font-bold text-lg">
                  <Link href="/marketing-tool">Try AI Blurb Tool</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <section id="catalog" className="py-20 md:py-32 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-headline font-bold">Featured Catalog</h2>
                <p className="text-muted-foreground max-w-md">Our currated collection of keepsakes, crafted with premium materials and minimalist aesthetics.</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" className="text-primary hover:bg-primary/10">Pregnancy</Button>
                <Button variant="ghost" className="hover:bg-muted">Baby Books</Button>
                <Button variant="ghost" className="hover:bg-muted">Gift Boxes</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Storytelling / Testimonials */}
        <section className="py-20 md:py-32 border-y">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
                  Because some moments are <span className="text-secondary italic">too precious</span> for pixels alone.
                </h2>
                <div className="space-y-6">
                  <div className="p-8 rounded-3xl bg-card border relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Sparkles className="w-12 h-12 text-primary" />
                    </div>
                    <p className="text-xl italic leading-relaxed text-muted-foreground relative z-10">
                      "I spent so much time taking photos on my phone, but writing in my Bloom journal at night felt like the first time I truly connected with my baby during pregnancy."
                    </p>
                    <div className="mt-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-secondary/20 border border-secondary/30" />
                      <div>
                        <p className="font-bold">Elena R.</p>
                        <p className="text-sm text-muted-foreground">First-time Mother</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8 rounded-3xl bg-card border relative overflow-hidden group">
                    <p className="text-xl italic leading-relaxed text-muted-foreground relative z-10">
                      "The quality of the linen and the simplicity of the layout is exactly what I was looking for. It feels like a piece of art on my shelf."
                    </p>
                    <div className="mt-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30" />
                      <div>
                        <p className="font-bold">Sarah M.</p>
                        <p className="text-sm text-muted-foreground">Architect & New Mom</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative aspect-square md:aspect-[4/5] rounded-[3rem] overflow-hidden border">
                <Image 
                  src="https://picsum.photos/seed/motherhood/800/1000" 
                  alt="Mother holding baby" 
                  fill 
                  className="object-cover"
                  data-ai-hint="mother baby"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10 p-8 rounded-2xl bg-background/40 backdrop-blur-md border border-white/10">
                  <h3 className="text-2xl font-headline font-bold mb-2">Our Story</h3>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    AmmasDiary started with a simple belief: that the digital noise of the world shouldn't drown out the quiet, profound moments of motherhood. We build tools for physical memory.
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

import Image from "next/image";
