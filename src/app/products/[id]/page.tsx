import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Image from "next/image";
import { ShoppingBag, ChevronLeft, CheckCircle2, ShieldCheck, Truck, Heart } from "lucide-react";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) return notFound();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-8 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 md:mb-12 group transition-colors">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Catalog
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
            {/* Image Gallery */}
            <div className="space-y-4 md:space-y-6">
              <div className="relative aspect-[3/4] rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border bg-muted">
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Heart className="w-16 md:w-20 h-16 md:h-20 text-primary/10" />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-4 gap-3 md:gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="relative aspect-square rounded-xl md:rounded-2xl overflow-hidden border bg-muted hover:border-primary cursor-pointer transition-colors">
                    <Image
                      src={`https://picsum.photos/seed/${product.id + i}/400/400`}
                      alt={`${product.name} detail ${i}`}
                      fill
                      className="object-cover opacity-60 hover:opacity-100 transition-opacity"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="space-y-8 md:space-y-10 py-0 md:py-4">
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-widest">
                    {product.type}
                  </span>
                  <span className="text-muted-foreground text-[10px] md:text-xs uppercase tracking-tight">• Handcrafted & Archival</span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold tracking-tight">{product.name}</h1>
                <p className="text-2xl md:text-3xl font-code font-bold text-primary">${product.price.toFixed(2)}</p>
              </div>

              <div className="space-y-3 md:space-y-4">
                <h3 className="font-bold text-[10px] md:text-sm uppercase tracking-widest text-muted-foreground">The Experience</h3>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl md:rounded-2xl bg-muted/30 border border-transparent hover:border-border hover:bg-muted/50 transition-all">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 md:pt-6 flex flex-col gap-4">
                <AddToCartButton product={product} />
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-xl border bg-card/50">
                    <Truck className="w-4 md:w-5 h-4 md:h-5 text-secondary" />
                    <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-tighter opacity-70 text-center">Free Global Ship</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-xl border bg-card/50">
                    <ShieldCheck className="w-4 md:w-5 h-4 md:h-5 text-secondary" />
                    <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-tighter opacity-70 text-center">Lifetime Archive</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-3 md:p-4 rounded-xl border bg-card/50">
                    <ShoppingBag className="w-4 md:w-5 h-4 md:h-5 text-secondary" />
                    <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-tighter opacity-70 text-center">Gift Ready Box</span>
                  </div>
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
