
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageSquare, Phone, Send, Globe } from "lucide-react";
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
        title: "Message Sent",
        description: "We've received your inquiry and will get back to you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20">
              <div className="space-y-12">
                <div className="space-y-6">
                  <h1 className="text-5xl md:text-6xl font-headline font-bold tracking-tight">
                    Get in <span className="text-primary">Touch.</span>
                  </h1>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    Have a question about our journals or an existing order? Our concierge team is here to help you preserve your memories.
                  </p>
                </div>

                <div className="grid gap-8">
                  <div className="flex gap-6 p-6 rounded-3xl bg-card border group hover:border-primary/50 transition-colors">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Email Us</h3>
                      <p className="text-muted-foreground">hello@ammasdiary.com</p>
                    </div>
                  </div>

                  <div className="flex gap-6 p-6 rounded-3xl bg-card border group hover:border-secondary/50 transition-colors">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                      <Globe className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Studio Location</h3>
                      <p className="text-muted-foreground">12 Memory Lane, Oslo, Norway</p>
                    </div>
                  </div>

                  <div className="flex gap-6 p-6 rounded-3xl bg-card border group hover:border-primary/50 transition-colors">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Call Concierge</h3>
                      <p className="text-muted-foreground">+47 210 00 000</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                  <MessageSquare className="w-40 h-40" />
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest ml-1">Your Name</Label>
                      <Input id="name" required placeholder="Jane Doe" className="bg-muted border-none h-14 rounded-2xl px-6 focus-visible:ring-primary" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest ml-1">Your Email</Label>
                      <Input id="email" type="email" required placeholder="jane@example.com" className="bg-muted border-none h-14 rounded-2xl px-6 focus-visible:ring-primary" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-[10px] font-bold uppercase tracking-widest ml-1">Subject</Label>
                    <Input id="subject" required placeholder="Order Question" className="bg-muted border-none h-14 rounded-2xl px-6 focus-visible:ring-primary" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest ml-1">Message</Label>
                    <Textarea id="message" required placeholder="How can we help you?" className="bg-muted border-none min-h-[160px] rounded-2xl p-6 focus-visible:ring-primary resize-none" />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full h-16 rounded-2xl bg-primary text-background hover:bg-primary/90 font-bold text-lg gap-2"
                  >
                    {isSubmitting ? "Preserving..." : "Send Inquiry"}
                    {!isSubmitting && <Send className="w-5 h-5" />}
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
