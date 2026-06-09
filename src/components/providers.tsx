"use client";

import { useState, useCallback } from "react";
import { SessionProvider } from "next-auth/react";
import { SplashScreen } from "@/components/animations/splash-screen";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import { Navbar } from "@/components/store/navbar";
import { Footer } from "@/components/store/footer";

export function Providers({ children }: { children: React.ReactNode }) {
  const [splashDone, setSplashDone] = useState(false);
  const handleSplashComplete = useCallback(() => setSplashDone(true), []);

  return (
    <SessionProvider>
      {!splashDone && <SplashScreen onComplete={handleSplashComplete} />}
      <SmoothScroll>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </SmoothScroll>
    </SessionProvider>
  );
}
