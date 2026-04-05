
"use client";

import React, { useState, useEffect } from "react";
import { X, Facebook, Instagram, Twitter, Send, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [email, setEmail] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const hasSeenPopup = localStorage.getItem("ammas-newsletter-dismissed");
    
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3000); // Show after 3 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    if (dontShowAgain) {
      localStorage.setItem("ammas-newsletter-dismissed", "true");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate signup
    localStorage.setItem("ammas-newsletter-dismissed", "true");
    setIsOpen(false);
  };

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-[#fff8f2] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[500px]"
          >
            {/* Close Button */}
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Content */}
            <div className="flex-1 p-8 md:p-14 flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-foreground/60 flex items-center gap-2">
                  <Heart className="w-3 h-3 fill-primary" /> Join our family
                </span>
                <h2 className="text-4xl md:text-5xl font-headline font-black tracking-tighter text-foreground leading-[1.1]">
                  A Love Letter to <br />
                  <span className="text-primary-foreground italic">Your Journey.</span>
                </h2>
                <p className="text-lg text-foreground/70 font-medium leading-relaxed max-w-sm">
                  Because every kick, every flutter, and every late-night whisper is a memory you deserve to hold forever. 
                  <span className="block mt-2 font-bold text-foreground">Sign up to receive 10% off your first heirloom journal.</span>
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative group">
                  <Input 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email"
                    className="h-16 rounded-full bg-white border-none px-8 pr-32 shadow-sm focus-visible:ring-primary text-base font-medium placeholder:text-foreground/30"
                  />
                  <Button 
                    type="submit"
                    className="absolute right-2 top-2 h-12 px-8 rounded-full bg-primary text-primary-foreground font-black uppercase tracking-widest text-xs hover:bg-primary/90"
                  >
                    Subscribe
                  </Button>
                </div>

                <div className="flex items-center space-x-3">
                  <Checkbox 
                    id="dont-show" 
                    checked={dontShowAgain}
                    onCheckedChange={(checked) => setDontShowAgain(checked as boolean)}
                    className="rounded-sm border-foreground/20"
                  />
                  <label htmlFor="dont-show" className="text-xs font-bold text-foreground/40 uppercase tracking-widest cursor-pointer select-none">
                    Don't show this popup again
                  </label>
                </div>
              </form>

              {/* Socials */}
              <div className="flex gap-6 pt-4">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <button key={i} className="text-foreground/30 hover:text-primary transition-colors">
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Image Placeholder (Waiting for your image) */}
            <div className="flex-1 bg-primary/5 relative overflow-hidden hidden md:block">
              <div className="absolute inset-0 flex items-center justify-center p-10">
                <div className="w-full h-full rounded-[3rem] border-2 border-dashed border-primary/20 flex flex-col items-center justify-center text-center space-y-4 bg-white/30 backdrop-blur-sm">
                  <Heart className="w-12 h-12 text-primary/20" />
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/40 px-6 leading-relaxed">
                    Image reserved for your emotional mother-child visual
                  </p>
                </div>
              </div>
              
              {/* Decorative Blobs */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 blur-[60px] rounded-full" />
              <div className="absolute top-20 -left-10 w-32 h-32 bg-secondary/30 blur-[50px] rounded-full" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
