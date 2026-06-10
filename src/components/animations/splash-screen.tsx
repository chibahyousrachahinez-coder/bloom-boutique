"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 600);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const petals = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: `${10 + i * 11}%`,
    delay: i * 0.3,
    duration: 3 + (i % 3),
  }));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          {petals.map((petal) => (
            <div
              key={petal.id}
              className="petal animate-float"
              style={{
                left: petal.left,
                top: `${20 + (petal.id % 4) * 15}%`,
                animationDelay: `${petal.delay}s`,
                animationDuration: `${petal.duration}s`,
              }}
            />
          ))}

          <div className="relative flex flex-col items-center">
            <div className="absolute -inset-8 rounded-full border-2 border-blush/30 animate-pulse-ring" />
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 h-24 w-24 rounded-full overflow-hidden shadow-lg"
            >
              <Image src="/logo.png" alt="Bloom Boutique" fill className="object-contain" />
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 font-serif text-3xl gradient-text"
          >
            Bloom Boutique
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-3 font-accent text-sm text-muted-foreground"
          >
            Something beautiful is loading...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
