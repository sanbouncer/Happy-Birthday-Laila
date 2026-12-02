# Kado Ulang Tahun Spesial (`kado-ultah-spesial`)

Website kado ulang tahun digital interaktif berbahasa Indonesia dengan nuansa hangat, romantis, dan penuh rasa sayang. Dibangun sepenuhnya menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript** tanpa framework tambahan sehingga sangat ringan dan mudah dibagikan.

## Struktur Fitur (6 Tahap Pengalaman)
1. **Tahap 01 — Pembukaan Misterius:** Layar pembuka bernuansa hangat dengan partikel cahaya emas, kotak kado 3D interaktif yang bisa dibuka, taburan konfeti, serta opsi musik latar.
2. **Tahap 02 — Perayaan Ulang Tahun:** Ucapan hangat personal, deretan doa baik, balon melayang, dan kue ulang tahun dengan lilin interaktif yang bisa ditiup satu per satu maupun sekaligus.
3. **Tahap 03 — Jejak Kenangan Kita:** Filter linimasa kenangan, kartu polaroid lengkap dengan *washi tape* dan catatan tulisan tangan, serta tampilan Lightbox layar penuh saat diklik.
4. **Tahap 04 — 8 Kejutan Kecil Interaktif:**
   - Hal Manis yang Perlu Kamu Tahu (generator pujian tulus)
   - Voucher Kado Misteri yang bisa diklaim
   - Tiga Catatan Rahasia (*flip cards*)
   - Kartu Gosok Emas (*scratch-to-reveal* berbasis HTML5 Canvas)
   - Kue Keberuntungan
   - Amplop Rahasia Segel Lilin
   - Tebak-Tebakan Spesial Hari Ini
   - Toples Harapan Baik
5. **Tahap 05 — Surat Pribadi Untukmu:** Amplop interaktif yang terbuka menjadi kertas surat bertekstur dengan efek mengetik paragraf demi paragraf.
6. **Tahap 06 — Penutup yang Hangat:** Tiket kenangan spesial bertuliskan nama penerima & pengirim, tombol peluncur kembang api, serta opsi mengulang dari awal.

---

## Cara Menjalankan di Komputer
1. Ekstrak file `kado-ultah-spesial.zip`.
2. Buka folder `kado-ultah-spesial` di **Visual Studio Code**, lalu klik kanan `index.html` → **Open with Live Server** (atau jalankan `python3 -m http.server 8080` di terminal lalu buka `http://localhost:8080`).

## Cara Mengubah Nama, Pesan & Foto (`js/config.js`)
Buka file `js/config.js` dan sesuaikan isi `window.BIRTHDAY_CONFIG`:
- **Nama & Tanggal:** Ubah `recipientName` (nama dia), `senderName` (namamu), `birthdayDate`, dan `turningAge` (isi angka usia jika ingin ditampilkan, atau biarkan `null` agar disembunyikan).
- **Foto Kenangan:** Masukkan foto `.jpg` / `.png` ke folder `assets/images/` dengan nama `memory-1.jpg` sampai `memory-6.jpg` (atau sesuaikan path `image` di `js/config.js`). Jika foto belum diisi, kartu ilustrasi estetik otomatis tampil menggantikannya.
- **Musik Latar:** Masukkan file `.mp3` favorit ke `assets/audio/birthday-melody.mp3`. Jika belum ada file MP3, pemutar otomatis memainkan alunan melodi kotak musik lembut bawaan.

## Cara Membagikan Secara Online (Gratis)
- **Netlify Drop:** Buka [app.netlify.com/drop](https://app.netlify.com/drop), lalu seret (*drag & drop*) folder `kado-ultah-spesial` ke halaman tersebut untuk langsung mendapatkan tautan publik yang bisa dikirim ke dia.
- **GitHub Pages:** Unggah isi folder `kado-ultah-spesial` ke repositori GitHub, lalu aktifkan Pages pada menu **Settings → Pages**.
