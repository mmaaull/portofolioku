"use client";

import React from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 bg-zinc-950 flex flex-col items-center justify-center z-[9999]"
    >
      <div className="flex flex-col items-center gap-4 text-center px-6">
        {/* Animated Terminal Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 15,
            delay: 0.2,
          }}
          className="p-4 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-2 shadow-2xl shadow-indigo-500/5"
        >
          <Terminal className="h-10 w-10 animate-pulse" />
        </motion.div>

        {/* Title "Welcome My Portofolio" with slide-down/fade-in */}
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
            delay: 0.5,
          }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
        >
          Welcome{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
            My Portofolio
          </span>
        </motion.h1>

        {/* Subtitle / Loader Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-col items-center gap-2 mt-4"
        >
          <span className="text-xs font-mono text-zinc-500">
            initializing_profile.sh ...
          </span>
          <div className="w-32 h-1 bg-zinc-900 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.8, ease: "easeInOut", delay: 0.5 }}
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
