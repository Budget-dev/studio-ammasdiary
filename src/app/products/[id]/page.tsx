
import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { ChevronLeft, CheckCircle2, ShieldCheck, Heart, Sparkles, History, Camera } from "lucide-react";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) return notFound();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-12 md:py-24">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-primary mb-12 group transition-colors">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">
            {/* Elegant Image Display */}
            <div className="space-y-12">
              <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden border-8 border-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] bg-card">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 rounded-[2.5rem] bg-secondary/20 border space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <History className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-xl leading-tight">Pregnancy Journey</h4>
                  <p className="text-sm text-muted-foreground font-medium">From the first flutter to the delivery room.</p>
                </div>
                <div className="p-8 rounded-[2.5rem] bg-secondary/20 border space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Camera className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-xl leading-tight">First Moments</h4>
                  <p className="text-sm text-muted-foreground font-medium">Capture the homecoming and first snuggles.</p>
                </div>
              </div>
            </div>

            {/* Emotional Content */}
            <div className="space-y-12 py-4">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-foreground text-[10px] font-black uppercase tracking-widest">
                  <Heart className="w-3 h-3 fill-primary" /> The Perfect Gift
                </div>
                <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter leading-[0.9]">{product.name}</h1>
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl md:text-5xl font-code font-black text-primary">₹{product.price.toFixed(0)}</span>
                  <span className="text-muted-foreground text-sm font-bold uppercase tracking-widest line-through">₹2499</span>
                </div>
              </div>

              <div className="space-y-8 p-10 rounded-[3rem] bg-secondary/10 border-2 border-primary/5">
                <Quote className="w-12 h-12 text-primary opacity-20" />
                <p className="text-2xl md:text-3xl font-headline font-black italic leading-relaxed text-foreground/80">
                  {product.description}
                </p>
              </div>

              <div className="grid gap-6">
                <h3 className="font-black text-xs uppercase tracking-[0.4em] text-muted-foreground">Why Mothers Choose Us</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {product.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-card border hover:border-primary/50 transition-all group">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-black uppercase tracking-tight">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-10">
                <AddToCartButton product={product} />
                <div className="mt-8 flex items-center justify-center gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-60">
                  <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Secure Archive</span>
                  <span className="flex items-center gap-2"><Sparkles className="w-4 h-4" /> Limited Edition</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
