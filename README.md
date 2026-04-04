# 📚 SiraPedia - Ensiklopedia Sahabat Nabi ﷺ

SiraPedia adalah platform ensiklopedia statis yang didedikasikan untuk mendokumentasikan biografi, kisah kepahlawanan, dan keutamaan para Sahabat Nabi ﷺ. Proyek ini dikembangkan dan dikelola secara mandiri menggunakan **Astro**.

Seluruh konten di dalam SiraPedia disusun secara ketat berdasarkan riwayat-riwayat yang shahih dari literatur klasik yang diakui, dengan memegang teguh prinsip **Manhaj Salafus Shalih**, serta bersih dari riwayat lemah (*dha'if*), palsu (*maudhu'*), maupun kisah-kisah fiktif.

## ✨ Fitur Utama

- ✅ **Kecepatan Maksimal:** Menggunakan Static Site Generation (SSG) dari Astro untuk performa 100/100 Lighthouse.
- ✅ **Manajemen Konten Mandiri:** Biografi sahabat dirender langsung dari file Markdown (`.md`) menggunakan Astro Content Collections.
- ✅ **SEO-Friendly:** Struktur meta, URL kanonikal, dan Open Graph yang dioptimalkan.
- ✅ **Desain Minimalis:** Fokus penuh pada keterbacaan teks dan penyampaian ilmu sejarah.

## 🚀 Tech Stack & Konfigurasi

- **Framework:** Astro (berbasis Blog Starter Kit)
- **Deployment:** Platform Serverless / Static Hosting (Vercel)
- **Struktur Data:** File Markdown lokal yang berada di `src/content/blog/`

## 💻 CLI Commands (Personal Reference)

Perintah dasar untuk *maintenance* lokal:

| Command           | Action                                                |
| :---------------- | :---------------------------------------------------- |
| `npm install`     | Instalasi seluruh *dependencies* proyek.              |
| `npm run dev`     | Menjalankan *local server* di `localhost:4321`.       |
| `npm run build`   | Melakukan *build* file statis ke direktori `./dist/`. |
| `npm run preview` | Melihat *preview* hasil *build* sebelum di-deploy.    |

---
*SiraPedia - Membumikan kembali sejarah emas generasi terbaik umat.*
