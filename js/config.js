/**
 * ============================================================================
 * KADO ULANG TAHUN SPESIAL — FILE PENGATURAN UTAMA
 * ============================================================================
 * Ubah nama, tanggal, foto kenangan, kejutan, isi surat, warna tema, dan
 * pengaturan musik langsung di sini tanpa perlu mengubah kode logika utama.
 */

window.BIRTHDAY_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. DATA PENERIMA & PENGIRIM
  // --------------------------------------------------------------------------
  recipientName: "Laila",          // Ganti dengan nama dia, misal: "Nadia"
  recipientNickname: "Paww",
  senderName: "Bill",                // Ganti dengan namamu
  birthdayDate: "4 Desember 2026",  // Tanggal ulang tahun yang ditampilkan
  turningAge: 23,                 // Isi angka usia (misal: 22), atau null jika ingin disembunyikan

  // --------------------------------------------------------------------------
  // 2. TEMA WARNA & TIPOGRAFI
  // --------------------------------------------------------------------------
  theme: {
    // Palet hangat & romantis: Alabaster Hangat, Merah Marun Lembut, Emas Champagne
    bgPrimary: "#FAF6F0",
    bgSecondary: "#F2EAE0",
    bgDark: "#1C1618",
    textPrimary: "#231B1E",
    textMuted: "#6B5B61",
    accentPrimary: "#8E2942",     // Velvet Rose / Marun Romantis
    accentSecondary: "#C89B54",   // Champagne Gold
    accentSoft: "#E8D5C8",        // Blush Parchment
    cardSurface: "#FFFDF9"
  },

  typography: {
    // Pilihan preset: "editorial-serif" | "modern-chic" | "romantic-classic"
    preset: "editorial-serif"
  },

  // --------------------------------------------------------------------------
  // 3. TAHAP 01 — PEMBUKAAN MISTERIUS
  // --------------------------------------------------------------------------
  opening: {
    eyebrow: "SEBUAH KENANGAN KECIL UNTUKMU",
    headline: "Ada Sesuatu yang Spesial Menunggumu",
    subtext: "Dibungkus pelan-pelan dengan penuh rasa sayang, khusus dibuat untuk merayakan hari lahirmu.",
    buttonLabel: "BUKA KADOMU",
    soundPrompt: "Putar alunan musik lembut biar makin terasa hangat"
  },

  // --------------------------------------------------------------------------
  // 4. TAHAP 02 — PERAYAAN ULANG TAHUN
  // --------------------------------------------------------------------------
  hero: {
    editionTag: "EDISI SPESIAL • HARI BAHAGIAMU",
    greetingPrefix: "Selamat Ulang Tahun,",
    subtitle: "Hari ini semesta ikut merayakan hangatnya senyummu, tulusnya hatimu, dan setiap kebahagiaan kecil yang selalu kamu bawa ke dalam hidupku.",
    cakeInstruction: "Pejamkan mata sebentar, buat harapan terbaikmu, lalu tiup lilinnya ya.",
    blowButtonLabel: "Tiup Lilinnya",
    relightButtonLabel: "Nyalakan Lilin Lagi",
    wishUnlockedMessage: "Harapanmu sudah terkirim ke langit. Semoga semua doa baikmu pelan-pelan menemukan jalannya tahun ini.",
    floatingWishes: [
      "Tawa yang Nggak Pernah Habis",
      "Langkah yang Selalu Dimudahkan",
      "Pagi yang Hangat",
      "Hati yang Selalu Tenang",
      "Bahagia Tanpa Alasan",
      "Mimpi yang Satu per Satu Terwujud"
    ]
  },

  // --------------------------------------------------------------------------
  // 5. TAHAP 03 — ALBUM KENANGAN & LINIMASA
  // --------------------------------------------------------------------------
  // Catatan: Kalau file foto belum diisi, kartu ilustrasi estetik lengkap
  // dengan tanggal & cerita kenangan akan otomatis ditampilkan.
  memories: [
    {
      id: "mem-1",
      date: "Awal Cerita",
      location: "Kopi Sore Itu",
      title: "Obrolan Pertama yang Nggak Terasa Lama",
      caption: "Kita ngobrol ngalor-ngidul tanpa sadar waktu sudah sore, dan dari situ aku tahu kamu orang yang beda.",
      handwrittenNote: "Masih jadi salah satu sore favoritku.",
      sticker: "✦",
      image: "assets/images/memory-1.jpg",
      aspect: "portrait"
    },
    {
      id: "mem-2",
      date: "Jalan Dadakan",
      location: "Senja di Pinggir Kota",
      title: "Langit Jingga & Lagu Favorit",
      caption: "Nggak ada rencana matang, cuma muter-muter sambil ketawa sampai lupa capeknya hari itu.",
      handwrittenNote: "Sederhana, tapi rasanya penuh.",
      sticker: "☀",
      image: "assets/images/memory-2.jpg",
      aspect: "landscape"
    },
    {
      id: "mem-3",
      date: "Malam Hujan",
      location: "Tempat Favorit Kita",
      title: "Cerita Panjang di Bawah Rintik Hujan",
      caption: "Ditemani minuman hangat sambil tukar cerita tentang mimpi-mimpi yang pengen kita kejar bareng.",
      handwrittenNote: "Semoga semua pelan-pelan tercapai ya.",
      sticker: "❄",
      image: "assets/images/memory-3.jpg",
      aspect: "square"
    },
    {
      id: "mem-4",
      date: "Akhir Pekan",
      location: "Jajan & Jalan Santai",
      title: "Hal-Hal Kecil yang Bikin Kamu Senyum",
      caption: "Aku selalu suka lihat ekspresi matamu tiap kali nemu makanan enak atau hal lucu di jalan.",
      handwrittenNote: "Jangan pernah kehilangan sisi manis ini.",
      sticker: "✿",
      image: "assets/images/memory-4.jpg",
      aspect: "portrait"
    },
    {
      id: "mem-5",
      date: "Hari Tenang",
      location: "Sudut yang Teduh",
      title: "Waktu Berjalan Lebih Pelan",
      caption: "Nggak perlu banyak kata, duduk di sebelahmu saja sudah cukup bikin hari yang berat terasa ringan.",
      handwrittenNote: "Terima kasih sudah jadi rumah yang nyaman.",
      sticker: "❦",
      image: "assets/images/memory-5.jpg",
      aspect: "landscape"
    },
    {
      id: "mem-6",
      date: "Hari Ini • 2026",
      location: "Di Sini, Untukmu",
      title: "Babak Baru yang Lebih Indah",
      caption: "Semua kenangan di belakang kita cuma pembuka dari banyak hal indah yang menunggu di usiamu yang baru.",
      handwrittenNote: "Selamat ulang tahun, kesayanganku!",
      sticker: "★",
      image: "assets/images/memory-6.jpg",
      aspect: "square"
    }
  ],

  // --------------------------------------------------------------------------
  // 6. TAHAP 04 — KOLEKSI KEJUTAN INTERAKTIF (8 MODUL)
  // --------------------------------------------------------------------------
  surprises: {
    // 6.1 Generator Pujian Tulus
    compliments: [
      "Kamu punya cara yang hangat buat bikin orang di sekitarmu merasa benar-benar dihargai.",
      "Senyummu itu punya kekuatan ajaib buat mengubah hari yang biasa saja jadi terasa istimewa.",
      "Aku selalu kagum sama caramu tetap lembut dan sabar, bahkan di hari-hari yang melelahkan.",
      "Tawamu adalah salah satu suara paling menenangkan yang pernah aku kenal.",
      "Kamu selalu memperhatikan detail-detail kecil yang sering dilewatkan orang lain.",
      "Di mataku, kamu selalu cukup, selalu berharga, dan selalu pantas mendapatkan hal-hal terbaik."
    ],

    // 6.2 Kotak Voucher Kado Misteri
    mysteryGifts: [
      {
        title: "Voucher Makan Malam Spesial",
        description: "Satu kali makan malam di tempat favoritmu—bebas pilih menu apa saja tanpa perlu lihat harga.",
        code: "DINNER-SAYANG-2026"
      },
      {
        title: "Kencan Dadakan Akhir Pekan",
        description: "Siapkan dirimu saja. Tujuan, rute, kopi favorit, dan playlist sepanjang jalan sudah aku siapkan.",
        code: "WEEKEND-KITA-01"
      },
      {
        title: "Traktiran Kopi & Dessert Favorit",
        description: "Berlaku kapan pun kamu lagi capek atau pengen sesuatu yang manis biar mood kamu balik lagi.",
        code: "MANIS-UNTUKMU"
      },
      {
        title: "Satu Permintaan Bebas",
        description: "Gunakan kartu ini untuk minta ditemani melakukan apa pun yang lagi pengen banget kamu lakuin.",
        code: "WISH-PASS-VIP"
      }
    ],

    // 6.3 Tiga Kartu Pesan Tersembunyi (Flip Cards)
    hiddenCards: [
      {
        frontLabel: "I",
        frontTitle: "Yang Paling Aku Kagumi",
        backMessage: "Ketulusan hatimu. Kamu nggak pernah pura-pura jadi orang lain, dan justru apa adanya kamu itu yang bikin aku jatuh hati berkali-kali."
      },
      {
        frontLabel: "II",
        frontTitle: "Detail Kecil Favoritku",
        backMessage: "Cara matamu berbinar setiap kali cerita tentang hal yang kamu suka, atau saat kamu ketawa lepas tanpa beban."
      },
      {
        frontLabel: "III",
        frontTitle: "Doaku di Usiamu Ini",
        backMessage: "Semoga tahun ini kamu selalu dikelilingi hal-hal baik, langkahmu dimudahkan, dan kamu selalu ingat betapa berartinya kamu buatku."
      }
    ],

    // 6.4 Kartu Gosok Emas (Scratch-to-Reveal)
    scratchCard: {
      prompt: "Gosok lapisan emas di bawah ini pakai kursor atau jarimu ya",
      badge: "TIKET EMAS TERBUKA",
      revealTitle: "Satu Hari Penuh Tentang Kamu",
      revealDetail: "Berlaku kapan saja di tahun 2026: makan enak, jalan santai, foto-foto, dan semua hal favoritmu seharian penuh."
    },

    // 6.5 Kue Keberuntungan (Fortune Cookie)
    fortunes: [
      "Sebuah harapan yang diam-diam kamu simpan sejak lama akan segera menemukan jalan terindahnya tahun ini.",
      "Perjalanan singkat dalam waktu dekat akan berubah jadi salah satu kenangan paling manis buatmu.",
      "Kabar baik sedang berjalan pelan menuju harimu—siap-siap tersenyum lebar ya.",
      "Semua kebaikan dan ketulusan yang kamu beri selama ini akan kembali padamu berlipat ganda.",
      "Langkah berani yang lagi kamu pikirkan sekarang bakal membawamu ke fase hidup yang jauh lebih bahagia."
    ],

    // 6.6 Amplop Rahasia Segel Lilin
    secretEnvelope: {
      sealLabel: "BUKA RAHASIA",
      title: "P.S. Hanya Antara Aku & Kamu",
      message: "Sejauh apa pun kesibukan kita nanti, ingat ya: di sini selalu ada aku yang paling bangga lihat kamu tumbuh dan paling semangat merayakan setiap pencapaianmu."
    },

    // 6.7 Kuis Mini Ulang Tahun
    quiz: [
      {
        question: "Apa tema resmi untuk usiamu yang baru tahun ini?",
        options: [
          "Lebih banyak bahagia, pagi yang tenang & cerita seru bareng aku",
          "Begadang mikirin hal yang belum tentu kejadian",
          "Lupa makan kue ulang tahun sendiri"
        ],
        correctIndex: 0,
        feedback: "Betul banget! Tahun ini wajib penuh bahagia dan cerita hangat."
      },
      {
        question: "Berapa banyak doa dan permintaan yang boleh kamu ajukan hari ini?",
        options: [
          "Cuma satu, itu pun harus singkat",
          "Tak terbatas—semua doa baikmu diaminkan hari ini",
          "Harus isi formulir dulu"
        ],
        correctIndex: 1,
        feedback: "Tepat! Khusus hari ulang tahunmu, semua harapan baik berlaku tanpa batas."
      },
      {
        question: "Apa yang terjadi setelah kamu meniup lilin di halaman ini?",
        options: [
          "Semesta langsung menjadwalkan keberuntungan dan hal-hal manis buatmu",
          "Nggak terjadi apa-apa",
          "Harus cuci piring"
        ],
        correctIndex: 0,
        feedback: "100% akurat. Semoga segala kebaikan selalu menyertaimu ya!"
      }
    ],

    // 6.8 Toples Harapan Baik (Good Wishes Jar)
    goodWishes: [
      "Semoga kopimu selalu pas hangatnya, hatimu selalu lapang, dan harimu selalu ringan.",
      "Semoga setiap hal yang kamu usahakan tahun ini berbuah manis melebihi yang kamu bayangkan.",
      "Semoga kamu selalu dipertemukan dengan orang-orang tulus yang menyayangimu sepenuh hati.",
      "Semoga langkah kakimu selalu dijaga, dan setiap lelahmu diganti dengan rasa syukur yang dalam.",
      "Semoga setiap pagi kamu bangun dengan perasaan bangga pada dirimu sendiri."
    ]
  },

  // --------------------------------------------------------------------------
  // 7. TAHAP 05 — SURAT PRIBADI UNTUKMU
  // --------------------------------------------------------------------------
  letter: {
    envelopeTag: "KHUSUS UNTUK DIBACA HATIMU",
    envelopeTitle: "Sepucuk Surat Kecil Untukmu",
    salutation: "Untuk kamu yang paling aku sayang,",
    paragraphs: [
      "Selamat ulang tahun ya. Membuat halaman kecil ini untukmu adalah salah satu hal paling menyenangkan yang aku kerjakan, karena seseorang setulus dan seistimewa kamu layak dirayakan dengan cara yang hangat dan personal.",
      "Kalau mengingat lagi momen-momen yang sudah kita lewati, hal yang paling aku syukuri bukan cuma momen besarnya, tapi justru hal-hal sederhana di dalamnya. Cara kamu bercerita, cara kamu peduli, dan kehadiranmu yang selalu bikin hari biasa terasa jauh lebih berarti.",
      "Di usiamu yang baru ini, doaku sederhana: semoga kamu selalu memberi ruang untuk dirimu sendiri berbahagia, beristirahat saat lelah, dan terus melangkah mengejar hal-hal yang bikin matamu berbinar. Jangan pernah ragu bahwa kamu sangat disayangi dan dihargai.",
      "Terima kasih sudah hadir dan jadi bagian terindah dalam hariku. Selamat bertambah usia, semoga tahun ini membawa lebih banyak tawa, ketenangan, dan cinta untukmu."
    ],
    signOff: "Dengan penuh rasa sayang,",
    signature: "Bill"
  },

  // --------------------------------------------------------------------------
  // 8. TAHAP 06 — PERAYAAN PENUTUP
  // --------------------------------------------------------------------------
  finale: {
    eyebrow: "PENUTUP YANG HANGAT",
    headline: "Untuk Tahun Terbaikmu yang Baru Dimulai",
    message: "Simpan halaman kecil ini ya. Kapan pun kamu butuh pengingat betapa berharganya dirimu dan betapa besar rasa sayangku padamu, buka lagi kenangan ini.",
    keepsakeStamp: "EDISI KENANGAN ULANG TAHUN • 2026"
  },

  // --------------------------------------------------------------------------
  // 9. SISTEM AUDIO & MUSIK LATAR
  // --------------------------------------------------------------------------
  audio: {
    enabled: true,
    // Taruh file MP3/OGG favoritmu di folder assets/audio/ lalu sesuaikan namanya di bawah.
    // Jika belum ada file MP3, pemutar otomatis memainkan melodi kotak musik lembut bawaan.
    trackSrc: "assets/audio/birthday-melody.mp3",
    trackTitle: "Melodi Kotak Musik",
    trackArtist: "Edisi Kado Ulang Tahun",
    defaultVolume: 0.45,
    enableUiSoundEffects: true
  }
};
