# Docs untuk Tim FE — LAWET

Seolah kerja satu tim: semua yang FE butuhkan dari backend ada di folder ini.

| File | Isi | Cara pakai |
|---|---|---|
| `API-UNTUK-FE.md` | Dokumentasi API backend lengkap (endpoint, body, response, error, diagram alur) | Baca dari atas (Dasar-dasar) sampai diagram end-to-end |
| `LAWET-P1-Test.postman_collection.json` | Collection Postman siap import (auth → booking → payment → webhook → tiket → checkin) | Postman → Import → pilih file ini → isi `base_url` + token |

Aturan main:
- Base URL via env (`VITE_API_URL`), jangan hardcode. Lokal = `http://localhost:5001/api`, production = URL Railway (lihat `../.env.example`).
- Kalau response tidak cocok dengan `API-UNTUK-FE.md`, **kode backend yang benar** — laporkan agar dokumen diperbarui (jangan akali di FE).
- File `.env` asli tidak ikut repo (lihat `../.gitignore`). Contoh aman: `../.env.example`.
