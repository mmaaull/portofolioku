# Product Requirements Document (PRD): Professional Portfolio Faiz Maulana

## 1. Problem Statement
[cite_start]Sebagai seorang mahasiswa D4 Manajemen Informatika dan pengembang teknologi informasi[cite: 4], Faiz Maulana membutuhkan sebuah platform digital terpusat yang profesional, modern, dan sangat responsif untuk memamerkan karya serta pencapaiannya. Mengirimkan CV berbentuk PDF (statis) sering kali tidak cukup untuk mendemonstrasikan keterampilan teknis secara nyata. Oleh karena itu, diperlukan sebuah website portofolio interaktif yang menonjolkan animasi UI (*User Interface*) halus, desain responsif di semua perangkat, dan aksesibilitas tinggi untuk memberikan impresi profesional yang kuat kepada perekrut maupun klien.

## 2. GOALS
* Membangun website portofolio berkinerja tinggi, modern, dan langsung menampilkan konten utama tanpa *delay* (tanpa *splash screen*) menggunakan **Next.js** (App Router).
* [cite_start]Menampilkan minat dan kompetensi utama di bidang pengembangan *web*, *mobile*, dan *game* secara visual dan profesional[cite: 4].
* Menghadirkan *User Experience* (UX) kelas profesional melalui integrasi animasi interaktif dari **React Bits** dan **Framer Motion** (seperti *hover effects*, transisi *tab* yang mulus, dan *3D tilt cards*).
* Memastikan antarmuka 100% responsif (adaptif dari layar ponsel hingga *desktop* *ultrawide*) menggunakan standar **Tailwind CSS**.

## 3. Target Users
* **Perekrut / HRD:** Membutuhkan akses instan (tanpa halangan animasi intro panjang) untuk melihat profil ringkas, pendidikan, dan tombol pengunduhan CV PDF.
* **Tech Lead / User (Perusahaan):** Menilai kualitas penulisan kode, pemahaman arsitektur *tools/stack* teknologi, dan kompleksitas dari *real-world project* yang telah diselesaikan.
* **Klien Freelance:** Mengeksplorasi portofolio proyek secara interaktif dan menghubungi langsung melalui form *email* tanpa hambatan.

## 4. User Stories

| Sebagai seorang... | Saya ingin... | Sehingga saya bisa... |
| :--- | :--- | :--- |
| **Perekrut** | Mengunduh *file* CV PDF Faiz secara langsung dari halaman *About* | Membagikan dokumen tersebut kepada tim manajemen atau HRD dengan cepat. |
| **Tech Lead** | [cite_start]Melihat detail proyek kompleks seperti SIM Asrama [cite: 42][cite_start], UNESA SportHub [cite: 51][cite_start], dan AgriMind [cite: 56] di dalam menu *tab* interaktif | Menilai kemampuan teknis dan logika pemecahan masalah ( *problem solving* ) dari Faiz. |
| **Pengunjung** | [cite_start]Melihat daftar teknologi (HTML, CSS, JavaScript, PHP, Laravel, React, MySQL, Flutter, Firebase) dalam *grid* yang rapi [cite: 69] | Mengetahui secara presisi kecocokan *stack* teknologi Faiz dengan standar industri. |
| **Klien** | [cite_start]Mengisi formulir kontak yang terintegrasi dengan EmailJS [cite: 2] di halaman *Contact* | [cite_start]Mengirim penawaran kerja langsung ke *inbox* maulfaiz4@gmail.com [cite: 2] tanpa perlu membuka aplikasi pihak ketiga. |

## 5. Functional Requirements
* **Navigasi Global (Navbar):** Menu navigasi responsif (berubah menjadi *hamburger menu* di layar kecil) yang statis di atas layar, mencakup *Home*, *About*, *Portofolio*, dan *Contact*.
* [cite_start]**Halaman Home:** * Teks penyambut langsung yang merepresentasikan Faiz sebagai individu yang adaptif dan berkomitmen tinggi dalam teknologi[cite: 4].
  * Visualisasi foto diri di dalam *Card* interaktif 3D (menggunakan *Framer Motion/React Bits*) yang merespons pergerakan kursor pengguna.
* [cite_start]**Halaman About:** * Menampilkan informasi pendidikan D4 Manajemen Informatika Universitas Negeri Surabaya dengan GPA 3.93/4.00[cite: 4, 8].
  * [cite_start]Menyoroti *soft skills* utama: *Leadership*, *Communication*, *Teamwork*, dan *Program Management*[cite: 5].
  * Tombol aksi (*Call to Action*) khusus untuk mengunduh dokumen CV (PDF).
* **Halaman Portofolio (Interactive Tabs):** Menggunakan *Client Component* (`useState`) agar pergantian kategori terjadi secara instan tanpa memuat ulang halaman.
  * [cite_start]**Tab Project:** Kartu proyek elegan dengan efek *hover* terangkat untuk SIM Asrama [cite: 42][cite_start], UNESA SportHub [cite: 51][cite_start], dan AgriMind[cite: 56].
  * [cite_start]**Tab Certificate:** Menampilkan pencapaian bergengsi sebagai *1st Place Winner UI/UX Competition* (Mei 2025)[cite: 62, 63].
  * [cite_start]**Tab Tools Stack:** *Grid* ikon interaktif untuk deretan teknologi yang dikuasai[cite: 69].
* [cite_start]**Halaman Contact:** * Menyediakan tautan akses cepat ke LinkedIn dan WhatsApp (081529481238)[cite: 2].

## 6. Non-Functional Requirements
* **Responsivitas (*Mobile-First Design*):** Tata letak harus sempurna secara proporsional di perangkat seluler cerdas (*smartphone*), tablet, dan layar *desktop*. 
* **Kinerja & Kecepatan:** Gambar dan aset harus dikompresi serta dioptimalkan menggunakan komponen bawaan `<Image />` dari Next.js untuk menjaga skor *Core Web Vitals* tetap tinggi.
* **Interaktivitas (*Micro-interactions*):** Setiap tombol (*button*), kartu proyek (*card*), dan tautan wajib memiliki *feedback* visual (animasi transisi warna atau bentuk) saat disentuh atau diarahkan kursor (*hover/focus*).
* **Aksesibilitas:** Kontras warna teks terhadap latar belakang minimal harus memenuhi standar WCAG, dan seluruh formulir harus mudah diakses dengan *keyboard navigation*.
* **Keamanan:** Kunci API EmailJS wajib diamankan melalui variabel lingkungan (`.env.local`) untuk mencegah eksploitasi pihak luar.

## 7. Scope
* **Termasuk dalam Cakupan (In-Scope):** Implementasi 4 halaman utama dengan App Router, penghapusan *splash screen*, *routing tab* bersarang, integrasi EmailJS, animasi tingkat lanjut (*Framer Motion* & *React Bits*), serta *styling* responsif menggunakan Tailwind CSS.
* **Di Luar Cakupan (Out-of-Scope):** Integrasi sistem *database* konvensional (seperti MySQL/PostgreSQL) secara *backend*, pembuatan panel admin (*CMS*), fitur autentikasi pengguna masuk, serta halaman *blogging*.