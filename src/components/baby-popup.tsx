"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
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
            className="relative w-full max-w-lg bg-card border-4 border-primary/20 rounded-[3rem] overflow-hidden shadow-2xl"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-20 text-white/50 hover:text-white transition-colors bg-black/20 rounded-full p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cinematic Video Header */}
            <div className="relative aspect-video w-full bg-muted">
              <video 
                src="https://vennky.sirv.com/Firefly%20Create%20a%2010-second%20ultra%20cinematic%20high-budget%204K%20advertisement%20video%20of%20an%20Indian%20pregnant%20%20(1).mp4"
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            </div>

            <div className="p-10 pt-0 text-center space-y-8">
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
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
