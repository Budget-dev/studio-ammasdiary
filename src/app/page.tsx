import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 md:py-36 overflow-hidden border-b bg-gradient-to-b from-background to-secondary/20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-xs font-bold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" /> Modern Motherhood Keepsakes
              </div>
              <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tight leading-[0.95] text-foreground">
                Every flutter, every milestone, <span className="text-gradient">forever captured.</span>
              </h1>
              <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed max-w-2xl font-medium">
                Minimalist journals and memory books designed for the modern mother. 
                Focus on the moments that matter with our archival-quality collection.
              </p>
              <div className="flex flex-wrap gap-4 pt-6">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl h-16 px-10 font-bold text-xl shadow-lg shadow-primary/20">
                  <Link href="#catalog">Shop the Collection</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-2xl h-16 px-10 border-primary/40 text-foreground hover:bg-secondary/50 font-bold text-xl backdrop-blur-sm">
                  <Link href="/marketing-tool">AI Blurb Tool</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <section id="catalog" className="py-24 md:py-32 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-headline font-bold">Featured Catalog</h2>
                <p className="text-foreground/70 text-lg max-w-md font-medium">Our curated collection of keepsakes, crafted with premium materials and minimalist aesthetics.</p>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 md:pb-0">
                <Button variant="secondary" className="rounded-xl font-bold px-6">All</Button>
                <Button variant="ghost" className="rounded-xl font-bold px-6 hover:bg-primary/10">Pregnancy</Button>
                <Button variant="ghost" className="rounded-xl font-bold px-6 hover:bg-primary/10">Baby Books</Button>
                <Button variant="ghost" className="rounded-xl font-bold px-6 hover:bg-primary/10">Gift Boxes</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Storytelling Section */}
        <section className="py-24 md:py-36 border-y bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <h2 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
                  Because some moments are <span className="text-primary italic">too precious</span> for pixels alone.
                </h2>
                <div className="space-y-8">
                  <div className="p-10 rounded-[2.5rem] bg-card border shadow-xl shadow-primary/5 relative overflow-hidden group hover:border-primary/50 transition-colors">
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Sparkles className="w-16 h-16 text-primary" />
                    </div>
                    <p className="text-2xl italic leading-relaxed text-foreground/90 font-medium relative z-10">
                      "I spent so much time taking photos on my phone, but writing in my Bloom journal at night felt like the first time I truly connected with my baby."
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-primary/20 border-2 border-primary/30" />
                      <div>
                        <p className="font-bold text-lg">Elena R.</p>
                        <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">First-time Mother</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative aspect-square md:aspect-[4/5] rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/motherhood/800/1000" 
                  alt="Mother holding baby" 
                  fill 
                  className="object-cover"
                  data-ai-hint="mother baby"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-12 left-12 right-12 p-10 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/20">
                  <h3 className="text-3xl font-headline font-bold mb-3">Our Story</h3>
                  <p className="text-base text-foreground font-medium leading-relaxed">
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
