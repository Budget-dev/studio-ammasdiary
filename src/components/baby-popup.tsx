
"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, X } from "lucide-react";
import { Button } from "./ui/button";

interface BabyPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BabyPopup({ isOpen, onClose }: BabyPopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="relative w-full max-w-lg bg-card border-4 border-primary/20 rounded-[3rem] p-10 text-center space-y-8 shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-foreground/20 hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="relative w-24 h-24 bg-primary/30 rounded-full flex items-center justify-center mx-auto animate-pulse">
                <Heart className="w-12 h-12 text-primary fill-primary/40" />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-headline text-4xl font-black text-primary-foreground leading-tight italic">
                “Mamma, I’m so excited for you to write our story!”
              </h3>
              <p className="text-lg text-muted-foreground font-medium italic">
                I can't wait to read these words when I grow up. Thank you for loving me already.
              </p>
            </div>

            <div className="pt-4">
              <Button 
                onClick={onClose}
                className="w-full h-16 rounded-2xl bg-primary text-primary-foreground font-black text-xl uppercase tracking-widest hover:bg-primary/90 shadow-xl"
              >
                Go to Cart →
              </Button>
              <button 
                onClick={onClose}
                className="mt-6 text-xs font-black uppercase tracking-[0.3em] text-foreground/40 hover:text-foreground transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
