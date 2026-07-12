"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function ProfileCard3D() {
  const cardRef = useRef<HTMLDivElement>(null);

  // Motion values to track mouse coordinates relative to the card's center
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform coordinates into degrees of rotation (-15 to 15 degrees)
  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to the center of the card
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    // Reset rotations smoothly when mouse leaves
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className="relative flex items-center justify-center py-6 perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
        className="relative w-72 h-96 sm:w-80 sm:h-[420px] rounded-3xl bg-zinc-900 border border-zinc-800 p-4 shadow-2xl shadow-indigo-500/10 flex flex-col items-center justify-between overflow-hidden group cursor-pointer"
      >
        {/* Glow overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Border glow */}
        <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-20 group-hover:opacity-40 blur-sm transition-opacity duration-500" />

        {/* Card content container with 3D depth */}
        <div
          className="relative w-full h-full flex flex-col items-center bg-zinc-950/90 rounded-2xl p-4 border border-zinc-800/80 overflow-hidden"
          style={{ transform: "translateZ(30px)" }}
        >
          {/* Avatar Image container */}
          <div
            className="relative w-full flex-1 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800"
            style={{ transform: "translateZ(40px)" }}
          >
            <Image
              src="/faiz.png"
              alt="Faiz Maulana Profile Picture"
              fill
              priority
              sizes="(max-width: 640px) 250px, 350px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Name */}
          <div
            className="w-full text-center mt-4"
            style={{ transform: "translateZ(50px)" }}
          >
            <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
              Faiz Maulana
            </h3>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
