# Product Requirements Document (PRD): Professional Portfolio Faiz Maulana

## 1. Problem Statement
Sebagai mahasiswa D4 Manajemen Informatika dan pengembang teknologi informasi, Faiz Maulana membutuhkan platform digital terpusat yang profesional, modern, dan sangat responsif untuk memamerkan karya serta pencapaiannya. Diperlukan sebuah website portofolio interaktif yang menonjolkan animasi UI (*User Interface*) tingkat lanjut (seperti efek orbit dan *splash screen*), desain responsif, serta memberikan akses instan bagi rekruter untuk mencoba langsung aplikasi yang telah di-*hosting* dan melihat keabsahan sertifikat.

## 2. GOALS
* Membangun website portofolio modern menggunakan ekosistem **Next.js** (App Router).
* Menyajikan pengalaman sinematik ringan melalui *Splash Screen* sebelum masuk ke halaman utama.
* Menampilkan daftar proyek (SIM Asrama, UNESA SportHub, AgriMind) dan sertifikat dengan tautan langsung (*direct link*) ke *live demo* atau dokumen eksternal.
* Menghadirkan UX berkelas dengan memanfaatkan **Framer Motion / React Bits** (contoh: animasi Orbit untuk *Tools Stack*, transisi halaman, dan *hover effect*).

## 3. Target Users
* **Perekrut / HRD:** Mengunduh CV PDF dengan cepat, melihat tautan langsung sertifikat Juara 1 UI/UX, dan mengontak melalui media sosial.
* **Tech Lead / User (Perusahaan):** Menguji langsung *live demo* dari aplikasi yang pernah dibuat dan melihat tumpukan teknologi secara visual.
* **Klien Freelance:** Mengeksplorasi proyek dan menghubungi langsung via WhatsApp atau Email dengan satu klik.

## 4. User Stories
| Sebagai seorang... | Saya ingin... | Sehingga saya bisa... |
| :--- | :--- | :--- |
| **Pengunjung** | Disambut dengan *Splash Screen* "Welcome My Portofolio" | Merasakan pengalaman *browsing* yang interaktif dan estetik sejak awal. |
| **Tech Lead** | Mengklik kartu proyek atau sertifikat dan langsung diarahkan ke *link hosting* | Menguji langsung fungsionalitas aplikasi dan memvalidasi keahlian teknis Faiz. |
| **Perekrut** | Melihat logo-logo *tools* melayang (animasi Orbit) di halaman About | Mengetahui secara presisi *stack* teknologi (Laravel, React, Flutter, dll) dengan tampilan visual yang tidak membosankan. |
| **Klien** | Melihat tombol ikon media sosial dan kontak di halaman Contact | Menghubungi Faiz secara instan melalui platform pilihan mereka tanpa harus mengisi form manual. |

## 5. Functional Requirements
* **Splash Screen:** Halaman pengantar yang menampilkan teks "Welcome My Portofolio" dengan efek *slide-down* atau *fade-in*, lalu otomatis bertransisi ke halaman Home setelah beberapa detik.
* **Navigasi Global (Navbar):** Menu navigasi responsif yang mencakup *Home*, *About*, *Portofolio*, dan *Contact*.
* **Halaman Home:** Teks penyambut fokus *Web Developer*, dipadukan komponen foto profil dengan *hover effect* interaktif.
* **Halaman About:** * Menampilkan informasi pendidikan (GPA 3.93/4.00) dan *soft skills*.
  * Tombol CTA untuk "Download CV".
  * **(BARU)** Menampilkan visualisasi *Tools Stack* (HTML, CSS, React, Laravel, Flutter, Firebase, dll) menggunakan **Animasi Orbit** yang mengelilingi foto atau ikon sentral.
* **Halaman Portofolio (Interactive Tabs):** * **Tab Project:** Kartu proyek (SIM Asrama, UNESA SportHub, AgriMind). Saat diklik, pengguna akan diarahkan ke *link* (URL) *hosting* proyek tersebut di tab baru (`target="_blank"`).
  * **Tab Certificate:** Menampilkan kartu pencapaian. Jika sertifikat berbentuk *link*, akan membuka tab baru; jika lokal, akan menampilkan gambar/PDF *modal*.
  * **Tab Tools Stack:** *Grid* responsif yang menampilkan **logo visual** dari masing-masing teknologi yang dikuasai.
* **Halaman Contact (Disederhanakan):** * Menghapus fitur form *email* manual.
  * Hanya menampilkan kartu/tombol elegan yang mengarah langsung ke LinkedIn, GitHub, Instagram, WhatsApp (081529481238), dan *Mailto* (mengarah ke maulfaiz4@gmail.com).

## 6. Non-Functional Requirements
* **Kinerja & Kecepatan:** Optimasi aset dan *lazy loading* agar *splash screen* dan animasi berat tidak memperlambat pemuatan awal.
* **Responsivitas:** Tata letak harus sempurna secara proporsional dari ponsel hingga *desktop* (menggunakan Tailwind CSS).
* **Interaktivitas Visual:** Setiap tautan yang bisa diklik (kartu proyek, kontak) harus memiliki animasi *hover* (membesar, berubah warna, atau menyala) sebagai indikator klik.

## 7. Scope
* **Di Dalam Cakupan:** 4 halaman utama dengan Next.js App Router, Splash Screen, interaktivitas Framer Motion/React Bits (termasuk Orbit), tautan *redirect* proyek/sertifikat eksternal, render logo *tools*, tautan sosial langsung.
* **Di Luar Cakupan:** Form pengiriman pesan (EmailJS), *database backend* kustom, CMS panel admin.