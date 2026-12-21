# Cireng Digoda – Aplikasi Belanja (PWA)

Repository khusus PWA pembungkus aplikasi Google Apps Script Aplikasi Belanja.

## File
- `index.html`: halaman PWA dan iframe aplikasi Apps Script.
- `manifest.webmanifest`: identitas dan pengaturan instalasi.
- `service-worker.js`: cache file tampilan PWA saja; tidak menyimpan transaksi.
- `icons/`: ikon sementara 192x192 dan 512x512.

## Aktifkan GitHub Pages
1. Buka repository `qienzen/cireng.belanja`.
2. Masuk ke **Settings → Pages**.
3. Pilih **Deploy from a branch**.
4. Branch `main`, folder `/ (root)`, lalu **Save**.
5. Tunggu alamat Pages diterbitkan.

## Catatan
- Internet tetap diperlukan untuk membaca/menyimpan data.
- Service worker tidak menyimpan respons Apps Script atau transaksi.
- Pastikan iframe Apps Script berhasil dibuka dari GitHub Pages.
- Aplikasi belanja belum memakai login. Orang yang memperoleh URL dan memenuhi pengaturan akses deployment berpotensi mengakses data. Tinjau akses sebelum membagikan alamat.
- Ikon CD pada paket ini hanya ikon sementara; ganti dengan logo resmi Cireng Digoda.
