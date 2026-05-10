# 🛠️ Panduan Kustomisasi — TugasRapi Website

> Dokumen ini mencakup **semua hal yang perlu kamu ubah** untuk menyesuaikan website dengan bisnismu.
> Ikuti urutan dari atas ke bawah — dimulai dari yang paling penting.

---

## 📋 Daftar Isi

1. [🔴 WAJIB — Nomor WhatsApp](#1-wajib--nomor-whatsapp)
2. [🔴 WAJIB — Identitas Brand](#2-wajib--identitas-brand)
3. [🟡 PENTING — Konten Hero Section](#3-penting--konten-hero-section)
4. [🟡 PENTING — Statistik & Angka](#4-penting--statistik--angka)
5. [🟡 PENTING — Portfolio Cards](#5-penting--portfolio-cards)
6. [🟡 PENTING — Testimoni](#6-penting--testimoni)
7. [🟡 PENTING — Harga](#7-penting--harga)
8. [🟢 OPSIONAL — Warna Tema](#8-opsional--warna-tema)
9. [🟢 OPSIONAL — Font](#9-opsional--font)
10. [🟢 OPSIONAL — Animasi & Kecepatan](#10-opsional--animasi--kecepatan)
11. [🟢 OPSIONAL — Section Why Us & QC](#11-opsional--section-why-us--qc)
12. [🟢 OPSIONAL — Cara Kerja (Steps)](#12-opsional--cara-kerja-steps)
13. [🟢 OPSIONAL — Footer & Copyright](#13-opsional--footer--copyright)
14. [💡 Tips & Catatan Penting](#14-tips--catatan-penting)

---

## 1. 🔴 WAJIB — Nomor WhatsApp

**File:** `index.html`

Ini adalah hal **pertama dan terpenting** yang harus diubah. Nomor WhatsApp muncul di **9 tempat** di dalam HTML. Cari semua teks berikut dan ganti semuanya:

```
628XXXXXXXXXX
```

Ganti dengan nomor WhatsApp kamu dalam format internasional **tanpa tanda + dan tanpa spasi**.

**Contoh:**
- Nomor HP kamu: `0812-3456-7890`
- Format yang benar: `6281234567890`

**Cara cepat:** Gunakan fitur **Find & Replace** di text editor kamu:
- VS Code: `Ctrl + H` (Windows) atau `Cmd + H` (Mac)
- Notepad++: `Ctrl + H`
- Cari: `628XXXXXXXXXX`
- Ganti dengan: `6281234567890` ← nomor kamu

**Lokasi kemunculan di HTML (semua harus diganti):**

| # | Lokasi | Teks Link |
|---|--------|-----------|
| 1 | Navbar desktop button | `Order Sekarang` |
| 2 | Navbar mobile button | `Order Sekarang` |
| 3 | Hero CTA button | `Mulai Sekarang` |
| 4 | Pricing card Standard | `Konsultasi Harga` |
| 5 | Pricing card Express | `Diskusi Express` |
| 6 | Pricing card Coding | `Konsultasi Harga` |
| 7 | Final CTA section | `Chat WhatsApp Sekarang` |
| 8 | Footer | `Hubungi via WhatsApp` |
| 9 | Floating WA button | *(tombol bulat hijau)* |
| 10 | Modal portfolio | `Order Tugas Serupa` |

> **Opsional:** Kamu juga bisa mengubah teks pesan otomatis WhatsApp.
> Contoh: `?text=Halo,%20saya%20ingin%20order%20jasa`
> Ubah teks setelah `?text=` sesuai keinginan (gunakan `%20` untuk spasi).

---

## 2. 🔴 WAJIB — Identitas Brand

**File:** `index.html`

### 2a. Nama Website & Logo

Cari dan ganti teks `TugasRapi` di seluruh file:

```html
<!-- Logo Navbar (baris ~29) -->
<span class="logo-mark">TR</span>
<span class="logo-text">TugasRapi</span>
```

| Yang diubah | Contoh nilai baru |
|---|---|
| `TR` | Inisial brand kamu, maks 2 karakter |
| `TugasRapi` | Nama brand kamu |

```html
<!-- Title Tab Browser (baris ~7) -->
<title>TugasRapi — Jasa Tugas Akademik Premium</title>
```

Ubah menjadi nama brand dan tagline kamu.

```html
<!-- Meta description SEO (baris ~6) -->
<meta name="description" content="Jasa pengerjaan tugas akademik profesional..." />
```

Ubah deskripsi singkat untuk keperluan SEO (tampil di Google).

### 2b. Logo juga muncul di Footer

```html
<!-- Footer brand (sekitar baris ~935) -->
<span class="logo-mark">TR</span>
<span class="logo-text">TugasRapi</span>
```

Samakan dengan logo navbar.

---

## 3. 🟡 PENTING — Konten Hero Section

**File:** `index.html` (sekitar baris 93–145)

### 3a. Trust Badges (3 badge kecil di atas headline)

```html
<span class="trust-badge">
  <i class="fa-solid fa-shield-check"></i>
  QC Checked          <!-- ← ubah teks ini -->
</span>
<span class="trust-badge">
  <i class="fa-solid fa-clock"></i>
  On-Time             <!-- ← ubah teks ini -->
</span>
<span class="trust-badge">
  <i class="fa-solid fa-star"></i>
  50+ Project         <!-- ← ubah teks ini -->
</span>
```

### 3b. Headline Utama

```html
<h1 class="hero__headline">
  Tugas selesai.<br />           <!-- ← baris 1 -->
  <span class="headline--accent">Rapi.</span><br />  <!-- ← kata aksen biru -->
  Siap dinilai.                  <!-- ← baris 3 -->
</h1>
```

> Kata di dalam `<span class="headline--accent">` akan tampil dengan warna biru dan underline. Pilih kata yang paling impactful.

### 3c. Subheadline

```html
<p class="hero__subheadline">
  50+ project. QC sebelum delivery. Tepat waktu.   <!-- ← ubah ini -->
</p>
```

### 3d. Hero Meta Stats (3 angka kecil di bawah CTA)

```html
<div class="hero__meta-item">
  <strong>50+</strong>
  <span>Project Selesai</span>    <!-- ← angka + label -->
</div>
<div class="hero__meta-item">
  <strong>95%</strong>
  <span>Tepat Waktu</span>
</div>
<div class="hero__meta-item">
  <strong>A−</strong>
  <span>Rata-rata Nilai</span>
</div>
```

---

## 4. 🟡 PENTING — Statistik & Angka

**File:** `index.html` (sekitar baris 213–251)

Stat card memiliki animasi count-up otomatis. Ada 2 cara mengatur angkanya:

### Untuk angka yang bisa di-animasikan (bilangan bulat):

```html
<span class="stat-card__number" data-count="50" data-suffix="+">50+</span>
```

| Atribut | Fungsi | Contoh |
|---|---|---|
| `data-count="50"` | Angka akhir animasi | `data-count="120"` |
| `data-suffix="+"` | Karakter setelah angka | `data-suffix="%"` |
| Teks di dalam tag | Yang tampil sebelum JS jalan | `120+` |

> **Penting:** Teks di dalam tag (`50+`) dan kombinasi `data-count` + `data-suffix` harus konsisten.

### Untuk nilai non-angka (seperti "A−"):

```html
<!-- Tidak perlu data-count, langsung tulis teksnya -->
<span class="stat-card__number">A−</span>
<span class="stat-card__label">Rata-rata Nilai</span>
```

### Mengubah icon stat card:

```html
<i class="fa-solid fa-folder-open"></i>   <!-- ← ganti nama icon -->
```

Cari icon di: [fontawesome.com/icons](https://fontawesome.com/icons) → pilih yang free → copy nama class-nya.

---

## 5. 🟡 PENTING — Portfolio Cards

**File:** `index.html` (sekitar baris 344–490)

Setiap portfolio card menyimpan semua datanya di atribut `data-*`. Klik kartu akan membuka modal dengan data ini.

### Struktur satu portfolio card:

```html
<article class="portfolio-card"
         data-category="essay"
         data-title="Judul Project"
         data-tag="Essay"
         data-highlight="Hasil singkat yang menarik"
         data-problem="Deskripsi masalah yang dihadapi klien."
         data-solution="Apa yang kamu lakukan untuk menyelesaikannya."
         data-result="Hasil akhir — nilai, feedback, dll."
         tabindex="0"
         role="button"
         aria-haspopup="dialog">

  <div class="portfolio-card__tag">Essay</div>
  <div class="portfolio-card__content">
    <h3 class="portfolio-card__title">Judul Project</h3>
    <p class="portfolio-card__highlight">
      <i class="fa-solid fa-trophy"></i>
      Hasil singkat yang menarik
    </p>
  </div>
  <div class="portfolio-card__hover">
    <span>Lihat Detail <i class="fa-solid fa-arrow-right"></i></span>
  </div>
</article>
```

### Yang harus diubah per card:

| Atribut/Elemen | Isi | Catatan |
|---|---|---|
| `data-category` | `essay` / `laporan` / `coding` / `presentasi` | Harus cocok dengan filter button |
| `data-title` | Judul project | Tampil di modal |
| `data-tag` | Label kategori | Tampil di badge dan modal |
| `data-highlight` | Kalimat singkat hasil | Tampil di card dan badge kuning |
| `data-problem` | Deskripsi masalah klien | Tampil di modal section Problem |
| `data-solution` | Cara kamu menangani | Tampil di modal section Solusi |
| `data-result` | Hasil akhir konkret | Tampil di modal section Hasil |
| `.portfolio-card__tag` teks | Sama dengan `data-tag` | Tampil di card langsung |
| `.portfolio-card__title` teks | Sama dengan `data-title` | Tampil di card langsung |
| `.portfolio-card__highlight` teks | Sama dengan `data-highlight` | Tampil di card langsung |

### Menambah kategori filter baru:

Tambahkan button filter baru di `index.html`:

```html
<button class="filter-btn" data-filter="skripsi" role="tab" aria-selected="false">Skripsi</button>
```

Lalu gunakan `data-category="skripsi"` di portfolio card yang sesuai.

---

## 6. 🟡 PENTING — Testimoni

**File:** `index.html` (sekitar baris 526–620)

Ada 3 testimoni. Kartu tengah otomatis tampil lebih besar dan gelap (featured).

### Struktur satu testimoni:

```html
<blockquote class="testimonial-card">
  <div class="testimonial-card__stars">
    <!-- Jumlah bintang: isi 5x untuk bintang penuh, kurangi untuk rating lebih rendah -->
    <i class="fa-solid fa-star"></i>
    <i class="fa-solid fa-star"></i>
    <i class="fa-solid fa-star"></i>
    <i class="fa-solid fa-star"></i>
    <i class="fa-solid fa-star"></i>
  </div>

  <p class="testimonial-card__quote">
    "Tulis kutipan testimoni di sini."   <!-- ← ubah ini -->
  </p>

  <footer class="testimonial-card__author">
    <div class="author-avatar">R</div>   <!-- ← inisial nama (1 huruf) -->
    <div>
      <cite class="author-name">Raka</cite>                          <!-- ← nama -->
      <span class="author-major">Manajemen — Universitas Swasta</span>  <!-- ← jurusan & kampus -->
    </div>
  </footer>
</blockquote>
```

> **Catatan:** Kartu tengah (featured/gelap) menggunakan class tambahan `testimonial-card--featured`. Jangan hapus class itu.

---

## 7. 🟡 PENTING — Harga

**File:** `index.html` (sekitar baris 645–770)

### 7a. Kutipan Positioning Harga

```html
<blockquote class="pricing__quote">
  "Kami tidak bermain di harga termurah. Fokus kami pada hasil yang melalui QC—rapi, presisi, dan siap dinilai."
  <!-- ← ubah teks ini sesuai positioning brand kamu -->
</blockquote>
```

### 7b. Harga per Tier

Setiap pricing card punya struktur ini:

```html
<span class="pricing-card__tier">Standard</span>    <!-- ← nama tier -->
<span class="price-from">Mulai dari</span>           <!-- ← label sebelum angka -->
<span class="price-value">Rp 150.000</span>          <!-- ← harga -->
<p class="pricing-card__tagline">Essay, laporan, presentasi</p>  <!-- ← tagline -->
```

### 7c. Fitur di Setiap Tier

```html
<ul class="pricing-card__features">
  <li>
    <i class="fa-solid fa-check"></i>
    QC sebelum delivery          <!-- ← ubah teks fitur -->
  </li>
  <!-- tambah atau kurangi <li> sesuai kebutuhan -->
</ul>
```

### 7d. Catatan Harga di Bawah

```html
<p class="pricing__note">
  <i class="fa-solid fa-info-circle"></i>
  Harga final bergantung pada kompleksitas, panjang, dan deadline tugas. Konsultasi gratis via WhatsApp.
  <!-- ← ubah teks catatan -->
</p>
```

---

## 8. 🟢 OPSIONAL — Warna Tema

**File:** `style.css` (baris 34–61)

Semua warna diatur melalui CSS Variables di bagian `:root`. Ubah di sini, seluruh website ikut berubah.

```css
:root {
  /* Warna Aksen Utama (saat ini: Biru Tua) */
  --color-accent:       #1E3A8A;   /* warna utama — tombol, highlight, ikon */
  --color-accent-mid:   #2563EB;   /* varian lebih terang dari accent */
  --color-accent-light: #DBEAFE;   /* background badge dan hover ringan */

  /* Warna Teks Gelap */
  --color-dark:         #111827;   /* teks utama, heading */
  --color-dark-2:       #1F2937;   /* latar section gelap */
  --color-gray:         #6B7280;   /* teks body / deskripsi */
}
```

### Contoh: Ganti tema ke Hijau Emerald

```css
--color-accent:       #065F46;
--color-accent-mid:   #059669;
--color-accent-light: #D1FAE5;
--color-accent-glow:  rgba(6, 95, 70, 0.12);
```

### Contoh: Ganti tema ke Ungu Premium

```css
--color-accent:       #4C1D95;
--color-accent-mid:   #7C3AED;
--color-accent-light: #EDE9FE;
--color-accent-glow:  rgba(76, 29, 149, 0.12);
```

> **Tips:** Jaga agar `--color-accent-light` selalu versi sangat terang dari `--color-accent` supaya teks tetap terbaca.

---

## 9. 🟢 OPSIONAL — Font

**File:** `index.html` (baris 12) + `style.css` (baris 64–65)

### Langkah 1 — Ganti link Google Fonts di HTML:

```html
<!-- Saat ini menggunakan Sora + DM Sans -->
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap" rel="stylesheet" />
```

Kunjungi [fonts.google.com](https://fonts.google.com), pilih font, klik **Get embed code**, copy link-nya dan ganti yang di atas.

### Langkah 2 — Update variabel font di CSS:

```css
/* style.css baris 64–65 */
--font-display: 'Sora', sans-serif;    /* ← font untuk heading & logo */
--font-body:    'DM Sans', sans-serif; /* ← font untuk body text */
```

### Rekomendasi kombinasi font premium:

| Display (Heading) | Body | Karakter |
|---|---|---|
| `Sora` | `DM Sans` | Modern, tegas *(default)* |
| `Plus Jakarta Sans` | `Inter` | Friendly, clean |
| `Outfit` | `Nunito Sans` | Friendly, rounded |
| `Space Grotesk` | `DM Sans` | Techy, bold |
| `Fraunces` | `Inter` | Editorial, premium |

---

## 10. 🟢 OPSIONAL — Animasi & Kecepatan

**File:** `script.js` (baris 29–53)

Semua pengaturan animasi ada di objek `CONFIG`:

```js
const CONFIG = {
  // Navbar berubah style setelah scroll sejauh:
  SCROLL_THRESHOLD: 80,        // px — turunkan untuk lebih cepat bereaksi

  // Counter animasi angka statistik (durasi total):
  COUNTER_DURATION: 1800,      // ms — 1800 = 1.8 detik, naikan untuk lebih lambat

  // Scroll reveal — seberapa banyak elemen harus terlihat sebelum muncul:
  REVEAL_THRESHOLD: 0.12,      // 0.12 = 12% — turunkan agar lebih cepat muncul

  // Stagger antar portfolio card saat filter:
  FILTER_STAGGER: 60,          // ms — naikan untuk efek lebih dramatis

  // Durasi animasi modal buka/tutup:
  MODAL_ANIMATION_MS: 300,     // ms — harus sama dengan transition di CSS

  // Floating WA button muncul setelah scroll sejauh:
  WA_HIDE_THRESHOLD: 300,      // px — 0 untuk langsung muncul dari awal

  // QC progress bar — seberapa banyak section terlihat sebelum animasi:
  QC_THRESHOLD: 0.3,           // 0.3 = 30%
};
```

---

## 11. 🟢 OPSIONAL — Section Why Us & QC

**File:** `index.html`

### Why Us — 4 Feature Cards (baris ~274–315)

Setiap card punya struktur:

```html
<div class="feature-card">
  <div class="feature-card__icon">
    <i class="fa-solid fa-magnifying-glass-chart"></i>  <!-- ← icon -->
  </div>
  <h3 class="feature-card__title">Judul Keunggulan</h3>  <!-- ← judul -->
  <p class="feature-card__desc">
    Deskripsi singkat keunggulan ini.                    <!-- ← deskripsi -->
  </p>
</div>
```

### QC Checklist (baris ~789–825)

```html
<li class="qc-checklist__item">
  <div class="qc-checklist__icon"><i class="fa-solid fa-check"></i></div>
  <div>
    <strong>Format Akademik</strong>              <!-- ← judul item QC -->
    <p>Margin, font, spacing sesuai standar.</p>  <!-- ← deskripsi -->
  </div>
</li>
```

### QC Visual Card — Label Progress Bar (baris ~837–857)

```html
<div class="qc-progress-label">
  <span>Format Akademik</span>    <!-- ← label bar (sesuaikan dengan checklist) -->
  <span class="qc-pass">PASS</span>
</div>
```

---

## 12. 🟢 OPSIONAL — Cara Kerja (Steps)

**File:** `index.html` (baris ~643–690)

Ada 3 step card. Struktur masing-masing:

```html
<li class="step-card">
  <div class="step-card__number">01</div>   <!-- ← nomor (dekoratif) -->
  <div class="step-card__icon">
    <i class="fa-solid fa-paper-plane"></i>  <!-- ← icon -->
  </div>
  <div class="step-card__content">
    <h3 class="step-card__title">Kirim Tugas</h3>   <!-- ← judul step -->
    <p class="step-card__desc">
      Deskripsi langkah ini.                         <!-- ← penjelasan -->
    </p>
  </div>
</li>
```

---

## 13. 🟢 OPSIONAL — Footer & Copyright

**File:** `index.html` (sekitar baris 955–965)

```html
<!-- Tagline footer -->
<p class="footer__tagline">Tugas selesai. Rapi. Siap dinilai.</p>

<!-- Copyright -->
<p>&copy; 2025 TugasRapi. All rights reserved.</p>
```

Ubah tahun dan nama brand sesuai kebutuhan.

---

## 14. 💡 Tips & Catatan Penting

### ✅ Checklist sebelum deploy:

- [ ] Semua `628XXXXXXXXXX` sudah diganti dengan nomor WA aktif
- [ ] Nama brand `TugasRapi` sudah diganti di semua tempat
- [ ] Inisial logo `TR` sudah disesuaikan
- [ ] Angka statistik sesuai dengan pencapaian nyata
- [ ] Portfolio diisi dengan case nyata
- [ ] Testimoni adalah kutipan asli (atau anonim yang akurat)
- [ ] Harga sudah sesuai dengan rate aktualmu
- [ ] `<title>` dan `<meta description>` sudah diupdate

---

### ⚠️ Hal yang JANGAN diubah sembarangan:

| Yang jangan diubah | Alasannya |
|---|---|
| Nama `class` di HTML | CSS dan JS mengandalkan class ini untuk styling dan interaksi |
| Atribut `id` di elemen | JS mencari elemen via ID — ubah di satu tempat wajib ubah di JS juga |
| Atribut `data-category` | Harus cocok persis dengan `data-filter` di tombol filter |
| Struktur `<li>` di filter | JS mengandalkan struktur ini untuk animasi filter |
| `data-count` & `data-suffix` | Dipakai oleh animasi counter di `script.js` |

---

### 🎨 Cara ganti icon:

1. Buka [fontawesome.com/icons](https://fontawesome.com/icons)
2. Filter: **Free** only
3. Cari icon yang sesuai
4. Copy nama class-nya, contoh: `fa-solid fa-rocket`
5. Ganti di HTML: `<i class="fa-solid fa-rocket"></i>`

---

### 📁 Struktur file yang benar saat deploy:

```
project-folder/
├── index.html      ← file utama
├── style.css       ← semua styling
└── script.js       ← semua interaksi
```

Ketiga file **harus berada di folder yang sama**. Jangan ubah nama file kecuali kamu juga update referensinya di `index.html`:

```html
<link rel="stylesheet" href="style.css" />   <!-- nama harus cocok -->
<script src="script.js"></script>            <!-- nama harus cocok -->
```

---

### 🚀 Cara buka untuk testing:

- **Lokal:** Klik dua kali `index.html` — langsung terbuka di browser
- **Online gratis:** Upload ke [Netlify Drop](https://app.netlify.com/drop) — drag & drop folder, langsung live
- **GitHub Pages:** Push ke repo, aktifkan Pages di settings

---

*Dokumen ini dibuat khusus untuk website TugasRapi. Semua nomor baris bersifat perkiraan dan bisa bergeser sedikit — gunakan fitur Find (`Ctrl+F`) untuk menemukan teks yang tepat.*
