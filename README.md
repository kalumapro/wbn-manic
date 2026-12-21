# Panduan Online-kan Landing Page Webinar MAN IC (`titako.web.id/wbn-manic`)

Project ini sudah berisi:
- `wbn-manic/index.html` — Landing page utama (Meta Pixel `PageView` + `ViewContent` + `Lead`)
- `wbn-manic/thanks.html` — Halaman Thank You + Tiket `MANIC-XXXX` + WA Admin Lhia (Meta Pixel `PageView` + `CompleteRegistration` + `Contact`)
- `google-apps-script/Code.gs` — Penerima data form ke Google Sheets + link follow-up WA manual untuk Admin

---

## Langkah 1: Pasang Google Sheets (Penampung Leads)
1. Buka [Google Sheets](https://sheets.google.com) dan buat spreadsheet baru (misalnya beri nama `Leads Webinar MAN IC 2027`).
2. Klik menu **Extensions → Apps Script**.
3. Hapus kode default, lalu copy-paste seluruh isi file `google-apps-script/Code.gs`.
4. Klik **Save** (ikon disket).
5. Klik **Deploy → New deployment**:
   - **Select type:** `Web app`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
6. Klik **Deploy** → **Authorize access** (izinkan akses ke Google Sheets Anda).
7. Copy **Web app URL** yang muncul (berakhiran `/exec`).
8. Buka file `wbn-manic/index.html`, cari baris:
   ```js
   const GOOGLE_SCRIPT_URL = 'PASTE_URL_GOOGLE_APPS_SCRIPT_DI_SINI';
   ```
   Ganti dengan URL Web App tadi, lalu simpan.

---

## Langkah 2: Sambungkan Domain Sumopod ke Cloudflare
1. Login ke [Cloudflare Dashboard](https://dash.cloudflare.com) → klik **Add a site / Onboard a domain**.
2. Masukkan `titako.web.id` → pilih paket **Free**.
3. Cloudflare akan memberikan **2 Nameserver** (contoh: `ada.ns.cloudflare.com` & `bob.ns.cloudflare.com`).
4. Login ke **Client Area Sumopod** → masuk ke menu **Domains** → pilih `titako.web.id` → **Nameservers**.
5. Ganti ke **Use custom nameservers**, masukkan 2 nameserver dari Cloudflare tadi, lalu simpan.
   *(Propagasi DNS biasanya butuh 5–30 menit).*

---

## Langkah 3: Upload ke Cloudflare Pages (Gratis & Super Cepat)
1. Di Cloudflare Dashboard, buka menu **Workers & Pages** → **Create** → pilih tab **Pages** → **Drag and drop your files** (Direct Upload).
2. Beri nama project, misalnya `titako-web`.
3. Upload folder `titako-web` (yang berisi `index.html` dan folder `wbn-manic`).
4. Setelah selesai deploy, masuk ke tab **Custom domains** di project Pages tersebut → klik **Set up a custom domain** → masukkan `titako.web.id`.
5. Cloudflare akan otomatis membuatkan DNS record & SSL HTTPS.
6. Halaman Anda sekarang aktif di:
   **`https://titako.web.id/wbn-manic/`**

---

## Langkah 4: Cek & Test Sebelum Jalankan Meta Ads
1. Buka `https://titako.web.id/wbn-manic/` di browser (gunakan ekstensi **Meta Pixel Helper** di Chrome).
2. Pastikan muncul event **`PageView`** dan **`ViewContent`** pada Pixel ID `1171122021999037`.
3. Isi form dengan data test (Nama, No WA, Kelas 7/8/9) lalu klik daftar:
   - Event **`Lead`** harus terpicu saat submit.
   - Data harus langsung masuk ke Google Sheets pada tab `Leads_MANIC` lengkap dengan nomor tiket `MANIC-XXXX` dan tombol `Kirim WA Manual`.
4. Di halaman `thanks.html`:
   - Pastikan event **`CompleteRegistration`** terpicu.
   - Klik tombol **KONFIRMASI VIA WHATSAPP** → pastikan event **`Contact`** terpicu dan pesan WhatsApp ke **Admin Lhia (`+62 815-2853-3288`)** sudah terisi otomatis dengan Nama, No WA, dan No Tiket Anda.
