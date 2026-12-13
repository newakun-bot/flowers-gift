# AGENTS.md

Panduan untuk AI coding agent yang mengerjakan proyek ini.

## Ringkasan Proyek

Halaman web romantis ("bucin") satu halaman yang menampilkan **taman bunga animasi**: bunga tumbuh dan mekar satu per satu di atas langit malam, kelopak berjatuhan, lalu muncul pesan cinta dengan efek mengetik. Dibuat untuk dikirim ke pasangan lewat link.

## Aturan Utama (WAJIB)

- **Native only**: HTML, CSS, dan JavaScript murni (vanilla).
- **Dilarang**: framework (React, Vue, dll), bundler (Vite, Webpack), Tailwind, jQuery, library animasi (GSAP, anime.js), dan `npm install` apa pun.
- **Tanpa build step**: file harus bisa dibuka langsung dengan klik dua kali `index.html`.
- **Tanpa dependensi eksternal**: tidak ada CDN atau gambar dari internet. Bunga digambar dengan **CSS atau inline SVG**. Satu-satunya pengecualian yang boleh adalah Google Fonts (wajib ada fallback font).
- Semua teks yang tampil di halaman memakai **Bahasa Indonesia**.

## Struktur File

```
/
├── index.html      # struktur halaman
├── style.css       # tampilan + animasi bunga
├── script.js       # logika: trigger animasi, typewriter, kelopak jatuh
├── config.js       # data yang mudah diubah user (nama, pesan, tanggal)
└── AGENTS.md
```

Jangan menambah file atau folder lain tanpa alasan jelas.

## Config yang Bisa Diubah User

Semua teks personal harus ada di `config.js`, **bukan hardcode** di HTML atau JS:

```js
const CONFIG = {
  untuk: "Sayang",
  dari: "Aku",
  judul: "Ini buat kamu 🌷",
  pesan: [
    "Makasih udah jadi rumah buat aku.",
    "Semoga bunga ini bisa bikin harimu lebih cerah.",
  ],
  tanggalJadian: "2024-01-01", // opsional, untuk hitung hari bersama
  musik: "",                   // opsional, path file audio lokal
};
```

## Spesifikasi Desain

**Suasana**: langit malam gradasi ungu tua ke biru gelap, bintang berkelip kecil, rumput di bagian bawah.

**Palet warna** (definisikan sebagai CSS variables di `:root`):

| Variabel | Kegunaan | Contoh |
|---|---|---|
| `--bg-top` | langit atas | `#0b0820` |
| `--bg-bottom` | langit bawah | `#2a1245` |
| `--petal` | kelopak utama | `#ff6fa5` |
| `--petal-2` | kelopak sekunder | `#ffb3d1` |
| `--stem` | batang/daun | `#3ddc84` |
| `--text` | teks | `#fff0f6` |

**Bunga**: minimal 3 jenis/warna berbeda (mis. tulip, bunga 5 kelopak, mawar sederhana), total 6 sampai 10 bunga dengan ukuran dan posisi bervariasi. Setiap bunga punya batang, daun, dan kepala bunga. Bunga digambar murni dengan CSS (`border-radius`, `transform`, `clip-path`) atau SVG inline.

**Tipografi**: judul memakai font script/handwriting (mis. "Dancing Script", fallback `cursive`), isi pesan memakai font sans lembut (mis. "Poppins", fallback `sans-serif`).

## Urutan Animasi

1. **Intro (0 s)**: layar gelap, bintang berkelip. Tampilkan tombol/ajakan "Ketuk untuk membuka 💌" (juga berfungsi sebagai user gesture untuk audio).
2. **Tumbuh (setelah klik)**: batang tumbuh dari bawah ke atas (`scaleY` / `stroke-dashoffset`), daun membuka, dengan `animation-delay` bertingkat per bunga.
3. **Mekar**: kepala bunga membesar dari `scale(0)` ke `scale(1)` sambil berputar sedikit, kelopak membuka satu per satu.
4. **Hidup**: setelah mekar, bunga bergoyang pelan (loop `sway`), kunang-kunang/partikel cahaya melayang.
5. **Kelopak jatuh**: kelopak dibuat via JS (`createElement`), jatuh dengan kecepatan, ukuran, dan rotasi acak. Batasi maksimal **30 elemen** di layar dan hapus elemen yang sudah keluar layar.
6. **Pesan**: judul muncul fade-in, lalu isi pesan dari `CONFIG.pesan` tampil dengan efek **typewriter** (kecepatan sekitar 50 ms per huruf).
7. **Penutup (opsional)**: tampilkan counter "Sudah X hari bersama" jika `tanggalJadian` diisi.

## Aturan Teknis

- Gunakan **CSS animation/transition + `transform` dan `opacity`** saja untuk animasi (hindari animasi `top/left/width/height` agar tetap mulus).
- Gunakan `requestAnimationFrame` atau `setTimeout` terstruktur, bukan `setInterval` yang bocor. Bersihkan timer jika tidak dipakai.
- Hormati `@media (prefers-reduced-motion: reduce)`: matikan animasi berat dan tampilkan bunga + pesan langsung.
- Gunakan unit relatif (`rem`, `vw`, `vh`, `clamp()`), **mobile-first**. Wajib rapi di layar 360 px sampai desktop. Pakai `100dvh` untuk tinggi layar.
- Sertakan `<meta name="viewport" content="width=device-width, initial-scale=1">`, `lang="id"`, dan `<title>` yang sesuai.
- Audio (jika ada) **tidak boleh autoplay**; mulai hanya setelah user klik, sediakan tombol mute/unmute.
- JavaScript: `const`/`let`, fungsi kecil dengan nama jelas, tanpa variabel global berlebihan (bungkus dalam IIFE atau `type="module"`), beri komentar singkat berbahasa Indonesia.
- CSS: gunakan CSS variables, penamaan class kebab-case (`.bunga-tulip`, `.kelopak`), hindari `!important`.

## Aksesibilitas

- Kontras teks terhadap latar minimal 4.5:1.
- Tombol memakai elemen `<button>` dengan `aria-label` yang jelas.
- Dekorasi (bunga, bintang, kelopak) diberi `aria-hidden="true"`.
- Pesan utama harus tetap terbaca oleh screen reader (jangan hanya muncul lewat efek huruf demi huruf; sediakan teks lengkap di `aria-label` atau elemen tersembunyi visual).

## Performa

- Total ukuran proyek idealnya di bawah **200 KB** (tanpa audio).
- Tidak ada gambar raster berat. Pakai SVG/CSS.
- Pakai `will-change: transform` secukupnya, hanya pada elemen yang benar-benar beranimasi.
- Target 60 fps di HP kelas menengah.

## Cara Menjalankan

Tidak perlu build. Pilih salah satu:

```bash
# Cara 1: buka langsung
# klik dua kali index.html

# Cara 2: server lokal sederhana (opsional)
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Definition of Done

Sebelum menyatakan pekerjaan selesai, pastikan:

- [ ] `index.html` terbuka tanpa error di console (Chrome dan Firefox).
- [ ] Tidak ada request jaringan selain (opsional) Google Fonts.
- [ ] Semua teks personal dibaca dari `config.js`.
- [ ] Urutan animasi berjalan sesuai spesifikasi, tanpa lag.
- [ ] Tampilan rapi di lebar 360 px, 768 px, dan 1280 px.
- [ ] `prefers-reduced-motion` ditangani.
- [ ] Tidak ada elemen kelopak yang menumpuk/bocor di DOM setelah beberapa menit.

## Hal yang Jangan Dilakukan

- Jangan menambahkan framework, package manager, atau file konfigurasi build.
- Jangan menaruh nama/pesan personal langsung di HTML atau JS.
- Jangan memakai `alert()`, `prompt()`, atau popup yang mengganggu.
- Jangan autoplay audio.
- Jangan mengubah struktur file tanpa memberi tahu user.

## Gaya Komunikasi Agent

Jelaskan perubahan secara singkat dalam Bahasa Indonesia santai, sebutkan file apa yang diubah, dan beri tahu cara mengubah nama/pesan lewat `config.js`.
