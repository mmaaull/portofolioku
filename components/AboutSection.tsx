"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Download,
  Check,
  Users,
  Lightbulb,
} from "lucide-react";

const SOFT_SKILLS = [
  {
    name: "Leadership",
    description: "Memimpin tim pengembang dalam proyek akademis dan kompetisi teknologi untuk mencapai hasil terbaik.",
    level: 90,
  },
  {
    name: "Communication",
    description: "Mampu menyelaraskan kebutuhan teknis sistem ke dalam presentasi bisnis yang mudah dipahami pihak non-teknis.",
    level: 95,
  },
  {
    name: "Teamwork",
    description: "Kolaborasi aktif dalam tim untuk memecahkan masalah kompleks dan merancang arsitektur aplikasi terintegrasi.",
    level: 92,
  },
  {
    name: "Program Management",
    description: "Teratur dalam merancang tahapan rilis aplikasi (SDLC), manajemen waktu, dan pembagian tugas.",
    level: 88,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
} as const;

export default function AboutSection() {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadClick = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 2000); // Reset after 2 seconds
  };

  return (
    <section id="about" className="scroll-mt-28 py-16 md:py-24 border-t border-zinc-900">
      <div className="max-w-6xl w-full mx-auto px-6">
        {/* Page Title */}
      <div className="text-center max-w-xl mx-auto mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-xs font-mono tracking-widest text-indigo-400 uppercase"
        >
          Curriculum Vitae
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl font-extrabold text-white mt-2"
        >
          Tentang{" "}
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
          Kombinasi antara dedikasi akademik yang tinggi dan kecakapan kepemimpinan untuk membangun solusi digital terbaik.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* Left Column: Pendidikan */}
        <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-indigo-400" />
            <span>Pendidikan Formal</span>
          </h3>

          {/* Education Card */}
          <div className="relative group p-6 rounded-3xl bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 overflow-hidden shadow-xl">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/15 transition-all duration-500" />

            <div className="relative space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                2022 - Sekarang
              </span>

              <div>
                <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                  D4 Manajemen Informatika
                </h4>
                <p className="text-sm text-zinc-400 mt-1">
                  Universitas Negeri Surabaya (UNESA)
                </p>
              </div>

              {/* GPA Display Card */}
              <div className="mt-4 p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono text-zinc-500">Indeks Prestasi Kumulatif</p>
                  <p className="text-2xl font-black text-white mt-1">3.93 <span className="text-xs text-zinc-500">/ 4.00</span></p>
                </div>
                <div className="h-10 px-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center">
                  <span className="text-xs font-mono font-bold text-cyan-400">Pujian (Cumlaude)</span>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed pt-2">
                Kurikulum berfokus pada manajemen proyek IT, analisis dan desain sistem informasi, pemrograman web & mobile enterprise, serta rekayasa perangkat lunak.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Soft Skills */}
        <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="h-5 w-5 text-cyan-400" />
            <span>Kecakapan Personal (Soft Skills)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SOFT_SKILLS.map((skill, index) => (
              <div
                key={skill.name}
                className="group p-5 rounded-2xl bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 shadow-xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {skill.name}
                  </h4>
                  <span className="text-[10px] font-mono text-cyan-400 font-semibold">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden mb-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + index * 0.08 }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full"
                  />
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Full-width Banner: Download CV */}
        <motion.div variants={itemVariants} className="lg:col-span-12 mt-4 w-full">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950/40 to-cyan-950/40 border border-indigo-900/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="p-3 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 text-cyan-400 shrink-0">
                <Award className="h-6 w-6 animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white">Butuh CV Lengkap Saya?</h4>
                <p className="text-xs text-zinc-400 mt-1 max-w-xl mx-auto md:mx-0">
                  Unduh salinan dokumen kurikulum vitae statis untuk proses evaluasi rekrutmen.
                </p>
              </div>
            </div>

            <a
              href="/CV_Faiz.pdf"
              download="CV_Faiz_Maulana.pdf"
              onClick={handleDownloadClick}
              className="w-full md:w-auto shrink-0"
            >
              <motion.button
                animate={{
                  backgroundColor: downloadSuccess ? "#22c55e" : "#4f46e5",
                }}
                transition={{ duration: 0.2 }}
                className="w-full md:w-56 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-bold text-xs transition-all active:scale-95 duration-200 cursor-pointer shadow-sm hover:opacity-90"
              >
                {downloadSuccess ? (
                  <>
                    <Check className="h-4 w-4 text-white animate-pulse" />
                    <span>CV Berhasil Diunduh!</span>
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" />
                    <span>Download CV (PDF)</span>
                  </>
                )}
              </motion.button>
            </a>
          </div>
        </motion.div>
      </motion.div>
      </div>
    </section>
  );
}
