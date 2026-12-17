<h1 align="center">GIFTo</h1>

<p align="center">
  <b>Asisten kado berbasis AI.</b><br>
  Isi hubungan, acara, usia, hobi, dan budget penerima. Dapatkan enam ide kado yang spesifik, lengkap dengan foto dan tautan pencarian ke Tokopedia dan Shopee.
</p>

<p align="center">
  <a href="https://ai-gift-prediction.vercel.app/"><img alt="Coba sekarang" src="https://img.shields.io/badge/Coba%20sekarang-ai--gift--prediction.vercel.app-b45309?style=for-the-badge&labelColor=1c1917"></a>
</p>

<p align="center">
  <img alt="AI: Google Gemini" src="https://img.shields.io/badge/AI-Gemini-b45309?style=flat-square&labelColor=1c1917">
  <img alt="Backend: Vercel Functions" src="https://img.shields.io/badge/backend-Vercel%20Functions-1c1917?style=flat-square">
  <img alt="Tanpa dependensi" src="https://img.shields.io/badge/dependensi-0-78716c?style=flat-square">
  <img alt="Vanilla JS" src="https://img.shields.io/badge/vanilla-JS-4a7c59?style=flat-square">
  <img alt="PWA" src="https://img.shields.io/badge/PWA-bisa%20dipasang-d6cfc0?style=flat-square&labelColor=1c1917">
</p>

<p align="center">
  <img src="docs/preview.png" alt="Tampilan GIFTo di desktop: form penerima di kiri dan enam kartu rekomendasi kado bernomor di kanan" width="860">
</p>

<p align="center">
  <sub>Screenshot memakai data contoh dan gambar pengganti. Hasil asli berisi foto dari Pexels.</sub>
</p>

---

## Apa ini?

Bingung memilih kado hampir selalu berawal dari kurang informasi: kamu tahu sedikit tentang orangnya, tetapi tidak tahu harus mulai dari mana. GIFTo mengubah informasi sedikit itu menjadi daftar ide yang konkret.

Kamu mengisi siapa penerimanya, untuk acara apa, berapa usianya, apa hobinya, dan berapa budget maksimalmu. Server meneruskan data itu ke model Gemini, lalu menampilkan **enam rekomendasi** dengan estimasi harga, alasan kenapa cocok, foto ilustrasi, dan tombol langsung untuk mencarinya di marketplace.

Desainnya sengaja dibuat seperti majalah (kertas hangat, huruf serif, kartu bernomor), bukan seperti dashboard AI pada umumnya.

<table align="center">
  <tr>
    <td align="center"><img src="docs/preview-dark.png" alt="Tampilan GIFTo dalam mode gelap" width="520"></td>
    <td align="center"><img src="docs/preview-mobile.png" alt="Tampilan GIFTo di layar HP, tanpa foto kado" width="190"></td>
  </tr>
  <tr>
    <td align="center"><sub>Mode gelap</sub></td>
    <td align="center"><sub>Tampilan HP (foto disembunyikan)</sub></td>
  </tr>
</table>

## Cara memakai

1. Buka [GIFTo](https://ai-gift-prediction.vercel.app/) dan pilih **Hubungan**, **Acara**, **Jenis Kelamin**, dan **Usia** penerima.
2. Tulis **Hobi / Minat** dengan bebas, misalnya `suka ngopi, nonton drakor, koleksi tanaman`. Makin spesifik, makin tepat hasilnya.
3. Isi **Budget Maksimal** dengan angka, atau pilih salah satu tombol cepat (`< 50rb` sampai `1 juta`). Awalan `Rp` dan titik ribuan ditambahkan otomatis.
4. Tekan **Temukan Kado Terbaik**. Hasil biasanya muncul dalam beberapa detik.
5. Belum cocok? Gunakan **Saring Hasil**: **Budget Rendah** untuk pilihan yang lebih murah, atau **Paling Unik** untuk yang tidak biasa. Isi form tidak berubah.
6. Tekan tanda hati untuk menyimpan ide ke **Koleksi**, atau buka **Riwayat** untuk memuat pencarian sebelumnya.

## Fitur

- **Rekomendasi personal**: enam ide per pencarian, masing-masing dengan estimasi harga dan alasan yang spesifik untuk penerima. Harga adalah perkiraan AI, bukan harga toko.
- **Foto per kado** dari [Pexels](https://www.pexels.com), lengkap dengan nama fotografer. Foto bersifat ilustrasi, bukan foto produk yang pasti dijual.
- **Tautan ke marketplace**: tombol pencarian langsung ke Tokopedia dan Shopee dengan kata kunci dari AI.
- **Koleksi dan riwayat**: kado favorit dan 10 pencarian terakhir disimpan di browser (`localStorage`). Membuka ulang riwayat tidak memanggil API foto lagi karena foto ikut tersimpan.
- **Bagikan**: lewat menu bagikan bawaan perangkat, atau WhatsApp bila tidak tersedia.
- **Mode gelap**: mengikuti pengaturan sistem, bisa diganti manual.
- **Bisa dipasang sebagai aplikasi (PWA)**: ada manifest, ikon, dan service worker untuk cache tampilan.
- **Tetap berjalan saat model utama sibuk**: server mencoba ulang, lalu beralih ke model cadangan (lihat [Cara kerja singkat](#cara-kerja-singkat)).
- **Ramah aksesibilitas**: label untuk pembaca layar dan menghormati `prefers-reduced-motion`.

## Cara kerja singkat

<details>
<summary><b>Alur satu pencarian</b></summary>

1. Frontend mengirim **field terstruktur** (`hubungan`, `acara`, `gender`, `usia`, `hobi`, `budget`, dan opsional `modifier`) ke `POST /api/gemini`. Frontend tidak mengirim prompt mentah.
2. Server memvalidasi setiap field, menyusun prompt sendiri, lalu memanggil Gemini API dengan `thinkingLevel` rendah dan meminta keluaran JSON.
3. Jawaban dinormalisasi (panjang teks dibatasi, maksimal 6 item) sebelum dikirim balik ke browser.
4. Untuk tiap kartu, browser meminta satu foto ke `GET /api/pexels`. Hasilnya disimpan pada data kado sehingga tidak diminta dua kali.
</details>

<details>
<summary><b>Keamanan endpoint</b></summary>

Kunci API hanya ada di environment variable server dan dikirim lewat header, tidak pernah lewat URL atau kode browser. Karena prompt dibuat di server, endpoint ini tidak bisa dipakai sebagai proxy Gemini serbaguna.

- Field `hubungan`, `acara`, `gender`, dan `modifier` dicocokkan dengan daftar yang diizinkan. `usia` harus 1 sampai 120, `budget` Rp1.000 sampai Rp1.000.000.000, dan `hobi` dibatasi 300 karakter tanpa karakter kontrol.
- Teks hobi dimasukkan ke prompt sebagai data, dengan instruksi agar perintah di dalamnya diabaikan.
- Request hanya diterima dari host yang sama, `localhost`, atau domain di `ALLOWED_ORIGINS`.
- Header di `vercel.json`: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, dan `Permissions-Policy`.
</details>

<details>
<summary><b>Ketahanan terhadap error</b></summary>

Gemini kadang membalas 503 (sibuk). Server menangani ini bertahap:

1. Status 500, 503, atau 504 dicoba ulang satu kali setelah jeda singkat.
2. Jika masih gagal, atau model utama membalas 404 atau 429, server beralih ke `GEMINI_FALLBACK_MODEL` (default `gemini-3.5-flash`).
3. Seluruh proses dibatasi 27 detik agar tidak melewati batas fungsi Vercel.
4. Jika semua model gagal, pengguna melihat pesan yang menjelaskan keadaannya (sibuk, terlalu banyak permintaan, atau terlalu lama), bukan error umum.

Format keluaran JSON dicoba dari konfigurasi paling lengkap ke paling sederhana, karena nama field-nya bisa berbeda antarversi API.
</details>

<details>
<summary><b>Kuota Pexels dan atribusi</b></summary>

Pexels membatasi 200 request per jam secara default, sementara satu pencarian meminta enam foto. Karena itu:

- Respons `/api/pexels` di-cache di CDN selama 1 hari (`s-maxage=86400`).
- Foto disimpan di riwayat dan koleksi, jadi membukanya lagi tidak memakai kuota.
- Layar sempit (di bawah 680 px) tidak menampilkan foto, sehingga tidak meminta foto sama sekali.

Pedoman Pexels mewajibkan atribusi. Karena itu setiap foto menampilkan nama fotografer, dan footer memuat tautan ke Pexels. Pertahankan keduanya kalau mengubah tampilan.
</details>

## Stack

| Lapisan | Teknologi |
|---|---|
| Frontend | HTML, CSS, dan JavaScript murni (satu file `index.html`) |
| Tipografi | Playfair Display dan DM Sans, dimuat dari Google Fonts |
| AI | Google Gemini (default `gemini-3.8-flash`) |
| Foto | Pexels API |
| Backend | Vercel Serverless Functions (`api/*.js`, ES modules) |
| PWA | Web App Manifest dan service worker (`sw.js`) |
| Hosting | Vercel |

## Struktur proyek

```
├── index.html            # seluruh UI dan logika sisi klien
├── api/
│   ├── gemini.js         # validasi input, susun prompt, panggil Gemini, retry dan fallback
│   └── pexels.js         # cari satu foto, kembalikan data fotografer, header cache
├── sw.js                 # service worker (cache tampilan, melewati /api/)
├── manifest.json         # metadata PWA
├── vercel.json           # header keamanan dan batas durasi fungsi
├── og-image.png          # gambar pratinjau saat tautan dibagikan
└── icon-192.png, icon-512.png, apple-touch-icon.png
```

## Pengembangan

Tidak ada dependensi, tidak ada `package.json`, dan tidak ada build step. Endpoint `api/` hanya berjalan di Vercel (atau lewat `vercel dev`), jadi untuk fitur lengkap proyek ini perlu di-deploy.

### Menjalankan sendiri

1. Fork repo ini dan impor ke [Vercel](https://vercel.com).
2. Isi environment variable di **Settings > Environment Variables**:

   | Variabel | Wajib | Keterangan |
   |---|:---:|---|
   | `GEMINI_API_KEY` | ya | Kunci dari Google AI Studio |
   | `PEXELS_API_KEY` | ya | Kunci dari Pexels API |
   | `GEMINI_MODEL` | tidak | Model utama. Default `gemini-3.8-flash` |
   | `GEMINI_FALLBACK_MODEL` | tidak | Model cadangan. Default `gemini-3.5-flash`. Isi `none` untuk mematikan |
   | `ALLOWED_ORIGINS` | tidak | Host tambahan yang boleh memanggil `/api/*`, pisahkan dengan koma. Perlu diisi kalau memakai domain sendiri |

3. Deploy. Setiap push ke `main` otomatis membuat deployment baru.

Untuk mencoba lokal dengan fungsi `api/`:

```bash
npm i -g vercel
vercel dev        # butuh env var di atas, bisa lewat file .env.local
```

> [!WARNING]
> Jangan pernah menaruh kunci API di repo atau di `index.html`. Semua panggilan ke Gemini dan Pexels harus lewat `api/`.

> [!NOTE]
> Mengubah file yang di-cache service worker? Naikkan `CACHE_NAME` di `sw.js` (sekarang `gifto-v2`) supaya pengguna lama mendapat versi baru.

### Batas penggunaan

Pembatasan jumlah request tidak ada di kode, jadi atur di dashboard Vercel: **Firewall > Rules > New Rule**, dengan kondisi `Request Path` sama dengan `/api/gemini`, aksi **Rate Limit** (disarankan sekitar 10 request per menit per IP). Pengecekan origin hanya menghalangi penyalahgunaan dari browser, bukan skrip, sehingga rate limit tetap penting untuk melindungi kuota atau tagihan API.

Pantau juga log fungsi di **Vercel > Logs**. Baris `gemini served by fallback model` menandakan model utama sedang sibuk dan model cadangan yang melayani.

## Kontribusi

Menemukan bug, atau punya ide kado yang lebih baik untuk daftar pilihan hubungan dan acara? [Buka issue](https://github.com/IchigoSky21/ai-gift-prediction/issues/new). Pull request juga diterima.

## Catatan

- Rekomendasi dan harga berasal dari model AI. Selalu periksa harga dan ketersediaan di marketplace sebelum membeli.
- Foto dari Pexels hanya ilustrasi dan belum tentu cocok dengan barang yang dijual.
- Tautan Tokopedia dan Shopee adalah hasil pencarian, bukan katalog atau checkout terintegrasi.
- Riwayat dan koleksi tersimpan di browser yang dipakai. Menghapus data situs atau berganti perangkat akan menghilangkannya.
- Cache PWA hanya untuk tampilan. Rekomendasi dan foto tetap butuh koneksi internet.
- Tarif Gemini 3.8 Flash saat ini adalah harga perkenalan sampai 31 Desember 2026, lalu naik mulai 1 Januari 2027. Cek halaman harga Google sebelum membuka akses luas.

## Lisensi

- **Kode**: [MIT](LICENSE) © 2026 IchigoSky21.
- **Foto** yang tampil di hasil berasal dari [Pexels](https://www.pexels.com) dan tunduk pada [lisensi Pexels](https://www.pexels.com/license/), bukan lisensi repo ini. Foto tidak disimpan di repo.
- **Font**: Playfair Display dan DM Sans dimuat dari Google Fonts di bawah SIL Open Font License 1.1.
- **Konten rekomendasi** dihasilkan oleh Google Gemini dan tunduk pada ketentuan layanan Google.
