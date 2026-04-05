
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ShoppingBag, Trash2, Plus, Minus, Heart, ArrowRight, Sparkles, History, Quote } from "lucide-react";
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
        <section className="py-24 bg-secondary/10 border-b relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-3xl rounded-full -mr-20 -mt-20 opacity-50" />
          <div className="container mx-auto px-4 text-center space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-xs font-black tracking-widest uppercase">
              <Heart className="w-4 h-4 fill-primary" /> Your Journey Starts Here
            </div>
            <h1 className="text-6xl md:text-8xl font-headline font-black tracking-tighter leading-tight">
              The Best Gift for <br /><span className="text-gradient">Your Child.</span>
            </h1>
            <p className="text-2xl text-muted-foreground max-w-2xl mx-auto font-bold italic leading-relaxed">
              “Every midnight whisper and the pure joy of the 40-week journey… all coming home to Amma's Diary.”
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-12 gap-20 items-start">
            
            {/* Cart Items & Story Section */}
            <div className="lg:col-span-7 space-y-20">
              {cart.length === 0 ? (
                <div className="py-32 text-center space-y-10 bg-card border rounded-[4rem] shadow-xl">
                  <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-12 h-12 text-foreground/10" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black tracking-tighter uppercase">Your bag is empty</h2>
                    <p className="text-xl text-muted-foreground font-bold italic">“The most beautiful stories are yet to be written.”</p>
                  </div>
                  <Button asChild className="h-20 px-16 rounded-[2.5rem] bg-foreground text-background hover:bg-foreground/90 font-black text-2xl uppercase tracking-widest shadow-2xl transition-all">
                    <Link href="/">Browse the Collection</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-12">
                  <div className="flex items-center justify-between">
                    <h2 className="text-4xl font-black tracking-tighter uppercase">Items to Treasure ({itemCount})</h2>
                    <Button variant="ghost" asChild className="text-xs font-black uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-opacity">
                       <Link href="/#catalog">Add More Memories +</Link>
                    </Button>
                  </div>
                  
                  <div className="grid gap-10">
                    {cart.map((item) => (
                      <div key={item.id} className="flex flex-col sm:flex-row gap-8 p-8 bg-card border-2 border-transparent hover:border-primary/30 rounded-[3rem] transition-all duration-500 shadow-sm hover:shadow-xl">
                        <div className="relative w-full sm:w-56 aspect-[4/5] rounded-[2rem] overflow-hidden bg-muted shrink-0 border-4 border-white shadow-lg">
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-4">
                          <div className="flex justify-between items-start">
                            <div className="space-y-2">
                              <p className="text-xs font-black uppercase tracking-[0.3em] text-primary">{item.type}</p>
                              <h3 className="text-4xl font-black tracking-tighter leading-none">{item.name}</h3>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="w-12 h-12 text-foreground/10 hover:text-destructive hover:bg-destructive/10 rounded-full"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <Trash2 className="w-6 h-6" />
                            </Button>
                          </div>
                          
                          <div className="flex items-center justify-between mt-10">
                            <div className="flex items-center border-2 rounded-2xl bg-secondary/30 p-2">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="w-10 h-10 hover:bg-primary/20 rounded-xl"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="w-5 h-5" />
                              </Button>
                              <span className="text-xl font-black px-6">{item.quantity}</span>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="w-10 h-10 hover:bg-primary/20 rounded-xl"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="w-5 h-5" />
                              </Button>
                            </div>
                            <p className="text-3xl font-black font-code text-primary">₹{(item.price * item.quantity).toFixed(0)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Emotional Story Blocks */}
              <div className="space-y-20 pt-10">
                <div className="p-16 rounded-[4rem] bg-secondary/10 border-4 border-primary/5 text-center space-y-10 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-full bg-primary/5 scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left" />
                  <div className="relative z-10 space-y-8">
                    <Quote className="w-20 h-20 text-primary mx-auto opacity-20" />
                    <h3 className="text-5xl font-headline font-black tracking-tighter leading-tight">Every little leg hit is <br />a Signal of Life.</h3>
                    <p className="text-2xl text-muted-foreground font-bold leading-relaxed italic max-w-2xl mx-auto">
                      “From conceiving to 9 months… document every feeling, every midnight craving, and the first time you felt them move. They'll thank you for it one day.”
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden group shadow-2xl">
                    <Image 
                      src="https://picsum.photos/seed/pregnancy-cart-1/800/1000" 
                      alt="The journey" 
                      fill 
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                      data-ai-hint="pregnant belly"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12">
                      <p className="text-white text-3xl font-black leading-tight italic">“Write down the first time you knew.”</p>
                    </div>
                  </div>
                  <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden group shadow-2xl">
                    <Image 
                      src="https://picsum.photos/seed/pregnancy-cart-2/800/1000" 
                      alt="The bonding" 
                      fill 
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                      data-ai-hint="baby ultrasound"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12">
                      <p className="text-white text-3xl font-black leading-tight italic">“Capture the 40 weeks that change your life.”</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-5 sticky top-32 space-y-10">
              <div className="bg-foreground text-background p-12 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                  <History className="w-64 h-64" />
                </div>
                
                <div className="relative z-10 space-y-12">
                  <div className="space-y-2">
                    <h3 className="text-4xl font-black tracking-tighter uppercase">Checkout</h3>
                    <p className="text-xs font-bold uppercase tracking-[0.4em] opacity-40">Your child's future heirloom</p>
                  </div>
                  
                  <div className="space-y-8">
                    <div className="flex justify-between items-center opacity-60">
                      <span className="text-xs font-black uppercase tracking-[0.3em]">Subtotal</span>
                      <span className="text-xl font-black font-code">₹{total.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between items-center opacity-60">
                      <span className="text-xs font-black uppercase tracking-[0.3em]">Shipping</span>
                      <span className="text-sm font-black uppercase tracking-[0.3em] text-primary">FREE</span>
                    </div>
                    <Separator className="bg-background/10" />
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-sm font-black uppercase tracking-[0.4em]">Total to invest</span>
                      <span className="text-6xl font-black font-code text-primary">₹{total.toFixed(0)}</span>
                    </div>
                  </div>

                  <div className="space-y-6 pt-10">
                    <Button className="w-full h-24 rounded-[2.5rem] bg-primary text-primary-foreground hover:bg-primary/90 font-black text-3xl uppercase tracking-tighter group shadow-xl">
                      Confirm Legacy <ArrowRight className="ml-4 w-8 h-8 group-hover:translate-x-3 transition-transform" />
                    </Button>
                    <div className="flex flex-col items-center gap-2 opacity-30">
                      <p className="text-[10px] font-black uppercase tracking-[0.5em]">Handcrafted in Oslo • Secure Checkout</p>
                      <Sparkles className="w-4 h-4 animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust & Emotional Hook */}
              <div className="p-10 rounded-[3rem] border bg-card text-center space-y-6 shadow-sm">
                 <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mx-auto">
                   <Heart className="w-8 h-8 text-primary" />
                 </div>
                 <div className="space-y-2">
                   <h4 className="font-black text-sm uppercase tracking-[0.3em]">A Lifetime of Meaning</h4>
                   <p className="text-xs text-muted-foreground font-medium leading-relaxed italic">
                     “Ten years from now, when you're reading this with your child, you'll be glad you took this moment.”
                   </p>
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
