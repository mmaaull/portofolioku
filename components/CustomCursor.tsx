"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Mouse position motion values
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for the outer cursor ring
  const ringX = useSpring(mouseX, { damping: 30, stiffness: 300, mass: 0.5 });
  const ringY = useSpring(mouseY, { damping: 30, stiffness: 300, mass: 0.5 });

  useEffect(() => {
    // Check if device is mobile/touch
    const checkDevice = () => {
      const mobile = window.matchMedia("(pointer: coarse)").matches;
      setIsMobile(mobile);
      if (!mobile) setIsVisible(true);
    };

    checkDevice();

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if target is clickable
      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") !== null ||
        target.closest("button") !== null ||
        target.closest(".cursor-pointer") !== null ||
        target.getAttribute("role") === "button";
      
      setIsHovered(isClickable);
    };

    if (!isMobile) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseover", handleMouseOver);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isMobile, mouseX, mouseY]);

  if (isMobile || !isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Outer smooth-lagging ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          borderColor: isHovered ? "var(--color-primary, #6366f1)" : "var(--color-accent, #06b6d4)",
          backgroundColor: isHovered ? "rgba(99, 102, 241, 0.15)" : "rgba(6, 182, 212, 0.03)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className="w-8 h-8 rounded-full border-2 border-cyan-400 fixed top-0 left-0 pointer-events-none"
      />

      {/* Inner dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 0.6 : 1,
          backgroundColor: isHovered ? "var(--color-primary, #6366f1)" : "var(--color-accent, #06b6d4)",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className="w-2.5 h-2.5 rounded-full bg-cyan-400 fixed top-0 left-0 pointer-events-none shadow shadow-cyan-400/50"
      />
    </div>
  );
}
