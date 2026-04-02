import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { Feather, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Editorial Header */}
        <section className="py-16 md:py-24 lg:py-36 bg-secondary/20 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-10">
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-headline font-bold tracking-tight text-foreground leading-[1.1] md:leading-[0.9]">
                Created by mothers, <span className="text-gradient italic">for mothers.</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-foreground/80 leading-relaxed font-medium">
                AmmasDiary is a boutique studio in the heart of Oslo, Norway. We believe the story of motherhood is the most important one you'll ever tell.
              </p>
            </div>
          </div>
        </section>

        {/* The Philosophy */}
        <section className="py-16 md:py-24 lg:py-40">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center max-w-6xl mx-auto">
              <div className="relative aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/studio/800/800" 
                  alt="Our Design Studio" 
                  fill 
                  className="object-cover"
                  data-ai-hint="design studio"
                />
              </div>
              <div className="space-y-8 md:space-y-10">
                <div className="space-y-4 md:space-y-6">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold">A Minimalist Approach</h2>
                  <p className="text-lg md:text-xl text-foreground/80 leading-relaxed font-medium">
                    In an age of digital noise, we found ourselves longing for something tangible. We wanted a place to record the quiet late-night thoughts, the sudden realizations, and the small details that make up the journey of raising a human.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-3 md:space-y-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-primary/20 flex items-center justify-center">
                      <Feather className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <h4 className="font-bold text-lg">Intentional Design</h4>
                    <p className="text-sm text-muted-foreground font-medium">No clutter. Just beautiful, open space for your thoughts.</p>
                  </div>
                  <div className="space-y-3 md:space-y-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-primary/20 flex items-center justify-center">
                      <Shield className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <h4 className="font-bold text-lg">Archival Quality</h4>
                    <p className="text-sm text-muted-foreground font-medium">Acid-free paper meant to last for generations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-16 md:py-24 lg:py-36 bg-muted/20 border-y">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12 md:space-y-20 text-center">
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-headline font-bold">Craftsmanship First</h2>
                <p className="text-lg md:text-xl text-foreground/70 font-medium max-w-2xl mx-auto">
                  Every journal is bound by hand using traditional techniques and the finest materials sourced responsibly from across Europe.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
                <div className="space-y-2 md:space-y-4">
                  <span className="text-4xl md:text-5xl font-headline font-bold text-primary opacity-30">01</span>
                  <h3 className="text-lg md:text-xl font-bold">Source</h3>
                  <p className="text-sm text-muted-foreground">Responsibly sourced linen and archival cardstock.</p>
                </div>
                <div className="space-y-2 md:space-y-4">
                  <span className="text-4xl md:text-5xl font-headline font-bold text-primary opacity-30">02</span>
                  <h3 className="text-lg md:text-xl font-bold">Bind</h3>
                  <p className="text-sm text-muted-foreground">Hand-sewn sections for a lifetime of durability.</p>
                </div>
                <div className="space-y-2 md:space-y-4">
                  <span className="text-4xl md:text-5xl font-headline font-bold text-primary opacity-30">03</span>
                  <h3 className="text-lg md:text-xl font-bold">Finish</h3>
                  <p className="text-sm text-muted-foreground">Gold-leaf detailing and custom embossing.</p>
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
