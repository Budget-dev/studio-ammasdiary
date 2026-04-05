
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { Feather, Shield, Heart, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Editorial Header */}
        <section className="py-24 md:py-32 lg:py-48 bg-secondary/20 border-b relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full -mr-20 -mt-20 opacity-50" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-xs font-black tracking-widest uppercase mx-auto">
                <Heart className="w-4 h-4 fill-primary" /> Our Heart & Soul
              </div>
              <h1 className="text-5xl sm:text-6xl md:text-8xl font-headline font-black tracking-tighter leading-[0.85] text-foreground">
                Created by mothers, <br />
                <span className="text-primary-foreground italic">for mothers.</span>
              </h1>
              <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-bold italic max-w-2xl mx-auto">
                “In the quiet hours of the night, between the feeding and the rocking, we realized the most precious moments were slipping through our fingers. So we built a place to keep them.”
              </p>
            </div>
          </div>
        </section>

        {/* The Philosophy */}
        <section className="py-24 md:py-40">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-6xl mx-auto">
              <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white group">
                <Image 
                  src="https://picsum.photos/seed/studio-amma/800/1000" 
                  alt="Our Design Studio in Oslo" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint="design studio"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-12">
                  <p className="text-white text-2xl font-black italic">“Bound by hand in Oslo, Norway.”</p>
                </div>
              </div>
              <div className="space-y-12">
                <div className="space-y-6">
                  <span className="text-sm font-black tracking-[0.4em] uppercase text-primary">The Philosophy</span>
                  <h2 className="text-4xl md:text-6xl font-headline font-black leading-tight">A Minimalist Sanctuary for Your Thoughts.</h2>
                  <p className="text-xl text-foreground/70 leading-relaxed font-medium">
                    We believe the story of motherhood is too important for cheap paper and digital clutter. Our journals are designed to be heirlooms—tangible pieces of history that your child will hold in their hands twenty years from now.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                      <Feather className="w-7 h-7 text-primary" />
                    </div>
                    <h4 className="font-black text-xl">Intentional Design</h4>
                    <p className="text-sm text-muted-foreground font-medium leading-relaxed">No overwhelming checkboxes. Just beautiful, open space for your raw emotions.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                      <Shield className="w-7 h-7 text-primary" />
                    </div>
                    <h4 className="font-black text-xl">Archival Quality</h4>
                    <p className="text-sm text-muted-foreground font-medium leading-relaxed">Acid-free Italian paper and hand-sewn binding meant to last generations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability & Process */}
        <section id="sustainability" className="py-24 md:py-40 bg-muted/30 border-y relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-16">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-7xl font-headline font-black tracking-tighter">Craftsmanship First</h2>
                <p className="text-xl text-foreground/60 font-medium max-w-2xl mx-auto leading-relaxed">
                  Every journal is a limited-batch creation. We source our linens responsibly and use traditional bookbinding techniques to ensure every page stays secure through a lifetime of reading.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
                <div className="space-y-4 p-8 rounded-[3rem] bg-card border hover:border-primary/50 transition-all">
                  <span className="text-5xl font-headline font-black text-primary/20">01</span>
                  <h3 className="text-xl font-black uppercase tracking-tight">Source</h3>
                  <p className="text-sm text-muted-foreground font-medium">Responsibly sourced European linen and archival-grade cardstock.</p>
                </div>
                <div className="space-y-4 p-8 rounded-[3rem] bg-card border hover:border-primary/50 transition-all">
                  <span className="text-5xl font-headline font-black text-primary/20">02</span>
                  <h3 className="text-xl font-black uppercase tracking-tight">Bind</h3>
                  <p className="text-sm text-muted-foreground font-medium">Hand-sewn sections that allow the journal to lay perfectly flat for writing.</p>
                </div>
                <div className="space-y-4 p-8 rounded-[3rem] bg-card border hover:border-primary/50 transition-all">
                  <span className="text-5xl font-headline font-black text-primary/20">03</span>
                  <h3 className="text-xl font-black uppercase tracking-tight">Finish</h3>
                  <p className="text-sm text-muted-foreground font-medium">Elegant gold-leaf embossing and hidden pockets for your precious ultrasounds.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final Emotion */}
        <section className="py-32 md:py-48 text-center space-y-12">
          <div className="container mx-auto px-4">
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-8 animate-pulse" />
            <h2 className="text-4xl md:text-8xl font-headline font-black tracking-tighter leading-tight max-w-4xl mx-auto">
              Your story is the <br /> <span className="text-gradient">greatest legacy.</span>
            </h2>
            <p className="text-2xl text-muted-foreground font-bold italic max-w-2xl mx-auto mt-8">
              “Welcome to the Amma’s Diary family. We can't wait to see what you write.”
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
