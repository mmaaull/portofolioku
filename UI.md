```markdown
# Catatan Pembaruan Proyek: Tech Stack & UI Background

Dokumen ini berisi rincian pembaruan terkini pada *Tools Stack* proyek, serta panduan lengkap implementasi *background* antarmuka baru menggunakan efek **Ferrofluid** dari React Bits.

---

## 1. Pembaruan Tools Stack 🛠️

Ekosistem teknologi proyek telah diperluas dengan menambahkan dua instrumen utama berikut ke dalam *stack*:

* **C#**: Bahasa pemrograman tangguh (*strongly-typed*) yang ditambahkan untuk mendukung pengembangan arsitektur *backend*, layanan API (ASP.NET Core), maupun integrasi sistem kelas enterprise lainnya.
* **Next.js**: Framework React komprehensif yang berfokus pada performa. Penggunaan Next.js akan memfasilitasi *Server-Side Rendering* (SSR) dan *Static Site Generation* (SSG), yang secara signifikan akan meningkatkan performa pemuatan halaman web, kualitas SEO, serta *routing* di sisi *frontend*.

---

## 2. Implementasi Background Ferrofluid (React Bits) 🌊

Sebagai pembaruan pada sektor *User Interface* (UI), *background* aplikasi kini menggunakan animasi **Ferrofluid**. Animasi ini memanfaatkan WebGL (via library `ogl`) untuk menampilkan simulasi cairan dinamis yang bereaksi secara responsif terhadap interaksi kursor pengguna.

### A. Instalasi Dependensi

Jalankan perintah berikut pada terminal proyek Anda:

```bash
npm install ogl