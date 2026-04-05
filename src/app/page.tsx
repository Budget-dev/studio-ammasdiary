
import { products } from "@/lib/data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Sparkles, History, Camera, Clock, ShieldCheck, Quote, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const diary = products[0];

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
            <div className="max-w-xl w-full text-right space-y-8 p-6 md:p-8 transform translate-y-20">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/30 border border-primary/50 text-primary-foreground text-[10px] md:text-xs font-black tracking-widest uppercase ml-auto backdrop-blur-sm">
                <Heart className="w-4 h-4 fill-primary-foreground/30" /> Handcrafted Love
              </div>
              
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-telugu font-black tracking-tight leading-[1.1] text-foreground">
                  అమ్మ డైరీలో <br /> 
                  ప్రతి క్షణం
                </h1>
                <p className="text-lg md:text-xl text-foreground/70 font-bold leading-relaxed ml-auto max-w-sm">
                  The most beautiful story you'll ever write is the one you share with them.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-end pt-4">
                <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-full h-20 px-12 font-black text-2xl shadow-2xl group transition-all">
                  <Link href={`/products/${diary.id}`} className="flex items-center gap-3">
                    Gift every small moment <ArrowRight className="w-7 h-7 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section id="problem" className="py-24 md:py-40 bg-background overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -mr-32 -mt-32" />
          <div className="container mx-auto px-4 relative z-10 text-center space-y-20">
            <div className="max-w-3xl mx-auto space-y-12">
              <h2 className="text-4xl md:text-7xl font-headline font-black tracking-tighter leading-tight">
                “One day… these <span className="text-primary-foreground italic underline decoration-primary/30">moments will fade</span>”
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-10">
                {[
                  { icon: Clock, label: "Sleepless nights" },
                  { icon: Sparkles, label: "The first smile" },
                  { icon: Heart, label: "Tiny hands" }
                ].map((item, i) => (
                  <div key={i} className="space-y-4 group">
                    <div className="w-20 h-20 rounded-[2rem] bg-muted/50 flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-all group-hover:-translate-y-2">
                      <item.icon className="w-10 h-10 text-foreground/30" />
                    </div>
                    <h4 className="font-bold text-xl">{item.label}</h4>
                  </div>
                ))}
              </div>
              <p className="text-2xl md:text-4xl font-headline font-bold text-foreground/40 italic pt-10">
                “Memories fade faster than we think…”
              </p>
            </div>
          </div>
        </section>

        {/* The Masterpiece Catalog Section */}
        <section id="catalog" className="py-24 md:py-48 bg-secondary/10 border-y relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-32 items-center max-w-7xl mx-auto">
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-[4rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-2xl bg-muted border-8 border-white">
                  <Image 
                    src={diary.imageUrl} 
                    alt={diary.name} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 flex items-center justify-center group/play cursor-pointer">
                    <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/40 transition-all group-hover/play:scale-110 group-hover/play:bg-white/40">
                      <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                    <span className="absolute bottom-10 text-white font-black uppercase tracking-[0.4em] text-xs opacity-60">Watch the Journal Journey</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-12">
                <div className="space-y-6">
                  <span className="text-sm font-black tracking-[0.5em] uppercase text-primary">The Masterpiece</span>
                  <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter leading-[0.85] text-foreground">
                    So we created <br /> <span className="text-primary-foreground italic">Amma’s Diary.</span>
                  </h2>
                </div>
                <p className="text-2xl md:text-3xl text-foreground/80 leading-relaxed font-bold italic">
                  “A place where every feeling, every milestone, and every midnight whisper lives forever.”
                </p>
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4 text-primary font-black uppercase tracking-widest text-sm">
                    <Sparkles className="w-5 h-5" /> Launch Edition: Only ₹999
                  </div>
                  <Button asChild size="lg" className="h-20 px-16 rounded-[2rem] bg-foreground text-background hover:bg-foreground/90 font-black text-2xl shadow-2xl transition-all">
                    <Link href={`/products/${diary.id}`}>Order the Heirloom →</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Future Emotion Section */}
        <section className="py-40 md:py-64 bg-foreground text-background relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
             <Image 
                src="https://picsum.photos/seed/future/1920/1080" 
                alt="Mother reading with child" 
                fill 
                className="object-cover"
                data-ai-hint="mother child reading"
              />
          </div>
          <div className="absolute inset-0 bg-black/70" />
          <div className="container mx-auto px-4 relative z-10 text-center space-y-16">
            <h2 className="text-5xl md:text-[10rem] font-headline font-black tracking-tighter leading-[0.8] mb-12">
              Imagine 10 <br /> <span className="text-primary italic">years from now…</span>
            </h2>
            <div className="max-w-3xl mx-auto space-y-10">
              <p className="text-2xl md:text-4xl font-bold leading-relaxed text-background/90 italic">
                “Reading these pages with your child on their 10th birthday… reliving the first moment you felt them kick.”
              </p>
              <div className="w-24 h-1 bg-primary/40 mx-auto" />
              <p className="text-xl md:text-2xl font-black uppercase tracking-[0.4em] text-primary">
                Reliving every moment together.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 md:py-56 bg-background relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/10 to-transparent" />
          <div className="container mx-auto px-4 relative z-10 text-center space-y-12">
            <h2 className="text-5xl md:text-9xl font-headline font-black tracking-tighter leading-[0.85] max-w-5xl mx-auto">
              Start capturing your <br /> <span className="text-gradient">baby’s story today.</span>
            </h2>
            <div className="flex flex-col items-center gap-8 pt-8">
              <Button asChild size="lg" className="h-24 px-20 rounded-[3rem] bg-foreground text-background hover:bg-foreground/90 font-black text-3xl shadow-2xl group transition-all hover:scale-105">
                <Link href={`/products/${diary.id}`}>
                  Order Amma’s Diary →
                </Link>
              </Button>
              <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
                <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Hand-Bound in Oslo</span>
                <span className="flex items-center gap-2"><Heart className="w-4 h-4" /> Limited Batch</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
