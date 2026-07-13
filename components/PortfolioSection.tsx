"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderGit2,
  Award,
  Wrench,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Code,
  Layout,
  FileJson,
  Atom,
  Terminal,
  Cpu,
  Database,
  Smartphone,
  Flame,
  Binary,
} from "lucide-react";

// Project Data
const PROJECTS = [
  {
    title: "SIM Asrama",
    description: "Sistem Informasi Manajemen Asrama mahasiswa terintegrasi untuk pendataan kamar, administrasi, dan pelaporan penghuni secara digital.",
    stack: ["Laravel", "Tailwind CSS", "MySQL"],
    category: "Web Application",
    status: "Completed",
    href: "https://asrama-ukki-unesa.free.nf/",
    color: "from-blue-500/20 to-indigo-500/20",
    border: "group-hover:border-blue-500/50",
  },
  {
    title: "UNESA SportHub",
    description: "Aplikasi mobile reservasi fasilitas olahraga di Universitas Negeri Surabaya dengan pemesanan lapangan waktu nyata dan integrasi gerbang pembayaran.",
    stack: ["Flutter", "Firebase"],
    category: "Mobile Application",
    status: "Completed",
    href: "https://drive.google.com/file/d/1JFr0ds04lppJZ-11XH32NPcoVbIzv4UB/view?usp=sharing",
    color: "from-green-500/20 to-emerald-500/20",
    border: "group-hover:border-green-500/50",
  },
  {
    title: "AgriMind",
    description: "AgriMind merupakan sistem pendukung keputusan pertanian berbasis web yang membantu petani kecil mengelola data lahan, tanaman, aktivitas budidaya, cuaca, dan harga pasar dalam satu platform. Sistem ini menyediakan fitur farm management, reminder, weather integration, Price Insight, Anti-Tengkulak Calculator, chatbot AI dan admin panel untuk mendukung pengambilan keputusan yang lebih efektif.",
    stack: [ "Laravel", "MySQL", "Tailwind CSS"],
    category: "Agritech Web",
    status: "Completed",
    href: "https://agri-mind.free.nf/?i=1",
    color: "from-orange-500/20 to-amber-500/20",
    border: "group-hover:border-orange-500/50",
  },
  {
    title: "AshFlare Game 2D",
    description: "Ashflare adalah game 2D platformer action di mana pemain mengendalikan karakter dengan kekuatan api untuk menghadapi musuh dan rintangan berbahaya. Pemain harus melompati jebakan mematikan, menghindari gergaji, serta menyerang musuh menggunakan api untuk menyelesaikan setiap level. Dengan sistem nyawa dan tantangan bertahap, game ini menguji ketepatan, refleks, dan strategi pemain dalam dunia yang keras namun penuh harapan.",
    stack: ["C#", "Unity", "Unity Asset"],
    category: "Game Development",
    status: "Completed",
    href: "https://drive.google.com/file/d/1mNfnS2cxPgh4sVBO3_w3__ucbNttCAF9/view?usp=sharing",
    color: "from-orange-500/20 to-amber-500/20",
    border: "group-hover:border-orange-500/50",
  },
  {
    title: "Website Rekapitulasi Nilai TQQ",
    description: "Website untuk merekapitulasi nilai TQQ dengan dengan jumlah data yang besar, menampilkan grafik, dan menyediakan fitur pencarian serta filter untuk mempermudah analisis data.",
    stack: ["Python", "Streamlit"],
    category: "Web Application",
    status: "Completed",
    href: "https://tqq-akbar-ukki-unesa.streamlit.app/",
    color: "from-orange-500/20 to-amber-500/20",
    border: "group-hover:border-orange-500/50",
  },
  {
    title: "KerjaIn",
    description: "KerjaIn hadir sebagai solusi digital yang menjembatani kebutuhan tersebut. Di satu sisi, pengguna muda membutuhkan pengalaman kerja awal, arahan karier, mentor, dan portofolio profesional",
    stack: ["Figma"],
    category: "UI / UX",
    status: "Completed",
    href: "https://www.figma.com/proto/KLprGH9oj70qynkBpU01QM/ElTrabas_KerjaIn-CareerEcosystemBerbasisMicro-InternshiputkPemerataanAksesPengalamanKerja_Prototype?node-id=387-5204&p=f&t=urFEcTk4yReGvOMM-1&scaling=scale-down&content-scaling=fixed&page-id=2%3A3&starting-point-node-id=341%3A4609",
    color: "from-orange-500/20 to-amber-500/20",
    border: "group-hover:border-orange-500/50",
  },
];

// Certificates Data
const CERTIFICATES = [
  {
    title: "1st Place Winner UI/UX Competition",
    organizer: "HMP Sistem Informasi UNP Kediri",
    date: "Mei 2025",
    description: "Juara pertama dalam kompetisi desain antarmuka tingkat nasional dengan rancangan prototipe aplikasi aksesibel ramah disabilitas.",
    badge: "1st Place Winner",
    href: "https://drive.google.com/file/d/1hFRIxmhhaWxi08_7BUTFsZHuc7QR_ekl/view?usp=sharing",
    color: "from-yellow-500/20 to-amber-500/20",
    border: "hover:border-yellow-500/50",
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    organizer: "Dicoding Indonesia",
    date: "April 2026",
    description: "Kelas ini membahas tuntas dasar HTML dan CSS sebagai tiga fondasi pembuatan website. Fondasi tersebut diperlukan untuk Anda yang ingin mengembangkan kemampuan pengembangan website ke tahap yang lebih lanjut. Disusun dan diverifikasi oleh tim expert Dicoding, materi yang disajikan terstruktur dan komprehensif.",
    href: "https://www.dicoding.com/certificates/6RPN7GN7QX2M",
    color: "from-yellow-500/20 to-amber-500/20",
    border: "hover:border-yellow-500/50",
  },
  {
    title: "Belajar Dasar Pemrograman JavaScript",
    organizer: "Dicoding Indonesia",
    date: "Mei 2026",
    description: "Kelas ini ditujukan untuk individu yang ingin melangkah menjadi seorang Web Developer/Back-end developer menggunakan teknologi Node.js menggunakan standar kompetensi industri yang divalidasi oleh AWS. Di akhir kelas, siswa dapat menguasai dasar JavaScript untuk pengembangan aplikasi web menggunakan Node.js.",
    href: "https://www.dicoding.com/certificates/N9ZON9W66XG5",
    color: "from-yellow-500/20 to-amber-500/20",
    border: "hover:border-yellow-500/50",
  },
  {
    title: "Belajar Membuat Front-End Web untuk Pemula",
    organizer: "Dicoding Indonesia",
    date: "Mei 2026",
    description: "Kelas ini ditujukan untuk seorang Front-End Web Developer yang ingin mengembangkan website yang memiliki fungsionalitas lebih daripada hanya media informasi saja, sesuai dengan standar industri. Di akhir kelas, siswa dapat membuat aplikasi front-end web yang interaktif serta memiliki fitur penyimpanan menggunakan web storage.",
    href: "https://www.dicoding.com/certificates/NVP7NJ4NOZR0",
    color: "from-yellow-500/20 to-amber-500/20",
    border: "hover:border-yellow-500/50",
  },
  {
    title: "Belajar Membuat Aplikasi Web dengan React",
    organizer: "Dicoding Indonesia",
    date: "Mei 2026",
    description: "Kelas ini ditujukan untuk seorang Front-End Web Developer yang ingin mengembangkan website yang komponen UI-nya reusable, deklaratif, dan bersifat reaktif terhadap perubahan data. Di akhir kelas ini, siswa dapat membuat aplikasi web dengan React yang memanfaatkan functional component, stateful component, dan controlled component.",
    href: "https://www.dicoding.com/certificates/EYX4QK5QOPDL",
    color: "from-yellow-500/20 to-amber-500/20",
    border: "hover:border-yellow-500/50",
  },
];

// Tools Stack Data
const TOOLS = [
  { name: "HTML", category: "Frontend", icon: Code, color: "text-orange-500 bg-orange-500/10" },
  { name: "CSS", category: "Frontend", icon: Layout, color: "text-blue-500 bg-blue-500/10" },
  { name: "JavaScript", category: "Frontend", icon: FileJson, color: "text-yellow-500 bg-yellow-500/10" },
  { name: "React.Js", category: "Frontend", icon: Atom, color: "text-cyan-400 bg-cyan-500/10" },
  { name: "PHP", category: "Backend", icon: Terminal, color: "text-indigo-400 bg-indigo-500/10" },
  { name: "Laravel", category: "Backend", icon: Cpu, color: "text-red-500 bg-red-500/10" },
  { name: "Python", category: "Backend", icon: Binary, color: "text-blue-400 bg-blue-500/10" },
  { name: "MySQL", category: "Database", icon: Database, color: "text-sky-500 bg-sky-500/10" },
  { name: "Flutter", category: "Mobile", icon: Smartphone, color: "text-cyan-400 bg-cyan-500/10" },
  { name: "Firebase", category: "Cloud & DB", icon: Flame, color: "text-amber-500 bg-amber-500/10" },
  { name: "C#", category: "Cloud & DB", icon: Flame, color: "text-amber-500 bg-amber-500/10" },
  { name: "Next.Js", category: "Cloud & DB", icon: Flame, color: "text-amber-500 bg-amber-500/10" },
];

const TABS = [
  { id: "project", label: "Project", icon: FolderGit2 },
  { id: "certificate", label: "Certificate", icon: Award },
  { id: "tools", label: "Tools Stack", icon: Wrench },
];

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState("project");

  return (
    <section id="portfolio" className="scroll-mt-28 py-16 md:py-24 border-t border-zinc-900">
      <div className="max-w-6xl w-full mx-auto px-6">
        {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-xs font-mono tracking-widest text-indigo-400 uppercase"
        >
          My Works
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl font-extrabold text-white mt-2"
        >
          Portofolio{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            Karya
          </span>
        </motion.h1>
      </div>

      {/* Nested Tabs Menu */}
      <div className="flex items-center justify-center mb-12">
        <div className="flex p-1.5 bg-zinc-900 border border-zinc-800 rounded-full shadow-lg shadow-black/30">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium font-mono flex items-center gap-2 transition-colors cursor-pointer ${isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-portfolio-tab"
                    className="absolute inset-0 bg-indigo-600 rounded-full shadow-lg shadow-indigo-600/35"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <Icon className="h-4 w-4 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels */}
      <div className="min-h-[350px]">
        <AnimatePresence mode="wait">
          {activeTab === "project" && (
            <motion.div
              key="project"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {PROJECTS.map((project) => (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="h-full relative p-6 rounded-3xl bg-zinc-900 border border-zinc-800/80 group-hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-350 flex flex-col justify-between overflow-hidden shadow-xl"
                  >
                    {/* Decorative Glow */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} rounded-full blur-2xl opacity-40 group-hover:opacity-75 transition-opacity duration-500`} />

                    <div className="relative space-y-4">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                          {project.category}
                        </span>
                        <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${project.status === "Completed"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                          }`}>
                          {project.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors flex items-center gap-2">
                        <span>{project.title}</span>
                        <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>

                      {/* Desc */}
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Footer - Tech Stack */}
                    <div className="relative pt-6 border-t border-zinc-800/60 mt-6 flex flex-wrap gap-1.5">
                      {project.stack.map((s) => (
                        <span
                          key={s}
                          className="text-[9px] font-mono text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800/30"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </a>
              ))}
            </motion.div>
          )}

          {activeTab === "certificate" && (
            <motion.div
              key="certificate"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {CERTIFICATES.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group h-full"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="h-full relative p-6 rounded-3xl bg-zinc-900 border border-zinc-800/80 group-hover:border-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/5 transition-all duration-350 flex flex-col justify-between overflow-hidden shadow-xl"
                  >
                    {/* Decorative Glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-500/20 to-amber-500/20 rounded-full blur-2xl opacity-40 group-hover:opacity-75 transition-opacity duration-500" />

                    <div className="relative space-y-4">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                          <Award className="h-3 w-3" />
                          {cert.badge || "Certificate"}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {cert.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-white group-hover:text-yellow-400 transition-colors flex items-center gap-2">
                        <span className="line-clamp-2">{cert.title}</span>
                        <ExternalLink className="h-4 w-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-zinc-400 leading-relaxed line-clamp-4">
                        {cert.description}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="relative pt-4 border-t border-zinc-800/60 mt-6 flex flex-col gap-2">
                      <span className="text-[10px] font-mono text-zinc-500 block">
                        Penyelenggara: {cert.organizer}
                      </span>
                      <div className="self-end h-7 px-2.5 rounded-lg bg-zinc-950 border border-zinc-800/80 text-zinc-400 text-[10px] font-mono font-semibold flex items-center gap-1.5 group-hover:text-white group-hover:border-yellow-500/40 transition-all w-fit">
                        <CheckCircle2 className="h-3.5 w-3.5 text-yellow-400" />
                        <span>Verified</span>
                      </div>
                    </div>
                  </motion.div>
                </a>
              ))}
            </motion.div>
          )}

          {activeTab === "tools" && (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
            >
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <motion.div
                    key={tool.name}
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500/30 hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center text-center group relative overflow-hidden shadow-xl cursor-pointer"
                  >
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className={`p-3 rounded-xl mb-3 border border-zinc-800/50 group-hover:scale-110 transition-transform ${tool.color} flex items-center justify-center`}>
                      <Icon className="h-5 w-5" />
                    </div>

                    <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {tool.name}
                    </h4>
                    <p className="text-[10px] font-mono text-zinc-500 mt-1">
                      {tool.category}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
}
