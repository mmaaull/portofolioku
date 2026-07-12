"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Award, GraduationCap, Code } from "lucide-react";
import ProfileCard3D from "@/components/ProfileCard3D";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="scroll-mt-28 min-h-[calc(100vh-7rem)] flex items-center py-10 md:py-16 overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left order-2 lg:order-1">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-mono text-indigo-400 self-center lg:self-start"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Welcome to my digital space</span>
          </motion.div>

          {/* Main Title */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none"
            >
              Creative{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
                Web Developer
              </span>
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl font-mono text-zinc-400"
            >
              & Tech Enthusiast
            </motion.h2>
          </div>

          {/* Short Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm sm:text-base text-zinc-400 max-w-lg mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            Saya adalah mahasiswa D4 Manajemen Informatika di Universitas Negeri Surabaya dengan dedikasi dan komitmen tinggi dalam dunia teknologi. Berfokus pada pengembangan aplikasi <span className="text-white font-semibold">Web</span>, <span className="text-white font-semibold">Mobile</span>, dan <span className="text-white font-semibold">Game</span> untuk menciptakan solusi digital interaktif yang fungsional dan berestetika premium.
          </motion.p>

          {/* Key Quick Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
              <GraduationCap className="h-4 w-4 text-indigo-400" />
              <span>UNESA IT Major</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
              <Award className="h-4 w-4 text-cyan-400" />
              <span>UI/UX Winner</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
              <Code className="h-4 w-4 text-purple-400" />
              <span>Full-Stack Ready</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <a href="#portfolio" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all hover:shadow-lg hover:shadow-indigo-500/20 active:scale-95 duration-200 cursor-pointer">
                <span>Lihat Portofolio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </a>
            
            <a href="#contact" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-medium text-sm transition-all active:scale-95 duration-200 cursor-pointer">
                <span>Hubungi Saya</span>
              </button>
            </a>
          </motion.div>
        </div>

        {/* Right Side 3D Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2"
        >
          <ProfileCard3D />
        </motion.div>

      </div>
    </section>
  );
}
