# TypingIn - Ekstensi Chrome Voice AI Typing

> **Mengetik dengan suara dan AI refinement untuk Content Creator.**

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue?logo=google-chrome&logoColor=white)](https://developer.chrome.com/docs/extensions/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-green)](https://developer.chrome.com/docs/extensions/mv3/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

**[English](README.md)** | **Bahasa Indonesia**

---

## Daftar Isi

- [Ikhtisar](#ikhtisar)
- [Fitur](#fitur)
- [Screenshot](#screenshot)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Cara Pakai](#cara-pakai)
- [Shortcut Keyboard](#shortcut-keyboard)
- [Perintah Suara Cerdas](#perintah-suara-cerdas)
- [Mode Navigasi (Jarvis)](#mode-navigasi-jarvis)
- [Tech Stack](#tech-stack)
- [Struktur Proyek](#struktur-proyek)
- [Roadmap](#roadmap)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)
- [Kontak](#kontak)

---

## Ikhtisar

**TypingIn** adalah ekstensi Chrome yang menggabungkan transkripsi suara real-time dengan text refinement menggunakan Google Gemini AI. Dibuat untuk content creator, penulis, dan profesional yang ingin mengetik lebih cepat dan cerdas menggunakan suara.

Berbicara secara natural, dan biarkan AI memoles teks Anda menjadi output berkualitas profesional — tanpa harus meninggalkan browser.

---

## Fitur

| Fitur | Deskripsi |
|-------|-----------|
| **Voice Typing Real-Time** | Transkripsi suara ke teks menggunakan Web Speech API |
| **AI Text Refinement** | Otomatis memoles teks dengan Google Gemini AI |
| **Perintah Suara Cerdas** | Perintah suara untuk PRD, Email, Terjemahan, dan lainnya |
| **Mode Navigasi** | Navigasi website dengan suara (gaya Jarvis) |
| **Widget Floating** | UI glassmorphism yang bisa di-drag, tidak mengganggu |
| **Dukungan Bilingual** | Berfungsi dalam Bahasa Indonesia dan Inggris |
| **Keamanan** | API key disimpan lokal melalui Chrome Sync Storage |
| **Shadow DOM** | UI terisolasi, tidak konflik dengan style halaman |

---

## Screenshot

![TypingIn Widget](reference.png)

---

## Instalasi

### Dari Source (Developer Mode)

1. **Clone repository**

   ```bash
   git clone https://github.com/malvinjauhari/TypingIn.git
   cd TypingIn
   ```

2. **Buka halaman Chrome Extensions**

   Akses `chrome://extensions/` di browser Anda.

3. **Aktifkan Developer Mode**

   Toggle switch **Developer mode** di pojok kanan atas.

4. **Load Unpacked**

   Klik **Load unpacked** dan pilih direktori proyek.

5. **Pin Extension**

   Klik ikon puzzle di toolbar Chrome dan pin **TypingIn**.

---

## Konfigurasi

### Dapatkan API Key Gemini Gratis

1. Buka [Google AI Studio](https://aistudio.google.com/)
2. Login dengan akun Google Anda
3. Klik **Create API Key**
4. Copy API key yang dihasilkan

### Atur di Extension

1. Klik ikon **TypingIn** di toolbar Chrome
2. Paste API Key di kolom input
3. Klik **Save Configuration**

API key Anda disimpan secara lokal dan tidak pernah dikirim ke pihak ketiga.

---

## Cara Pakai

### Voice Typing

1. Klik kolom input teks di halaman web manapun
2. Tekan `Shift + A` untuk mulai mengetik dengan suara
3. Berbicara secara natural — teks muncul real-time
4. Tekan `Shift + Z` untuk berhenti

### AI Text Refinement (Perintah Suara)

1. Ketik atau dictation teks Anda terlebih dahulu
2. Tekan `Shift + Q` untuk mengaktifkan Perintah Suara
3. Ucapkan perintah Anda (contoh: "Formalkan teks ini")
4. AI memproses dan mengganti teks Anda

### Toggle Widget

- Tekan `Ctrl + Shift + K` untuk show/hide widget floating

---

## Shortcut Keyboard

| Shortcut | Aksi |
|----------|------|
| `Ctrl + Shift + K` | Toggle visibilitas widget |
| `Shift + A` | Mulai / Hentikan voice typing |
| `Shift + Z` | Hentikan voice typing |
| `Shift + Q` | Aktifkan Smart Voice Command |
| `Shift + X` | Aktifkan Mode Navigasi (Jarvis) |
| `Escape` | Hentikan semua aktivitas suara |

---

## Perintah Suara Cerdas

Mode Voice Command (`Shift + Q`) mendukung deteksi intent cerdas. Berbicara secara natural dan ekstensi akan secara otomatis mengarahkan permintaan Anda ke template AI yang sesuai.

| Ucapan Suara | Aksi |
|--------------|------|
| `"Buat PRD..."` | Generate dokumen PRD lengkap |
| `"Buat email..."` | Draft email profesional |
| `"Terjemahkan..."` | Terjemahkan antara ID ↔ EN |
| `"Ringkas..."` | Ringkas menjadi 3-5 kalimat utama |
| `"Formalkan..."` | Ubah menjadi bahasa formal |
| `"Jelaskan kode..."` | Jelaskan kode untuk pemula |
| `"Optimasi prompt..."` | Buat system prompt profesional |
| Instruksi custom | Instruksi bebas apapun |

---

## Mode Navigasi (Jarvis)

Tekan `Shift + X` untuk mengaktifkan navigasi terkontrol suara. Ucapkan perintah seperti:

- `"Buka Instagram"` — Membuka Instagram
- `"Buka YouTube"` — Membuka YouTube
- `"Buka Google"` — Membuka Google
- `"Open ChatGPT"` — Membuka ChatGPT

Situs yang didukung meliputi Instagram, TikTok, YouTube, Google, ChatGPT, Gemini, WhatsApp, GitHub, Facebook, Twitter/X, Netflix, LinkedIn, Shopee, Tokopedia, dan lainnya. Istilah yang tidak dikenal akan otomatis melakukan pencarian Google.

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Platform | Chrome Extension (Manifest V3) |
| UI | HTML5, CSS3, Shadow DOM |
| Suara | Web Speech API (webkitSpeechRecognition) |
| AI | Google Gemini API (gemini-2.5-flash) |
| Storage | Chrome Sync Storage API |
| Arsitektur | Content Script + Service Worker |

---

## Struktur Proyek

```
TypingIn/
├── manifest.json       # Manifest ekstensi (MV3)
├── background.js       # Service worker — panggilan Gemini API
├── content.js          # Content script — UI, logika suara, perintah
├── popup.html          # Halaman pengaturan popup extension
├── popup.js            # Logika popup (manajemen API key)
├── styles.css          # Style global
├── reference.png       # Screenshot
├── icons/              # Ikon ekstensi (SVG + PNG)
│   ├── icon.svg
│   ├── icon.png
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── READMEid.md         # Dokumentasi Bahasa Indonesia
```

---

## Roadmap

- [ ] Multi-bahasa voice recognition (EN, ID, JA, ZH)
- [ ] Template prompt custom
- [ ] History & undo untuk AI refinement
- [ ] Mode offline dengan speech engine lokal
- [ ] Fitur kolaborasi tim/workspace
- [ ] Dipublikasikan di Chrome Web Store

---

## Kontribusi

Kontribusi sangat diterima. Silakan ikuti langkah-langkah berikut:

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/fitur-menarik`)
3. Commit perubahan Anda (`git commit -m 'Tambah fitur menarik'`)
4. Push ke branch (`git push origin feature/fitur-menarik`)
5. Buka Pull Request

---

## Lisensi

Proyek ini dilisensikan di bawah MIT License. Lihat [LICENSE](LICENSE) untuk detail.

---

## Kontak

**Malvin Jauhari** — [GitHub](https://github.com/malvinjauhari)

Project Link: [https://github.com/malvinjauhari/TypingIn](https://github.com/malvinjauhari/TypingIn)
