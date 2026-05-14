import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, PlayCircle, FastForward, Crown, Shield, X, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import type { TaskTier } from "@workspace/api-client-react";

interface DownloadModalProps {
  isOpen: boolean;
  tier: TaskTier;
  onClose: () => void;
  onDownload: () => void;
  onPay: () => void;
}

export function DownloadModal({ isOpen, tier, onClose, onDownload, onPay }: DownloadModalProps) {
  const [adState, setAdState] = useState<'idle' | 'playing' | 'done'>('idle');
  const [currentAd, setCurrentAd] = useState(1);
  const [countdown, setCountdown] = useState(20);
  
  const totalAds = tier === "ai" ? 3 : 1;

  useEffect(() => {
    if (!isOpen) {
      setAdState('idle');
      setCurrentAd(1);
      setCountdown(20);
    }
  }, [isOpen]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (adState === 'playing' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (adState === 'playing' && countdown === 0) {
      if (currentAd < totalAds) {
        setAdState('idle'); // Pause between ads
      } else {
        setAdState('done');
      }
    }
    return () => clearInterval(timer);
  }, [adState, countdown, currentAd, totalAds]);

  const handleStartAd = () => {
    setAdState('playing');
    setCountdown(20);
  };

  const handleNextAd = () => {
    setCurrentAd(prev => prev + 1);
    setAdState('playing');
    setCountdown(20);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-2xl bg-card border shadow-2xl rounded-2xl overflow-hidden relative flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-6 pb-4 border-b text-center relative bg-muted/20">
            {adState !== 'playing' && (
              <button 
                onClick={onClose}
                className="absolute right-4 top-4 p-2 text-muted-foreground hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            <div className="mx-auto w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Your file is ready!</h2>
            <p className="text-muted-foreground mt-1">Choose how you want to download it.</p>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto flex-1">
            {adState === 'idle' && currentAd === 1 && (
              <div className="space-y-4">
                {/* Option 1: Ad */}
                <Card className="border-2 border-green-500 hover:bg-green-50/50 dark:hover:bg-green-950/20 transition-colors cursor-pointer group relative overflow-hidden" onClick={handleStartAd}>
                  <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    FREE
                  </div>
                  <div className="p-6 flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-full text-green-600 group-hover:scale-110 transition-transform">
                      <PlayCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-green-700 dark:text-green-500 mb-1">
                        Watch {totalAds} short ad{totalAds > 1 ? 's' : ''} — Download FREE
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {totalAds === 1 ? '20 seconds' : `3 × 20 seconds • Ad 1 of 3 will play first`} • No signup required
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Option 2: Pay per task */}
                <Card className="border border-orange-200 hover:border-orange-500 hover:bg-orange-50/50 dark:border-orange-900/50 dark:hover:bg-orange-950/20 transition-colors cursor-pointer group relative" onClick={onPay}>
                  <div className="absolute top-0 right-0 bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-400 text-xs font-bold px-3 py-1 rounded-bl-lg border-b border-l border-orange-200 dark:border-orange-900/50">
                    ₹29
                  </div>
                  <div className="p-6 flex items-start gap-4">
                    <div className="bg-orange-100 p-3 rounded-full text-orange-600 group-hover:scale-110 transition-transform">
                      <FastForward className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Skip ad — Download Instantly</h3>
                      <p className="text-muted-foreground text-sm">Via UPI, Card, or Net Banking</p>
                    </div>
                  </div>
                </Card>

                <div className="flex items-center justify-center gap-4 py-4 text-muted-foreground text-sm">
                  <div className="h-px bg-border flex-1" />
                  <span>want to never see ads?</span>
                  <div className="h-px bg-border flex-1" />
                </div>

                {/* Option 3: Pro */}
                <Card className="bg-muted/30 border-dashed">
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-full text-primary">
                        <Crown className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Get unlimited access</h4>
                        <p className="text-xs text-muted-foreground">No ads ever. Priority support.</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">₹199/mo</Button>
                      <Button variant="default" size="sm">₹999 Lifetime</Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {adState === 'playing' && (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="flex gap-2 mb-6">
                  {Array.from({ length: totalAds }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-3 h-3 rounded-full ${i + 1 === currentAd ? 'bg-primary scale-125' : i + 1 < currentAd ? 'bg-green-500' : 'bg-muted-foreground/30'} transition-all`}
                    />
                  ))}
                </div>
                
                <div className="relative w-full max-w-md aspect-video bg-muted rounded-lg overflow-hidden border flex items-center justify-center mb-8">
                  <span className="text-muted-foreground font-mono font-bold tracking-widest opacity-30">ADVERTISEMENT</span>
                  
                  {/* Fake countdown overlay */}
                  <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-md flex items-center gap-2">
                    <span>Ad ends in</span>
                    <span className="w-5 text-center">{countdown}</span>
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <p className="font-medium">Ad {currentAd} of {totalAds}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Please wait for the ad to finish
                  </p>
                </div>
              </div>
            )}

            {adState === 'idle' && currentAd > 1 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="bg-green-100 p-4 rounded-full text-green-600 mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Ad {currentAd - 1} complete!</h3>
                <p className="text-muted-foreground mb-8">{totalAds - currentAd + 1} more ad{totalAds - currentAd + 1 > 1 ? 's' : ''} to go.</p>
                <Button size="lg" className="w-full max-w-sm rounded-full text-lg h-14" onClick={handleNextAd}>
                  Watch Next Ad <PlayCircle className="ml-2 w-5 h-5" />
                </Button>
              </div>
            )}

            {adState === 'done' && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="bg-green-500 text-white p-5 rounded-full mb-6 shadow-lg shadow-green-500/30"
                >
                  <CheckCircle2 className="w-10 h-10" />
                </motion.div>
                <h3 className="text-3xl font-bold mb-3">All done!</h3>
                <p className="text-muted-foreground mb-8 text-lg">Thank you for supporting us.</p>
                <Button size="lg" className="w-full max-w-sm rounded-full text-lg h-14 bg-green-600 hover:bg-green-700 text-white shadow-xl shadow-green-600/20" onClick={onDownload}>
                  Download File Now
                </Button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 bg-muted/40 border-t flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs text-muted-foreground text-center">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> We never read or share your documents
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-border" />
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Your file deletes automatically in 1 hour
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
