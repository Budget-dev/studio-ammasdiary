
import { products } from "@/lib/data";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, Heart, Sparkles, History, Camera, Clock, 
  ShieldCheck, Baby, BookOpen, Stethoscope, 
  MapPin, Gift, Shirt, PenTool, HelpCircle
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { AddToCartButton } from "@/components/add-to-cart-button";

export default function Home() {
  const diary = products[0];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section - Perfectly Matched to Branding */}
        <section className="relative h-[85vh] min-h-[700px] flex items-center overflow-hidden border-b bg-secondary/10">
          <Image 
            src="https://vennky.sirv.com/Spins/ammasdiary/Firefly_Create%20a%20soft%2C%20emotional%20illustration-photo%20of%20an%20Indian%20mother%20sitting%20peacefully%20an%20901268.jpg"
            alt="Amma's Diary - The Heart of Motherhood"
            fill
            className="object-cover object-center"
            priority
          />
          
          <div className="container mx-auto px-4 relative z-10 flex justify-end items-center h-full">
            <div className="max-w-xl flex flex-col items-end text-right space-y-8 md:mr-12 p-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-[10px] md:text-xs font-black tracking-widest uppercase">
                <Heart className="w-3 h-3 fill-primary" /> The Art of Memory
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl md:text-8xl font-telugu font-black tracking-tight leading-[1] text-foreground">
                  అమ్మ డైరీలో <br /> 
                  ప్రతి క్షణం
                </h1>
                <p className="text-lg md:text-xl text-foreground font-bold leading-relaxed max-w-sm ml-auto">
                  Cherishing every chapter of your journey.
                </p>
              </div>

              <div className="pt-4">
                <Button asChild size="lg" className="bg-[#2D1B1E] text-white hover:bg-black rounded-full h-16 px-10 font-bold text-lg shadow-2xl group transition-all">
                  <Link href={`/products/${diary.id}`} className="flex items-center gap-3">
                    Save my memories, Amma <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Product Spotlight - Video & Action Box */}
        <section id="catalog" className="py-24 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto bg-card border-4 border-primary/10 rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row items-stretch">
              {/* Simulated Video Section */}
              <div className="w-full lg:w-1/2 relative bg-muted group cursor-pointer overflow-hidden min-h-[500px]">
                <Image 
                  src={diary.imageUrl} 
                  alt={diary.name} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border-2 border-white/50 shadow-2xl">
                     <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2" />
                  </div>
                </div>
                <div className="absolute bottom-10 left-10 bg-primary/90 backdrop-blur-md px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest text-primary-foreground shadow-xl">
                  Watch the Heirloom Walkthrough
                </div>
              </div>

              {/* Product Content Section */}
              <div className="w-full lg:w-1/2 p-12 md:p-20 flex flex-col justify-center space-y-12">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Limited Edition Release</span>
                    <h2 className="text-4xl md:text-6xl font-headline font-black leading-[0.9] tracking-tighter">
                      {diary.name}
                    </h2>
                  </div>
                  <p className="text-xl md:text-2xl text-foreground/70 font-medium leading-relaxed italic">
                    “The first physical home for your child&apos;s story. Hand-bound in Oslo, intended to be read by them on their 18th birthday.”
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="flex items-baseline gap-6">
                    <span className="text-5xl font-code font-black text-primary">₹{diary.price.toFixed(0)}</span>
                    <span className="text-xl font-bold text-muted-foreground line-through opacity-40">₹2499</span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-[2]">
                      <AddToCartButton product={diary} />
                    </div>
                    <Button asChild variant="outline" className="flex-1 h-20 rounded-[2rem] border-2 border-primary/20 bg-secondary/20 hover:bg-primary/10 font-black text-xs uppercase tracking-[0.2em] transition-all">
                      <Link href={`/products/${diary.id}`}>View Details</Link>
                    </Button>
                  </div>
                </div>

                <div className="pt-10 border-t border-primary/10 flex items-center gap-6">
                   <div className="flex -space-x-3">
                     {[1,2,3].map(i => (
                       <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-muted overflow-hidden relative shadow-sm">
                         <Image src={`https://picsum.photos/seed/mother-story-${i}/100/100`} alt="Mother avatar" fill className="object-cover" />
                       </div>
                     ))}
                   </div>
                   <div className="space-y-0.5">
                     <p className="text-sm font-black text-foreground">Join 2,400+ Ammas</p>
                     <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Documenting their journey this month</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Baby's Voice - Storytelling Section */}
        <section className="py-32 bg-background relative overflow-hidden">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto space-y-16">
              <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-10 animate-bounce">
                <Heart className="w-12 h-12 text-primary fill-primary/40" />
              </div>
              <h2 className="text-4xl md:text-7xl font-headline font-black tracking-tighter leading-tight">
                “I’m growing inside you, <br />
                <span className="text-primary-foreground italic">day by day.”</span>
              </h2>
              <p className="text-2xl md:text-3xl text-foreground/70 font-medium italic leading-relaxed">
                “From the moment you knew I was here, to the first time you felt me move—every kick is my way of saying hi. I want to know what you felt, what you dreamed, and how much you loved me before we even met.”
              </p>
            </div>
            
            <div className="mt-16 max-w-5xl mx-auto rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl bg-muted aspect-video relative group">
               <video 
                 src="https://vennky.sirv.com/Firefly%20Create%20a%2010-second%20ultra%20cinematic%20high-budget%204K%20advertisement%20video%20of%20an%20Indian%20pregnant%20%20(1).mp4"
                 className="w-full h-full object-cover"
                 autoPlay
                 loop
                 muted
                 playsInline
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </section>

        {/* Problem Section - Emotional Urgency */}
        <section id="problem" className="py-24 md:py-40 bg-secondary/5 overflow-hidden relative border-y">
          <div className="container mx-auto px-4 relative z-10 text-center space-y-20">
            <div className="max-w-3xl mx-auto space-y-12">
              <h2 className="text-4xl md:text-7xl font-headline font-black tracking-tighter leading-tight">
                “One day… these <span className="text-primary-foreground italic underline decoration-primary/30">moments will fade</span>”
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-10">
                {[
                  { icon: Clock, label: "Sleepless nights", sub: "The quiet whispers" },
                  { icon: Sparkles, label: "The first smile", sub: "A flicker of magic" },
                  { icon: Heart, label: "Tiny hands", sub: "Holding yours tight" }
                ].map((item, i) => (
                  <div key={i} className="space-y-4 group">
                    <div className="w-20 h-20 rounded-[2rem] bg-white border flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-all group-hover:-translate-y-2 shadow-sm">
                      <item.icon className="w-10 h-10 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl">{item.label}</h4>
                      <p className="text-xs text-muted-foreground font-black uppercase tracking-widest">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-2xl md:text-4xl font-headline font-bold text-foreground/40 italic pt-10">
                “Amma, don't let our first 9 months become a blur.”
              </p>
            </div>
          </div>
        </section>

        {/* The Solution - Ecosystem */}
        <section id="ecosystem" className="py-32 bg-white relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-24 space-y-6">
              <span className="text-xs font-black uppercase tracking-[0.5em] text-primary">Beyond the Pages</span>
              <h2 className="text-4xl md:text-8xl font-headline font-black tracking-tighter">Your Motherhood Companion</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
              {[
                { 
                  icon: BookOpen, 
                  title: "The Heirloom Diary", 
                  desc: "Archival paper to hold your raw emotions for a lifetime.",
                  item: "Premium Book"
                },
                { 
                  icon: PenTool, 
                  title: "The Golden Pen", 
                  desc: "A special pen to ink your legacy with grace and permanence.",
                  item: "Engraved Pen"
                },
                { 
                  icon: Gift, 
                  title: "Milestone Toys", 
                  desc: "Handcrafted wooden toys for my first sensory discoveries.",
                  item: "Soft Toys"
                },
                { 
                  icon: Shirt, 
                  title: "Baby Essentials", 
                  desc: "Organic cotton t-shirts and socks, soft as your touch.",
                  item: "Apparel"
                },
                { 
                  icon: Stethoscope, 
                  title: "9-Month Health Tips", 
                  desc: "Expert-backed guidance for your nutrition and wellness.",
                  item: "Health Suite"
                },
                { 
                  icon: MapPin, 
                  title: "Local Hospital Guide", 
                  desc: "Emergency assistance and guidance to nearby care centers.",
                  item: "Care Concierge"
                }
              ].map((feature, i) => (
                <div key={i} className="p-10 rounded-[3rem] bg-secondary/10 border hover:border-primary/50 transition-all group flex flex-col items-center text-center space-y-6 shadow-sm">
                  <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary-foreground/60">{feature.item}</span>
                    <h3 className="text-2xl font-black">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Support & Care Section */}
        <section className="py-32 bg-primary/10 border-y overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
              <div className="space-y-12">
                <div className="space-y-6">
                  <h2 className="text-4xl md:text-7xl font-headline font-black leading-tight">We Care for You, <br />While You Care for Me.</h2>
                  <p className="text-xl text-foreground/70 font-medium italic">
                    “Amma, I want you to be healthy and safe. That's why Amma's Diary gives you more than just a place to write.”
                  </p>
                </div>
                
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                      <Stethoscope className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl uppercase tracking-tight">Week-by-Week Guidance</h4>
                      <p className="text-muted-foreground">What to eat, how to sleep, and how I'm growing this week.</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                      <HelpCircle className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl uppercase tracking-tight">24/7 Emergency Support</h4>
                      <p className="text-muted-foreground">One-tap access to help when you're feeling worried or in pain.</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl uppercase tracking-tight">Hospital Concierge</h4>
                      <p className="text-muted-foreground">Verified local hospitals and clinics near your location.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] border-8 border-white group">
                <Image 
                  src="https://picsum.photos/seed/care/800/1000" 
                  alt="Motherhood Care" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint="mother child bonding"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-12">
                   <p className="text-white text-3xl font-black italic leading-tight">“Your peace of mind is my first home.”</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Instructions */}
        <section className="py-32 bg-background border-b">
          <div className="container mx-auto px-4 text-center space-y-16">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase tracking-[0.4em] text-primary">The Heirloom Protocol</span>
              <h2 className="text-4xl md:text-7xl font-headline font-black tracking-tighter">How to Keep Our Story Safe</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                { icon: PenTool, title: "Ink with Love", desc: "Use the provided golden pen for acid-free longevity." },
                { icon: ShieldCheck, title: "Store Dry", desc: "Keep me in a cool, dry place away from direct sunlight." },
                { icon: Camera, title: "Add Photos", desc: "Use the built-in slots for our first ultrasounds." },
                { icon: History, title: "Write Raw", desc: "Don't worry about perfection. Your raw feelings are my favorite." }
              ].map((step, i) => (
                <div key={i} className="p-8 rounded-[2.5rem] bg-secondary/5 border space-y-4 text-center">
                  <step.icon className="w-10 h-10 text-primary mx-auto opacity-40" />
                  <h4 className="font-bold text-lg">{step.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Future Emotion */}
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
                “Reading these pages with me on my 10th birthday… reliving the first moment you felt me kick.”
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
            <h2 className="text-5xl md:text-9xl font-headline font-black tracking-tighter leading-0.85 max-w-5xl mx-auto">
              Start capturing our <br /> <span className="text-gradient">story today.</span>
            </h2>
            <div className="flex flex-col items-center gap-8 pt-8">
              <Button asChild size="lg" className="h-24 px-20 rounded-[3rem] bg-foreground text-background hover:bg-foreground/90 font-black text-3xl shadow-2xl group transition-all hover:scale-105">
                <Link href={`/products/${diary.id}`}>
                  Order Amma’s Diary →
                </Link>
              </Button>
              <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
                <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Hand-Bound Love</span>
                <span className="flex items-center gap-2"><Heart className="w-4 h-4" /> Limited Batch Launch</span>
                <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Launch Offer ₹999</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
