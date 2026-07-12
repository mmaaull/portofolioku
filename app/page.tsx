"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PortfolioSection from "@/components/PortfolioSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // 2.5 seconds loading animation
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Splash Screen Loader */}
      <AnimatePresence mode="wait">
        {isLoading && <SplashScreen key="splash" />}
      </AnimatePresence>

      {/* Main Single Page Website */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            key="spa-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex-1 flex flex-col w-full"
          >
            <div className="flex flex-col w-full pb-16">
              <HeroSection />
              <AboutSection />
              <PortfolioSection />
              <ContactSection />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
