
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ShoppingBag, Trash2, Plus, Minus, Heart, ArrowRight, Sparkles, History } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, total, itemCount } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Emotional Header */}
        <section className="py-20 bg-secondary/10 border-b">
          <div className="container mx-auto px-4 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-xs font-black tracking-widest uppercase">
              <Heart className="w-3 h-3 fill-primary" /> Your Journey Starts Here
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter">
              The Best Gift for <span className="text-gradient">Your Child.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-bold">
              Every little kick, every midnight whisper, and the pure joy of the 9-month journey.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Cart Items Section */}
            <div className="lg:col-span-7 space-y-12">
              {cart.length === 0 ? (
                <div className="py-20 text-center space-y-8 bg-card border rounded-[3rem]">
                  <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-10 h-10 text-foreground/20" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-black">Your bag is empty</h2>
                    <p className="text-muted-foreground font-medium italic">“The most beautiful stories are yet to be written.”</p>
                  </div>
                  <Button asChild className="h-14 px-10 rounded-full bg-foreground text-background hover:bg-foreground/90 font-black">
                    <Link href="/#catalog">Browse the Collection</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black tracking-tighter uppercase">Items to Treasure ({itemCount})</h2>
                    <Button variant="ghost" asChild className="text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100">
                       <Link href="/#catalog">Add More Memories +</Link>
                    </Button>
                  </div>
                  
                  <div className="grid gap-8">
                    {cart.map((item) => (
                      <div key={item.id} className="flex flex-col sm:flex-row gap-6 p-6 bg-card border rounded-[2.5rem] group hover:border-primary/50 transition-all">
                        <div className="relative w-full sm:w-40 aspect-square rounded-2xl overflow-hidden bg-muted shrink-0">
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-2">
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <p className="text-[10px] font-black uppercase tracking-widest text-primary-foreground">{item.type}</p>
                              <h3 className="text-2xl font-black leading-none">{item.name}</h3>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="text-foreground/20 hover:text-destructive hover:bg-destructive/10"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <Trash2 className="w-5 h-5" />
                            </Button>
                          </div>
                          
                          <div className="flex items-center justify-between mt-6">
                            <div className="flex items-center border rounded-xl bg-secondary/30 p-1">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="w-8 h-8 hover:bg-primary/20"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="text-sm font-black px-4">{item.quantity}</span>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="w-8 h-8 hover:bg-primary/20"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                            <p className="text-xl font-black font-code">₹{(item.price * item.quantity).toFixed(0)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Emotional Story Blocks */}
              <div className="space-y-12 pt-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden group">
                    <Image 
                      src="https://picsum.photos/seed/pregnancy1/800/1000" 
                      alt="The journey" 
                      fill 
                      className="object-cover"
                      data-ai-hint="pregnant woman"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10">
                      <p className="text-white text-2xl font-black italic">“Every little leg hit to your stomach is a signal of life.”</p>
                    </div>
                  </div>
                  <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden group">
                    <Image 
                      src="https://picsum.photos/seed/pregnancy2/800/1000" 
                      alt="The bonding" 
                      fill 
                      className="object-cover"
                      data-ai-hint="baby hand"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10">
                      <p className="text-white text-2xl font-black italic">“From conceiving to 9 months… document every feeling.”</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-10 md:p-16 rounded-[4rem] bg-secondary/10 border text-center space-y-6">
                  <Sparkles className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-3xl md:text-4xl font-headline font-black tracking-tight">Don&apos;t Let the Magic Fade</h3>
                  <p className="text-lg text-muted-foreground font-medium leading-relaxed italic">
                    “The 40 weeks that change your life forever deserve more than just a digital memory. They deserve a home in Amma&apos;s Diary.”
                  </p>
                </div>
              </div>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-5 sticky top-32 space-y-8">
              <div className="bg-foreground text-background p-10 md:p-14 rounded-[4rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
                  <History className="w-40 h-40" />
                </div>
                
                <div className="relative z-10 space-y-10">
                  <h3 className="text-3xl font-black tracking-tighter uppercase">Order Summary</h3>
                  
                  <div className="space-y-6">
                    <div className="flex justify-between items-center opacity-70">
                      <span className="text-xs font-black uppercase tracking-widest">Subtotal</span>
                      <span className="text-lg font-black font-code">₹{total.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between items-center opacity-70">
                      <span className="text-xs font-black uppercase tracking-widest">Shipping</span>
                      <span className="text-xs font-black uppercase tracking-widest text-primary">FREE</span>
                    </div>
                    <Separator className="bg-background/20" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-black uppercase tracking-[0.3em]">Total</span>
                      <span className="text-5xl font-black font-code text-primary">₹{total.toFixed(0)}</span>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6">
                    <Button className="w-full h-20 rounded-[2rem] bg-primary text-primary-foreground hover:bg-primary/90 font-black text-2xl uppercase tracking-tighter group">
                      Confirm Legacy <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </Button>
                    <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Handcrafted in Oslo • Secure Checkout</p>
                  </div>
                </div>
              </div>

              {/* Trust Section */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-[2rem] border bg-card text-center space-y-3">
                   <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center mx-auto">
                     <Heart className="w-5 h-5 text-foreground/40" />
                   </div>
                   <h4 className="font-black text-xs uppercase tracking-widest">Gift of Love</h4>
                </div>
                <div className="p-6 rounded-[2rem] border bg-card text-center space-y-3">
                   <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center mx-auto">
                     <History className="w-5 h-5 text-foreground/40" />
                   </div>
                   <h4 className="font-black text-xs uppercase tracking-widest">Archival Quality</h4>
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
