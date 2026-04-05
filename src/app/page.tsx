
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Sparkles, History, Camera, Quote, Clock, ShieldCheck } from "lucide-react";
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
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background/20" />
          
          <div className="container mx-auto px-4 relative z-10 flex justify-end">
            <div className="max-w-xl w-full text-right space-y-6 p-6 md:p-8 bg-transparent mr-0 transform translate-y-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/30 border border-primary/50 text-primary-foreground text-[10px] md:text-xs font-black tracking-widest uppercase ml-auto backdrop-blur-sm">
                <Heart className="w-4 h-4 fill-primary-foreground/30" /> The Art of Memory
              </div>
              
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-telugu font-black tracking-tight leading-[1.1] text-foreground">
                  అమ్మ డైరీలో <br /> 
                  ప్రతి క్షణం
                </h1>
                <p className="text-base md:text-lg text-foreground font-bold leading-relaxed ml-auto max-w-xs">
                  Cherishing every chapter of your journey.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4">
                <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-full h-16 px-10 font-black text-xl shadow-2xl group">
                  <Link href="#problem" className="flex items-center gap-2 text-right">
                    Gift every small moment with your child <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROBLEM: Emotional Pain */}
        <section id="problem" className="py-24 md:py-40 bg-background overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -mr-32 -mt-32" />
          <div className="container mx-auto px-4 relative z-10 text-center space-y-20">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tighter leading-tight">
                “One day… these <span className="text-primary-foreground italic">moments will fade</span>”
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
                <div className="space-y-4 group">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                    <Clock className="w-8 h-8 text-foreground/40" />
                  </div>
                  <h4 className="font-bold text-xl">Sleepless nights</h4>
                </div>
                <div className="space-y-4 group">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                    <Sparkles className="w-8 h-8 text-foreground/40" />
                  </div>
                  <h4 className="font-bold text-xl">First smile</h4>
                </div>
                <div className="space-y-4 group">
                  <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                    <Heart className="w-8 h-8 text-foreground/40" />
                  </div>
                  <h4 className="font-bold text-xl">Tiny hands</h4>
                </div>
              </div>
              <p className="text-2xl md:text-3xl font-headline font-bold text-foreground/60 italic pt-10">
                “But memories fade faster than we think…”
              </p>
            </div>
          </div>
        </section>

        {/* 3. SOLUTION: Introduce Amma's Diary */}
        <section className="py-24 md:py-48 bg-secondary/20 border-y relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-32 items-center max-w-7xl mx-auto">
              <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] group">
                <Image 
                  src="https://picsum.photos/seed/journal-hero/1000/1200" 
                  alt="Amma's Diary Journal" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint="beautiful journal"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
              </div>
              <div className="space-y-12">
                <div className="space-y-6">
                  <span className="text-sm font-black tracking-[0.4em] uppercase text-primary">The Answer</span>
                  <h2 className="text-5xl md:text-7xl lg:text-8xl font-headline font-black tracking-tighter leading-[0.85]">
                    So we created <br /> <span className="text-primary-foreground italic">Amma’s Diary.</span>
                  </h2>
                </div>
                <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-bold">
                  “A place where every feeling, every milestone, every memory lives forever.”
                </p>
                <div className="flex gap-6">
                  <Button asChild className="h-18 px-12 rounded-full bg-foreground text-background hover:bg-foreground/90 font-black text-xl shadow-xl">
                    <Link href="#catalog">Shop the Diary →</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHAT'S INSIDE: Tangible Value */}
        <section className="py-24 md:py-40 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-20 space-y-6">
              <h2 className="text-5xl font-headline font-black tracking-tighter">What’s Inside</h2>
              <p className="text-xl text-muted-foreground font-medium">Carefully designed sections to guide you through the chaos and the beauty.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Pregnancy Journey", desc: "From the first flutter to the delivery room.", icon: History },
                { title: "First Moments", desc: "Homecoming, the first bath, and quiet snuggles.", icon: Sparkles },
                { title: "Baby Milestones", desc: "Every roll, crawl, and wobbly first step.", icon: Clock },
                { title: "Photos & Notes", desc: "Ample space for your letters and keepsakes.", icon: Camera }
              ].map((item, idx) => (
                <div key={idx} className="p-8 rounded-[2.5rem] bg-card border hover:border-primary/50 transition-all group">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/30 flex items-center justify-center mb-6 group-hover:bg-primary/20">
                    <item.icon className="w-6 h-6 text-foreground/60" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FUTURE EMOTION: Power Section */}
        <section className="py-32 md:py-56 bg-foreground text-background relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
             <Image 
                src="https://picsum.photos/seed/future/1920/1080" 
                alt="Mother reading with child" 
                fill 
                className="object-cover"
                data-ai-hint="reading together"
              />
          </div>
          <div className="absolute inset-0 bg-black/60" />
          <div className="container mx-auto px-4 relative z-10 text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter leading-tight">
                “Imagine 10 <br /> <span className="text-primary italic">years from now…</span>”
              </h2>
            </div>
            <div className="max-w-2xl mx-auto text-xl md:text-3xl font-bold leading-relaxed space-y-8 opacity-90">
              <p>“Reading this with your child…”</p>
              <p className="text-primary">“Reliving every moment together.”</p>
            </div>
          </div>
        </section>

        {/* 6 & 7. FEATURES & TESTIMONIALS */}
        <section className="py-24 md:py-40 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
              <div className="space-y-12">
                <h2 className="text-5xl font-headline font-black tracking-tighter">Crafted with Love</h2>
                <div className="grid gap-8">
                  {[
                    { title: "Easy guided prompts", desc: "Never face a blank page." },
                    { title: "Space for photos", desc: "Archive your favorite visuals." },
                    { title: "Premium quality", desc: "Archival paper meant to last." },
                    { title: "Perfect gift", desc: "Arrives in a beautiful heirloom box." }
                  ].map((feat, i) => (
                    <div key={i} className="flex gap-6 items-start">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-black text-lg">{feat.title}</h4>
                        <p className="text-muted-foreground text-sm font-medium">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-12 bg-secondary/10 p-12 md:p-20 rounded-[4rem] border">
                <Quote className="w-16 h-16 text-primary opacity-30" />
                <div className="space-y-12 italic">
                  <div className="space-y-4 border-l-4 border-primary/30 pl-8">
                    <p className="text-xl md:text-2xl font-bold">“I cried while filling this… it’s the most beautiful way to talk to my baby.”</p>
                    <span className="text-sm font-black uppercase tracking-widest text-muted-foreground">— Priya, First-time Mom</span>
                  </div>
                  <div className="space-y-4 border-l-4 border-primary/30 pl-8">
                    <p className="text-xl md:text-2xl font-bold">“Best gift for new moms. The quality is just breathtaking.”</p>
                    <span className="text-sm font-black uppercase tracking-widest text-muted-foreground">— Sarah, Grandparent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. OFFER & URGENCY */}
        <section id="catalog" className="py-24 md:py-40 bg-secondary/30 border-y">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-end justify-between gap-10 mb-20">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
                  Limited first batch available
                </div>
                <h2 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">The Launch Collection</h2>
                <p className="text-xl font-bold text-foreground/60">Starting at only ₹999. Secure yours before we sell out.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* 9. FINAL CTA: Conversion Point */}
        <section className="py-32 md:py-48 bg-background relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/10 to-transparent" />
          <div className="container mx-auto px-4 relative z-10 text-center space-y-12">
            <div className="space-y-6 max-w-4xl mx-auto">
              <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter leading-tight">
                Start capturing your <br /> <span className="text-gradient">baby’s story today.</span>
              </h2>
            </div>
            <Button asChild size="lg" className="h-20 px-16 rounded-full bg-foreground text-background hover:bg-foreground/90 font-black text-2xl shadow-2xl group transition-all hover:scale-105">
              <Link href="/products/1">
                Order Amma’s Diary →
              </Link>
            </Button>
            <p className="text-sm font-black uppercase tracking-[0.4em] text-muted-foreground">Free Shipping Pan-India • Handcrafted in Oslo</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
