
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
        <section className="relative h-[85vh] min-h-[700px] flex items-center overflow-hidden border-b bg-secondary/10">
          <Image 
            src="https://vennky.sirv.com/Spins/ammasdiary/Firefly_Create%20a%20soft%2C%20emotional%20illustration-photo%20of%20an%20Indian%20mother%20sitting%20peacefully%20an%20901268.jpg"
            alt="Amma's Diary - The Heart of Motherhood"
            fill
            className="object-cover object-left md:object-center"
            priority
          />
          {/* Overlay for text visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background/20" />
          
          <div className="container mx-auto px-4 relative z-10 flex justify-end">
            <div className="max-w-xl w-full text-right space-y-6 p-6 md:p-8 bg-transparent mr-0">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/30 border border-primary/50 text-primary-foreground text-[10px] md:text-xs font-black tracking-widest uppercase ml-auto backdrop-blur-sm">
                <Heart className="w-4 h-4 fill-primary-foreground/30" /> The Art of Memory
              </div>
              
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-black tracking-tight leading-[1.1] text-foreground">
                  <span className="text-gradient">అమ్మ డైరీలో</span> <br /> 
                  <span className="italic">ప్రతి క్షణం</span>
                </h1>
                <p className="text-base md:text-lg text-foreground font-bold leading-relaxed ml-auto max-w-xs">
                  Cherishing every chapter of your journey.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4">
                <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-full h-16 px-10 font-black text-xl shadow-2xl group">
                  <Link href="#catalog" className="flex items-center gap-2">
                    Save my memories, Amma <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <section id="catalog" className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 md:mb-28">
              <div className="space-y-6">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-headline font-black tracking-tighter">The Collection</h2>
                <p className="text-foreground text-xl md:text-2xl max-w-lg font-bold leading-relaxed">Archival materials and thoughtful prompts, curated for the modern aesthetic.</p>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-6 md:pb-0 -mx-4 px-4 scrollbar-hide">
                <Button variant="secondary" className="rounded-full font-black px-10 h-14 shadow-md whitespace-nowrap text-lg">All Items</Button>
                <Button variant="ghost" className="rounded-full font-black px-10 h-14 hover:bg-primary/30 whitespace-nowrap text-lg">Pregnancy</Button>
                <Button variant="ghost" className="rounded-full font-black px-10 h-14 hover:bg-primary/30 whitespace-nowrap text-lg">Baby Books</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-20">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Story Section */}
        <section className="py-24 md:py-48 bg-secondary/30 border-y relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -mr-64 -mt-64" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-32 items-center max-w-7xl mx-auto">
              <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] group">
                <Image 
                  src="https://picsum.photos/seed/editorial/1000/1200" 
                  alt="Motherhood moments" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint="mother child"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-16 left-16 right-16 text-white space-y-4">
                  <span className="text-sm font-black tracking-[0.4em] uppercase opacity-90">Est. 2022</span>
                  <h3 className="text-5xl font-headline font-black">The Ammas Standard</h3>
                  <p className="text-xl opacity-95 leading-relaxed font-bold italic">Hand-sewn to last for generations.</p>
                </div>
              </div>
              <div className="space-y-12">
                <h2 className="text-6xl md:text-8xl lg:text-9xl font-headline font-black tracking-tighter leading-[0.85]">
                  A space for <br /> <span className="text-primary-foreground italic">your legacy.</span>
                </h2>
                <div className="space-y-8 text-xl md:text-2xl text-foreground leading-relaxed font-bold">
                  <p>
                    We believe the most important stories aren't written by authors, but by parents. Our journals provide the canvas for your raw, unedited, and beautiful journey.
                  </p>
                  <p>
                    Using traditional bookbinding techniques and European cardstock, we create objects that feel as significant as the memories they hold.
                  </p>
                </div>
                <div className="flex gap-6">
                  <Button asChild className="h-18 px-12 rounded-full bg-foreground text-background hover:bg-foreground/90 font-black text-xl">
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
