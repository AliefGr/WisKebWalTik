# API LAWET untuk Frontend — Panduan Lengkap

> Ditulis dari kode backend aktual (`server/src`). Kalau ada yang tidak cocok dengan dokumen ini, **kode yang benar** — laporkan agar dokumen diperbarui.
> Terakhir diverifikasi: setelah fix signature DOKU (`signatureValid:true`).

## 0. Dasar-dasar (baca dulu, 2 menit)

**Base URL**

| Lingkungan | URL |
|---|---|
| Lokal | `http://localhost:5001/api` |
| Production | `https://lawet-backend-api-production.up.railway.app/api` |

Di FE: `import.meta.env.VITE_API_URL` (lihat `client/.env` dan `.env.production` — jangan hardcode).

**Format response (selalu seperti ini)**

Sukses:
```json
{ "success": true, "data": { "...": "..." } }
```

Gagal:
```json
{ "success": false, "message": "Penjelasan bahasa Indonesia" }
```

**Auth: kirim token di setiap request butuh-login**
```
Authorization: Bearer <token dari POST /auth/login>
```
Tanpa / salah token → `401`. Token didapat saat login/register (tersimpan di zustand `auth-storage`).

**Aturan emas:** validasi di FE (required, min length, dst) itu hanya untuk UX. Yang menentukan lolos/tidak adalah backend. Jangan percaya harga/stok dari FE — backend yang hitung ulang.

---

## 1. Auth

### POST /auth/register — daftar akun baru
```json
// Request
{ "name": "Budi Santoso", "email": "visitor@test.com", "password": "visitor123" }
// password min 8 karakter. Response 201:
{ "success": true, "data": { "id": "...", "name": "Budi Santoso", "email": "visitor@test.com" } }
```
Role otomatis `VISITOR`. Untuk jadi ADMIN/STAFF harus diubah manual di database (tidak ada endpoint-nya — sengaja).

### POST /auth/login — masuk
```json
// Request
{ "email": "visitor@test.com", "password": "visitor123" }
// Response 200:
{ "success": true, "message": "Login Berhasil",
  "data": { "id": "...", "name": "...", "email": "..." },
  "token": "eyJhbGciOi..." }
```
Simpan `token`. Salah email/password → `401`.

### GET /auth/me — cek token masih valid (butuh login)
Response: data user. Token mati → `401` → arahkan ke `/login`.

### Lainnya (OTP/Google): `POST /auth/send-otp`, `POST /auth/verify-otp`, `POST /auth/register-complete`, `POST /auth/google`. Lihat `LoginPage.tsx` untuk alurnya.

---

## 2. Destinasi & Tiket (publik, tanpa login bisa)

### GET /destinations — list semua destinasi
Response `200`: array `[{ id, name, description, category, location: {address, city, state}, facilities[], media: {url} }]`.
Kategori: `BEACH | NATURE | CULTURE | HISTORY | FAMILY | ADVENTURE`.
Belum ada search/pagination — filter di FE (lihat `useDestinationFilter`).

### GET /destinations/:id — detail 1 destinasi
ID salah → `404 { success:false, message:"Destination tidak ditemukan!" }`.

### Galeri foto (Paket A)
`destination.media` = **array** (min 1, max 10): `[{ url, imageId }]`.
Buat destinasi bisa kirim 1 object ATAU array — backend normalisasi ke array.
Kartu tampilkan `media[0]`; halaman detail tampilkan galeri + thumbnails.
Contoh buat:
```json
{ "name": "...", "media": [
  { "url": "https://.../1.jpg", "imageId": "img1" },
  { "url": "https://.../2.jpg", "imageId": "img2" }
]}
```

### GET /destinations/:destinationId/tickets — tiket suatu destinasi
```json
[{ "id": "...", "name": "Dewasa", "description": "...",
   "price": 10000, "quota": 500, "active": true, "destinationId": "...",
   "category": "ENTRY_ADULT", "purchasable": true }]
```
- `category`: `ENTRY_ADULT | ENTRY_CHILD | ENTRY_FOREIGN | ENTRY_FREE | PARKING_MOTOR | PARKING_CAR | OTHER` — kelompokkan di UI (Tiket Masuk vs Parkir). Detail taksonomi: `server/docs/KATALOG-TIKET.md`.
- Endpoint ini **hanya mengembalikan tiket `active:true`** dan sudah **di-group per `category`** (1 item per kategori). UI wajib mengikuti `category`, bukan `name`.
- `purchasable: false` = info tarif saja (parkir tahap ini) — jangan tampilkan stepper/beli.
- `ENTRY_FREE` = destinasi gratis (harga 0); tidak boleh aktif bersamaan dengan `ENTRY_ADULT` berbayar.
- `price: 0` = gratis → tombol bayar nonaktif + label "Masuk Gratis".
- `quota: null` = stok tak terbatas. `quota: 0` = habis (badge "Penuh", tombol mati).
- `active: false` = nonaktif (tidak dikirim endpoint ini; tetap ada untuk riwayat booking).

### Info operasional destinasi (di GET detail)
`openHours?` (teks) · `closedWeekdays?` ([0=Minggu..6]) · `closedDates?` · `validityDays?`.
FE: tampilkan info tutup + disable tanggal tutup di date picker (BE tetap menolak 400 bila lolos).

### GET /tickets/:id — detail 1 tiket
Catatan: path-nya `/api/tickets/:id` (bukan di bawah destinations). ID salah → `404`.

### POST /destinations/:destinationId/tickets — buat tiket (ADMIN saja)
Visitor → `403 { success:false, message:"Akses ditolak!" }`.

---

## 3. Booking (wajib login)

### POST /bookings — buat pesanan ⭐ paling penting
```json
// Request (visitors WAJIB min 1 + contact WAJIB — tanpa ini backend menolak!)
// quantity per varian max 100, max 10 varian, max 100 pengunjung.
{
  "visitDate": "2026-10-15",
  "items": [{ "ticketId": "<id tiket>", "quantity": 1 }],
  "visitors": [{ "fullName": "Budi Test", "identityNumber": "(opsional)", "phone": "(opsional)" }],
  "contact": { "fullName": "Budi Test", "email": "budi@x.com", "phone": "08123456789", "country": "ID" }
}
// country wajib selain "ID" bila keranjang ada tiket ENTRY_FOREIGN.
// address opsional (max 200, mis. hotel WNA) — boleh ditambah di contact.
// Response 201:
{ "success": true, "message": "Booking berhasil dibuat",
  "data": { "id": "<bookingId>", "bookingCode": "KBN-...", "status": "PENDING",
            "totalAmount": 10000, "items": [...], "bookingVisitors": [...] } }
```
**1 visitor = 1 e-ticket** (nama min 3 karakter). Quota tiket langsung berkurang saat booking dibuat.
Backend menormalkan jumlah visitor = total quantity tiket: bila hanya 1 nama dikirim, sisa tiket memakai nama tersebut.
Checkout FE kini cukup mengirim satu nama untuk semua tiket (input KTP/paspor tidak diminta).

Error umum:
| Pesan | Artinya | Aksi FE |
|---|---|---|
| `Tanggal kunjungan tidak boleh di masa lalu` (400) | date < hari ini | Validasi min=today di input date |
| `Ticket yang sama tidak boleh dikirim lebih dari satu kali` (400) | items berisi ticketId ganda | Gabungkan jadi 1 item dengan quantity dijumlah |
| `Salah satu ticket tidak ditemukan` (404) | ticketId salah (sering tertukar destinationId!) | Ambil ID dari `GET .../tickets`, bukan dari destination |
| `Quota ticket "..." tidak mencukupi` (400) | quantity > sisa | Batasi stepper di `maxQuota`, tampilkan "Habis" bila 0 |
| `Minimal 1 pengunjung` (400) | visitors kosong | Form visitors wajib diisi dulu sebelum submit |
| `"..." hanya informasi tarif` (400) | item parkir/info-only | Jangan kirim purchasable:false ke booking (tampilkan sebagai info) |
| `Isi negara asal...` (400) | keranjang ada tiket asing + country ID | Wajibkan pilih negara bila ada tiket Asing |
| `... tutup setiap hari ...` (400) | visitDate = hari tutup | Disable tanggal tutup di date picker (baca closedWeekdays/closedDates destinasi) |
| `Booking gratis tidak perlu pembayaran` (400) | POST /payments untuk total 0 | Pakai confirm-free, bukan payment |

### GET /bookings — pesanan milik saya
Response: array booking + `items[].ticket` + (segera) `bookingVisitors`. Tanpa pagination — cukup untuk sekarang.

### GET /bookings/:id — detail 1 pesanan milik saya
Milik orang lain / tidak ada → `404`. Token orang lain tidak bisa intip (dicek `userId`).

### POST /bookings/:id/cancel — batalkan (hanya PENDING!)
- Booking PENDING → `200 CANCELLED` + quota kembali. Klik 2x aman (tetap 200, quota balik 1x — idempotent).
- Booking CONFIRMED (sudah bayar) → `400 "Booking yang sudah dibayar tidak bisa dibatalkan sendiri!"`. Refund belum ada — jangan tawarkan tombol cancel untuk status ini.

---

## 4. Payment DOKU (wajib login, kecuali webhook)

### POST /payments — buat pembayaran ⭐
```json
// Request — bookingId di BODY (bukan di URL!)
{ "bookingId": "<id booking PENDING milik sendiri>" }
// Response 201 — DUA kemungkinan, dua-duanya normal:
{
  "success": true,
  "data": { "id": "...", "orderId": "ORD-...", "status": "PENDING",
            "amount": 10000, "expiredAt": "<+24 jam>", "snapToken": "..." },
  "doku": { "paymentUrl": "https://staging.doku.com/checkout-link-v2/...",
            "tokenId": "...", "expiredDate": "..." }
}
```
- **`doku.paymentUrl` ada** → DOKU sandbox merespons. Arahkan user ke URL itu (`window.location.href`), ia bayar di halaman DOKU.
- **`doku: null` + `warning`** → DOKU tidak merespons (fallback lokal). Payment tetap PENDING dan alur simulasi tetap jalan.
- Aturan: 1 booking = 1 payment. Booking orang lain → `403`. Booking sudah CONFIRMED → `400`. Bayar 2x → `409`. Expired otomatis 24 jam setelah dibuat.

### POST /payments/webhook — ⚠️ JANGAN dipanggil dari FE
Endpoint publik khusus server DOKU (ada verifikasi signature + `strict` di production). FE tidak pernah menyentuhnya. Disebut di sini agar tidak bingung saat baca kode.

### POST /payments/sweep-expired — ADMIN saja
Menyapu payment PENDING yang lewat 24 jam → EXPIRED + quota kembali. Bukan urusan FE visitor.

---

## 5. E-Ticket (campuran role)

### GET /etickets/my-tickets — tiket milik saya (login)
```json
[{ "id": "...", "ticketNumber": "ETW-...", "qrCode": "uuid-...",
   "status": "ACTIVE", "usedAt": null, "visitorName": "Budi Test",
   "category": "ENTRY_ADULT", "ticketName": "Dewasa", "pricePaid": 10000,
   "booking": { "bookingCode": "KBN-...", "visitDate": "..." } }]
```
- Tampilkan badge kategori + harga bayar per tiket (bekal petugas loket bedakan lokal/asing).
- Tiket lahir otomatis setelah pembayaran sukses (via webhook). Tidak ada tombol "buat tiket" untuk visitor.
- Render QR dari field `qrCode` (pakai `qrcode.react`). Status: `ACTIVE` (belum dipakai) → `USED` (sudah scan).
- Kosong `[]` padahal habis bayar? Berarti webhook belum masuk — tunggu 10–60 detik lalu refresh (jangan tembak webhook dari FE!).

### POST /etickets/generate/:bookingId — cetak ulang (login, pemilik saja)
Normalnya tidak dipakai FE (tiket auto-terbit). Sudah terbit → `409`. Booking belum bayar → `400`.

### GET /etickets/:ticketNumber — detail tiket (STAFF/ADMIN saja)
Visitor → `403`. Untuk halaman scan staff.

### POST /etickets/checkin — scan tiket (STAFF/ADMIN saja) ⭐
```json
// Request
{ "ticketNumber": "ETW-..." }
// Sukses 200: { "success": true, "message": "Check-in berhasil", "data": { "status": "USED", "usedAt": "..." } }
```
- Scan kedua tiket sama → `400 "Tiket sudah digunakan sebelumnya"` (atomik, aman walau 2 staff scan bareng).
- Booking belum bayar → `400`. Visitor → `403`.

---

## 6. Alur end-to-end untuk FE (diagram)

```
Katalog (publik)
  GET /destinations → GET /destinations/:id/tickets
  (tombol beli hanya jika active && quota != 0)
        ↓
Checkout (login) — 1 ticketId + qty + visitDate + visitors[]
  POST /bookings → PENDING (simpan bookingId)
        ↓
Bayar (login)
  POST /payments {bookingId} → doku.paymentUrl
  → redirect browser ke paymentUrl → user bayar di DOKU
        ↓ (otomatis, tanpa FE: webhook → PAID → CONFIRMED → tiket terbit)
Tiket saya (login)
  GET /etickets/my-tickets → tampilkan QR per visitor
        ↓ (di pintu masuk)
Staff scan (STAFF)
  POST /etickets/checkin {ticketNumber} → USED
```

Jalur gagal: PENDING → cancel (visitor, sebelum bayar) / EXPIRED otomatis 24 jam → quota kembali sendiri.

## 7. Daftar status (jangan bikin sendiri di FE)

- Booking: `PENDING → CONFIRMED | CANCELLED | EXPIRED` (`COMPLETED` untuk nanti)
- Payment: `PENDING → PAID | FAILED | EXPIRED | CANCELLED` (PAID terminal — tidak bisa berubah lagi)
- E-Ticket: `ACTIVE → USED | EXPIRED | CANCELLED`

## 8. Contoh error global

- `400` = request salah (baca `message`, tampilkan ke user apa adanya — sudah Bahasa Indonesia)
- `401` = token hilang/mati → lempar ke `/login`
- `403` = bukan hakmu (visitor buka endpoint admin/staff, atau booking orang lain)
- `404` = ID tidak ada (sering: tertukar destinationId vs ticketId vs bookingId!)
- `409` = bentrok (sudah punya payment / tiket sudah dicetak)
- `429` = kena rate limit (kirim terlalu cepat) → tampilkan "Coba lagi sebentar" + **jangan auto-retry membabi-buta** (tunggu sesuai header `RateLimit-Reset`, lalu coba 1x). Login dibatasi 20x/15 mnt — brute-force dari FE tidak akan lolos, jadi jangan bikin tombol "coba lagi" yang spam request.
- `500` = masalah server → tampilkan pesan umum + coba lagi, jangan tampilkan stack trace

Catatan keamanan untuk FE: jangan `console.log` token, jangan simpan token selain di auth store, dan logout harus membersihkan cache query (lihat `server/docs/SECURITY.md` bila ingin tahu lapisan di sisi server).

---

## 9. Cek cepat untuk developer FE baru (5 menit)

1. `GET /health` (tanpa `/api`) → `{"status":"ok"}` = server hidup.
2. Login visitor di Postman → copy token.
3. Booking → payment → webhook simulasi → my-tickets (lihat `LAWET-P1-Test.postman_collection.json` di folder ini — import ke Postman untuk coba langsung).
4. Di kode: `client/src/api/*.ts` (endpoint), `client/src/hooks/*` (react-query), `client/src/types/*` (bentuk data). Pola baru wajib ikut pola ini.
