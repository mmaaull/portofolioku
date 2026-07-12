"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

// Custom SVG Icons because simple brand icons are not exported in this version of lucide-react
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const CONTACT_LINKS = [
  {
    name: "WhatsApp",
    href: "https://wa.me/6281529481238",
    icon: Phone,
    color: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10 hover:border-emerald-500/40 hover:shadow-emerald-500/5",
  },
  {
    name: "Email",
    href: "mailto:maulfaiz4@gmail.com",
    icon: Mail,
    color: "text-indigo-400 bg-indigo-500/5 border-indigo-500/10 hover:border-indigo-500/40 hover:shadow-indigo-500/5",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/faiz-maulana-",
    icon: LinkedinIcon,
    color: "text-blue-400 bg-blue-500/5 border-blue-500/10 hover:border-blue-500/40 hover:shadow-blue-500/5",
  },
  {
    name: "GitHub",
    href: "https://github.com/mmaaull",
    icon: GithubIcon,
    color: "text-zinc-300 bg-zinc-300/5 border-zinc-700/20 hover:border-zinc-550/40 hover:shadow-zinc-500/5",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/faizmaulaana_",
    icon: InstagramIcon,
    color: "text-pink-400 bg-pink-500/5 border-pink-500/10 hover:border-pink-500/40 hover:shadow-pink-500/5",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 150, damping: 18 } },
} as const;

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-28 py-16 md:py-24 border-t border-zinc-900 flex flex-col justify-center">
      <div className="max-w-6xl w-full mx-auto px-6">
        {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-xs font-mono tracking-widest text-indigo-400 uppercase"
        >
          Get In Touch
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl font-extrabold text-white mt-2"
        >
          Hubungi{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            Saya
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-sm sm:text-base mt-4"
        >
          Silakan hubungi saya melalui media komunikasi resmi di bawah ini. Saya akan merespons pesan Anda secepatnya.
        </motion.p>
      </div>

      {/* Grid Layout of Compact Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-wrap items-center justify-center gap-4 max-w-2xl mx-auto w-full"
      >
        {CONTACT_LINKS.map((info) => {
          const Icon = info.icon;
          return (
            <motion.a
              key={info.name}
              href={info.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg flex flex-col items-center justify-center group transition-all duration-300 gap-2 ${info.color}`}
            >
              <Icon className="h-6 w-6 sm:h-7 sm:w-7 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] sm:text-xs font-semibold text-zinc-400 group-hover:text-white transition-colors font-mono uppercase tracking-wider">
                {info.name}
              </span>
            </motion.a>
          );
        })}
      </motion.div>
      </div>
    </section>
  );
}
