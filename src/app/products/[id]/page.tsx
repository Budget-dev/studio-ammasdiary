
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

  const hasValidImage = typeof product.imageUrl === 'string' && product.imageUrl.length > 0;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-12 group transition-colors">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Catalog
          </Link>

          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Image Gallery */}
            <div className="space-y-6">
              <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden border bg-muted">
                {hasValidImage ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Heart className="w-20 h-20 text-primary/10" />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="relative aspect-square rounded-2xl overflow-hidden border bg-muted hover:border-primary cursor-pointer transition-colors">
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
            <div className="space-y-10 py-4">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-widest">
                    {product.type}
                  </span>
                  <span className="text-muted-foreground text-xs">• Handcrafted & Archival</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">{product.name}</h1>
                <p className="text-2xl font-code font-bold text-primary">${product.price.toFixed(2)}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">The Experience</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-border hover:bg-muted/50 transition-all">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 flex flex-col gap-4">
                <AddToCartButton product={product} />
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center gap-2 p-4 rounded-xl border bg-card/50">
                    <Truck className="w-5 h-5 text-secondary" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter opacity-70 text-center">Free Global Ship</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 rounded-xl border bg-card/50">
                    <ShieldCheck className="w-5 h-5 text-secondary" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter opacity-70 text-center">Lifetime Archive</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 rounded-xl border bg-card/50">
                    <ShoppingBag className="w-5 h-5 text-secondary" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter opacity-70 text-center">Gift Ready Box</span>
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
