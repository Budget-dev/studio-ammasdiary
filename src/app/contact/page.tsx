
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageSquare, Phone, Send, Globe, Heart } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Inquiry Sent",
        description: "We've received your message and will respond with love within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-24">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground text-xs font-black tracking-widest uppercase">
                <Heart className="w-4 h-4 fill-primary" /> Personalized Support
              </div>
              <h1 className="text-5xl md:text-8xl font-headline font-black tracking-tighter leading-tight">
                How can we <br /><span className="text-gradient italic">help you?</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-bold italic max-w-2xl mx-auto">
                “From bulk gifting to order updates, our small Oslo team is here to ensure your journey is documented beautifully.”
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-20 items-start">
              <div className="lg:col-span-5 space-y-12">
                <div className="grid gap-8">
                  <div className="flex gap-8 p-10 rounded-[3rem] bg-card border-2 border-transparent hover:border-primary/30 transition-all shadow-sm hover:shadow-xl group">
                    <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <Mail className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-black text-xl uppercase tracking-tight">Email Concierge</h3>
                      <p className="text-muted-foreground font-medium">hello@ammasdiary.com</p>
                      <p className="text-xs text-primary font-bold uppercase tracking-widest">Average reply: 2 hours</p>
                    </div>
                  </div>

                  <div className="flex gap-8 p-10 rounded-[3rem] bg-card border-2 border-transparent hover:border-primary/30 transition-all shadow-sm hover:shadow-xl group">
                    <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <Globe className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-black text-xl uppercase tracking-tight">Our Studio</h3>
                      <p className="text-muted-foreground font-medium">Lilleakerveien 16, 0283 Oslo, Norway</p>
                    </div>
                  </div>

                  <div className="flex gap-8 p-10 rounded-[3rem] bg-card border-2 border-transparent hover:border-primary/30 transition-all shadow-sm hover:shadow-xl group">
                    <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <Phone className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-black text-xl uppercase tracking-tight">Call Us</h3>
                      <p className="text-muted-foreground font-medium">+47 210 00 000</p>
                      <p className="text-[10px] opacity-40 uppercase font-black tracking-widest">Mon-Fri 09:00 - 17:00 CET</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-card border-4 border-primary/5 p-10 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <MessageSquare className="w-64 h-64" />
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest ml-2">Mamma's Name</Label>
                      <Input id="name" required placeholder="Jane Doe" className="bg-muted/50 border-none h-16 rounded-2xl px-8 focus-visible:ring-primary text-lg font-medium" />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest ml-2">Email Address</Label>
                      <Input id="email" type="email" required placeholder="jane@example.com" className="bg-muted/50 border-none h-16 rounded-2xl px-8 focus-visible:ring-primary text-lg font-medium" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="subject" className="text-[10px] font-black uppercase tracking-widest ml-2">Topic of Conversation</Label>
                    <Input id="subject" required placeholder="Gifting / Order Status / Feedback" className="bg-muted/50 border-none h-16 rounded-2xl px-8 focus-visible:ring-primary text-lg font-medium" />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest ml-2">Your Message</Label>
                    <Textarea id="message" required placeholder="Tell us your story or ask your question..." className="bg-muted/50 border-none min-h-[200px] rounded-[2rem] p-8 focus-visible:ring-primary resize-none text-lg font-medium" />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full h-20 rounded-[2rem] bg-primary text-primary-foreground hover:bg-primary/90 font-black text-2xl uppercase tracking-tighter gap-4 shadow-xl transition-all"
                  >
                    {isSubmitting ? "Sending with love..." : "Send Your Inquiry"}
                    {!isSubmitting && <Send className="w-6 h-6" />}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
