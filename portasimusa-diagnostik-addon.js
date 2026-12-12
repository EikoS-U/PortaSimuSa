/**
 * PortaSimuSa — Add-On Instrumen Diagnostik Two-Tier Multiple-Choice (38 Modul, 228 Butir)
 * Acuan: Instrumen Diagnostik Two-Tier Multiple-Choice 38 Modul Fisika dan Biologi (Jenjang SMP & SMA/PT)
 * Pembaruan Fitur:
 *  1. Pewaktu Hitung Mundur 3 Menit (03:00) untuk rangkaian lengkap Paket 1 – Paket 3 (tanpa pilihan paket).
 *  2. Laporan Diagnostik Lengkap (4 pola konsepsi, perbandingan Pre-Test vs Post-Test, & riwayat sesi)
 *     dengan fasilitas unduh langsung ke file .PDF (jsPDF) serta ekspor .CSV.
 *  3. Tombol "Tes Diagnostik" terpasang rapi di bilah menu utama tepat di samping tombol
 *     "Contoh Lembar Kerja" (tanpa tombol mengambang di pojok layar).
 *
 * Cara pasang di index.html PortaSimuSa:
 * Tambahkan <script src="portasimusa-diagnostik-addon.js"></script> tepat sebelum </body>.
 */
(() => {
  "use strict";

  if (window.__PORTASIMUSA_DIAGNOSTIK_V3_LOADED__) return;
  window.__PORTASIMUSA_DIAGNOSTIK_V3_LOADED__ = true;

  const STORAGE_KEY = "portasimusa_diagnostik_two_tier_v3";
  const PROFILE_KEY = "portasimusa_diagnostik_profile_v3";
  const TIMER_DURATION_SEC = 180; // 3 menit = 180 detik untuk Paket 1 - Paket 3

  const BANK_SOAL_TWO_TIER = [
  {
    "id": "fis-01",
    "bidang": "Fisika",
    "nomor": 1,
    "modul": "Kinematika Gerak",
    "aliases": [
      "kinematika",
      "gerak 1d",
      "gerak 2d",
      "gerak parabola",
      "glbb",
      "glb"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Sebuah pelari menempuh 100 m ke timur lalu 40 m ke barat. Besar perpindahannya adalah ....",
        "t1": [
          "60 m ke barat",
          "100 m ke timur",
          "60 m ke timur",
          "140 m"
        ],
        "t2": [
          "Perpindahan memperhitungkan perubahan posisi beserta arahnya; jarak menjumlahkan seluruh lintasan.",
          "Jarak dan perpindahan selalu sama.",
          "Arah gerak terakhir selalu menentukan perpindahan total.",
          "Perpindahan merupakan jumlah kelajuan setiap saat."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Menyamakan jarak dengan perpindahan."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada grafik kecepatan-waktu, garis mendatar berada pada v = 5 m/s selama 4 s. Gerak benda adalah ....",
        "t1": [
          "Kecepatan bertambah 5 m/s setiap detik",
          "Kecepatan tetap dan percepatan nol",
          "Benda diam karena grafik mendatar",
          "Percepatan tetap 5 m/s²"
        ],
        "t2": [
          "Tinggi grafik v-t selalu menyatakan percepatan.",
          "Garis mendatar pada grafik apa pun berarti benda diam.",
          "Luas grafik v-t menyatakan percepatan.",
          "Kemiringan grafik v-t menyatakan percepatan; garis mendatar memiliki gradien nol."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Salah membaca grafik gerak."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dua benda dijatuhkan dari ketinggian sama pada saat bersamaan, satu benda lebih berat. Hambatan udara diabaikan. Keduanya ....",
        "t1": [
          "Mencapai tanah bersamaan",
          "Benda berat lebih dahulu",
          "Benda ringan lebih dahulu",
          "Tidak jatuh karena tidak ada gaya dorong"
        ],
        "t2": [
          "Massa yang kecil selalu jatuh lebih lambat.",
          "Benda perlu gaya ke bawah yang terus-menerus agar jatuh.",
          "Percepatan gravitasi sama untuk semua benda di lokasi yang sama jika hambatan udara diabaikan.",
          "Gaya berat lebih besar selalu membuat percepatan lebih besar."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Menganggap massa menentukan percepatan jatuh bebas."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Posisi partikel dinyatakan x(t) = 3t² − 2t (SI). Kecepatan sesaat pada t = 2 s adalah ....",
        "t1": [
          "14 m/s",
          "10 m/s",
          "8 m/s",
          "6 m/s"
        ],
        "t2": [
          "Kecepatan sama dengan posisi dibagi waktu untuk semua gerak.",
          "Koefisien t² langsung menjadi kecepatan.",
          "Kecepatan sesaat sama dengan percepatan.",
          "Kecepatan sesaat adalah turunan posisi terhadap waktu, v = dx/dt = 6t − 2."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Mencampur posisi, kecepatan, dan percepatan."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Sebuah benda bergerak dengan v(t) = 4 − 2t. Pada t = 3 s, kecepatannya ....",
        "t1": [
          "−2 m/s",
          "2 m/s",
          "−6 m/s",
          "10 m/s"
        ],
        "t2": [
          "Percepatan −2 berarti kecepatan selalu −2.",
          "Waktu harus dikuadratkan karena gerak dipercepat.",
          "Substitusi waktu pada fungsi kecepatan memberi 4 − 2(3) = −2 m/s; tanda negatif menyatakan arah.",
          "Kelajuan dan kecepatan selalu bernilai positif."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Mengabaikan tanda arah pada besaran vektor."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada gerak parabola tanpa hambatan udara, komponen kecepatan horizontal selama penerbangan ....",
        "t1": [
          "Terus bertambah karena gravitasi",
          "Terus berkurang hingga nol di puncak",
          "Berubah arah setiap saat",
          "Tetap"
        ],
        "t2": [
          "Gerak parabola memiliki percepatan searah lintasan.",
          "Tidak ada percepatan horizontal jika gaya horizontal diabaikan; gravitasi hanya mengubah komponen vertikal.",
          "Gravitasi bekerja sama besar pada arah horizontal dan vertikal.",
          "Di titik tertinggi semua komponen kecepatan nol."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Menganggap gravitasi mengubah semua komponen kecepatan."
      }
    ]
  },
  {
    "id": "fis-02",
    "bidang": "Fisika",
    "nomor": 2,
    "modul": "Hukum Newton dan Gerak Melingkar",
    "aliases": [
      "hukum newton",
      "gerak melingkar",
      "gaya sentripetal",
      "inersia",
      "dinamika"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Buku diam di atas meja. Pernyataan yang benar tentang gaya pada buku adalah ....",
        "t1": [
          "Gaya normal merupakan pasangan aksi-reaksi dari berat buku",
          "Gaya normal meja menyeimbangkan berat buku",
          "Tidak ada gaya yang bekerja pada buku",
          "Berat buku lebih besar daripada gaya normal"
        ],
        "t2": [
          "Benda diam berarti tidak mengalami gaya.",
          "Benda selalu bergerak ke arah gaya yang paling besar walau diam.",
          "Pasangan aksi-reaksi bekerja pada benda yang sama.",
          "Resultan gaya nol untuk benda diam; berat dan normal bekerja pada benda yang sama dengan arah berlawanan."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi gaya pada benda diam dan pasangan aksi-reaksi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Penumpang terdorong ke depan ketika bus direm mendadak. Fenomena ini berkaitan dengan ....",
        "t1": [
          "Inersia, kecenderungan mempertahankan keadaan gerak",
          "Gaya bus menarik penumpang ke depan",
          "Massa penumpang tiba-tiba bertambah",
          "Gravitasi berubah arah"
        ],
        "t2": [
          "Perubahan kecepatan mengubah massa benda.",
          "Gravitasi mendatar saat bus direm.",
          "Tubuh cenderung mempertahankan kecepatan semula ketika bus mengalami perlambatan.",
          "Gaya selalu diperlukan untuk mempertahankan gerak."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Belum memahami Hukum I Newton."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Batu diputar dengan tali pada lintasan melingkar mendatar. Jika tali putus, batu bergerak ....",
        "t1": [
          "Langsung menuju pusat lingkaran",
          "Tetap bergerak melingkar tanpa tali",
          "Berhenti seketika",
          "Menuruti arah garis singgung lintasan saat tali putus"
        ],
        "t2": [
          "Benda bergerak hanya jika gaya searah lintasan.",
          "Kecepatan sesaat berarah tangensial; gaya sentripetal yang mempertahankan lintasan melingkar hilang.",
          "Gaya sentripetal merupakan dorongan ke luar.",
          "Gerak melingkar dapat berlangsung tanpa resultan gaya radial."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Menganggap gaya sentripetal sebagai gaya ke luar."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Mobil melaju melingkar dengan kelajuan 12 m/s pada radius 36 m. Percepatan sentripetalnya ....",
        "t1": [
          "4 m/s²",
          "3 m/s²",
          "0,33 m/s²",
          "48 m/s²"
        ],
        "t2": [
          "Kelajuan tetap berarti percepatan nol.",
          "Percepatan radial sama dengan v × r.",
          "Percepatan radial a = v²/r = 144/36 = 4 m/s².",
          "Rumus percepatan radial v/r."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Kesalahan penggunaan hubungan gerak melingkar."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Sebuah benda bergerak melingkar beraturan. Pernyataan yang tepat adalah ....",
        "t1": [
          "Kecepatan tetap karena kelajuan tetap",
          "Percepatan tangensial selalu maksimum",
          "Resultan gaya nol",
          "Kelajuan tetap, tetapi kecepatan berubah arah"
        ],
        "t2": [
          "Gaya sentripetal tidak diperlukan pada kelajuan tetap.",
          "Vektor kecepatan berubah arah sehingga ada percepatan sentripetal meskipun besar kelajuan konstan.",
          "Kecepatan merupakan besaran skalar.",
          "Percepatan hanya ada jika kelajuan berubah."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Menyamakan kelajuan dan kecepatan."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada tikungan datar, gaya gesek statis ban-jalan menyediakan gaya sentripetal. Jika jalan licin, mobil cenderung ....",
        "t1": [
          "Bergerak radial ke pusat",
          "Berhenti tepat di tikungan",
          "Melanjutkan gerak menurut arah tangensial dan dapat tergelincir",
          "Tetap berbelok karena berat menjadi gaya sentripetal"
        ],
        "t2": [
          "Gaya gesek menyediakan resultan radial; saat tidak cukup, arah gerak tidak dapat mengikuti lingkaran.",
          "Berat selalu mengarah ke pusat tikungan.",
          "Gaya sentripetal adalah gaya tambahan terpisah.",
          "Gaya normal berubah menjadi gaya dorong ke depan."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Salah mengidentifikasi sumber gaya sentripetal."
      }
    ]
  },
  {
    "id": "fis-03",
    "bidang": "Fisika",
    "nomor": 3,
    "modul": "Energi Mekanik dan Energi Terbarukan",
    "aliases": [
      "energi mekanik",
      "energi terbarukan",
      "usaha dan energi",
      "energi potensial",
      "energi kinetik"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Buah jatuh dari pohon. Ketika buah turun, energi potensial gravitasinya ....",
        "t1": [
          "Berkurang dan berubah menjadi energi kinetik",
          "Bertambah karena kecepatannya bertambah",
          "Tetap karena massa tidak berubah",
          "Hilang seluruhnya"
        ],
        "t2": [
          "Energi kinetik tidak berkaitan dengan gerak.",
          "Energi dapat musnah saat benda jatuh.",
          "Dalam jatuh bebas ideal, energi mekanik terkonservasi; penurunan energi potensial diikuti kenaikan energi kinetik.",
          "Energi potensial bergantung pada kecepatan."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Tidak memahami transformasi energi mekanik."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Panel surya mengubah energi cahaya matahari terutama menjadi energi ....",
        "t1": [
          "Kimia bahan bakar",
          "Bunyi",
          "Nuklir",
          "Listrik"
        ],
        "t2": [
          "Panel surya melakukan fisi inti.",
          "Sel fotovoltaik mengubah energi foton menjadi energi listrik melalui proses pada semikonduktor.",
          "Panel surya membakar cahaya menjadi panas untuk memutar turbin.",
          "Cahaya berubah langsung menjadi bunyi."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi konversi energi terbarukan."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dua bola identik berada pada ketinggian sama; satu diam dan satu bergerak. Bola yang bergerak memiliki ....",
        "t1": [
          "Energi mekanik selalu nol",
          "Energi potensial elastik lebih besar",
          "Energi kinetik lebih besar",
          "Energi potensial gravitasi lebih besar"
        ],
        "t2": [
          "Pada ketinggian sama energi potensial gravitasi sama; bola yang bergerak memiliki energi kinetik tambahan.",
          "Kecepatan menentukan energi potensial gravitasi.",
          "Benda diam tidak memiliki energi potensial.",
          "Energi mekanik hanya dimiliki benda bergerak."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Mencampur energi potensial dan kinetik."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Benda 2 kg jatuh dari keadaan diam setinggi 5 m. Dengan g = 10 m/s² dan tanpa hambatan, kelajuan sesaat sebelum menyentuh tanah ....",
        "t1": [
          "5 m/s",
          "20 m/s",
          "50 m/s",
          "10 m/s"
        ],
        "t2": [
          "Massa harus dikalikan dalam hasil akhir kelajuan.",
          "mgh = ½mv² sehingga v = √(2gh) = 10 m/s.",
          "Energi potensial seluruhnya menjadi momentum.",
          "Kelajuan sama dengan gh."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Tidak menghubungkan kekekalan energi dengan kinematika."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Turbin angin menghasilkan daya listrik. Rantai konversi energi yang paling tepat adalah ....",
        "t1": [
          "Energi potensial air → energi nuklir → listrik",
          "Energi bunyi angin → energi listrik secara langsung",
          "Energi kinetik angin → energi mekanik rotor → energi listrik generator",
          "Energi listrik → energi kimia angin → energi panas"
        ],
        "t2": [
          "Angin melakukan kerja pada bilah, memutar rotor, kemudian generator mengubah energi mekanik menjadi listrik.",
          "Generator mengubah listrik menjadi putaran sebagai proses pembangkitan utama.",
          "Angin menyimpan energi nuklir.",
          "Bunyi merupakan sumber utama putaran turbin."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Keliru memetakan rantai konversi energi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada sistem nyata, energi mekanik berkurang karena gesekan. Pernyataan yang benar adalah ....",
        "t1": [
          "Energi kinetik berubah seluruhnya menjadi massa diam",
          "Energi mekanik berubah menjadi energi internal, sedangkan energi total tetap",
          "Energi total sistem musnah",
          "Gesekan menciptakan energi dari ketiadaan"
        ],
        "t2": [
          "Energi mekanik sama dengan energi total dalam semua sistem.",
          "Gesekan melanggar hukum kekekalan energi.",
          "Energi internal bukan bentuk energi.",
          "Gaya nonkonservatif memindahkan energi mekanik ke bentuk lain; hukum kekekalan energi total tetap berlaku."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Menyamakan kekekalan energi mekanik dengan total."
      }
    ]
  },
  {
    "id": "fis-04",
    "bidang": "Fisika",
    "nomor": 4,
    "modul": "Momentum Linear",
    "aliases": [
      "momentum linear",
      "momentum dan tumbukan",
      "impuls",
      "tumbukan"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Dua troli bertumbukan dan saling menempel. Besaran yang tetap untuk sistem terisolasi adalah ....",
        "t1": [
          "Energi kinetik total",
          "Kecepatan masing-masing troli",
          "Energi potensial gravitasi",
          "Momentum total"
        ],
        "t2": [
          "Kecepatan total sistem harus tetap.",
          "Momentum total kekal jika impuls eksternal dapat diabaikan; energi kinetik dapat berubah menjadi bentuk lain.",
          "Semua tumbukan mempertahankan energi kinetik.",
          "Momentum benda masing-masing tetap."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Menggeneralisasi kekekalan energi kinetik."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Benda yang sama bergerak dua kali lebih cepat. Momentumnya menjadi ....",
        "t1": [
          "Empat kali",
          "Tetap",
          "Dua kali",
          "Setengah"
        ],
        "t2": [
          "Momentum p = mv berbanding lurus dengan kecepatan untuk massa tetap.",
          "Momentum sebanding dengan kuadrat kecepatan.",
          "Momentum hanya bergantung massa.",
          "Kecepatan tidak memengaruhi momentum."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Keliru memahami p=mv."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Airbag memperpanjang waktu tumbukan tubuh ketika kecelakaan. Dampak utamanya adalah ....",
        "t1": [
          "Menghilangkan massa tubuh",
          "Mengurangi gaya rata-rata untuk perubahan momentum yang sama",
          "Meningkatkan perubahan momentum tubuh",
          "Membuat impuls menjadi nol"
        ],
        "t2": [
          "Impuls tidak berkaitan dengan waktu kontak.",
          "Airbag membuat momentum awal nol.",
          "Gaya tumbukan hanya bergantung massa.",
          "Impuls Δp = F rata-rata Δt; untuk perubahan momentum sama, waktu lebih lama berarti gaya rata-rata lebih kecil."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi impuls dan waktu tumbukan."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Bola 0,2 kg berubah kecepatan dari +10 m/s menjadi −5 m/s. Besar impulsnya ....",
        "t1": [
          "2 N·s",
          "15 N·s",
          "3 N·s",
          "1 N·s"
        ],
        "t2": [
          "Impuls adalah perubahan momentum m(v_f − v_i) = 0,2(−5 − 10) = −3 N·s; besarnya 3 N·s.",
          "Impuls sama dengan momentum akhir saja.",
          "Arah kecepatan tidak perlu diperhitungkan.",
          "Impuls adalah massa dikali perubahan kelajuan tanpa tanda."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Mengabaikan arah pada perubahan momentum."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Dalam tumbukan lenting sempurna satu dimensi, besaran yang kekal pada sistem terisolasi adalah ....",
        "t1": [
          "Kecepatan setiap benda",
          "Momentum dan energi kinetik",
          "Momentum saja",
          "Energi kinetik saja"
        ],
        "t2": [
          "Setiap tumbukan mengubah energi kinetik.",
          "Momentum tidak kekal pada tumbukan.",
          "Kecepatan masing-masing harus konstan.",
          "Tumbukan lenting sempurna memenuhi kekekalan momentum serta energi kinetik total."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak membedakan jenis tumbukan."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Roket bergerak maju ketika gas disemburkan ke belakang. Penjelasan yang tepat adalah ....",
        "t1": [
          "Momentum total sistem roket-gas tetap; gas memperoleh momentum ke belakang dan roket ke depan",
          "Gas mendorong roket karena udara luar menekan",
          "Roket membutuhkan medium udara untuk memperoleh gaya dorong",
          "Massa roket bertambah akibat gas keluar"
        ],
        "t2": [
          "Gas keluar tidak membawa momentum.",
          "Roket dipercepat oleh pertambahan massa.",
          "Perubahan momentum gas dan roket saling mengimbangi pada sistem dengan pengaruh eksternal kecil.",
          "Aksi-reaksi hanya berlaku jika ada udara."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Tidak memahami momentum sistem dan propulsi."
      }
    ]
  },
  {
    "id": "fis-05",
    "bidang": "Fisika",
    "nomor": 5,
    "modul": "Rotasi Benda Tegar",
    "aliases": [
      "rotasi benda tegar",
      "dinamika rotasi",
      "momen inersia",
      "torsi",
      "menggelinding"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pintu lebih mudah dibuka dengan mendorong bagian yang jauh dari engsel karena ....",
        "t1": [
          "Massa pintu berkurang di bagian ujung",
          "Engsel menghasilkan energi tambahan",
          "Lengan momen lebih besar menghasilkan momen gaya lebih besar",
          "Gaya gravitasi lebih besar di ujung pintu"
        ],
        "t2": [
          "Momen gaya bergantung gaya dan lengan momen tegak lurus; jarak lebih besar meningkatkan torsi.",
          "Torsi hanya bergantung massa pintu.",
          "Gaya gravitasi berubah menurut jarak dari engsel.",
          "Engsel merupakan sumber energi."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Mengabaikan lengan momen."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Dua benda memiliki massa sama tetapi bentuk sebaran massanya berbeda terhadap sumbu putar. Besaran yang dapat berbeda adalah ....",
        "t1": [
          "Jumlah partikel total",
          "Momen inersia",
          "Massa total",
          "Berat di lokasi sama"
        ],
        "t2": [
          "Momen inersia sama dengan massa untuk semua benda.",
          "Bentuk tidak berpengaruh pada rotasi.",
          "Berat menentukan langsung momen inersia.",
          "Momen inersia bergantung distribusi massa relatif terhadap sumbu, bukan hanya massa total."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Menganggap massa total cukup menentukan rotasi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Roda yang berputar diperlambat oleh rem. Rem memberikan ....",
        "t1": [
          "Torsi yang berlawanan dengan arah putaran",
          "Gaya ke arah sumbu yang selalu mempercepat roda",
          "Torsi searah putaran",
          "Tidak ada torsi karena roda masih bergerak"
        ],
        "t2": [
          "Torsi searah putaran mengurangi kecepatan sudut.",
          "Benda bergerak tidak dapat mengalami torsi.",
          "Torsi resultan berlawanan arah kecepatan sudut menghasilkan percepatan sudut negatif.",
          "Gaya radial selalu memperlambat rotasi."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi arah torsi dan percepatan sudut."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Cakram homogen berjari-jari R dan massa M berputar pada sumbu pusat. Momen inersianya ....",
        "t1": [
          "2MR²",
          "½MR²",
          "MR²",
          "¼MR²"
        ],
        "t2": [
          "MR² adalah rumus setiap benda berotasi.",
          "Momen inersia tidak bergantung geometri.",
          "Rumus bola pejal digunakan untuk cakram.",
          "Integrasi distribusi massa cakram terhadap sumbu pusat menghasilkan I = ½MR²."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Salah memilih model momen inersia."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Untuk torsi konstan pada benda tegar dengan I tetap, percepatan sudut ....",
        "t1": [
          "Berbanding lurus dengan torsi",
          "Berbanding terbalik dengan torsi",
          "Tidak bergantung torsi",
          "Selalu sama dengan kecepatan sudut"
        ],
        "t2": [
          "Percepatan sudut ditentukan oleh massa linear saja.",
          "Kecepatan sudut dan percepatan sudut identik.",
          "Hukum rotasi Στ = Iα menunjukkan α = Στ/I.",
          "Torsi yang lebih besar menghasilkan percepatan lebih kecil."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Tidak memahami dinamika rotasi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Sebuah silinder menggelinding tanpa selip di bidang miring. Hubungan kinematik yang berlaku adalah ....",
        "t1": [
          "v_cm = ω/R",
          "v_cm = ωR²",
          "v_cm = 0 untuk semua saat",
          "v_cm = ωR"
        ],
        "t2": [
          "Kecepatan pusat massa tidak berkaitan dengan rotasi.",
          "Kondisi tanpa selip menghubungkan translasi pusat massa dan rotasi melalui v = ωR.",
          "Tanpa selip berarti benda tidak berotasi.",
          "Radius harus dibagi untuk memperoleh kecepatan linear."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Salah memahami kendala menggelinding."
      }
    ]
  },
  {
    "id": "fis-06",
    "bidang": "Fisika",
    "nomor": 6,
    "modul": "Momentum Sudut",
    "aliases": [
      "momentum sudut",
      "kekekalan momentum sudut",
      "orbit",
      "kepler"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Penari berputar lalu merapatkan kedua lengan. Jika torsi eksternal diabaikan, putarannya ....",
        "t1": [
          "Tidak berubah karena massa tetap",
          "Semakin cepat",
          "Semakin lambat",
          "Berhenti"
        ],
        "t2": [
          "Energi kinetik harus tetap sehingga ω turun.",
          "Merapatkan lengan menambah momen inersia.",
          "Momentum sudut hilang saat bentuk berubah.",
          "Momentum sudut L = Iω kekal; saat I turun, ω naik."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Menyamakan kekekalan momentum sudut dengan energi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Arah momentum sudut untuk partikel yang bergerak pada lingkaran ditentukan oleh ....",
        "t1": [
          "Aturan tangan kanan pada r × p",
          "Arah gaya berat saja",
          "Arah kelajuan linear",
          "Arah jari-jari ke luar saja"
        ],
        "t2": [
          "Arahnya selalu sama dengan kecepatan linear.",
          "Arahnya selalu menuju pusat lintasan.",
          "Momentum sudut merupakan vektor hasil perkalian silang posisi dan momentum.",
          "Momentum sudut merupakan skalar."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Tidak memahami sifat vektor momentum sudut."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Ketika tidak ada torsi eksternal resultan pada suatu sistem, perubahan momentum sudut total ....",
        "t1": [
          "Selalu positif",
          "Selalu negatif",
          "Sama dengan perubahan energi kinetik",
          "Nol"
        ],
        "t2": [
          "Energi kinetik dan L merupakan besaran yang sama.",
          "Hukum dinamika rotasi memberi dL/dt = τ eksternal; torsi nol membuat L konstan.",
          "Momentum sudut berubah karena gaya internal selalu memberi torsi total.",
          "Tanda L menentukan apakah nilainya harus meningkat."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Tidak memahami hukum kekekalan momentum sudut."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Satelit bergerak pada orbit elips di bawah gaya gravitasi pusat. Besaran yang kekal terhadap pusat gaya adalah ....",
        "t1": [
          "Momentum sudut",
          "Kelajuan",
          "Jarak satelit ke pusat",
          "Percepatan radial"
        ],
        "t2": [
          "Jarak ke pusat tetap pada orbit elips.",
          "Percepatan selalu konstan arahnya.",
          "Gaya pusat memiliki torsi nol terhadap pusat, sehingga momentum sudut kekal.",
          "Kelajuan tetap pada orbit elips."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Menganggap semua besaran gerak orbit konstan."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Untuk benda tegar berputar pada sumbu tetap, momentum sudutnya ....",
        "t1": [
          "L = I/ω",
          "L = τt²",
          "L = ½Iω²",
          "L = Iω"
        ],
        "t2": [
          "Torsi dikalikan kuadrat waktu tanpa kondisi awal.",
          "Pada sumbu tetap dan I konstan, momentum sudut adalah hasil kali momen inersia dan kecepatan sudut.",
          "Rumus energi kinetik rotasi dipakai sebagai momentum sudut.",
          "Momen inersia dibagi kecepatan sudut."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Mencampur momentum sudut dan energi rotasi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dua cakram koplanar berputar pada sumbu sama; cakram kedua dijatuhkan hingga menempel pada cakram pertama. Jika tidak ada torsi eksternal, setelah kontak ....",
        "t1": [
          "Momentum sudut total berkurang karena gesekan internal",
          "Kecepatan sudut kedua cakram tetap berbeda",
          "Momentum sudut total kekal, energi kinetik rotasi umumnya berkurang",
          "Energi kinetik rotasi kekal selalu"
        ],
        "t2": [
          "Gesekan internal mengubah energi mekanik, tetapi tidak mengubah momentum sudut total sistem terisolasi.",
          "Semua besaran mekanik kekal pada kontak.",
          "Gaya internal dapat mengubah momentum sudut total tanpa torsi eksternal.",
          "Benda yang menempel tetap memiliki kecepatan sudut berbeda."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi konservasi dalam tumbukan rotasi."
      }
    ]
  },
  {
    "id": "fis-07",
    "bidang": "Fisika",
    "nomor": 7,
    "modul": "Kesetimbangan Benda Tegar",
    "aliases": [
      "kesetimbangan benda tegar",
      "titik berat",
      "pusat massa",
      "statika"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Sebuah papan tidak bergerak dan tidak berputar. Kondisi yang diperlukan adalah ....",
        "t1": [
          "Resultan gaya dan resultan torsi nol",
          "Resultan gaya nol saja",
          "Resultan torsi nol saja",
          "Semua gaya harus nol"
        ],
        "t2": [
          "Benda dapat setimbang dengan torsi tak nol.",
          "Gaya individu harus tidak ada.",
          "Kesetimbangan statis memerlukan kesetimbangan translasi dan rotasi.",
          "Resultan gaya nol selalu menjamin tidak berotasi."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Mengabaikan kesetimbangan rotasi/translasi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Seorang anak duduk di sisi jungkat-jungkit. Agar seimbang dengan anak lain, anak yang lebih berat sebaiknya ....",
        "t1": [
          "Duduk lebih jauh titik tumpu",
          "Duduk tepat di atas anak lain",
          "Memberi gaya ke atas",
          "Duduk lebih dekat titik tumpu"
        ],
        "t2": [
          "Titik tumpu menghilangkan seluruh gaya berat.",
          "Momen gaya adalah gaya dikali lengan momen; gaya lebih besar diseimbangkan dengan lengan lebih kecil.",
          "Jarak tidak memengaruhi momen.",
          "Berat lebih besar membutuhkan jarak lebih besar untuk seimbang."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Belum memahami prinsip momen gaya."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Tangga bersandar pada dinding licin dan lantai kasar. Gaya gesek yang relevan terutama bekerja pada ....",
        "t1": [
          "Titik tengah tangga tanpa kontak",
          "Pusat massa tangga",
          "Kontak tangga dengan lantai",
          "Kontak tangga dengan dinding licin"
        ],
        "t2": [
          "Dinding licin tidak memberikan gaya gesek; lantai kasar dapat memberi gaya gesek untuk memenuhi keseimbangan.",
          "Semua permukaan memberi gaya gesek.",
          "Gaya gesek hanya bekerja di pusat massa.",
          "Gaya normal selalu searah tangga."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Salah memetakan gaya kontak."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Balok homogen panjang L bersandar pada dinding licin dan lantai kasar. Untuk menghitung gaya normal dinding, pilihan titik acuan torsi yang memudahkan adalah ....",
        "t1": [
          "Pusat massa selalu wajib",
          "Titik kontak dinding hanya jika gaya dinding nol",
          "Sembarang titik tanpa memperhitungkan lengan gaya",
          "Titik kontak lantai"
        ],
        "t2": [
          "Titik acuan tidak memengaruhi persamaan torsi.",
          "Mengambil titik kontak lantai menghilangkan torsi gaya normal dan gesek lantai dalam persamaan momen.",
          "Pusat massa menghilangkan semua gaya.",
          "Titik dinding membuat gaya dinding memiliki lengan nol sehingga selalu nol."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Tidak memahami strategi persamaan torsi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Balok ditahan oleh dua kabel membentuk sudut berbeda. Untuk setimbang, harus dipenuhi ....",
        "t1": [
          "Στ = 0 saja",
          "Tegangan kedua kabel harus sama",
          "ΣF_x = 0, ΣF_y = 0, dan Στ = 0",
          "ΣF_x = ΣF_y = 0 saja"
        ],
        "t2": [
          "Kesetimbangan benda tegar di bidang memerlukan dua persamaan translasi dan satu persamaan rotasi.",
          "Tidak ada percepatan translasi otomatis berarti tidak ada rotasi.",
          "Tegangan selalu sama tanpa bergantung sudut.",
          "Torsi tidak relevan jika kabel tegang."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak lengkap menerapkan syarat kesetimbangan."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pusat massa sistem beberapa partikel dapat berada pada lokasi yang tidak ditempati materi. Pernyataan ini ....",
        "t1": [
          "Salah karena pusat massa selalu di pusat geometris",
          "Benar; pusat massa adalah posisi rata-rata berbobot massa",
          "Salah; pusat massa harus selalu bagian padat benda",
          "Benar hanya untuk benda homogen"
        ],
        "t2": [
          "Pusat massa dan pusat geometris selalu identik.",
          "Benda homogen saja memiliki pusat massa.",
          "Pusat massa harus berada pada permukaan benda.",
          "Pusat massa merupakan titik matematis rata-rata distribusi massa dan tidak harus berada dalam materi."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Menyamakan pusat massa dengan titik material/geometris."
      }
    ]
  },
  {
    "id": "fis-08",
    "bidang": "Fisika",
    "nomor": 8,
    "modul": "Mekanika Fluida",
    "aliases": [
      "mekanika fluida",
      "fluida statis",
      "fluida dinamis",
      "bernoulli",
      "archimedes",
      "hidrostatik"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Tekanan air pada dasar kolam lebih besar daripada dekat permukaan karena ....",
        "t1": [
          "Air di dasar lebih berat jenisnya selalu",
          "Gaya gravitasi hanya bekerja di dasar",
          "Tekanan bergantung bentuk kolam saja",
          "Tekanan hidrostatik bertambah dengan kedalaman"
        ],
        "t2": [
          "Bentuk wadah menentukan tekanan pada kedalaman yang sama.",
          "Tekanan hidrostatik p = ρgh meningkat dengan kedalaman untuk fluida diam homogen.",
          "Tekanan sama di semua kedalaman.",
          "Massa air di atas tidak memengaruhi tekanan."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi tekanan hidrostatik."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Batu terasa lebih ringan ketika dicelupkan ke air karena ....",
        "t1": [
          "Gravitasi hilang di dalam air",
          "Air menarik batu ke bawah lebih kecil karena suhunya",
          "Ada gaya apung ke atas dari fluida",
          "Massa batu berkurang"
        ],
        "t2": [
          "Tekanan fluida yang lebih besar di bawah menghasilkan resultan gaya ke atas.",
          "Benda kehilangan massa saat terendam.",
          "Berat benda nol di dalam fluida.",
          "Suhu air mengubah gravitasi."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak memahami gaya apung."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Sedotan dapat digunakan untuk minum ketika seseorang mengisap udara dari dalamnya karena ....",
        "t1": [
          "Gravitasi berbalik arah",
          "Tekanan dalam sedotan turun sehingga tekanan atmosfer mendorong cairan naik",
          "Mulut menarik cairan ke atas melalui gaya tarik langsung",
          "Air berubah menjadi gas di sedotan"
        ],
        "t2": [
          "Tekanan atmosfer tidak berperan pada minum dengan sedotan.",
          "Cairan bergerak karena sedotan memberikan energi kimia.",
          "Pengisapan membuat gaya gravitasi hilang.",
          "Perbedaan tekanan antara permukaan minuman dan bagian dalam sedotan menggerakkan cairan."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi tekanan atmosfer."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Air mengalir ideal dalam pipa horizontal dari luas 4 cm² ke 2 cm². Jika laju awal 2 m/s, laju di bagian sempit ....",
        "t1": [
          "2 m/s",
          "8 m/s",
          "4 m/s",
          "1 m/s"
        ],
        "t2": [
          "Persamaan kontinuitas A₁v₁ = A₂v₂ menghasilkan v₂ = 4 m/s.",
          "Laju berbanding lurus dengan luas penampang.",
          "Kecepatan tetap untuk semua penampang.",
          "Laju berbanding dengan kuadrat luas."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak memahami kontinuitas."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Untuk aliran ideal horizontal, tekanan statik pada bagian pipa yang lajunya lebih besar ....",
        "t1": [
          "Menjadi nol mutlak",
          "Lebih kecil",
          "Lebih besar",
          "Sama selalu"
        ],
        "t2": [
          "Tekanan harus meningkat ketika kecepatan meningkat.",
          "Bernoulli hanya berlaku pada fluida diam.",
          "Tekanan tidak berkaitan dengan kecepatan.",
          "Persamaan Bernoulli menyatakan kenaikan laju berkaitan dengan penurunan tekanan statik pada elevasi sama."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Salah menafsirkan persamaan Bernoulli."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Bilangan Reynolds digunakan untuk memperkirakan karakter aliran. Nilai Reynolds tinggi cenderung menunjukkan ....",
        "t1": [
          "Aliran turbulen",
          "Aliran selalu laminar",
          "Fluida tidak bergerak",
          "Tekanan hidrostatik nol"
        ],
        "t2": [
          "Reynolds hanya mengukur tekanan.",
          "Aliran turbulen tidak memiliki gerak partikel.",
          "Bilangan Reynolds membandingkan efek inersia terhadap viskositas; nilai tinggi cenderung mendukung turbulensi.",
          "Viskositas dominan pada Reynolds tinggi."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Tidak memahami makna bilangan Reynolds."
      }
    ]
  },
  {
    "id": "fis-09",
    "bidang": "Fisika",
    "nomor": 9,
    "modul": "Molekul dan Zat Padat",
    "aliases": [
      "molekul dan zat padat",
      "zat padat",
      "kristal",
      "elastisitas",
      "modulus young",
      "pemuaian"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Bau parfum menyebar ke seluruh ruangan karena ....",
        "t1": [
          "Udara menarik bau melalui gaya magnet",
          "Molekul berhenti lalu berpindah bersamaan",
          "Molekul bergerak acak dan berdifusi",
          "Molekul parfum bergerak hanya ke atas"
        ],
        "t2": [
          "Gerak termal acak menyebabkan partikel menyebar dari konsentrasi tinggi ke rendah.",
          "Molekul gas diam di antara tumbukan.",
          "Difusi memerlukan medan magnet.",
          "Semua partikel bergerak seragam searah."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak memahami gerak molekuler."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Zat padat mempertahankan bentuk karena partikel-partikelnya ....",
        "t1": [
          "Berubah menjadi cair pada setiap getaran",
          "Bergetar di sekitar posisi setimbang dan terikat relatif kuat",
          "Bergerak bebas saling menjauh seperti gas",
          "Tidak bergerak sama sekali"
        ],
        "t2": [
          "Partikel zat padat tidak memiliki energi gerak.",
          "Jarak partikel padat sangat besar seperti gas.",
          "Getaran berarti perubahan wujud.",
          "Gaya antarmolekul menjaga partikel dekat posisi setimbang, meskipun ada getaran termal."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi model partikel zat padat."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Ketika logam dipanaskan, panjangnya bertambah terutama karena ....",
        "t1": [
          "Jarak rata-rata antaratomnya meningkat",
          "Atom logam membesar ukurannya",
          "Jumlah atom bertambah",
          "Massa setiap atom bertambah"
        ],
        "t2": [
          "Pemanasan menghasilkan atom baru.",
          "Massa atom bertambah saat dipanaskan.",
          "Energi termal memperbesar amplitudo getaran dan jarak rata-rata antaratom pada umumnya.",
          "Atom individu membesar karena panas."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah memahami pemuaian mikroskopis."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada kristal logam, ikatan logam dapat dijelaskan sebagai ....",
        "t1": [
          "Ikatan kovalen terarah antara semua ion logam",
          "Ion positif dalam lautan elektron terdelokalisasi",
          "Molekul netral terpisah tanpa gaya",
          "Pasangan proton yang mengalir bebas"
        ],
        "t2": [
          "Elektron valensi selalu terikat pada satu atom.",
          "Proton bergerak bebas pada logam padat.",
          "Logam tidak memiliki struktur periodik.",
          "Elektron valensi terdelokalisasi mengikat kisi ion logam dan mendukung konduktivitas."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi model ikatan logam."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Cacat vakansi pada kristal berarti ....",
        "t1": [
          "Ada posisi kisi yang seharusnya ditempati atom tetapi kosong",
          "Ada atom tambahan di sela kisi",
          "Semua atom berpindah ke permukaan",
          "Kisi kristal berubah menjadi amorf total"
        ],
        "t2": [
          "Cacat kristal selalu menghancurkan keteraturan seluruh kisi.",
          "Atom hanya dapat berada di permukaan kristal.",
          "Vakansi adalah cacat titik berupa situs kisi yang tidak terisi atom.",
          "Vakansi sama dengan atom interstisial."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Tidak membedakan jenis cacat kristal."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Modulus Young menghubungkan tegangan dan regangan pada daerah elastis linear sebagai ....",
        "t1": [
          "E = regangan/tegangan",
          "E = gaya × perubahan panjang",
          "E = luas/volume",
          "E = tegangan/regangan"
        ],
        "t2": [
          "Regangan memiliki satuan panjang.",
          "Modulus Young adalah kemiringan kurva tegangan-regangan pada daerah linear elastis.",
          "Modulus Young merupakan kebalikan modulus elastis.",
          "Modulus hanya bergantung gaya tanpa luas."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Salah memahami sifat mekanik bahan."
      }
    ]
  },
  {
    "id": "fis-10",
    "bidang": "Fisika",
    "nomor": 10,
    "modul": "Principle of Least Action",
    "aliases": [
      "principle of least action",
      "prinsip aksi terkecil",
      "aksi stasioner",
      "lagrangian",
      "euler-lagrange"
    ],
    "catatan_smp": "Catatan jenjang SMP: Ketiga butir ini merupakan diagnosis intuisi awal, bukan tuntutan penguasaan kalkulus variasi.",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar (Intuisi)",
        "stem": "Bola menggelinding menuruni lintasan. Gagasan umum prinsip aksi dapat dikenalkan sebagai ....",
        "t1": [
          "Gerak ditentukan oleh tujuan yang disadari benda",
          "Gerak mengikuti lintasan yang memenuhi kondisi aksi stasioner",
          "Benda selalu memilih lintasan terpendek secara geometris",
          "Benda memilih lintasan dengan gaya terbesar"
        ],
        "t2": [
          "Aksi stasioner selalu berarti jarak paling pendek.",
          "Prinsip aksi menyatakan benda memiliki kehendak.",
          "Gaya terbesar selalu menghasilkan lintasan alamiah.",
          "Prinsip aksi merumuskan gerak melalui besaran aksi yang stasioner terhadap variasi lintasan."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Menyamakan aksi dengan jarak tempuh."
      },
      {
        "paket": 2,
        "jenis": "Prediksi (Intuisi)",
        "stem": "Dalam analogi cahaya yang menempuh lintasan waktu tempuh stasioner, perubahan medium dapat mengubah lintasan cahaya karena ....",
        "t1": [
          "Kelajuan rambat berbeda di medium berbeda",
          "Cahaya memilih jalan terpendek saja",
          "Cahaya berhenti saat memasuki medium",
          "Warna cahaya menjadi gaya pendorong"
        ],
        "t2": [
          "Cahaya tidak merambat dalam medium.",
          "Warna menentukan lintasan melalui gaya.",
          "Perbedaan kelajuan dan kondisi batas menghasilkan lintasan dengan waktu tempuh stasioner.",
          "Panjang geometris lintasan selalu menjadi satu-satunya faktor."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi prinsip Fermat sebagai analogi aksi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme (Intuisi)",
        "stem": "Kata “stasioner” pada prinsip aksi paling dekat artinya ....",
        "t1": [
          "Aksi selalu nol",
          "Partikel harus diam",
          "Aksi tidak bergantung waktu",
          "Perubahan kecil lintasan tidak mengubah aksi pada orde pertama"
        ],
        "t2": [
          "Aksi tidak bergantung lintasan.",
          "Kondisi stasioner dinyatakan δS = 0 untuk variasi kecil yang memenuhi syarat batas.",
          "Stasioner berarti sistem tidak bergerak.",
          "Aksi harus bernilai nol secara numerik."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Mengartikan stasioner sebagai diam/nol."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Untuk Lagrangian L(q, q̇, t), aksi didefinisikan sebagai ....",
        "t1": [
          "S = ∫L dt",
          "S = ∫q dt",
          "S = L/t",
          "S = ∂L/∂q"
        ],
        "t2": [
          "Aksi adalah Lagrangian dibagi waktu.",
          "Turunan parsial L terhadap koordinat adalah definisi aksi.",
          "Aksi merupakan integral Lagrangian terhadap waktu sepanjang lintasan.",
          "Koordinat saja yang diintegralkan tanpa Lagrangian."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah memahami definisi aksi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Persamaan Euler-Lagrange untuk koordinat umum q adalah ....",
        "t1": [
          "∂L/∂q̇ − ∂L/∂q = 0",
          "dL/dt = 0 untuk setiap sistem",
          "∂L/∂t = 0 selalu",
          "d/dt(∂L/∂q̇) − ∂L/∂q = 0"
        ],
        "t2": [
          "Persamaan hanya melibatkan turunan waktu eksplisit.",
          "Variasi aksi dengan titik ujung tetap menghasilkan persamaan Euler-Lagrange.",
          "Turunan waktu pada suku momentum umum hilang.",
          "Lagrangian selalu konstan terhadap waktu untuk semua sistem."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Kesulitan menghubungkan aksi dengan persamaan gerak."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Prinsip aksi terkecil lebih tepat disebut prinsip aksi stasioner karena ....",
        "t1": [
          "Aksi selalu maksimum",
          "Semua lintasan memiliki aksi identik",
          "Lintasan fisik dapat memberi minimum, maksimum, atau titik pelana",
          "Aksi selalu minimum global"
        ],
        "t2": [
          "Syarat variasional δS = 0 tidak menentukan bahwa titik stasioner harus minimum.",
          "Istilah least selalu berarti minimum matematis global.",
          "Titik pelana tidak mungkin pada fungsi aksi.",
          "Aksi sama untuk setiap lintasan."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Menyederhanakan prinsip stasioner menjadi minimum mutlak."
      }
    ]
  },
  {
    "id": "fis-11",
    "bidang": "Fisika",
    "nomor": 11,
    "modul": "Gelombang dan Bunyi",
    "aliases": [
      "gelombang dan bunyi",
      "gelombang mekanik",
      "bunyi",
      "doppler",
      "frekuensi"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Saat gelombang pada tali merambat, bagian tali bergetar ....",
        "t1": [
          "Naik-turun sementara energi merambat sepanjang tali",
          "Sepanjang tali mengikuti gelombang",
          "Tidak bergerak sama sekali",
          "Hanya berpindah menuju sumber"
        ],
        "t2": [
          "Gelombang merambat tanpa gerak medium sama sekali.",
          "Energi merambat menuju sumber selalu.",
          "Partikel medium berosilasi di sekitar posisi setimbang; gangguan dan energi merambat.",
          "Partikel medium ikut berpindah sejauh gelombang."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Menyamakan gerak medium dengan rambat gelombang."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Bunyi tidak dapat merambat di ruang hampa karena ....",
        "t1": [
          "Bunyi memerlukan cahaya",
          "Ruang hampa terlalu dingin",
          "Frekuensi bunyi menjadi nol",
          "Bunyi memerlukan medium material"
        ],
        "t2": [
          "Bunyi merupakan gelombang elektromagnetik.",
          "Bunyi adalah gelombang mekanik yang memerlukan getaran partikel medium.",
          "Semua gelombang memerlukan medium.",
          "Suhu merupakan syarat utama bunyi."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi gelombang mekanik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Nada tinggi berbeda dari nada rendah terutama karena ....",
        "t1": [
          "Kecepatan bunyi selalu lebih besar",
          "Medium menjadi lebih padat",
          "Frekuensi getaran berbeda",
          "Amplitudo selalu lebih besar"
        ],
        "t2": [
          "Tinggi nada berkaitan dengan frekuensi, sedangkan kuat bunyi berkaitan dengan intensitas/amplitudo.",
          "Amplitudo menentukan frekuensi secara langsung.",
          "Kecepatan bunyi menentukan tinggi nada pada sumber yang sama.",
          "Kerapatan medium menentukan nada sumber."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Mencampur frekuensi dengan amplitudo."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Gelombang berjalan y = A sin(kx − ωt). Cepat rambat fasenya adalah ....",
        "t1": [
          "k/ω",
          "ωk",
          "Aω",
          "ω/k"
        ],
        "t2": [
          "Perkalian kω memiliki satuan kecepatan.",
          "Fase konstan memberi dx/dt = ω/k.",
          "Bilangan gelombang dibagi frekuensi sudut.",
          "Amplitudo dikalikan frekuensi menentukan laju fase."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Salah menggunakan parameter gelombang."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada gelombang bunyi bidang, kenaikan intensitas sebesar faktor 4 pada medium sama berarti amplitudo tekanan akustik menjadi ....",
        "t1": [
          "Delapan kali",
          "Setengah",
          "Dua kali",
          "Empat kali"
        ],
        "t2": [
          "Intensitas sebanding kuadrat amplitudo; faktor 4 pada intensitas berarti amplitudo ×2.",
          "Intensitas sebanding amplitudo linear.",
          "Amplitudo harus ×4 karena intensitas ×4.",
          "Intensitas berbanding terbalik amplitudo."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak memahami hubungan intensitas-amplitudo."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Ketika sumber bunyi mendekati pengamat diam, frekuensi yang terdengar ....",
        "t1": [
          "Menjadi nol",
          "Lebih tinggi daripada frekuensi sumber",
          "Lebih rendah",
          "Tetap untuk semua kecepatan"
        ],
        "t2": [
          "Muka gelombang lebih renggang di depan sumber.",
          "Pergerakan sumber tidak memengaruhi frekuensi teramati.",
          "Frekuensi hanya ditentukan amplitudo.",
          "Efek Doppler menyebabkan muka gelombang lebih rapat di depan sumber yang mendekat."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Salah memahami efek Doppler."
      }
    ]
  },
  {
    "id": "fis-12",
    "bidang": "Fisika",
    "nomor": 12,
    "modul": "Hukum I Termodinamika & Teori Kinetik",
    "aliases": [
      "hukum i termodinamika",
      "teori kinetik gas",
      "termodinamika 1",
      "gas ideal",
      "isokhorik"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Gas dalam wadah dipanaskan. Jika gas melakukan pemuaian, energi yang diterima dapat ....",
        "t1": [
          "Selalu seluruhnya hilang",
          "Hanya mengubah massa gas",
          "Tidak dapat memengaruhi tekanan",
          "Menambah energi internal dan/atau digunakan melakukan usaha"
        ],
        "t2": [
          "Tekanan tidak terkait keadaan gas.",
          "Hukum I menghubungkan kalor, perubahan energi internal, dan usaha dengan konvensi tanda yang ditetapkan.",
          "Kalor tidak dapat menjadi usaha.",
          "Energi internal tidak dapat berubah."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Belum memahami neraca energi termodinamika."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Menurut teori kinetik gas ideal, suhu mutlak berhubungan dengan ....",
        "t1": [
          "Massa total wadah",
          "Warna gas",
          "Energi kinetik translasi rata-rata molekul",
          "Ukuran molekul"
        ],
        "t2": [
          "Suhu merupakan ukuran terkait energi kinetik rata-rata gerak translasi partikel gas ideal.",
          "Suhu menentukan ukuran molekul.",
          "Wadah menentukan energi molekul secara langsung.",
          "Warna merupakan ukuran suhu mikroskopik."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi suhu pada teori kinetik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada proses isokhorik, volume gas ....",
        "t1": [
          "Tidak ada pertukaran energi dalam bentuk apa pun",
          "Tetap sehingga usaha batas pΔV nol",
          "Bertambah dan usaha selalu positif",
          "Berkurang dan usaha selalu negatif"
        ],
        "t2": [
          "Volume tetap berarti kalor juga nol.",
          "Usaha hanya bergantung tekanan, bukan perubahan volume.",
          "Suhu gas tidak dapat berubah pada volume tetap.",
          "Karena ΔV = 0, usaha batas W = ∫p dV = 0, tetapi kalor dan energi internal dapat berubah."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Menyamakan usaha nol dengan tidak ada transfer energi."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Gas ideal monoatomik memiliki energi internal U yang bergantung pada ....",
        "t1": [
          "Bentuk wadah",
          "Jenis lintasan proses saja",
          "Suhu mutlak dan jumlah mol",
          "Tekanan saja tanpa volume/suhu"
        ],
        "t2": [
          "Untuk gas ideal monoatomik U = (3/2)nRT, fungsi keadaan bergantung pada T dan n.",
          "Energi internal gas ideal ditentukan lintasan.",
          "Tekanan saja menentukan U tanpa jumlah zat.",
          "Bentuk wadah menentukan energi molekul."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak memahami energi internal gas ideal."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Satu mol gas ideal dipanaskan pada tekanan tetap dari T ke 2T. Volumenya menjadi ....",
        "t1": [
          "Empat kali",
          "Dua kali",
          "Tetap",
          "Setengah"
        ],
        "t2": [
          "Volume berbanding terbalik suhu.",
          "Tekanan tetap membuat volume tetap.",
          "Volume sebanding T².",
          "Hukum gas ideal pada p, n tetap memberi V ∝ T mutlak."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Salah menerapkan hukum gas ideal."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Untuk gas ideal, hubungan energi kinetik translasi rata-rata per molekul dengan suhu adalah ....",
        "t1": [
          "(3/2)k_BT",
          "k_BT/2",
          "3k_BT",
          "RT per molekul"
        ],
        "t2": [
          "Terdapat enam derajat translasi.",
          "R adalah konstanta per molekul.",
          "Teori kinetik memberi rata-rata energi translasi tiga derajat kebebasan sebesar 3k_BT/2.",
          "Hanya satu derajat kebebasan yang aktif pada gas ideal monoatomik."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Mencampur konstanta Boltzmann dan gas."
      }
    ]
  },
  {
    "id": "fis-13",
    "bidang": "Fisika",
    "nomor": 13,
    "modul": "Hukum II Termodinamika",
    "aliases": [
      "hukum ii termodinamika",
      "entropi",
      "mesin carnot",
      "mesin kalor",
      "clausius"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Kalor mengalir spontan dari kopi panas ke udara yang lebih dingin. Peristiwa ini menunjukkan ....",
        "t1": [
          "Energi total tidak kekal",
          "Kopi menghasilkan energi dari ketiadaan",
          "Arah alami perpindahan kalor dari suhu tinggi ke rendah",
          "Kalor spontan mengalir dari dingin ke panas"
        ],
        "t2": [
          "Hukum II menentukan arah proses spontan dan peningkatan entropi total untuk sistem terisolasi.",
          "Arah kalor tidak berkaitan dengan suhu.",
          "Hukum II menyatakan energi tidak kekal.",
          "Energi internal kopi bertambah tanpa transfer."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak memahami arah proses termal."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Mesin kalor tidak mungkin mengubah seluruh kalor yang diterima menjadi usaha dalam satu siklus. Ini karena ....",
        "t1": [
          "Mesin kekurangan massa",
          "Ada batasan Hukum II dan entropi",
          "Hukum I dilanggar jika ada kalor buang",
          "Gesekan adalah satu-satunya penyebab"
        ],
        "t2": [
          "Hukum I melarang konversi kalor menjadi usaha sama sekali.",
          "Mesin ideal tetap dapat efisiensi 100% antara dua reservoir berhingga.",
          "Efisiensi ditentukan massa mesin.",
          "Mesin siklik harus membuang kalor ke reservoir lebih dingin agar memenuhi Hukum II."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi efisiensi mesin kalor."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dua benda bersuhu berbeda disentuhkan hingga mencapai kesetimbangan termal. Entropi total sistem terisolasi ....",
        "t1": [
          "Bertambah atau tetap",
          "Selalu berkurang",
          "Selalu nol",
          "Tidak berubah karena kalor kekal"
        ],
        "t2": [
          "Entropi sama dengan kalor total.",
          "Kesetimbangan termal berarti entropi nol.",
          "Proses spontan bersifat ireversibel sehingga entropi total meningkat; untuk batas reversibel ideal tetap.",
          "Entropi berkurang karena suhu akhir seragam."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Menyamakan kesetimbangan dengan entropi nol."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Untuk mesin Carnot antara reservoir 600 K dan 300 K, efisiensi maksimum adalah ....",
        "t1": [
          "100%",
          "50%",
          "25%",
          "75%"
        ],
        "t2": [
          "Efisiensi adalah T_c/T_h.",
          "Suhu harus dalam Celsius.",
          "Mesin Carnot dapat mengubah seluruh kalor menjadi usaha.",
          "η = 1 − T_c/T_h = 1 − 300/600 = 0,5."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Salah menggunakan efisiensi Carnot."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pernyataan Clausius tentang Hukum II menyatakan bahwa ....",
        "t1": [
          "Tidak ada proses siklik yang satu-satunya akibatnya memindahkan kalor dari dingin ke panas",
          "Kalor selalu mengalir dari dingin ke panas spontan",
          "Energi tidak dapat dipindahkan",
          "Semua proses alami reversibel"
        ],
        "t2": [
          "Hukum II melarang perpindahan energi.",
          "Semua proses nyata reversibel.",
          "Hukum II membatasi arah proses dan memerlukan kerja eksternal untuk memindahkan kalor dari dingin ke panas.",
          "Kulkas memindahkan kalor tanpa kerja."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Tidak memahami pernyataan Clausius."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dalam proses adiabatik ireversibel pada sistem terisolasi, perubahan entropi total ....",
        "t1": [
          "Negatif",
          "Nol selalu",
          "Tidak dapat didefinisikan",
          "Positif"
        ],
        "t2": [
          "Proses ireversibel mengurangi entropi total.",
          "Adiabatik berarti tidak ada kalor lintas batas, tetapi irreversibilitas dapat menghasilkan entropi.",
          "Adiabatik selalu reversibel.",
          "Entropi hanya berubah jika kalor masuk."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Menyamakan adiabatik dengan isentropik."
      }
    ]
  },
  {
    "id": "fis-14",
    "bidang": "Fisika",
    "nomor": 14,
    "modul": "Hukum Gauss, Medan Listrik, Hukum Biot-Savart",
    "aliases": [
      "hukum gauss",
      "medan listrik",
      "biot-savart",
      "listrik statis",
      "coulomb"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Sisir plastik digosok lalu dapat menarik potongan kertas kecil. Hal ini terjadi karena sisir ....",
        "t1": [
          "Mengubah kertas menjadi magnet",
          "Memiliki muatan listrik yang menghasilkan medan listrik",
          "Menghasilkan medan gravitasi yang sangat besar",
          "Menghasilkan medan magnet permanen"
        ],
        "t2": [
          "Benda netral tidak dapat dipengaruhi medan listrik.",
          "Gaya tarik berasal dari gravitasi sisir.",
          "Semua benda bermuatan pasti magnet.",
          "Muatan pada sisir mempolarisasi kertas netral sehingga timbul gaya tarik elektrostatik."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi interaksi elektrostatik."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Garis medan listrik di sekitar muatan positif tunggal arahnya ....",
        "t1": [
          "Menjauhi muatan",
          "Menuju muatan",
          "Melingkar mengelilingi muatan",
          "Tidak memiliki arah"
        ],
        "t2": [
          "Medan listrik selalu melingkar.",
          "Medan listrik tidak memiliki arah.",
          "Arah medan didefinisikan sebagai arah gaya pada muatan uji positif, menjauhi sumber positif.",
          "Medan selalu menuju sumber."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah memahami arah medan listrik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Kompas menyimpang di dekat kawat yang dialiri arus karena ....",
        "t1": [
          "Arus menghasilkan gravitasi",
          "Kawat mengubah kutub kompas secara kimia",
          "Medan listrik selalu menarik jarum besi",
          "Arus listrik menghasilkan medan magnet"
        ],
        "t2": [
          "Jarum kompas merespons medan listrik saja.",
          "Arus bergerak menghasilkan medan magnet di sekitar kawat.",
          "Medan magnet hanya dihasilkan magnet permanen.",
          "Arus listrik tidak memiliki medan di luar kawat."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi hubungan arus-medan magnet."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Medan listrik pada jarak r dari muatan titik q di vakum memiliki besar ....",
        "t1": [
          "E = k|q|/r²",
          "E = k|q|/r",
          "E = kr²/|q|",
          "E = |q|r²/k"
        ],
        "t2": [
          "Medan meningkat dengan kuadrat jarak.",
          "Muatan berada di penyebut karena medan lebih kecil untuk q besar.",
          "Hukum Coulomb dan definisi medan memberi ketergantungan kuadrat terbalik terhadap jarak.",
          "Medan muatan titik mengikuti geometri silinder."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah memahami hukum Coulomb."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Untuk distribusi muatan simetri bola, fluks medan listrik melalui permukaan Gaussian berjari-jari yang melingkupi seluruh muatan adalah ....",
        "t1": [
          "Nol selalu",
          "E kali luas tanpa hubungan dengan muatan",
          "Bergantung bahan permukaan Gaussian",
          "Q_tertutup/ε₀"
        ],
        "t2": [
          "Muatan di luar permukaan menentukan fluks bersih.",
          "Hukum Gauss menghubungkan fluks total dengan muatan tertutup, bukan bentuk permukaan yang dipilih.",
          "Fluks selalu nol pada permukaan tertutup.",
          "Hukum Gauss bergantung jenis permukaan material."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Tidak memahami fluks dan muatan tertutup."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Untuk elemen kawat berarus, hukum Biot-Savart menunjukkan kontribusi medan magnet sebanding dengan ....",
        "t1": [
          "I/r saja tanpa orientasi",
          "Muatan listrik diam",
          "I dl sinθ / r²",
          "I dl r²"
        ],
        "t2": [
          "Biot-Savart memberi dB ∝ I dl sinθ / r² dengan arah ditentukan perkalian silang.",
          "Sudut tidak berpengaruh pada kontribusi medan.",
          "Medan membesar terhadap kuadrat jarak.",
          "Muatan diam menghasilkan medan Biot-Savart."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Salah memahami variabel Biot-Savart."
      }
    ]
  },
  {
    "id": "fis-15",
    "bidang": "Fisika",
    "nomor": 15,
    "modul": "Kemagnetan",
    "aliases": [
      "kemagnetan",
      "medan magnet",
      "gaya lorentz",
      "magnet",
      "feromagnetik"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Kutub utara magnet didekatkan ke kutub utara magnet lain. Kedua magnet ....",
        "t1": [
          "Tolak-menolak",
          "Tarik-menarik",
          "Tidak berinteraksi",
          "Saling menetralkan secara permanen"
        ],
        "t2": [
          "Gaya magnet hanya muncul jika magnet bergerak.",
          "Kutub magnet dapat saling meniadakan jika berdekatan.",
          "Kutub sejenis tolak-menolak dan kutub tak sejenis tarik-menarik.",
          "Semua kutub magnet saling tarik."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi interaksi kutub magnet."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Serbuk besi di sekitar magnet membentuk pola tertentu karena ....",
        "t1": [
          "Serbuk berubah menjadi magnet permanen yang tersusun acak",
          "Medan magnet hanya ada pada serbuk",
          "Gaya gravitasi membentuk garis",
          "Serbuk mengikuti pola medan magnet"
        ],
        "t2": [
          "Pola serbuk disebabkan gravitasi saja.",
          "Serbuk mengalami magnetisasi dan cenderung sejajar dengan medan lokal.",
          "Garis medan merupakan benda fisik yang terlihat.",
          "Magnet tidak memiliki medan di ruang sekitarnya."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Menganggap garis medan sebagai objek nyata."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Jarum kompas menunjukkan arah tertentu karena ....",
        "t1": [
          "Selalu menunjuk arah angin",
          "Digerakkan oleh medan listrik Matahari",
          "Mengalami torsi oleh medan magnet Bumi",
          "Tertarik oleh kutub geografis melalui gravitasi"
        ],
        "t2": [
          "Jarum magnet memperoleh torsi yang cenderung sejajar dengan komponen medan magnet Bumi.",
          "Kompas adalah penunjuk gravitasi.",
          "Arah kompas ditentukan angin.",
          "Kompas merespons medan listrik saja."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Salah mengidentifikasi medan yang memengaruhi kompas."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Muatan q bergerak dengan kecepatan v tegak lurus medan magnet B. Besar gaya magnetnya ....",
        "t1": [
          "|q|B/v",
          "qv/B²",
          "Nol",
          "|q|vB"
        ],
        "t2": [
          "Muatan bergerak tidak mengalami gaya jika tegak lurus B.",
          "Gaya Lorentz magnetik F = |q|vB sinθ; untuk θ = 90° nilainya maksimum.",
          "Gaya magnet berbanding terbalik dengan laju.",
          "Medan magnet selalu membagi dua gaya."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Salah menggunakan gaya Lorentz."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Partikel bermuatan memasuki medan magnet seragam dengan v tegak lurus B. Lintasannya ....",
        "t1": [
          "Spiral dengan kelajuan terus meningkat",
          "Berhenti akibat gaya magnet",
          "Melingkar dengan kelajuan tetap",
          "Garis lurus dipercepat searah B"
        ],
        "t2": [
          "Gaya Lorentz tegak lurus kecepatan sehingga mengubah arah, bukan besar kelajuan.",
          "Gaya magnet sejajar gerak.",
          "Gaya magnet melakukan usaha positif terus-menerus.",
          "Gaya magnet menghilangkan energi kinetik."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi usaha oleh gaya magnet."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Bahan feromagnetik berbeda dari paramagnetik karena ....",
        "t1": [
          "Tidak dipengaruhi suhu",
          "Dapat memiliki domain yang tersusun dan mempertahankan magnetisasi kuat",
          "Tidak memiliki momen magnet atomik",
          "Selalu menolak medan magnet"
        ],
        "t2": [
          "Semua bahan magnet memiliki respons identik.",
          "Feromagnetik merupakan diamagnetik kuat.",
          "Domain tidak relevan bagi magnetisasi.",
          "Feromagnetisme melibatkan interaksi kolektif yang menyelaraskan domain dan dapat menghasilkan remanensi."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak membedakan respons material magnetik."
      }
    ]
  },
  {
    "id": "fis-16",
    "bidang": "Fisika",
    "nomor": 16,
    "modul": "Hukum Ampere, Faraday, dan Persamaan Maxwell",
    "aliases": [
      "hukum ampere",
      "faraday",
      "persamaan maxwell",
      "induksi elektromagnetik",
      "lenz",
      "arus perpindahan"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Arus pada kumparan berubah sehingga jarum galvanometer yang terhubung padanya menyimpang. Hal ini menunjukkan ....",
        "t1": [
          "Magnet harus menyentuh kumparan agar arus muncul",
          "Arus induksi muncul karena kawat bertambah massa",
          "Gaya gravitasi mengalir melalui kumparan",
          "Perubahan fluks magnet dapat menginduksi gaya gerak listrik"
        ],
        "t2": [
          "Gravitasi merupakan sumber GGL induksi.",
          "Hukum Faraday mengaitkan GGL induksi dengan laju perubahan fluks magnetik.",
          "Induksi hanya terjadi jika ada kontak langsung.",
          "Massa kawat menentukan arah arus."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi induksi elektromagnetik."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Arah arus induksi pada kumparan mengikuti prinsip bahwa arus tersebut ....",
        "t1": [
          "Selalu searah gerak magnet",
          "Tidak memiliki hubungan dengan perubahan fluks",
          "Menentang perubahan fluks yang menyebabkannya",
          "Selalu memperkuat perubahan fluks"
        ],
        "t2": [
          "Hukum Lenz mencerminkan konservasi energi: respons induksi menentang perubahan fluks.",
          "Arus induksi selalu membantu penyebabnya tanpa batas.",
          "Arah arus hanya ditentukan arah gerak tanpa orientasi kutub.",
          "Arus induksi tidak memiliki arah."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Salah memahami Hukum Lenz."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada celah kapasitor yang sedang diisi, medan listrik berubah walaupun tidak ada arus konduksi melewati celah. Maxwell menjelaskan efek magnetiknya melalui ....",
        "t1": [
          "Gaya apung",
          "Arus perpindahan",
          "Arus massa",
          "Muatan magnetik"
        ],
        "t2": [
          "Medan listrik berubah tidak dapat menimbulkan medan magnet.",
          "Arus perpindahan berarti elektron menembus ruang hampa.",
          "Magnet selalu memiliki muatan magnetik bebas.",
          "Suku arus perpindahan terkait perubahan fluks listrik membuat hukum Ampere konsisten."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi arus perpindahan."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Hukum Faraday dalam bentuk integral menyatakan ....",
        "t1": [
          "∮E·dA = Q/ε₀",
          "∮B·dA = 0 selalu untuk fluks berubah",
          "∮E·dl = −dΦ_B/dt",
          "∮B·dl = −dΦ_E/dt"
        ],
        "t2": [
          "Sirkulasi medan listrik terkait negatif laju perubahan fluks magnetik.",
          "Persamaan Faraday menukar peran medan E dan B.",
          "Hukum Faraday adalah hukum Gauss listrik.",
          "Fluks magnet tidak dapat berubah."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Salah memilih bentuk integral persamaan Maxwell."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Koreksi Maxwell pada hukum Ampere penting karena ....",
        "t1": [
          "Menghilangkan induksi Faraday",
          "Menyertakan arus perpindahan dan menjaga konsistensi kontinuitas muatan",
          "Menghapus hubungan arus dengan medan magnet",
          "Menyatakan muatan listrik tidak kekal"
        ],
        "t2": [
          "Hukum Ampere sudah konsisten untuk semua permukaan tanpa suku tambahan.",
          "Kekekalan muatan tidak berkaitan dengan persamaan Maxwell.",
          "Koreksi Maxwell mengganti Hukum Faraday.",
          "Arus perpindahan melengkapi hukum Ampere pada medan listrik berubah, termasuk celah kapasitor."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak memahami alasan koreksi Maxwell."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dalam ruang hampa tanpa sumber, persamaan Maxwell mengizinkan ....",
        "t1": [
          "Gelombang elektromagnetik dengan medan E dan B saling terkait",
          "Medan listrik harus nol pada semua keadaan",
          "Medan magnet tidak dapat berubah terhadap waktu",
          "Gelombang hanya dapat merambat dalam bahan konduktor"
        ],
        "t2": [
          "Gelombang elektromagnetik hanya memiliki medan listrik.",
          "Konduktor merupakan syarat mutlak perambatan.",
          "Persamaan Maxwell memprediksi gelombang E dan B yang saling membangkitkan dan merambat di vakum.",
          "Persamaan Maxwell tidak mengizinkan gelombang di vakum."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah memahami implikasi persamaan Maxwell."
      }
    ]
  },
  {
    "id": "fis-17",
    "bidang": "Fisika",
    "nomor": 17,
    "modul": "Gelombang Elektromagnetik",
    "aliases": [
      "gelombang elektromagnetik",
      "spektrum elektromagnetik",
      "cahaya",
      "poynting",
      "radiasi"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Cahaya Matahari dapat sampai ke Bumi melalui ruang hampa karena ....",
        "t1": [
          "Ruang hampa sebenarnya berisi air",
          "Gravitasi mengangkut gelombang cahaya",
          "Cahaya adalah gelombang elektromagnetik yang tidak memerlukan medium material",
          "Cahaya membawa udara dari Matahari"
        ],
        "t2": [
          "Gelombang elektromagnetik dapat merambat di vakum melalui medan listrik dan magnet yang berubah.",
          "Semua gelombang wajib memerlukan medium.",
          "Vakum tidak dapat dilalui energi.",
          "Gravitasi merupakan medium cahaya."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi kebutuhan medium."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Gelombang radio dan cahaya tampak termasuk kelompok yang sama karena ....",
        "t1": [
          "Keduanya memiliki frekuensi sama",
          "Keduanya gelombang elektromagnetik",
          "Keduanya gelombang bunyi",
          "Keduanya memerlukan udara"
        ],
        "t2": [
          "Gelombang radio merambat sebagai tekanan udara.",
          "Gelombang elektromagnetik membutuhkan medium.",
          "Semua gelombang elektromagnetik memiliki satu frekuensi.",
          "Keduanya merupakan osilasi medan listrik dan magnet dengan spektrum frekuensi berbeda."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak memahami spektrum elektromagnetik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada gelombang elektromagnetik di vakum, arah medan listrik, medan magnet, dan arah rambat ....",
        "t1": [
          "Saling tegak lurus berpasangan",
          "Semuanya sejajar",
          "E dan B sejajar, tetapi tegak lurus arah rambat",
          "Semua berada pada satu garis"
        ],
        "t2": [
          "Medan listrik dan magnet selalu sejajar.",
          "Arah rambat sejajar dengan salah satu medan.",
          "Gelombang elektromagnetik transversal; E, B, dan vektor rambat saling ortogonal.",
          "Gelombang elektromagnetik longitudinal."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah memahami geometri gelombang elektromagnetik."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Hubungan panjang gelombang λ, frekuensi f, dan cepat rambat c di vakum adalah ....",
        "t1": [
          "c = fλ²",
          "c = fλ",
          "c = f/λ",
          "c = λ/f"
        ],
        "t2": [
          "Frekuensi dibagi panjang gelombang.",
          "Panjang gelombang dibagi frekuensi.",
          "Kuadrat panjang gelombang menjadi faktor.",
          "Kecepatan fase gelombang adalah hasil kali frekuensi dan panjang gelombang."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Salah memahami persamaan gelombang."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Ketika cahaya masuk dari udara ke kaca, frekuensinya ....",
        "t1": [
          "Tetap, sedangkan panjang gelombang dan laju berubah",
          "Bertambah karena medium lebih rapat",
          "Berkurang menjadi nol",
          "Tetap panjang gelombangnya dan frekuensinya berubah"
        ],
        "t2": [
          "Cahaya berhenti di medium lebih rapat.",
          "Panjang gelombang harus tetap di batas medium.",
          "Frekuensi ditentukan sumber dan kontinuitas fase; laju berubah sehingga panjang gelombang berubah.",
          "Frekuensi ditentukan oleh indeks bias medium saja."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi perubahan frekuensi saat pembiasan."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Intensitas gelombang elektromagnetik bidang di vakum sebanding dengan ....",
        "t1": [
          "Amplitudo medan listrik saja",
          "Kuadrat frekuensi tanpa amplitudo",
          "Panjang gelombang saja",
          "Kuadrat amplitudo medan listrik"
        ],
        "t2": [
          "Panjang gelombang sendirian menentukan intensitas.",
          "Vektor Poynting rata-rata sebanding E₀² atau B₀² untuk gelombang bidang.",
          "Energi gelombang berbanding linear amplitudo.",
          "Intensitas hanya ditentukan frekuensi."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Salah memahami energi gelombang EM."
      }
    ]
  },
  {
    "id": "fis-18",
    "bidang": "Fisika",
    "nomor": 18,
    "modul": "Relativitas",
    "aliases": [
      "relativitas",
      "relativitas khusus",
      "dilatasi waktu",
      "lorentz",
      "einstein"
    ],
    "catatan_smp": "Catatan jenjang SMP: Butir SMP menguji prakonsepsi tentang ruang-waktu dan cahaya, bukan perhitungan relativistik formal.",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar (Intuisi)",
        "stem": "Pesawat bergerak sangat cepat relatif terhadap pengamat. Dalam relativitas khusus, jam di pesawat dibandingkan jam pengamat diam ....",
        "t1": [
          "Selalu menunjukkan waktu sama untuk semua pengamat",
          "Terukur berjalan lebih lambat oleh pengamat diam",
          "Selalu lebih cepat",
          "Pasti berhenti"
        ],
        "t2": [
          "Waktu bersifat mutlak dalam semua kerangka.",
          "Gerak cepat menghentikan waktu secara absolut.",
          "Jam bergerak selalu lebih cepat.",
          "Dilatasi waktu merupakan konsekuensi invarian kelajuan cahaya dan transformasi Lorentz."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Intuisi waktu Newtonian."
      },
      {
        "paket": 2,
        "jenis": "Prediksi (Intuisi)",
        "stem": "Dalam relativitas, kelajuan cahaya di vakum bagi pengamat inersial ....",
        "t1": [
          "Sama, tidak bergantung gerak sumber/pengamat",
          "Bertambah jika sumber mendekati pengamat",
          "Berkurang jika pengamat bergerak searah",
          "Sama dengan kelajuan sumber"
        ],
        "t2": [
          "c bergantung pada kecepatan sumber.",
          "c sama dengan laju sumber dalam semua kasus.",
          "Postulat relativitas khusus menyatakan c invariant bagi semua pengamat inersial.",
          "Kecepatan cahaya mengikuti penjumlahan Galilea biasa."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi penjumlahan kecepatan cahaya."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme (Intuisi)",
        "stem": "Dua peristiwa yang simultan bagi satu pengamat ....",
        "t1": [
          "Pasti simultan bagi semua pengamat",
          "Selalu terjadi pada tempat sama",
          "Tidak dapat diamati",
          "Belum tentu simultan bagi pengamat lain yang bergerak relatif"
        ],
        "t2": [
          "Gerak relatif tidak memengaruhi waktu.",
          "Relativitas keserentakan bergantung pada kerangka acuan karena transformasi Lorentz mencampur ruang dan waktu.",
          "Simultanitas adalah sifat mutlak.",
          "Peristiwa simultan harus berlangsung di titik sama."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi keserentakan absolut."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Faktor Lorentz γ untuk kelajuan v adalah ....",
        "t1": [
          "1/√(1 − v²/c²)",
          "√(1 − v²/c²)",
          "1 − v/c",
          "c/v"
        ],
        "t2": [
          "Faktor Lorentz linear terhadap v.",
          "Rasio c/v berlaku di semua kelajuan.",
          "Transformasi Lorentz menghasilkan faktor γ = 1/√(1 − β²), β = v/c.",
          "Akar faktor merupakan kebalikan γ."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah menggunakan faktor Lorentz."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Energi total relativistik partikel bermassa diam m dan momentum p memenuhi ....",
        "t1": [
          "E = pc + mc² selalu",
          "E² = (p/m)² + (mc)²",
          "E = mv²",
          "E² = (pc)² + (mc²)²"
        ],
        "t2": [
          "Energi relativistik sama dengan energi kinetik Newtonian.",
          "Relasi energi-momentum menggabungkan energi total, momentum, dan energi diam.",
          "Energi foton dan partikel bermassa memiliki rumus penjumlahan linear yang sama.",
          "Momentum dibagi massa adalah energi total."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Tidak memahami relasi energi-momentum."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Jika partikel bermassa memiliki kelajuan mendekati c, energi kinetiknya meningkat tajam karena ....",
        "t1": [
          "Kelajuan dapat melewati c dengan gaya kecil",
          "Momentum menjadi nol",
          "γ meningkat tanpa batas saat v mendekati c",
          "Massa diam bertambah hingga tak terhingga menurut semua definisi"
        ],
        "t2": [
          "Energi total γmc² dan energi kinetik (γ − 1)mc² meningkat tajam saat γ membesar.",
          "Massa diam partikel berubah menurut kerangka.",
          "Energi kinetik Newtonian terus berlaku hingga v > c.",
          "Momentum menurun saat kelajuan bertambah."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Salah memahami batas kelajuan relativistik."
      }
    ]
  },
  {
    "id": "fis-19",
    "bidang": "Fisika",
    "nomor": 19,
    "modul": "Bilangan Imajiner dalam Fisika",
    "aliases": [
      "bilangan imajiner",
      "bilangan kompleks",
      "euler",
      "fasor",
      "born"
    ],
    "catatan_smp": "Catatan jenjang SMP: Versi SMP berfungsi sebagai literasi matematika dan diagnosis intuisi tentang representasi kompleks, bukan kurikulum Fisika SMP.",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar (Intuisi)",
        "stem": "Dalam matematika, i didefinisikan sebagai bilangan yang memenuhi ....",
        "t1": [
          "i² = −1",
          "i² = 1",
          "i = 0",
          "i adalah bilangan real positif"
        ],
        "t2": [
          "Akar −1 merupakan bilangan real.",
          "i selalu menyatakan besaran fisik yang tidak nyata.",
          "Bilangan imajiner dibangun sebagai akar kuadrat dari −1.",
          "Bilangan imajiner sama dengan nol."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah memahami definisi bilangan imajiner."
      },
      {
        "paket": 2,
        "jenis": "Prediksi (Intuisi)",
        "stem": "Bilangan kompleks 3 + 4i memiliki modulus ....",
        "t1": [
          "7",
          "1",
          "12",
          "5"
        ],
        "t2": [
          "Modulus sama dengan hasil kali komponen.",
          "Modulus adalah √(3² + 4²) = 5.",
          "Modulus adalah penjumlahan komponen tanpa geometri.",
          "Bagian imajiner diabaikan."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi modulus kompleks."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme (Intuisi)",
        "stem": "Penggunaan bilangan kompleks pada gelombang dapat memudahkan perhitungan karena ....",
        "t1": [
          "Menghilangkan kebutuhan kondisi batas",
          "Mengubah frekuensi menjadi bilangan bulat",
          "Menyatukan amplitudo dan fase dalam representasi matematis",
          "Membuktikan bahwa gelombang tidak nyata"
        ],
        "t2": [
          "Representasi kompleks menyederhanakan operasi fase dan diferensiasi; besaran terukur diambil dari bagian fisik yang sesuai.",
          "Nilai kompleks berarti fenomena tidak dapat diukur.",
          "Fase tidak relevan untuk gelombang.",
          "Bilangan kompleks selalu mengubah frekuensi."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Menganggap bilangan kompleks tidak memiliki kegunaan fisik."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Untuk z = a + ib, kuadrat modulusnya adalah ....",
        "t1": [
          "|z|² = a² − b²",
          "|z|² = a + b",
          "|z|² = ab",
          "|z|² = a² + b²"
        ],
        "t2": [
          "Perkalian komponen cukup menentukan modulus.",
          "z z* = a² + b² merupakan bilangan real nonnegatif.",
          "Konjugat tidak mengubah tanda bagian imajiner dalam hasil kali.",
          "Modulus tidak melibatkan kuadrat."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Salah menggunakan konjugat kompleks."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Fungsi gelombang harmonik e^{i(kx−ωt)} sering digunakan karena ....",
        "t1": [
          "Fase tidak berubah terhadap x atau t",
          "Eksponensial kompleks menghilangkan superposisi",
          "Turunan ruang dan waktu menghasilkan faktor ik dan −iω",
          "Nilai fungsi selalu real"
        ],
        "t2": [
          "Eksponensial kompleks merupakan eigenfungsi operator turunan dan mempermudah representasi fase.",
          "Fungsi kompleks selalu bernilai real.",
          "Fase konstan berarti tidak ada gelombang.",
          "Bilangan kompleks menghalangi superposisi."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak memahami representasi kompleks gelombang."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Jika amplitudo probabilitas ψ kompleks, rapat probabilitas Born diberikan oleh ....",
        "t1": [
          "1/ψ",
          "ψ*ψ = |ψ|²",
          "ψ² tanpa konjugasi",
          "Bagian imajiner ψ saja"
        ],
        "t2": [
          "Kuadrat kompleks dapat kompleks dan bukan probabilitas langsung.",
          "Bagian imajiner saja menentukan peluang umum.",
          "Kebalikan amplitudo merupakan rapat peluang.",
          "Aturan Born memakai modulus kuadrat agar peluang real dan nonnegatif."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi interpretasi amplitudo kompleks."
      }
    ]
  },
  {
    "id": "fis-20",
    "bidang": "Fisika",
    "nomor": 20,
    "modul": "Fenomena Kuantum",
    "aliases": [
      "fenomena kuantum",
      "kuantum",
      "fotolistrik",
      "heisenberg",
      "celah ganda",
      "foton"
    ],
    "catatan_smp": "Catatan jenjang SMP: Versi SMP menilai intuisi awal tentang cahaya, atom, dan probabilitas; rumus kuantum formal hanya digunakan pada SMA/PT.",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar (Intuisi)",
        "stem": "Pada percobaan celah ganda, elektron dikirim satu per satu dan membentuk pola interferensi setelah banyak deteksi. Hal ini menunjukkan ....",
        "t1": [
          "Setiap elektron harus berupa bola klasik yang membelah",
          "Elektron saling bertumbukan di udara",
          "Pola terbentuk karena layar bergelombang",
          "Amplitudo kuantum dapat berinterferensi"
        ],
        "t2": [
          "Layar menentukan pola secara mekanik.",
          "Penjumlahan amplitudo untuk alternatif lintasan menghasilkan interferensi meski deteksi partikel bersifat lokal.",
          "Partikel klasik yang tidak berinteraksi tidak menghasilkan pola interferensi.",
          "Interferensi memerlukan elektron datang bersamaan."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Menyederhanakan dualitas gelombang-partikel."
      },
      {
        "paket": 2,
        "jenis": "Prediksi (Intuisi)",
        "stem": "Energi cahaya pada foton bergantung pada frekuensi. Cahaya berfrekuensi lebih tinggi memiliki foton dengan ....",
        "t1": [
          "Energi sama untuk semua frekuensi",
          "Massa diam lebih besar",
          "Energi lebih besar",
          "Energi lebih kecil"
        ],
        "t2": [
          "Energi foton E = hf sehingga sebanding dengan frekuensi.",
          "Energi foton bergantung hanya intensitas.",
          "Frekuensi lebih tinggi berarti energi lebih kecil.",
          "Foton memiliki massa diam yang menentukan energi."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi energi foton."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme (Intuisi)",
        "stem": "Dalam model sederhana atom, elektron tidak dapat memiliki sembarang energi melainkan ....",
        "t1": [
          "Energi sama dengan inti untuk semua keadaan",
          "Keadaan energi tertentu yang terkuantisasi",
          "Semua nilai energi kontinu tanpa batasan",
          "Energi nol di semua orbit"
        ],
        "t2": [
          "Semua sistem kuantum selalu memiliki spektrum kontinu.",
          "Elektron tidak memiliki energi.",
          "Energi elektron tidak bergantung keadaan.",
          "Sistem terikat kuantum memiliki keadaan eigen energi diskret pada kondisi tertentu."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi kuantisasi energi."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Dalam efek fotolistrik, jika frekuensi cahaya di bawah frekuensi ambang, peningkatan intensitas ....",
        "t1": [
          "Pasti menghasilkan emisi elektron",
          "Mengubah fungsi kerja logam menjadi nol",
          "Tidak menyebabkan elektron terlepas pada model satu-foton",
          "Selalu meningkatkan energi kinetik maksimum elektron"
        ],
        "t2": [
          "Energi setiap foton hf tetap di bawah fungsi kerja; penambahan jumlah foton tidak menaikkan energi per foton.",
          "Intensitas menentukan energi masing-masing foton.",
          "Jumlah foton yang banyak selalu cukup untuk mengeluarkan elektron dalam model satu-foton.",
          "Fungsi kerja hilang jika intensitas cukup besar."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi intensitas-frekuensi efek fotolistrik."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Prinsip ketidakpastian Heisenberg untuk posisi dan momentum menyatakan ....",
        "t1": [
          "Ketidakpastian semata-mata akibat alat ukur kasar",
          "ΔxΔp ≥ ħ/2",
          "ΔxΔp = 0",
          "Δx = Δp untuk semua partikel"
        ],
        "t2": [
          "Posisi dan momentum dapat diketahui tepat bersamaan.",
          "Ketidakpastian adalah kesalahan eksperimen saja.",
          "Besaran ketidakpastian harus sama.",
          "Ketidakpastian merupakan batas struktur keadaan kuantum, bukan hanya keterbatasan instrumen."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi prinsip ketidakpastian."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Untuk partikel dalam kotak satu dimensi tak hingga, tingkat energi ....",
        "t1": [
          "Diskret dan meningkat sebanding n²",
          "Kontinu dan tidak bergantung panjang kotak",
          "Sama untuk semua n",
          "Menurun saat n meningkat"
        ],
        "t2": [
          "Semua keadaan eigen memiliki energi sama.",
          "Energi menurun dengan bilangan kuantum.",
          "Kondisi batas menghasilkan bilangan gelombang terkuantisasi dan E_n ∝ n²/L².",
          "Energi partikel bebas dan terkurung selalu kontinu."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Tidak memahami kuantisasi pada sistem terikat."
      }
    ]
  },
  {
    "id": "bio-01",
    "bidang": "Biologi",
    "nomor": 1,
    "modul": "Genetika Dasar",
    "aliases": [
      "genetika dasar",
      "mendel",
      "pewarisan sifat",
      "persilangan",
      "alel"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada tanaman, alel T menyebabkan batang tinggi dan dominan terhadap t (pendek). Persilangan Tt × tt menghasilkan peluang tanaman pendek ....",
        "t1": [
          "25%",
          "100%",
          "50%",
          "0%"
        ],
        "t2": [
          "Gamete induk Tt adalah T dan t, sedangkan induk tt hanya t; setengah keturunan tt.",
          "Alel dominan selalu menghilangkan alel resesif.",
          "Induk tinggi pasti menghasilkan seluruh keturunan tinggi.",
          "Alel resesif hanya diwariskan induk betina."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi dominansi dan peluang pewarisan."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Anak memperoleh satu salinan gen untuk suatu lokus dari ....",
        "t1": [
          "Lingkungan langsung",
          "Masing-masing orang tua biologis",
          "Hanya ibu",
          "Hanya ayah"
        ],
        "t2": [
          "Semua gen diwariskan hanya melalui ovum.",
          "Sel sperma tidak membawa gen.",
          "Lingkungan menggantikan alel orang tua.",
          "Pada pewarisan seksual, satu alel autosomal umumnya berasal dari setiap orang tua."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak memahami kontribusi kedua orang tua."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dua orang tua tidak menunjukkan kelainan resesif autosomal, tetapi memiliki anak dengan kelainan tersebut. Kemungkinan genotipe orang tua adalah ....",
        "t1": [
          "Keduanya heterozigot pembawa",
          "Keduanya homozigot dominan",
          "Salah satu pasti tidak memiliki alel",
          "Keduanya homozigot resesif"
        ],
        "t2": [
          "Genotipe homozigot dominan menghasilkan keturunan resesif.",
          "Kelainan resesif hanya muncul karena mutasi baru.",
          "Anak resesif dapat menerima alel resesif dari kedua orang tua pembawa yang fenotipnya normal.",
          "Alel resesif tidak dapat diturunkan oleh orang normal."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi pembawa sifat resesif."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Persilangan AaBb × AaBb dengan asortasi bebas menghasilkan peluang aabb sebesar ....",
        "t1": [
          "3/16",
          "1/16",
          "1/4",
          "1/8"
        ],
        "t2": [
          "Peluang kedua lokus dijumlahkan.",
          "Peluang satu alel resesif sama dengan peluang dua lokus resesif.",
          "Peluang aabb sama dengan rasio fenotipe dominan.",
          "Peluang aa = 1/4 dan bb = 1/4; keduanya independen sehingga 1/16."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Kesalahan peluang dihibrid."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Jika suatu sifat terpaut kromosom X bersifat resesif, laki-laki lebih sering menampakkan sifat tersebut karena ....",
        "t1": [
          "Laki-laki hanya memiliki satu kromosom X sehingga alel resesif pada X terekspresi",
          "Laki-laki memiliki dua kromosom X",
          "Kromosom Y selalu membawa alel dominan",
          "Alel resesif hanya aktif pada laki-laki karena hormon"
        ],
        "t2": [
          "Kromosom Y menutupi alel resesif X.",
          "Dominansi ditentukan hanya hormon.",
          "Laki-laki XY hemizigot untuk banyak gen pada X, sehingga tidak memiliki alel kedua yang menutupi alel resesif.",
          "Laki-laki memiliki dua salinan gen X."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi pewarisan terpaut X."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pemetaan gen menggunakan frekuensi rekombinasi. Frekuensi rekombinasi 12% menunjukkan jarak peta sekitar ....",
        "t1": [
          "6 cM",
          "24 cM",
          "88 cM",
          "12 cM"
        ],
        "t2": [
          "Jarak peta kebalikan rekombinasi.",
          "Untuk frekuensi rekombinasi rendah, 1% rekombinasi diperkirakan setara 1 cM.",
          "Jarak peta setengah frekuensi.",
          "Frekuensi harus dikurangi dari 100%."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Salah membaca frekuensi rekombinasi."
      }
    ]
  },
  {
    "id": "bio-02",
    "bidang": "Biologi",
    "nomor": 2,
    "modul": "Genetika Lanjut",
    "aliases": [
      "genetika lanjut",
      "pautan gen",
      "mutasi",
      "epigenetik",
      "hardy-weinberg",
      "nondisjunction"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Jika dua gen diwariskan bersama lebih sering daripada kombinasi acaknya, kemungkinan kedua gen ....",
        "t1": [
          "Hanya diwariskan melalui sitoplasma",
          "Terpaut pada kromosom yang sama",
          "Selalu berada pada kromosom berbeda",
          "Tidak memiliki alel"
        ],
        "t2": [
          "Gen pada kromosom berbeda selalu terpaut.",
          "Gen yang terpaut tidak memiliki alel.",
          "Semua gen diwariskan melalui mitokondria.",
          "Gen pada kromosom yang sama cenderung diwariskan bersama, kecuali dipisahkan rekombinasi."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi pautan gen."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Ketika kromosom homolog bertukar segmen pada meiosis, peristiwa itu disebut ....",
        "t1": [
          "Pindah silang",
          "Replikasi DNA",
          "Transkripsi",
          "Translasi"
        ],
        "t2": [
          "Transkripsi menukar segmen kromosom.",
          "Translasi berlangsung di kromosom.",
          "Pindah silang terjadi antara kromatid non-saudara kromosom homolog pada profase I meiosis.",
          "Pindah silang menggandakan seluruh genom."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Mencampur proses molekuler dan meiosis."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Mutasi pada sel tubuh umumnya ....",
        "t1": [
          "Selalu diwariskan ke semua keturunan",
          "Mengubah semua sel tubuh secara serentak",
          "Tidak dapat memengaruhi fungsi sel",
          "Tidak diwariskan kepada keturunan melalui gamet"
        ],
        "t2": [
          "Mutasi selalu netral dan tanpa efek.",
          "Mutasi somatik terjadi pada garis sel tubuh, bukan garis germinal yang menghasilkan gamet.",
          "Semua mutasi otomatis masuk ke gamet.",
          "Mutasi pada satu sel mengubah seluruh organisme."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Tidak membedakan mutasi somatik dan germinal."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada organisme diploid, nondisjunction meiosis I menghasilkan gamet dengan jumlah kromosom ....",
        "t1": [
          "n + 1 atau n − 1",
          "Semua n normal",
          "Semua 2n",
          "Hanya n + 2"
        ],
        "t2": [
          "Nondisjunction menggandakan seluruh genom menjadi 2n pada semua gamet.",
          "Hanya satu gamet terpengaruh.",
          "Kegagalan pemisahan kromosom homolog pada meiosis I membuat semua gamet hasilnya aneuploid (n + 1 atau n − 1).",
          "Meiosis I tidak memisahkan kromatid saudara dan semua gamet tetap normal."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi nondisjunction."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Regulasi ekspresi gen eukariotik dapat terjadi pada tingkat epigenetik melalui ....",
        "t1": [
          "Penggantian semua basa DNA dengan RNA",
          "Peleburan kromosom menjadi protein",
          "Penghentian seluruh replikasi sel",
          "Modifikasi histon dan metilasi DNA"
        ],
        "t2": [
          "Regulasi gen hanya terjadi setelah translasi.",
          "Modifikasi kromatin memengaruhi akses faktor transkripsi tanpa mengubah urutan basa DNA.",
          "Epigenetik selalu mengubah urutan nukleotida.",
          "Histon tidak berinteraksi dengan DNA."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Tidak memahami regulasi epigenetik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dalam populasi besar yang memenuhi kesetimbangan Hardy-Weinberg, frekuensi heterozigot adalah ....",
        "t1": [
          "q²",
          "p + q",
          "2pq",
          "p²"
        ],
        "t2": [
          "Frekuensi genotipe heterozigot pada dua alel adalah 2pq dengan p + q = 1.",
          "p² merupakan heterozigot.",
          "q² merupakan frekuensi alel resesif saja.",
          "p + q adalah frekuensi seluruh genotipe heterozigot."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Salah menggunakan persamaan Hardy-Weinberg."
      }
    ]
  },
  {
    "id": "bio-03",
    "bidang": "Biologi",
    "nomor": 3,
    "modul": "Virus",
    "aliases": [
      "virus",
      "bakteriofag",
      "litik",
      "lisogenik",
      "retrovirus"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Virus influenza hanya dapat memperbanyak diri di dalam sel inang karena ....",
        "t1": [
          "Memanfaatkan mesin sintesis dan metabolisme sel inang",
          "Memiliki seluruh organel untuk hidup mandiri",
          "Membelah diri seperti bakteri di udara",
          "Menghasilkan makanan melalui fotosintesis"
        ],
        "t2": [
          "Replikasi virus adalah pembelahan biner.",
          "Virus merupakan organisme fotosintetik.",
          "Virus tidak memiliki sistem seluler lengkap untuk replikasi mandiri.",
          "Virus memiliki ribosom dan mitokondria lengkap."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi sifat aseluler virus."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Antibiotik tidak efektif untuk mengobati infeksi virus karena ....",
        "t1": [
          "Virus memiliki dinding sel peptidoglikan lebih kuat",
          "Virus tidak memiliki materi genetik",
          "Antibiotik hanya bekerja pada sel tumbuhan",
          "Target antibiotik umumnya proses/struktur khas bakteri"
        ],
        "t2": [
          "Antibiotik khusus bekerja pada kloroplas.",
          "Virus tidak memiliki struktur bakteri seperti ribosom dan dinding peptidoglikan yang menjadi sasaran banyak antibiotik.",
          "Antibiotik selalu membunuh semua patogen.",
          "Virus tidak membawa asam nukleat."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi penggunaan antibiotik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Materi genetik virus dapat berupa ....",
        "t1": [
          "Hanya protein",
          "Hanya lipid",
          "DNA atau RNA",
          "Hanya DNA dan RNA sekaligus pada semua virus"
        ],
        "t2": [
          "Genom virus dapat berupa DNA atau RNA, dengan variasi untai dan bentuk.",
          "Semua virus memiliki dua jenis genom sekaligus.",
          "Kapsid merupakan materi genetik.",
          "Virus tidak memiliki asam nukleat."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi komposisi virus."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Retrovirus menggunakan enzim transkriptase balik untuk ....",
        "t1": [
          "Menyintesis RNA dari protein",
          "Menggandakan kapsid menjadi DNA",
          "Memotong DNA inang menjadi asam amino",
          "Menyintesis DNA dari cetakan RNA"
        ],
        "t2": [
          "DNA diubah menjadi asam amino.",
          "Reverse transcriptase mengubah informasi RNA menjadi DNA yang dapat berintegrasi atau ditranskripsi.",
          "Informasi genetik mengalir hanya protein ke RNA.",
          "Kapsid merupakan cetakan DNA."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi aliran informasi genetik virus."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada siklus lisogenik bakteriofag, genom virus ....",
        "t1": [
          "Tidak memasuki sel inang",
          "Berubah menjadi organel bakteri",
          "Dapat berintegrasi ke genom bakteri sebagai profag",
          "Langsung melisis sel pada semua keadaan"
        ],
        "t2": [
          "Genom fag dapat berada laten sebagai bagian DNA bakteri dan bereplikasi bersama genom inang.",
          "Lisogenik dan litik merupakan proses identik.",
          "Virus tidak memasukkan genom ke sel.",
          "Profag adalah organel yang menghasilkan ATP."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Tidak membedakan siklus litik dan lisogenik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Perubahan antigen permukaan virus influenza dapat menyulitkan respons imun karena ....",
        "t1": [
          "Virus kehilangan seluruh protein permukaan",
          "Antibodi yang terbentuk sebelumnya mungkin mengenali antigen dengan kurang efektif",
          "Antibodi berubah menjadi virus baru",
          "Sel imun berhenti memiliki reseptor"
        ],
        "t2": [
          "Antibodi secara langsung berubah menjadi genom virus.",
          "Reseptor imun tidak pernah mengenali antigen.",
          "Virus tanpa protein permukaan tetap bereplikasi dengan cara sama.",
          "Variasi antigenik mengubah epitop sehingga pengenalan oleh antibodi dapat berkurang."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi variasi antigenik dan imunitas."
      }
    ]
  },
  {
    "id": "bio-04",
    "bidang": "Biologi",
    "nomor": 4,
    "modul": "Sel Makhluk Hidup (2D & 3D)",
    "aliases": [
      "sel makhluk hidup",
      "sel 2d",
      "sel 3d",
      "organel sel",
      "membran sel",
      "sel tumbuhan",
      "sel hewan"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Sel tumbuhan tampak memiliki dinding sel, kloroplas, dan vakuola besar. Struktur yang memberi kekuatan mekanik utama adalah ....",
        "t1": [
          "Kloroplas",
          "Ribosom",
          "Nukleolus",
          "Dinding sel"
        ],
        "t2": [
          "Nukleolus mengatur tekanan turgor.",
          "Dinding sel tersusun terutama dari selulosa dan membantu mempertahankan bentuk serta ketahanan mekanik.",
          "Kloroplas menyusun lapisan pelindung luar.",
          "Ribosom membentuk kerangka sel."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Mencampur fungsi organel."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Dalam model 3D sel, organel yang tampak seperti tumpukan kantong pipih dan berperan memodifikasi serta mengemas protein adalah ....",
        "t1": [
          "Lisosom",
          "Sentriol",
          "Badan Golgi",
          "Mitokondria"
        ],
        "t2": [
          "Badan Golgi memodifikasi, menyortir, dan mengemas molekul untuk tujuan tertentu.",
          "Mitokondria mengemas protein untuk sekresi.",
          "Lisosom melakukan fotosintesis.",
          "Sentriol menyintesis protein sekretori."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi bentuk dan fungsi organel."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Sel darah merah manusia matang tidak memiliki inti. Dampaknya adalah ....",
        "t1": [
          "Tidak dapat mengikat oksigen",
          "Ruang lebih besar untuk hemoglobin, tetapi tidak dapat membelah atau memperbaiki diri seperti sel berinti",
          "Mampu membelah lebih cepat",
          "Dapat melakukan fotosintesis"
        ],
        "t2": [
          "Tanpa inti sel tidak memiliki fungsi.",
          "Sel darah merah menggunakan kloroplas.",
          "Hemoglobin hanya disimpan di inti.",
          "Kehilangan inti memberi ruang bagi hemoglobin tetapi membatasi sintesis protein dan pembelahan."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak memahami adaptasi struktur-fungsi sel."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Protein yang akan disekresikan dari sel umumnya disintesis oleh ribosom yang ....",
        "t1": [
          "Berada di matriks mitokondria",
          "Terletak di nukleolus",
          "Terikat pada retikulum endoplasma kasar",
          "Bebas di sitosol saja"
        ],
        "t2": [
          "Ribosom pada RE kasar mensintesis protein yang memasuki jalur sekretori.",
          "Protein sekretori seluruhnya dibuat di inti.",
          "Mitokondria memproduksi semua protein sekretori.",
          "Nukleolus adalah tempat translasi protein."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi jalur sintesis dan sekresi protein."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Membran plasma bersifat selektif permeabel terutama karena ....",
        "t1": [
          "Membran hanya dapat dilalui air",
          "Lapisan ganda fosfolipid dan protein transpor mengatur perpindahan zat",
          "Tersusun dari selulosa kaku tanpa pori",
          "Semua molekul melewati membran bebas"
        ],
        "t2": [
          "Membran plasma merupakan dinding sel selulosa.",
          "Semua zat bergerak bebas tanpa seleksi.",
          "Hanya molekul air dapat melintasi membran.",
          "Bagian hidrofobik fosfolipid membatasi zat polar, sedangkan protein kanal/pembawa memediasi transport tertentu."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak memahami model mosaik fluida."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Perbedaan utama mikroskop elektron transmisi (TEM) dan pemindaian (SEM) adalah ....",
        "t1": [
          "TEM menampilkan ultrastruktur bagian dalam irisan; SEM menampilkan permukaan/topografi",
          "TEM hanya untuk organisme hidup; SEM hanya untuk sel mati",
          "SEM memiliki resolusi selalu lebih tinggi dalam melihat organel internal",
          "Keduanya menghasilkan citra 3D identik"
        ],
        "t2": [
          "SEM digunakan untuk melihat bagian dalam irisan secara transmisi.",
          "Keduanya memiliki prinsip citra sama.",
          "TEM melewatkan elektron melalui sampel tipis; SEM memindai permukaan dan menghasilkan informasi topografi.",
          "TEM hanya mengamati permukaan."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi teknik pencitraan sel."
      }
    ]
  },
  {
    "id": "bio-05",
    "bidang": "Biologi",
    "nomor": 5,
    "modul": "Protista",
    "aliases": [
      "protista",
      "amoeba",
      "euglena",
      "plasmodium",
      "diatom",
      "alga"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Euglena memiliki kloroplas dan dapat bergerak menggunakan flagelum. Organisme ini menunjukkan ....",
        "t1": [
          "Ciri hewan multiseluler",
          "Ciri jamur yang membentuk hifa",
          "Ciri fotosintetik dan motil pada satu organisme eukariotik",
          "Ciri bakteri tanpa inti"
        ],
        "t2": [
          "Euglena merupakan protista eukariotik dengan flagelum dan kemampuan fotosintesis pada kondisi tertentu.",
          "Kloroplas hanya terdapat pada tumbuhan tingkat tinggi.",
          "Flagelum selalu berarti bakteri.",
          "Protista selalu multiseluler."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi keragaman Protista."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Amoeba bergerak dengan membentuk kaki semu. Struktur itu disebut ....",
        "t1": [
          "Hifa",
          "Pseudopodia",
          "Silia",
          "Flagelum"
        ],
        "t2": [
          "Silia merupakan penjuluran lebar sementara.",
          "Flagelum merupakan gerak aliran sitoplasma tanpa struktur.",
          "Hifa merupakan alat gerak Amoeba.",
          "Pseudopodia merupakan penjuluran sitoplasma untuk pergerakan dan penangkapan makanan."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi alat gerak protista."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Protista mirip jamur dapat berperan sebagai pengurai karena ....",
        "t1": [
          "Menguraikan bahan organik dan menyerap hasilnya",
          "Menghasilkan makanan dengan fotosintesis saja",
          "Tidak berinteraksi dengan bahan organik",
          "Selalu menjadi predator vertebrata"
        ],
        "t2": [
          "Semua protista berfotosintesis.",
          "Protista tidak memiliki peran ekologi.",
          "Sebagian protista mirip jamur bersifat saprotrof pada bahan organik.",
          "Pengurai hanya bakteri dan hewan."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi peran ekologis protista."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada Plasmodium, reproduksi seksual utama berlangsung di ....",
        "t1": [
          "Air tawar",
          "Nyamuk Anopheles betina",
          "Eritrosit manusia",
          "Hati manusia"
        ],
        "t2": [
          "Semua fase seksual malaria berlangsung dalam eritrosit manusia.",
          "Nyamuk hanya menjadi tempat penyimpanan parasit.",
          "Plasmodium bereproduksi seksual di air.",
          "Siklus seksual Plasmodium berlangsung di tubuh nyamuk vektor; manusia menjadi tempat fase aseksual."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi daur hidup Plasmodium."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Diatom memiliki dinding sel khas yang tersusun dari ....",
        "t1": [
          "Silika",
          "Kitin",
          "Selulosa murni",
          "Peptidoglikan"
        ],
        "t2": [
          "Dindingnya sama dengan bakteri.",
          "Diatom tidak memiliki dinding sel.",
          "Frustul diatom tersusun dari silika dan memiliki dua bagian yang saling menutup.",
          "Diatom merupakan jamur berkitin."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi struktur diatom."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Ledakan populasi alga tertentu di perairan dapat menurunkan oksigen terlarut setelah biomassa mati karena ....",
        "t1": [
          "Fotosintesis terus meningkat saat alga mati",
          "Alga mengubah oksigen menjadi nitrogen secara langsung",
          "Cahaya menghilangkan seluruh oksigen",
          "Penguraian oleh mikroorganisme menggunakan oksigen"
        ],
        "t2": [
          "Cahaya mengikat oksigen secara kimia.",
          "Respirasi dan dekomposisi biomassa meningkatkan kebutuhan oksigen biologis.",
          "Kematian alga selalu menambah oksigen.",
          "Oksigen terlarut tidak dipengaruhi dekomposisi."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi eutrofikasi dan oksigen terlarut."
      }
    ]
  },
  {
    "id": "bio-06",
    "bidang": "Biologi",
    "nomor": 6,
    "modul": "Kingdom Animalia",
    "aliases": [
      "kingdom animalia",
      "animalia",
      "hewan",
      "vertebrata",
      "invertebrata",
      "chordata"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Hewan yang memiliki tulang belakang termasuk kelompok ....",
        "t1": [
          "Cnidaria",
          "Vertebrata",
          "Invertebrata",
          "Porifera"
        ],
        "t2": [
          "Semua hewan memiliki tulang belakang.",
          "Vertebrata berarti hewan bertubuh lunak.",
          "Porifera merupakan kelompok vertebrata.",
          "Vertebrata memiliki kolumna vertebralis; banyak hewan lain tidak memilikinya."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi klasifikasi hewan."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Cacing tanah memiliki tubuh bersegmen. Ciri tersebut mengarah pada filum ....",
        "t1": [
          "Annelida",
          "Nematoda",
          "Platyhelminthes",
          "Mollusca"
        ],
        "t2": [
          "Platyhelminthes memiliki tubuh silindris bersegmen.",
          "Mollusca selalu memiliki segmen berulang.",
          "Annelida memiliki segmentasi tubuh yang jelas.",
          "Nematoda memiliki tubuh bersegmen."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Salah mengidentifikasi ciri filum."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Serangga memiliki tiga pasang kaki dan tubuh umumnya terbagi menjadi ....",
        "t1": [
          "Kepala dan satu badan tanpa segmen",
          "Sefalotoraks dan ekor saja",
          "Kepala, dada, dan empat ruas kaki",
          "Kepala, toraks, dan abdomen"
        ],
        "t2": [
          "Kaki serangga melekat pada abdomen.",
          "Rencana tubuh serangga khas terdiri atas kepala, toraks, abdomen dan tiga pasang kaki pada toraks.",
          "Semua Arthropoda memiliki empat pasang kaki.",
          "Serangga tidak memiliki segmentasi tubuh."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi ciri kelas Insecta."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Ciri utama chordata setidaknya pada satu tahap perkembangan adalah ....",
        "t1": [
          "Notokorda",
          "Eksoskeleton kitin",
          "Sistem ambulakral",
          "Sel penyengat"
        ],
        "t2": [
          "Sistem ambulakral adalah ciri semua vertebrata.",
          "Sel penyengat merupakan karakter chordata.",
          "Chordata memiliki notokorda, tali saraf dorsal berongga, celah faring, dan ekor pascaanal pada suatu tahap.",
          "Notokorda hanya ada pada Arthropoda."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi karakter diagnostik Chordata."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada filogeni hewan, kemiripan embrional dapat membantu klasifikasi karena ....",
        "t1": [
          "Selalu membuktikan dua hewan satu spesies",
          "Tidak dipengaruhi sejarah evolusi",
          "Hanya menunjukkan habitat yang sama",
          "Dapat mencerminkan homologi dan kekerabatan evolusioner"
        ],
        "t2": [
          "Habitat menentukan seluruh struktur embrio.",
          "Karakter perkembangan yang homolog dapat menjadi bukti hubungan evolusi, jika dianalisis bersama data lain.",
          "Kemiripan embrio selalu berarti spesies identik.",
          "Perkembangan embrio tidak terkait kekerabatan."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi bukti filogenetik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Hewan deuterostomia ditandai oleh pola perkembangan ketika ....",
        "t1": [
          "Tidak mengalami gastrulasi",
          "Tidak membentuk rongga tubuh",
          "Blastopor umumnya berkembang menjadi anus",
          "Blastopor selalu menjadi mulut"
        ],
        "t2": [
          "Pada deuterostomia, blastopor umumnya menjadi anus dan mulut terbentuk kemudian.",
          "Protostomia dan deuterostomia memiliki perkembangan identik.",
          "Deuterostomia tidak mengalami pembentukan lapisan embrional.",
          "Semua hewan deuterostomia tidak memiliki rongga tubuh."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi perkembangan embrio hewan."
      }
    ]
  },
  {
    "id": "bio-07",
    "bidang": "Biologi",
    "nomor": 7,
    "modul": "Sistem Gerak (2D & 3D)",
    "aliases": [
      "sistem gerak",
      "rangka",
      "otot",
      "sendi",
      "sarkomer",
      "tulang"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Saat lengan bawah ditekuk, bisep berkontraksi dan trisep relaksasi. Kedua otot disebut ....",
        "t1": [
          "Antagonis",
          "Sinergis",
          "Involunter",
          "Polos"
        ],
        "t2": [
          "Otot rangka merupakan otot polos.",
          "Otot tidak bekerja melalui sendi.",
          "Otot antagonis menghasilkan gerak berlawanan pada sendi.",
          "Otot sinergis selalu bekerja berlawanan."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi pasangan otot."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Tulang panjang dapat tumbuh memanjang terutama pada ....",
        "t1": [
          "Periosteum saja",
          "Rongga sumsum",
          "Tendon",
          "Lempeng epifisis"
        ],
        "t2": [
          "Periosteum hanya membuat tulang memanjang.",
          "Lempeng epifisis merupakan daerah pertumbuhan panjang tulang melalui pembelahan dan osifikasi.",
          "Tendon menghasilkan pemanjangan tulang.",
          "Rongga sumsum menjadi tempat pertumbuhan panjang."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi pertumbuhan tulang."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada model rangka 3D, jaringan yang menghubungkan otot ke tulang adalah ....",
        "t1": [
          "Kartilago artikular",
          "Sumsum tulang",
          "Tendon",
          "Ligamen"
        ],
        "t2": [
          "Tendon menghubungkan otot dengan tulang; ligamen menghubungkan tulang dengan tulang.",
          "Ligamen menghubungkan otot ke tulang.",
          "Kartilago menghubungkan otot ke tulang.",
          "Sumsum tulang membentuk sendi."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi jaringan penyusun sistem gerak."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada sarkomer yang berkontraksi, perubahan yang benar adalah ....",
        "t1": [
          "Pita A menyempit hingga hilang",
          "Filamen aktin dan miosin memendek",
          "Garis Z saling menjauh",
          "Garis Z mendekat, pita I dan zona H menyempit; pita A relatif tetap"
        ],
        "t2": [
          "Kontraksi memperlebar zona H.",
          "Filamen bergeser satu sama lain; panjang filamen tidak berubah, tetapi tumpang tindih meningkat.",
          "Pita A merepresentasikan panjang aktin saja.",
          "Filamen protein memendek secara fisik."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi model filamen geser."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Osteoporosis meningkatkan risiko fraktur karena ....",
        "t1": [
          "Produksi sel darah merah selalu meningkat",
          "Kartilago berubah menjadi tendon",
          "Massa dan mikroarsitektur tulang menurun",
          "Tulang menjadi terlalu padat dan elastis"
        ],
        "t2": [
          "Kehilangan massa tulang dan perubahan mikroarsitektur menurunkan kekuatan mekanik.",
          "Osteoporosis berarti pertumbuhan tulang berlebihan.",
          "Kekuatan tulang tidak berkaitan dengan mikroarsitektur.",
          "Tendon menggantikan jaringan tulang."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi hubungan struktur dan kekuatan tulang."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Gaya otot menghasilkan momen pada sendi yang bergantung pada ....",
        "t1": [
          "Frekuensi impuls saraf saja",
          "Besar gaya dan lengan momen terhadap sumbu sendi",
          "Besar massa otot saja",
          "Panjang tulang tanpa arah gaya"
        ],
        "t2": [
          "Torsi sama dengan massa otot.",
          "Arah gaya tidak memengaruhi momen.",
          "Frekuensi saraf langsung sama dengan torsi.",
          "Momen gaya adalah perkalian gaya dengan lengan momen tegak lurus terhadap sumbu."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak mengintegrasikan biomekanika rotasi."
      }
    ]
  },
  {
    "id": "bio-08",
    "bidang": "Biologi",
    "nomor": 8,
    "modul": "Sistem Pencernaan dan Nutrisi",
    "aliases": [
      "sistem pencernaan",
      "pencernaan dan nutrisi",
      "nutrisi",
      "enzim pencernaan",
      "usus halus"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pencernaan pati dimulai di mulut oleh enzim ....",
        "t1": [
          "Pepsin",
          "Lipase pankreas",
          "Tripsin",
          "Amilase saliva"
        ],
        "t2": [
          "Tripsin bekerja pada pati.",
          "Amilase saliva menghidrolisis ikatan pada pati menjadi molekul lebih sederhana.",
          "Pepsin mencerna karbohidrat.",
          "Lipase bekerja utama pada protein."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi enzim pencernaan."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Sebagian besar penyerapan nutrien hasil pencernaan berlangsung di ....",
        "t1": [
          "Kerongkongan",
          "Usus besar",
          "Usus halus",
          "Lambung"
        ],
        "t2": [
          "Vili dan mikrovili memperluas permukaan absorpsi usus halus.",
          "Lambung memiliki permukaan utama untuk semua nutrien.",
          "Kerongkongan menyerap sebagian besar zat makanan.",
          "Usus besar menyerap sebagian besar asam amino dan glukosa."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi lokasi absorpsi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Protein dalam makanan terutama dibutuhkan untuk ....",
        "t1": [
          "Menggantikan seluruh fungsi vitamin",
          "Pertumbuhan dan perbaikan jaringan serta sintesis molekul fungsional",
          "Sumber energi satu-satunya",
          "Membentuk oksigen di paru"
        ],
        "t2": [
          "Protein hanya berfungsi sebagai bahan bakar.",
          "Protein membentuk gas oksigen.",
          "Vitamin dapat selalu menggantikan asam amino esensial.",
          "Asam amino menjadi bahan pembangun protein tubuh, enzim, dan molekul lain."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi fungsi makronutrien."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada usus halus, asam lemak rantai panjang dan monogliserida umumnya ....",
        "t1": [
          "Diubah menjadi asam amino",
          "Tidak dapat melewati membran sel",
          "Diserap ke enterosit, dirakit menjadi trigliserida, lalu dikemas dalam kilomikron",
          "Langsung masuk kapiler darah sebagai glukosa"
        ],
        "t2": [
          "Lipid rantai panjang dikemas sebagai kilomikron dan masuk ke pembuluh limfa sebelum sirkulasi darah.",
          "Semua lipid masuk kapiler sebagai molekul utuh.",
          "Lipid dicerna menjadi asam amino.",
          "Enterosit tidak melakukan pemrosesan lipid."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi absorpsi dan transport lipid."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Vitamin larut lemak (A, D, E, K) berbeda dari vitamin larut air karena ....",
        "t1": [
          "Hanya disintesis oleh bakteri usus",
          "Absorpsinya berkaitan dengan penyerapan lipid dan dapat disimpan lebih lama",
          "Semuanya langsung diekskresikan melalui urin",
          "Tidak memerlukan pencernaan lemak"
        ],
        "t2": [
          "Vitamin larut lemak selalu mudah larut dalam plasma.",
          "Penyerapan vitamin tidak berkaitan dengan lipid.",
          "Vitamin larut lemak semuanya disintesis tubuh.",
          "Vitamin larut lemak diserap bersama lipid dan dapat tersimpan pada jaringan, sehingga berisiko akumulasi."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi klasifikasi dan absorpsi vitamin."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Peningkatan glukosa darah setelah makan merangsang sel beta pankreas melepaskan insulin yang ....",
        "t1": [
          "Meningkatkan pengambilan glukosa oleh jaringan dan penyimpanan sebagai glikogen",
          "Meningkatkan glukoneogenesis hati",
          "Menghambat seluruh pengambilan glukosa",
          "Mengubah glukosa menjadi protein secara langsung"
        ],
        "t2": [
          "Insulin menutup seluruh transporter glukosa.",
          "Glukosa langsung menjadi protein tanpa metabolisme.",
          "Insulin mendukung uptake glukosa pada jaringan responsif dan proses penyimpanan glikogen.",
          "Insulin menaikkan glukosa darah dengan memecah glikogen."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi regulasi homeostasis glukosa."
      }
    ]
  },
  {
    "id": "bio-09",
    "bidang": "Biologi",
    "nomor": 9,
    "modul": "Sistem Pertukaran Gas (2D & 3D)",
    "aliases": [
      "sistem pertukaran gas",
      "pernapasan",
      "respirasi",
      "alveolus",
      "paru-paru",
      "efek bohr"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada paru-paru, oksigen berpindah dari alveolus ke kapiler karena ....",
        "t1": [
          "Oksigen dipompa aktif oleh silia",
          "Hemoglobin mendorong oksigen ke alveolus",
          "Tekanan parsial O₂ lebih tinggi di alveolus",
          "Tekanan parsial O₂ lebih tinggi di darah vena"
        ],
        "t2": [
          "Gas berdifusi mengikuti gradien tekanan parsial melintasi membran respirasi.",
          "Gas bergerak dari tekanan parsial rendah ke tinggi tanpa energi.",
          "Pertukaran gas memerlukan pompa silia.",
          "Hemoglobin mengalirkan O₂ keluar paru."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi difusi gas."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Dinding alveolus sangat tipis dan jumlahnya banyak agar ....",
        "t1": [
          "Oksigen disimpan sebagai cairan",
          "Luas permukaan besar dan jarak difusi pendek",
          "Tekanan udara meningkat tanpa batas",
          "Paru-paru menjadi kaku"
        ],
        "t2": [
          "Difusi lebih cepat jika jarak lebih panjang.",
          "Alveolus harus kaku untuk menahan gas.",
          "Oksigen diubah menjadi cairan di alveolus.",
          "Luas permukaan luas dan penghalang tipis memfasilitasi pertukaran gas."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Tidak memahami adaptasi struktur-fungsi paru."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Saat diafragma berkontraksi ketika inspirasi, volume rongga dada ....",
        "t1": [
          "Bertambah dan tekanan intrapulmonal turun",
          "Berkurang dan tekanan naik",
          "Tetap karena paru pasif",
          "Menjadi nol"
        ],
        "t2": [
          "Udara masuk karena paru menyedot aktif tanpa perubahan tekanan.",
          "Tekanan tidak berubah selama ventilasi.",
          "Kontraksi diafragma memperbesar volume toraks sehingga tekanan intrapulmonal turun dan udara masuk.",
          "Volume toraks menurun pada inspirasi normal."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi mekanika ventilasi."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Efek Bohr menjelaskan bahwa peningkatan CO₂ dan H⁺ di jaringan aktif menyebabkan hemoglobin ....",
        "t1": [
          "Tidak dapat berikatan dengan gas",
          "Menurunkan afinitas terhadap O₂ sehingga lebih mudah melepasnya",
          "Mengikat O₂ lebih kuat",
          "Mengubah O₂ menjadi CO₂"
        ],
        "t2": [
          "Hemoglobin mengikat O₂ lebih kuat ketika pH turun.",
          "Oksigen secara kimiawi berubah menjadi karbon dioksida pada hemoglobin.",
          "Afinitas Hb tidak dipengaruhi pH.",
          "pH lebih rendah dan CO₂ lebih tinggi menggeser kurva disosiasi ke kanan, memfasilitasi pelepasan O₂."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi kurva disosiasi Hb-O₂."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada jaringan, CO₂ terutama diangkut dalam darah dalam bentuk ....",
        "t1": [
          "Ion bikarbonat",
          "Gas terlarut saja",
          "Terikat seluruhnya pada hemoglobin sebagai karbamino",
          "Asam karbonat murni tanpa disosiasi"
        ],
        "t2": [
          "Seluruh CO₂ terikat pada hemoglobin.",
          "CO₂ hanya diangkut sebagai gas terlarut.",
          "Sebagian besar CO₂ dikonversi menjadi bikarbonat dalam eritrosit melalui karbonat anhidrase.",
          "CO₂ tidak bereaksi dengan air."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi transport karbon dioksida."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada gangguan difusi, penebalan membran alveolus-kapiler akan ....",
        "t1": [
          "Meningkatkan difusi karena jalur lebih panjang",
          "Tidak memengaruhi pertukaran gas",
          "Mengubah difusi menjadi transpor aktif",
          "Menurunkan laju difusi gas jika faktor lain tetap"
        ],
        "t2": [
          "Semua gas harus dipompa aktif.",
          "Menurut prinsip Fick, laju difusi berbanding terbalik dengan ketebalan membran.",
          "Jalur difusi lebih panjang meningkatkan laju.",
          "Difusi gas tidak dipengaruhi ketebalan."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi hukum difusi."
      }
    ]
  },
  {
    "id": "bio-10",
    "bidang": "Biologi",
    "nomor": 10,
    "modul": "Sistem Sirkulasi",
    "aliases": [
      "sistem sirkulasi",
      "peredaran darah",
      "jantung",
      "pembuluh darah",
      "hemoglobin",
      "starling"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Jantung manusia memiliki empat ruang. Ruang yang memompa darah beroksigen ke seluruh tubuh adalah ....",
        "t1": [
          "Atrium kiri",
          "Ventrikel kiri",
          "Atrium kanan",
          "Ventrikel kanan"
        ],
        "t2": [
          "Atrium kiri memompa darah ke seluruh tubuh.",
          "Ventrikel kanan memompa darah ke aorta.",
          "Atrium kanan menerima darah dari paru-paru.",
          "Ventrikel kiri memompa darah ke aorta dan sirkulasi sistemik."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi aliran darah jantung."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pembuluh yang membawa darah kembali menuju jantung disebut ....",
        "t1": [
          "Vena",
          "Arteri",
          "Kapiler",
          "Limfa saja"
        ],
        "t2": [
          "Vena membawa darah menjauhi jantung.",
          "Kapiler langsung memompa darah ke jantung.",
          "Vena membawa darah menuju jantung; arteri membawa darah menjauhi jantung.",
          "Arteri selalu membawa darah kaya oksigen dan vena selalu miskin oksigen."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi definisi pembuluh darah."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Sel darah merah mengangkut oksigen terutama dengan bantuan ....",
        "t1": [
          "Insulin",
          "Fibrinogen",
          "Antibodi",
          "Hemoglobin"
        ],
        "t2": [
          "Antibodi mengikat O₂ untuk respirasi.",
          "Hemoglobin mengikat oksigen secara reversibel pada gugus heme.",
          "Insulin merupakan protein pengikat oksigen.",
          "Fibrinogen mengangkut gas."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi komponen darah."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada sirkulasi sistemik, tekanan darah tertinggi umumnya ditemukan di ....",
        "t1": [
          "Aorta/arteri besar",
          "Vena kava",
          "Atrium kanan",
          "Kapiler vena"
        ],
        "t2": [
          "Atrium kanan memompa darah ke seluruh tubuh.",
          "Tekanan kapiler lebih tinggi daripada aorta.",
          "Tekanan tinggi dihasilkan ventrikel kiri dan diteruskan ke aorta.",
          "Vena kava menerima tekanan tertinggi karena menuju jantung."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi gradien tekanan sirkulasi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada jaringan, pertukaran cairan kapiler dipengaruhi tekanan hidrostatik dan onkotik. Reabsorpsi cenderung didukung oleh ....",
        "t1": [
          "Tekanan hidrostatik kapiler yang mendorong air keluar",
          "Tekanan atmosfer saja",
          "Konsentrasi eritrosit yang memompa air",
          "Tekanan onkotik plasma yang menarik air ke kapiler"
        ],
        "t2": [
          "Eritrosit menggunakan ATP memompa air ke kapiler.",
          "Protein plasma menimbulkan tekanan onkotik yang cenderung menarik air masuk ke kapiler.",
          "Tekanan hidrostatik selalu menarik air masuk.",
          "Atmosfer menjadi penggerak utama pertukaran transkapiler."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi gaya Starling."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada sistem konduksi jantung normal, impuls yang memulai denyut jantung berasal dari ....",
        "t1": [
          "Serabut Purkinje",
          "Ventrikel kiri",
          "Nodus sinoatrial",
          "Nodus atrioventrikular saja"
        ],
        "t2": [
          "Nodus SA merupakan pemacu alami yang memulai depolarisasi atrium.",
          "Serabut Purkinje memulai setiap impuls jantung normal.",
          "Ventrikel memulai impuls yang menyebar ke atrium.",
          "Nodus AV selalu mendahului SA."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi sistem konduksi jantung."
      }
    ]
  },
  {
    "id": "bio-11",
    "bidang": "Biologi",
    "nomor": 11,
    "modul": "Osmoregulasi dan Ekskresi",
    "aliases": [
      "osmoregulasi dan ekskresi",
      "ekskresi",
      "ginjal",
      "nefron",
      "adh",
      "aldosteron"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Ketika tubuh kekurangan air, urin biasanya menjadi ....",
        "t1": [
          "Lebih sedikit dan lebih pekat",
          "Lebih banyak dan encer",
          "Tidak mengandung zat sisa",
          "Sama dengan plasma darah"
        ],
        "t2": [
          "Ginjal berhenti menyaring zat sisa.",
          "Urin selalu identik dengan plasma.",
          "Reabsorpsi air meningkat untuk mempertahankan keseimbangan cairan tubuh.",
          "Tubuh membuang lebih banyak air saat dehidrasi."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi respons ginjal pada dehidrasi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Unit struktural dan fungsional ginjal disebut ....",
        "t1": [
          "Alveolus",
          "Neuron",
          "Vili",
          "Nefron"
        ],
        "t2": [
          "Vili merupakan unit ekskresi.",
          "Nefron melakukan filtrasi, reabsorpsi, dan sekresi untuk membentuk urin.",
          "Alveolus menyaring darah di ginjal.",
          "Neuron mengatur filtrasi sebagai unit ginjal."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Salah mengidentifikasi struktur ekskresi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Keringat membantu mengatur suhu tubuh karena penguapannya ....",
        "t1": [
          "Menghentikan aliran darah",
          "Meningkatkan suhu lingkungan secara langsung",
          "Mengambil kalor dari permukaan tubuh",
          "Menghasilkan kalor pada kulit"
        ],
        "t2": [
          "Penguapan memerlukan kalor laten yang diambil dari kulit sehingga mendinginkan tubuh.",
          "Perubahan cair ke gas melepaskan kalor ke kulit.",
          "Keringat menurunkan suhu dengan menghilangkan darah.",
          "Keringat meningkatkan suhu karena garam."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi termoregulasi melalui evaporasi."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "ADH meningkatkan reabsorpsi air terutama dengan ....",
        "t1": [
          "Menghambat permeabilitas air duktus kolektivus",
          "Meningkatkan filtrasi protein plasma",
          "Menutup glomerulus",
          "Meningkatkan pemasangan aquaporin pada duktus kolektivus"
        ],
        "t2": [
          "ADH menghentikan filtrasi glomerulus sepenuhnya.",
          "ADH bekerja melalui reseptor V2 dan meningkatkan aquaporin-2 pada membran apikal sel principal.",
          "ADH menurunkan jumlah kanal air.",
          "Protein plasma difiltrasi untuk menarik air."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi mekanisme ADH."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada ginjal, filtrasi glomerulus terutama dipicu oleh ....",
        "t1": [
          "Tekanan udara di kandung kemih",
          "Kontraksi ureter",
          "Tekanan hidrostatik darah dalam kapiler glomerulus",
          "Transport aktif glukosa oleh tubulus"
        ],
        "t2": [
          "Tekanan hidrostatik mendorong air dan solut kecil melewati penghalang filtrasi.",
          "Filtrasi dilakukan oleh ATP untuk setiap molekul.",
          "Kandung kemih menghasilkan tekanan filtrasi glomerulus.",
          "Ureter melakukan filtrasi plasma."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi mekanisme filtrasi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Aldosteron pada nefron distal umumnya meningkatkan ....",
        "t1": [
          "Sekresi glukosa ke urin",
          "Reabsorpsi Na⁺ dan sekresi K⁺",
          "Ekskresi Na⁺ dan reabsorpsi K⁺",
          "Filtrasi eritrosit"
        ],
        "t2": [
          "Aldosteron menyebabkan kehilangan natrium.",
          "Eritrosit difiltrasi sebagai respons aldosteron.",
          "Glukosa normalnya disekresikan ke urin.",
          "Aldosteron meningkatkan kanal/transport Na⁺ dan pompa Na-K, dengan peningkatan sekresi K⁺."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi regulasi elektrolit ginjal."
      }
    ]
  },
  {
    "id": "bio-12",
    "bidang": "Biologi",
    "nomor": 12,
    "modul": "Sistem Reproduksi",
    "aliases": [
      "sistem reproduksi",
      "reproduksi",
      "fertilisasi",
      "menstruasi",
      "gametogenesis",
      "ovarium"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pembuahan pada manusia umumnya terjadi di ....",
        "t1": [
          "Uterus",
          "Vagina",
          "Ovarium",
          "Tuba falopi"
        ],
        "t2": [
          "Ovarium menjadi tempat implantasi.",
          "Fertilisasi umumnya berlangsung pada ampula tuba uterina.",
          "Embrio terbentuk di uterus sebelum pembuahan.",
          "Fertilisasi berlangsung di vagina."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi lokasi fertilisasi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Menstruasi terjadi ketika ....",
        "t1": [
          "Oosit dibuahi dan menempel",
          "Folikel tidak pernah berkembang",
          "Kadar hormon ovarium turun sehingga lapisan endometrium luruh",
          "Kadar progesteron selalu sangat tinggi"
        ],
        "t2": [
          "Penurunan progesteron dan estrogen setelah tidak terjadi kehamilan memicu peluruhan endometrium.",
          "Progesteron tinggi memicu peluruhan normal.",
          "Implantasi menyebabkan menstruasi.",
          "Menstruasi terjadi tanpa perubahan hormon."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi siklus menstruasi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Testis menghasilkan ....",
        "t1": [
          "Urine dan insulin",
          "Sperma dan testosteron",
          "Ovum dan estrogen utama",
          "Progesteron dan ASI"
        ],
        "t2": [
          "Testis merupakan tempat oogenesis.",
          "Estrogen saja dihasilkan testis.",
          "Testis menyaring darah menjadi urin.",
          "Testis memiliki tubulus seminiferus untuk spermatogenesis serta sel Leydig penghasil testosteron."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi fungsi gonad."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada spermatogenesis, satu spermatosit primer setelah meiosis menghasilkan ....",
        "t1": [
          "Satu spermatozoa diploid",
          "Empat spermatosit primer",
          "Empat spermatid haploid",
          "Dua spermatid diploid"
        ],
        "t2": [
          "Meiosis I dan II menghasilkan empat sel haploid yang berdiferensiasi menjadi spermatozoa.",
          "Meiosis mempertahankan ploidi diploid pada semua produk.",
          "Satu spermatosit hanya menghasilkan satu sel.",
          "Empat sel hasil meiosis tetap diploid."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi hasil meiosis pada gametogenesis."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Lonjakan LH pada siklus ovarium dipicu terutama oleh ....",
        "t1": [
          "Pelepasan ADH oleh ginjal",
          "Umpan balik positif estradiol tinggi dari folikel matang",
          "Penurunan tajam FSH ke nol",
          "Kadar progesteron tinggi sepanjang fase folikular"
        ],
        "t2": [
          "Estrogen selalu memberi umpan balik negatif.",
          "Progesteron fase luteal memicu lonjakan LH praovulasi.",
          "ADH merupakan hormon utama reproduksi.",
          "Estradiol tinggi yang menetap menjelang ovulasi beralih menjadi umpan balik positif terhadap hipotalamus-hipofisis."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi umpan balik hormonal siklus ovarium."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada pembuahan ganda angiosperma, satu inti sperma bergabung dengan dua inti polar membentuk ....",
        "t1": [
          "Endosperma triploid",
          "Zigot diploid",
          "Embrio haploid",
          "Kulit biji diploid"
        ],
        "t2": [
          "Zigot terbentuk dari dua inti polar.",
          "Endosperma selalu haploid.",
          "Peleburan inti sperma dengan dua inti polar menghasilkan inti endosperma primer 3n.",
          "Endosperma terbentuk dari satu sperma dan ovum."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi pembuahan ganda."
      }
    ]
  },
  {
    "id": "bio-13",
    "bidang": "Biologi",
    "nomor": 13,
    "modul": "Sistem Saraf",
    "aliases": [
      "sistem saraf",
      "neuron",
      "sinaps",
      "potensial aksi",
      "mielin",
      "refleks"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Neuron menerima rangsang dari sel lain terutama melalui ....",
        "t1": [
          "Mielin",
          "Nodus Ranvier saja",
          "Dendrit",
          "Akson terminal saja"
        ],
        "t2": [
          "Dendrit umumnya menerima sinyal dan menghantarkannya menuju badan sel.",
          "Akson menerima semua sinyal ke arah badan sel.",
          "Mielin merupakan bagian reseptor sinaptik.",
          "Nodus Ranvier menghasilkan neurotransmiter."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi struktur neuron."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Gerak refleks menarik tangan dari benda panas dapat berlangsung cepat karena ....",
        "t1": [
          "Impuls tidak memerlukan neuron",
          "Integrasi awal dapat dilakukan di sumsum tulang belakang",
          "Otak tidak pernah menerima informasi",
          "Otot menerima panas secara langsung"
        ],
        "t2": [
          "Refleks sepenuhnya tidak melibatkan sistem saraf pusat.",
          "Otot mendeteksi suhu dan bergerak sendiri.",
          "Impuls hanya bergerak dari otot ke kulit.",
          "Lintasan refleks spinal memungkinkan respons motorik cepat, sementara informasi juga mencapai otak."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi busur refleks."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Zat kimia yang dilepaskan neuron ke celah sinaps disebut ....",
        "t1": [
          "Neurotransmiter",
          "Hormon tiroid",
          "Hemoglobin",
          "Enzim pencernaan"
        ],
        "t2": [
          "Hormon tiroid dilepas di sinaps saraf.",
          "Enzim pencernaan menghantarkan impuls.",
          "Neurotransmiter mengikat reseptor pada sel postsinaptik untuk meneruskan sinyal.",
          "Semua sinyal saraf ditransmisikan oleh hemoglobin."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi komunikasi sinaptik."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Potensial aksi pada akson terjadi ketika ....",
        "t1": [
          "Potensial membran selalu tetap",
          "Depolarisasi mencapai ambang dan kanal Na⁺ berpintu tegangan terbuka",
          "Kanal K⁺ tertutup permanen pada semua waktu",
          "Pompa Na-K berhenti selamanya"
        ],
        "t2": [
          "Potensial aksi muncul tanpa perubahan permeabilitas ion.",
          "Pompa Na-K merupakan satu-satunya penyebab fase naik potensial aksi.",
          "Membran neuron tidak dapat berubah potensial.",
          "Ambang memicu umpan balik positif masuknya Na⁺ dan depolarisasi cepat."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi mekanisme potensial aksi."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Konduksi saltatori pada akson bermielin mempercepat transmisi karena ....",
        "t1": [
          "Potensial aksi diregenerasi pada nodus Ranvier dan arus menyebar di bawah mielin",
          "Impuls melompat melalui ruang ekstraseluler tanpa arus",
          "Mielin meningkatkan kebocoran ion sepanjang akson",
          "Nodus Ranvier menghambat semua perubahan tegangan"
        ],
        "t2": [
          "Konduksi saltatori tidak melibatkan nodus.",
          "Nodus Ranvier menutup kanal ion.",
          "Mielin meningkatkan resistansi membran dan menurunkan kapasitansi, sehingga depolarisasi efektif menjalar antar nodus.",
          "Mielin membuat semua bagian membran terbuka bagi Na⁺."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi peran mielin."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Inhibisi pada sinaps dapat terjadi ketika neurotransmiter ....",
        "t1": [
          "Selalu membuka kanal Na⁺ dan mendepolarisasi",
          "Mengubah neuron menjadi sel otot",
          "Menghentikan seluruh metabolisme neuron",
          "Meningkatkan konduktansi ion yang membawa membran menjauh dari ambang"
        ],
        "t2": [
          "Sinaps hanya mengendalikan kontraksi otot.",
          "Potensial postsinaptik inhibitor dapat meningkatkan Cl⁻ masuk atau K⁺ keluar sehingga mengurangi kemungkinan potensial aksi.",
          "Semua neurotransmiter bersifat eksitatorik.",
          "Inhibisi berarti neuron mati."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi eksitasi dan inhibisi sinaptik."
      }
    ]
  },
  {
    "id": "bio-14",
    "bidang": "Biologi",
    "nomor": 14,
    "modul": "Sistem Sensori",
    "aliases": [
      "sistem sensori",
      "indera",
      "mata",
      "telinga",
      "retina",
      "vestibular",
      "reseptor"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Mata mengatur banyaknya cahaya yang masuk terutama dengan mengubah ukuran ....",
        "t1": [
          "Kornea menjadi gelap",
          "Pupil melalui kerja iris",
          "Retina",
          "Saraf optik"
        ],
        "t2": [
          "Retina mengubah ukuran untuk mengatur cahaya.",
          "Saraf optik menjadi diafragma mata.",
          "Kornea berkontraksi untuk menutup cahaya.",
          "Iris mengatur diameter pupil sehingga mengontrol intensitas cahaya yang masuk."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi anatomi dan fungsi mata."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Sel rambut pada telinga dalam berperan mengubah getaran menjadi ....",
        "t1": [
          "Sinyal listrik pada saraf pendengaran",
          "Gelombang cahaya",
          "Zat makanan",
          "Impuls pada otot rangka secara langsung"
        ],
        "t2": [
          "Telinga mengubah suara menjadi cahaya.",
          "Sel rambut merupakan sel pencernaan.",
          "Gerakan stereosilia membuka kanal mekanosensitif dan mengubah potensial sel rambut.",
          "Sel rambut menghasilkan gelombang suara baru saja."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi transduksi sensorik."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Reseptor kulit yang peka terhadap tekanan dan getaran disebut ....",
        "t1": [
          "Fotoreseptor",
          "Kemoreseptor",
          "Termoreseptor saja",
          "Mekanoreseptor"
        ],
        "t2": [
          "Termoreseptor mendeteksi suara.",
          "Mekanoreseptor mendeteksi deformasi mekanik seperti tekanan dan vibrasi.",
          "Fotoreseptor mendeteksi tekanan.",
          "Kemoreseptor hanya mendeteksi sentuhan."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi jenis reseptor."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada retina, sel batang lebih sensitif terhadap cahaya redup dibanding sel kerucut karena ....",
        "t1": [
          "Memiliki sensitivitas tinggi tetapi tidak memberikan penglihatan warna tajam",
          "Mengandung tiga jenis opsin warna",
          "Hanya aktif dalam cahaya terang",
          "Mempunyai ketajaman spasial paling tinggi di fovea"
        ],
        "t2": [
          "Sel batang tidak aktif di cahaya redup.",
          "Fovea didominasi sel batang.",
          "Sel batang sangat peka pada cahaya rendah, tetapi resolusi dan diskriminasi warna lebih rendah.",
          "Sel batang bertanggung jawab utama untuk penglihatan warna."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi fungsi fotoreseptor."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada sistem vestibular, kanalis semisirkularis terutama mendeteksi ....",
        "t1": [
          "Percepatan linear vertikal saja",
          "Intensitas cahaya",
          "Tekanan darah",
          "Percepatan sudut/rotasi kepala"
        ],
        "t2": [
          "Kanalis mengukur tekanan vaskular.",
          "Gerak endolimfa relatif terhadap kanalis menekuk kupula dan sel rambut sebagai respons rotasi.",
          "Kanalis mendeteksi suara melalui getaran udara.",
          "Kanalis mendeteksi warna."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi fungsi sistem vestibular."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Adaptasi sensorik menyebabkan respons reseptor terhadap rangsang konstan sering ....",
        "t1": [
          "Tidak pernah berubah",
          "Berubah menjadi potensial aksi otot",
          "Menurun seiring waktu",
          "Meningkat terus tanpa batas"
        ],
        "t2": [
          "Adaptasi mengurangi respons terhadap rangsang yang menetap, bergantung tipe reseptor.",
          "Reseptor selalu mempertahankan respons maksimal.",
          "Adaptasi berarti reseptor rusak permanen.",
          "Adaptasi mengubah reseptor menjadi efektor."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi adaptasi sensorik."
      }
    ]
  },
  {
    "id": "bio-15",
    "bidang": "Biologi",
    "nomor": 15,
    "modul": "Fisiologi Tumbuhan",
    "aliases": [
      "fisiologi tumbuhan",
      "xilem",
      "floem",
      "stomata",
      "transpirasi",
      "hormon tumbuhan",
      "auksin"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Air dari akar dapat naik ke daun melalui xilem terutama karena ....",
        "t1": [
          "Tarikan transpirasi dan kohesi air",
          "Pompa jantung pada batang",
          "Tekanan udara di daun saja",
          "Air bergerak melawan gradien potensial air tanpa mekanisme"
        ],
        "t2": [
          "Air naik hanya karena tekanan atmosfer.",
          "Xilem mengangkut gula dari daun.",
          "Penguapan air di daun menimbulkan tegangan pada kolom air xilem yang kohesif.",
          "Tumbuhan memiliki jantung yang memompa air."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi transport air pada tumbuhan."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Stomata membuka ketika sel penjaga ....",
        "t1": [
          "Kehilangan seluruh air",
          "Dinding selnya menghilang",
          "Berhenti melakukan respirasi",
          "Menyerap ion dan air sehingga turgid"
        ],
        "t2": [
          "Turgor tidak berpengaruh pada stomata.",
          "Peningkatan turgor sel penjaga membuka celah stomata karena bentuk dan penebalan dindingnya.",
          "Sel penjaga membuka saat flasid.",
          "Stomata terbuka karena sel penjaga mati."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi mekanisme stomata."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Floem terutama mengangkut ....",
        "t1": [
          "Oksigen dari tanah ke daun",
          "Hormon saja tanpa zat terlarut",
          "Sukrosa dan hasil fotosintesis dari source ke sink",
          "Air mineral dari akar saja"
        ],
        "t2": [
          "Floem memindahkan fotosintat dari jaringan sumber menuju jaringan pengguna/penyimpan.",
          "Floem hanya mengangkut air dan mineral.",
          "Xilem mengangkut semua hasil fotosintesis.",
          "Floem tidak memiliki aliran massa."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi fungsi jaringan vaskular."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Menurut hipotesis aliran tekanan pada floem, pemuatan sukrosa di source menyebabkan ....",
        "t1": [
          "Potensial air naik, air keluar, tekanan turun",
          "Tidak ada perubahan osmotik",
          "Sukrosa langsung menguap dari floem",
          "Potensial air turun, air masuk osmosis, tekanan turgor meningkat"
        ],
        "t2": [
          "Tekanan tidak berperan dalam translokasi.",
          "Pemuatan sukrosa menurunkan potensial air floem sehingga air masuk dari xilem dan mendorong aliran massa.",
          "Sukrosa meningkatkan potensial air sehingga air keluar.",
          "Floem mengangkut zat hanya dengan difusi jarak jauh."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi mekanisme translokasi floem."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Asam absisat (ABA) berperan saat kekeringan dengan ....",
        "t1": [
          "Merangsang pembelahan sel penjaga tanpa batas",
          "Menghentikan seluruh respirasi",
          "Mendorong penutupan stomata",
          "Membuka stomata secara maksimal"
        ],
        "t2": [
          "ABA memicu sinyal pada sel penjaga yang meningkatkan kehilangan anion/K⁺ dan air sehingga stomata menutup.",
          "ABA selalu meningkatkan turgor sel penjaga.",
          "ABA hanya berperan pada pembentukan bunga.",
          "ABA menghentikan seluruh metabolisme tanaman."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi peran ABA."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Dominansi apikal pada pucuk banyak dipengaruhi oleh ....",
        "t1": [
          "Giberelin yang menghentikan pemanjangan batang",
          "Auksin dari meristem apikal yang menghambat pertumbuhan tunas lateral",
          "Etilen dari akar yang menutup stomata",
          "ABA yang merangsang cabang lateral"
        ],
        "t2": [
          "Auksin hanya dihasilkan akar.",
          "ABA merupakan pemicu utama pertumbuhan tunas lateral.",
          "Giberelin menghambat pemanjangan batang.",
          "Auksin dari pucuk mempertahankan dominansi apikal melalui pengaturan tunas lateral."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi regulasi pertumbuhan tumbuhan."
      }
    ]
  },
  {
    "id": "bio-16",
    "bidang": "Biologi",
    "nomor": 16,
    "modul": "Fotosintesis & Reproduksi Tumbuhan",
    "aliases": [
      "fotosintesis",
      "reproduksi tumbuhan",
      "siklus calvin",
      "rubisco",
      "bunga",
      "serbuk sari"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Fotosintesis membutuhkan cahaya, air, dan ....",
        "t1": [
          "Oksigen sebagai sumber karbon",
          "Nitrogen bebas sebagai pengganti CO₂",
          "Glukosa dari tanah sebagai bahan utama",
          "Karbon dioksida"
        ],
        "t2": [
          "Glukosa harus diserap dari tanah.",
          "Karbon pada bahan organik hasil fotosintesis berasal dari CO₂; air dan energi cahaya juga diperlukan.",
          "Oksigen merupakan sumber karbon untuk glukosa.",
          "Nitrogen bebas menggantikan CO₂ dalam siklus Calvin."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi bahan baku fotosintesis."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Serbuk sari pada tumbuhan berbunga berfungsi membawa ....",
        "t1": [
          "Sel telur",
          "Endosperma matang",
          "Gametofit jantan menuju struktur reproduksi betina",
          "Embrio yang telah terbentuk"
        ],
        "t2": [
          "Serbuk sari membawa sel/gametofit jantan untuk menyampaikan inti sperma ke ovulum.",
          "Serbuk sari adalah ovum.",
          "Embrio terbentuk sebelum pembuahan.",
          "Endosperma dibentuk pada kepala sari."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi struktur reproduksi bunga."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada fotosintesis, oksigen yang dilepas terutama berasal dari ....",
        "t1": [
          "Nitrogen atmosfer",
          "Pemecahan molekul air pada reaksi terang",
          "Karbon dioksida pada siklus Calvin",
          "Glukosa yang dipecah mitokondria"
        ],
        "t2": [
          "Oksigen dilepaskan langsung dari CO₂ pada siklus Calvin.",
          "Respirasi mitokondria merupakan sumber O₂ fotosintesis.",
          "Nitrogen diubah menjadi oksigen.",
          "Fotolisis air di fotosistem II melepaskan elektron, proton, dan O₂."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi asal oksigen fotosintesis."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada siklus Calvin, CO₂ difiksasi oleh enzim ....",
        "t1": [
          "PEP karboksilase pada semua tumbuhan C₃",
          "NADP reduktase",
          "Rubisco",
          "ATP sintase"
        ],
        "t2": [
          "Rubisco mengkatalisis karboksilasi RuBP pada siklus Calvin tumbuhan C₃.",
          "ATP sintase mengikat karbon menjadi gula.",
          "PEP karboksilase menggantikan Rubisco pada semua spesies.",
          "NADP reduktase memfiksasi CO₂."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi enzim fotosintesis."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pada tumbuhan C₄, pemisahan ruang fiksasi awal CO₂ dan siklus Calvin terjadi antara ....",
        "t1": [
          "Xilem dan floem",
          "Sel mesofil dan seludang pembuluh",
          "Akar dan bunga",
          "Epidermis dan kutikula"
        ],
        "t2": [
          "Semua tahapan C₄ berlangsung hanya di akar.",
          "Siklus Calvin berlangsung di epidermis.",
          "Xilem dan floem merupakan lokasi fiksasi CO₂.",
          "Fiksasi awal oleh PEP karboksilase berlangsung di mesofil; CO₂ dilepas di seludang pembuluh untuk siklus Calvin."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi anatomi fotosintesis C₄."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada angiosperma, pembuahan ganda menghasilkan ....",
        "t1": [
          "Zigot diploid dan endosperma umumnya triploid",
          "Dua embrio diploid",
          "Zigot triploid dan endosperma haploid",
          "Dua biji dari satu ovum"
        ],
        "t2": [
          "Endosperma terbentuk dari satu inti sperma saja.",
          "Pembuahan ganda menghasilkan dua embrio identik.",
          "Satu sperma membuahi ovum membentuk zigot 2n; sperma lain bergabung dengan dua inti polar membentuk endosperma 3n.",
          "Kedua sperma membuahi dua ovum."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi fertilisasi ganda."
      }
    ]
  },
  {
    "id": "bio-17",
    "bidang": "Biologi",
    "nomor": 17,
    "modul": "Tumbuhan Berbiji & Tak Berbiji",
    "aliases": [
      "tumbuhan berbiji",
      "tumbuhan tak berbiji",
      "lumut",
      "paku",
      "gymnosperma",
      "angiosperma",
      "kingdom plantae"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Lumut berkembang biak dengan spora dan memerlukan air untuk ....",
        "t1": [
          "Membentuk bunga",
          "Menghasilkan serbuk sari",
          "Membantu spermatozoid berenang menuju arkegonium",
          "Membawa biji ke tempat jauh"
        ],
        "t2": [
          "Spermatozoid lumut berflagela memerlukan lapisan air untuk mencapai sel telur.",
          "Spora adalah biji yang memerlukan angin.",
          "Lumut menghasilkan serbuk sari.",
          "Bunga lumut menghasilkan buah."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi reproduksi lumut."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Tumbuhan paku berbeda dari tumbuhan berbiji karena paku ....",
        "t1": [
          "Tidak mengalami pergiliran keturunan",
          "Tidak menghasilkan biji dan umumnya berkembang biak dengan spora",
          "Tidak memiliki jaringan pembuluh",
          "Selalu hidup di air laut"
        ],
        "t2": [
          "Paku tidak memiliki xilem dan floem.",
          "Semua paku akuatik.",
          "Paku tidak memiliki fase gametofit.",
          "Paku adalah tumbuhan vaskular tanpa biji yang menghasilkan spora."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi ciri tumbuhan paku."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Biji membantu tumbuhan bertahan hidup karena ....",
        "t1": [
          "Melindungi embrio dan menyediakan cadangan makanan",
          "Menggantikan seluruh fungsi akar",
          "Selalu dapat tumbuh tanpa air",
          "Tidak mengandung embrio"
        ],
        "t2": [
          "Perkecambahan tidak memerlukan air.",
          "Biji tidak berisi embrio sampai tumbuh.",
          "Biji memiliki embrio, jaringan pelindung, dan cadangan makanan pada banyak kelompok.",
          "Biji merupakan akar dewasa."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi fungsi biji."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Pada gymnosperma, bakal biji ....",
        "t1": [
          "Tidak mengalami fertilisasi",
          "Tidak tertutup ovarium sehingga biji tidak berada dalam buah sejati",
          "Tertutup karpel dan membentuk buah",
          "Selalu berada di dalam bunga lengkap"
        ],
        "t2": [
          "Gymnosperma memiliki ovarium tertutup.",
          "Buah sejati terbentuk pada semua tumbuhan berbiji.",
          "Gymnosperma tidak membentuk biji.",
          "Gymnosperma menghasilkan biji terbuka pada struktur reproduksi seperti strobilus."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi ciri gymnosperma."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Pergiliran keturunan pada tumbuhan melibatkan fase ....",
        "t1": [
          "Gametofit haploid dan sporofit diploid",
          "Dua fase diploid",
          "Dua fase haploid",
          "Hanya fase sporofit pada seluruh tumbuhan"
        ],
        "t2": [
          "Sporofit merupakan fase haploid.",
          "Semua tumbuhan tidak memiliki gametofit.",
          "Siklus hidup tumbuhan bergantian antara gametofit pembentuk gamet dan sporofit pembentuk spora.",
          "Gametofit menghasilkan spora melalui meiosis."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi alternasi generasi."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Pada angiosperma, struktur yang berkembang menjadi buah adalah ....",
        "t1": [
          "Antera",
          "Stigma",
          "Ovulum saja",
          "Ovarium"
        ],
        "t2": [
          "Ovulum membentuk seluruh dinding buah.",
          "Setelah fertilisasi, ovarium berkembang menjadi buah; ovulum berkembang menjadi biji.",
          "Antera berubah menjadi buah.",
          "Stigma menjadi embrio."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi asal struktur buah dan biji."
      }
    ]
  },
  {
    "id": "bio-18",
    "bidang": "Biologi",
    "nomor": 18,
    "modul": "Ekologi Komunitas",
    "aliases": [
      "ekologi komunitas",
      "ekologi",
      "ekosistem",
      "jaring makanan",
      "suksesi",
      "predator-mangsa"
    ],
    "catatan_smp": "",
    "smp": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Dalam jaring-jaring makanan, tumbuhan hijau berperan sebagai ....",
        "t1": [
          "Dekomposer",
          "Produsen",
          "Konsumen primer",
          "Konsumen sekunder"
        ],
        "t2": [
          "Tumbuhan memperoleh energi dengan memakan hewan.",
          "Produsen selalu berada di tingkat trofik tertinggi.",
          "Dekomposer melakukan fotosintesis.",
          "Produsen mengubah energi cahaya menjadi energi kimia yang tersimpan pada bahan organik."
        ],
        "kunci": [
          "B",
          "D"
        ],
        "fokus": "Miskonsepsi tingkat trofik."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Dua spesies burung menggunakan sumber makanan yang sama pada habitat terbatas. Hubungan yang mungkin terjadi adalah ....",
        "t1": [
          "Kompetisi",
          "Mutualisme wajib",
          "Predasi",
          "Komensalisme selalu"
        ],
        "t2": [
          "Kompetisi memerlukan satu spesies memakan yang lain.",
          "Komensalisme terjadi jika keduanya dirugikan.",
          "Kedua spesies dapat berkompetisi jika sumber daya yang dibutuhkan sama dan terbatas.",
          "Penggunaan sumber sama selalu mutualisme."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi interaksi komunitas."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Jamur dan bakteri pengurai penting dalam ekosistem karena ....",
        "t1": [
          "Menghentikan daur materi",
          "Mengubah energi menjadi materi tanpa batas",
          "Menghasilkan semua energi matahari",
          "Mengembalikan unsur hara dari bahan organik ke lingkungan"
        ],
        "t2": [
          "Pengurai merupakan sumber energi primer matahari.",
          "Dekomposer memineralisasi bahan organik sehingga unsur hara dapat digunakan kembali.",
          "Materi tidak mengalami daur.",
          "Energi dapat didaur ulang sempurna seperti materi."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi aliran energi dan daur materi."
      }
    ],
    "sma": [
      {
        "paket": 1,
        "jenis": "Konsep Dasar",
        "stem": "Dalam model Lotka-Volterra predator-mangsa sederhana, peningkatan populasi mangsa biasanya diikuti ....",
        "t1": [
          "Peningkatan populasi predator setelah jeda waktu",
          "Penurunan predator seketika",
          "Tidak ada perubahan predator",
          "Kepunahan kedua populasi selalu"
        ],
        "t2": [
          "Dinamika kedua populasi sepenuhnya independen.",
          "Model memprediksi kepunahan langsung pada setiap peningkatan mangsa.",
          "Ketersediaan mangsa yang lebih tinggi memungkinkan predator bertambah dengan jeda demografis.",
          "Predator selalu merespons sebelum mangsa berubah."
        ],
        "kunci": [
          "A",
          "C"
        ],
        "fokus": "Miskonsepsi dinamika predator-mangsa."
      },
      {
        "paket": 2,
        "jenis": "Prediksi",
        "stem": "Keanekaragaman spesies dalam komunitas dapat dipengaruhi oleh kekayaan spesies dan ....",
        "t1": [
          "Jumlah batuan saja",
          "Warna habitat",
          "Laju fotosintesis satu individu saja",
          "Kemerataan kelimpahan relatif"
        ],
        "t2": [
          "Satu individu dominan meningkatkan kemerataan.",
          "Indeks keanekaragaman umum mempertimbangkan jumlah spesies dan distribusi kelimpahan antarspesies.",
          "Kemerataan tidak berpengaruh pada keanekaragaman.",
          "Habitat fisik selalu menentukan indeks secara tunggal."
        ],
        "kunci": [
          "D",
          "B"
        ],
        "fokus": "Miskonsepsi metrik keanekaragaman."
      },
      {
        "paket": 3,
        "jenis": "Penerapan / Mekanisme",
        "stem": "Suksesi primer berbeda dari suksesi sekunder karena suksesi primer ....",
        "t1": [
          "Tidak melibatkan spesies pionir",
          "Terjadi setelah kebakaran yang menyisakan tanah",
          "Dimulai pada substrat tanpa tanah yang berkembang",
          "Selalu berlangsung lebih cepat"
        ],
        "t2": [
          "Suksesi primer dimulai pada substrat baru tanpa tanah; sekunder dimulai ketika tanah masih ada.",
          "Suksesi primer dimulai pada lahan dengan tanah matang.",
          "Spesies pionir hanya hadir pada suksesi sekunder.",
          "Kebakaran selalu menyebabkan suksesi primer."
        ],
        "kunci": [
          "C",
          "A"
        ],
        "fokus": "Miskonsepsi jenis suksesi."
      }
    ]
  }
];

  const INTERPRETASI_POLA = {
    "Benar/Benar": {
      kode: "BB",
      label: "Benar / Benar",
      judul: "Pemahaman Konsep & Alasan Ilmiah Selaras",
      deskripsi: "Peserta didik memilih jawaban konsep yang tepat dan memberikan alasan ilmiah yang mendasarinya secara konsisten.",
      kelas: "ps-diag-badge-bb"
    },
    "Benar/Salah": {
      kode: "BS",
      label: "Benar / Salah",
      judul: "Jawaban Benar Tanpa Alasan Tepat (Tebakan / Hafalan)",
      deskripsi: "Jawaban akhir pada Tier 1 benar, tetapi alasan pada Tier 2 belum tepat. Mengindikasikan kemungkinan tebakan atau hafalan prosedural tanpa pemahaman mekanisme.",
      kelas: "ps-diag-badge-bs"
    },
    "Salah/Benar": {
      kode: "SB",
      label: "Salah / Benar",
      judul: "Prinsip Umum Dikenali, Penerapan / Pembacaan Keliru",
      deskripsi: "Peserta didik mengenali prinsip atau alasan ilmiah pada Tier 2, tetapi keliru menerapkannya pada konteks soal atau salah membaca variabel pada Tier 1.",
      kelas: "ps-diag-badge-sb"
    },
    "Salah/Salah": {
      kode: "SS",
      label: "Salah / Salah",
      judul: "Indikasi Miskonsepsi atau Prasyarat Belum Terbentuk",
      deskripsi: "Baik jawaban maupun alasan belum tepat. Disarankan melakukan eksplorasi terbimbing pada simulasi interaktif untuk meninjau fokus diagnosis pada butir ini.",
      kelas: "ps-diag-badge-ss"
    },
    "Tidak Terjawab": {
      kode: "TT",
      label: "Tidak Terjawab",
      judul: "Butir Belum Lengkap Saat Waktu 3 Menit Berakhir",
      deskripsi: "Peserta didik belum melengkapi pilihan Tier 1 dan/atau Tier 2 hingga pewaktu 03:00 berakhir.",
      kelas: "ps-diag-badge-tt"
    }
  };

  // Format notasi matematika & kimia menjadi HTML bersih tanpa delimiter LaTeX mentah
  function formatScientificText(str) {
    if (!str) return "";
    let s = String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    s = s.replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>");
    s = s.replace(/\b(v_cm|v_f|v_i|F_x|F_y|E_n|E_0|B_0|T_c|T_h|k_B|Φ_B|Φ_E|Q_tertutup)\b/g, (m) => {
      const [base, sub] = m.split("_");
      return `${base}<sub>${sub}</sub>`;
    });
    s = s.replace(/\b(CO₂|O₂|H₂O|ε₀|E₀|B₀)\b/g, (m) => {
      return m.replace(/([₀₂])/g, (d) => `<sub>${d === "₀" ? "0" : "2"}</sub>`);
    });
    s = s.replace(/\b(Na⁺|K⁺|H⁺|Cl⁻)\b/g, (m) => {
      return m.replace(/([⁺⁻])/g, (c) => `<sup>${c === "⁺" ? "+" : "−"}</sup>`);
    });
    return s;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function normalizeText(txt) {
    return String(txt || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s&-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function matchModule(queryText) {
    const q = normalizeText(queryText);
    if (!q) return BANK_SOAL_TWO_TIER[0];

    let found = BANK_SOAL_TWO_TIER.find((m) => normalizeText(m.modul) === q);
    if (found) return found;

    let bestMatch = null;
    let bestScore = 0;

    for (const mod of BANK_SOAL_TWO_TIER) {
      const modNorm = normalizeText(mod.modul);
      if (q.includes(modNorm) || modNorm.includes(q)) {
        const score = Math.min(q.length, modNorm.length) + 10;
        if (score > bestScore) {
          bestScore = score;
          bestMatch = mod;
        }
      }
      for (const alias of mod.aliases || []) {
        const alNorm = normalizeText(alias);
        if (q.includes(alNorm) || alNorm.includes(q)) {
          const score = alNorm.length + 5;
          if (score > bestScore) {
            bestScore = score;
            bestMatch = mod;
          }
        }
      }
    }

    return bestMatch || BANK_SOAL_TWO_TIER[0];
  }

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Abaikan jika penyimpanan lokal dibatasi
    }
  }

  const state = {
    isOpen: false,
    activeView: "tes",     // "tes" | "laporan"
    bidang: "Fisika",
    modulId: "fis-01",
    jenjang: "SMA/PT",     // "SMP" | "SMA/PT"
    sesi: "Pre-Test",      // "Pre-Test" | "Post-Test"
    currentIndex: 0,
    answers: {},           // { [paket]: { t1: "A"|"B"|"C"|"D"|null, t2: "A"|"B"|"C"|"D"|null } }
    timerStarted: false,
    remainingSec: TIMER_DURATION_SEC,
    timedOut: false,
    submitted: false,
    activeReportId: null,
    profile: loadStorage(PROFILE_KEY, { nama: "", kelas: "" }),
    history: loadStorage(STORAGE_KEY, [])
  };

  let timerInterval = null;

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function resetTestSession() {
    stopTimer();
    state.currentIndex = 0;
    state.answers = {};
    state.timerStarted = false;
    state.remainingSec = TIMER_DURATION_SEC;
    state.timedOut = false;
    state.submitted = false;
  }

  function getSelectedModule() {
    return BANK_SOAL_TWO_TIER.find((m) => m.id === state.modulId) || BANK_SOAL_TWO_TIER[0];
  }

  // Selalu memuat rangkaian lengkap Paket 1 (Konsep Dasar), Paket 2 (Prediksi), dan Paket 3 (Penerapan/Mekanisme)
  function getActiveItems() {
    const mod = getSelectedModule();
    const list = state.jenjang === "SMP" ? mod.smp : mod.sma;
    return [...list].sort((a, b) => a.paket - b.paket);
  }

  function evaluateItem(item, ans) {
    const t1Ans = ans && ans.t1 ? ans.t1 : null;
    const t2Ans = ans && ans.t2 ? ans.t2 : null;
    const isComplete = Boolean(t1Ans && t2Ans);
    const t1Correct = t1Ans === item.kunci[0];
    const t2Correct = t2Ans === item.kunci[1];

    let polaKey;
    if (!isComplete) {
      polaKey = "Tidak Terjawab";
    } else {
      polaKey = `${t1Correct ? "Benar" : "Salah"}/${t2Correct ? "Benar" : "Salah"}`;
    }

    return {
      t1Ans,
      t2Ans,
      isComplete,
      t1Correct,
      t2Correct,
      polaKey,
      info: INTERPRETASI_POLA[polaKey]
    };
  }

  function finalizeAndRecordSession(wasTimedOut) {
    stopTimer();
    const mod = getSelectedModule();
    const items = getActiveItems();
    const letters = ["A", "B", "C", "D"];
    const durationUsedSec = Math.min(TIMER_DURATION_SEC, Math.max(0, TIMER_DURATION_SEC - state.remainingSec));

    const counts = {
      "Benar/Benar": 0,
      "Benar/Salah": 0,
      "Salah/Benar": 0,
      "Salah/Salah": 0,
      "Tidak Terjawab": 0
    };

    const details = items.map((item) => {
      const ev = evaluateItem(item, state.answers[item.paket]);
      counts[ev.polaKey]++;
      const t1Idx = letters.indexOf(ev.t1Ans);
      const t2Idx = letters.indexOf(ev.t2Ans);
      const k1Idx = letters.indexOf(item.kunci[0]);
      const k2Idx = letters.indexOf(item.kunci[1]);

      return {
        paket: item.paket,
        jenis: item.jenis,
        stem: item.stem,
        t1Ans: ev.t1Ans || "-",
        t1AnsText: t1Idx >= 0 ? item.t1[t1Idx] : "Tidak dijawab",
        t1Kunci: item.kunci[0],
        t1KunciText: item.t1[k1Idx],
        t1Benar: ev.t1Correct ? 1 : 0,
        t2Ans: ev.t2Ans || "-",
        t2AnsText: t2Idx >= 0 ? item.t2[t2Idx] : "Tidak dijawab",
        t2Kunci: item.kunci[1],
        t2KunciText: item.t2[k2Idx],
        t2Benar: ev.t2Correct ? 1 : 0,
        pola: ev.polaKey,
        polaJudul: ev.info.judul,
        polaDeskripsi: ev.info.deskripsi,
        fokus: item.fokus
      };
    });

    const recordId = "diag-" + Date.now();
    const record = {
      id: recordId,
      timestamp: new Date().toISOString(),
      tanggalTampil: new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      nama: state.profile.nama || "Peserta Anonim",
      kelas: state.profile.kelas || "-",
      sesi: state.sesi,
      bidang: mod.bidang,
      modulId: mod.id,
      modul: mod.modul,
      jenjang: state.jenjang,
      cakupan: "Paket 1 – Paket 3 (3 Butir)",
      durationUsedSec,
      durationFormatted: formatSeconds(durationUsedSec),
      timedOut: Boolean(wasTimedOut),
      total: items.length,
      counts,
      bbCount: counts["Benar/Benar"],
      details
    };

    state.history.unshift(record);
    if (state.history.length > 150) {
      state.history = state.history.slice(0, 150);
    }
    saveStorage(STORAGE_KEY, state.history);

    state.timedOut = Boolean(wasTimedOut);
    state.submitted = true;
    state.activeReportId = recordId;
  }

  function startCountdownTimer() {
    stopTimer();
    state.timerStarted = true;
    state.remainingSec = TIMER_DURATION_SEC;
    state.timedOut = false;
    state.submitted = false;
    state.answers = {};
    state.currentIndex = 0;

    renderSubbar();
    renderBody();
    renderFooter();

    timerInterval = setInterval(() => {
      state.remainingSec -= 1;
      const timerBadge = document.getElementById("ps-diag-timer-badge");
      if (timerBadge) {
        timerBadge.textContent = formatSeconds(state.remainingSec);
        if (state.remainingSec <= 30) {
          timerBadge.classList.add("urgent");
        }
      }

      if (state.remainingSec <= 0) {
        state.remainingSec = 0;
        finalizeAndRecordSession(true);
        renderSubbar();
        renderBody();
        renderFooter();
      }
    }, 1000);
  }

  // Injeksi CSS hangat & matte khas PortaSimuSa (tanpa tombol mengambang)
  function injectStyles() {
    if (document.getElementById("ps-diag-styles")) return;
    const style = document.createElement("style");
    style.id = "ps-diag-styles";
    style.textContent = `
      /* Tombol di bilah menu utama tepat di samping Contoh Lembar Kerja */
      #ps-toolbar-diagnostik-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-left: 8px;
        padding: 7px 14px;
        border-radius: 12px;
        border: 1px solid #F3D19E;
        background: #FFF9EB;
        color: #8A4B08;
        font-family: inherit, system-ui, -apple-system, sans-serif;
        font-size: 13.5px;
        font-weight: 600;
        line-height: 1.25;
        white-space: nowrap;
        cursor: pointer;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.14s ease;
      }
      #ps-toolbar-diagnostik-btn:hover {
        background: #FDEFCF;
        border-color: #D99B43;
      }

      .ps-diag-card-trigger {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-top: 8px;
        padding: 5px 11px;
        border-radius: 8px;
        border: 1px solid #D4C5AA;
        background: #FAF5EA;
        color: #6B4214;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
      }
      .ps-diag-card-trigger:hover {
        background: #F2E6CE;
        border-color: #B45309;
      }

      #ps-diag-overlay {
        position: fixed;
        inset: 0;
        z-index: 10000;
        background: rgba(36, 33, 28, 0.58);
        backdrop-filter: blur(2px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      #ps-diag-overlay.open {
        display: flex;
      }

      #ps-diag-modal {
        width: 100%;
        max-width: 960px;
        max-height: 92vh;
        background: #FAF6EE;
        color: #2B2823;
        border: 1.5px solid #D8CCB8;
        border-radius: 16px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 18px 44px rgba(28, 25, 21, 0.25);
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      }

      .ps-diag-header {
        background: #F3EBDC;
        border-bottom: 1px solid #DFD3BE;
        padding: 13px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .ps-diag-title-wrap h2 {
        margin: 0;
        font-size: 16.5px;
        font-weight: 700;
        color: #2B2823;
      }
      .ps-diag-title-wrap p {
        margin: 3px 0 0;
        font-size: 12px;
        color: #5E584E;
      }
      .ps-diag-header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .ps-diag-nav-tab {
        padding: 6px 12px;
        border-radius: 9px;
        border: 1px solid #D2C4AC;
        background: #FFFDF8;
        color: #4A453D;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .ps-diag-nav-tab.active {
        background: #2B2823;
        color: #FFFDF8;
        border-color: #2B2823;
      }
      .ps-diag-close {
        background: #FFFDF8;
        border: 1px solid #D5C8B2;
        color: #2B2823;
        border-radius: 8px;
        width: 34px;
        height: 34px;
        font-size: 18px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .ps-diag-close:hover {
        background: #EFE4D0;
      }

      .ps-diag-toolbar {
        background: #FFFDF8;
        border-bottom: 1px solid #E5DAC6;
        padding: 11px 20px;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
      }
      .ps-diag-control {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 145px;
      }
      .ps-diag-control.grow {
        flex: 1 1 250px;
      }
      .ps-diag-control label {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #6B6357;
      }
      .ps-diag-select, .ps-diag-input {
        padding: 7px 10px;
        border-radius: 8px;
        border: 1px solid #D2C4AC;
        background: #FAF6EE;
        color: #2B2823;
        font-size: 13px;
        font-weight: 500;
      }
      .ps-diag-select:focus, .ps-diag-input:focus {
        outline: 2px solid #B45309;
        outline-offset: 1px;
      }

      .ps-diag-subbar {
        background: #F6EFE2;
        border-bottom: 1px solid #E5DAC6;
        padding: 8px 20px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 12.5px;
      }
      .ps-diag-pill-group {
        display: inline-flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      .ps-diag-chip {
        padding: 4px 11px;
        border-radius: 999px;
        border: 1px solid #D2C4AC;
        background: #FFFDF8;
        color: #4A453D;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .ps-diag-chip.active {
        background: #B45309;
        color: #FFFDF8;
        border-color: #B45309;
      }
      .ps-diag-chip.sage.active {
        background: #2E6F5E;
        border-color: #2E6F5E;
      }

      /* Badge Pewaktu 3 Menit */
      .ps-diag-timer-wrap {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: #FFFDF8;
        border: 1px solid #D5C8B2;
        border-radius: 10px;
        padding: 4px 10px;
      }
      .ps-diag-timer-val {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 15px;
        font-weight: 800;
        color: #2B2823;
        letter-spacing: 0.04em;
      }
      .ps-diag-timer-val.running {
        color: #9A3412;
      }
      .ps-diag-timer-val.urgent {
        color: #FFFDF8;
        background: #B91C1C;
        padding: 1px 7px;
        border-radius: 6px;
        animation: psDiagPulse 1s infinite;
      }
      @keyframes psDiagPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.65; }
      }

      .ps-diag-body {
        padding: 18px 20px;
        overflow-y: auto;
        flex: 1 1 auto;
      }

      .ps-diag-start-box {
        background: #FFFDF8;
        border: 1.5px solid #DFD3BE;
        border-radius: 14px;
        padding: 20px;
        max-width: 680px;
        margin: 6px auto;
      }
      .ps-diag-start-box h3 {
        margin: 0 0 8px;
        font-size: 17px;
        color: #2B2823;
      }
      .ps-diag-start-meta {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 8px;
        background: #F6EFE2;
        border: 1px solid #E4D7C1;
        border-radius: 10px;
        padding: 12px;
        margin: 12px 0;
        font-size: 12.5px;
      }

      .ps-diag-note-banner {
        background: #FEF6E6;
        border: 1px solid #E8CFA0;
        color: #6E4711;
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 12.5px;
        margin-bottom: 14px;
        line-height: 1.45;
      }

      .ps-diag-timeout-banner {
        background: #FDECEC;
        border: 1px solid #EBB5B5;
        color: #8F2626;
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 12.5px;
        font-weight: 600;
        margin-bottom: 14px;
      }

      .ps-diag-step-pills {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 12px;
      }
      .ps-diag-step-pill {
        padding: 5px 11px;
        border-radius: 8px;
        border: 1px solid #D5C8B2;
        background: #FFFDF8;
        color: #4A453D;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .ps-diag-step-pill.current {
        border-color: #B45309;
        background: #FDF1DC;
        color: #7C2D12;
      }
      .ps-diag-step-pill.done {
        border-color: #2E6F5E;
        background: #E7F3EE;
        color: #1E5B47;
      }

      .ps-diag-question-card {
        background: #FFFDF8;
        border: 1px solid #DFD3BE;
        border-radius: 12px;
        padding: 16px 18px;
        margin-bottom: 14px;
      }
      .ps-diag-q-meta {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
      }
      .ps-diag-q-tag {
        display: inline-block;
        padding: 3px 9px;
        border-radius: 6px;
        background: #EFE6D5;
        color: #5C4321;
        font-size: 11.5px;
        font-weight: 700;
      }
      .ps-diag-stem {
        font-size: 15px;
        font-weight: 600;
        line-height: 1.55;
        color: #23201C;
        margin: 0 0 14px;
      }

      .ps-diag-tier-box {
        border: 1px solid #E5DAC6;
        border-radius: 10px;
        padding: 12px 14px;
        margin-bottom: 12px;
        background: #FAF7F0;
      }
      .ps-diag-tier-box.locked {
        opacity: 0.65;
      }
      .ps-diag-tier-title {
        font-size: 12.5px;
        font-weight: 700;
        color: #4B453C;
        margin: 0 0 9px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .ps-diag-options {
        display: grid;
        grid-template-columns: 1fr;
        gap: 7px;
      }
      .ps-diag-opt {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 9px 12px;
        border-radius: 8px;
        border: 1px solid #D8CCB8;
        background: #FFFDF8;
        color: #2B2823;
        font-size: 13.5px;
        line-height: 1.45;
        text-align: left;
        cursor: pointer;
        transition: border-color 0.14s ease, background 0.14s ease;
      }
      .ps-diag-opt:hover:not(:disabled) {
        background: #F7EFE0;
        border-color: #B45309;
      }
      .ps-diag-opt.selected {
        background: #FDF1DC;
        border: 1.5px solid #B45309;
        font-weight: 600;
      }
      .ps-diag-opt-letter {
        flex: 0 0 24px;
        height: 24px;
        border-radius: 6px;
        background: #EFE6D5;
        color: #4A3B28;
        font-weight: 700;
        font-size: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .ps-diag-opt.selected .ps-diag-opt-letter {
        background: #B45309;
        color: #FFFDF8;
      }

      .ps-diag-footer {
        background: #F3EBDC;
        border-top: 1px solid #DFD3BE;
        padding: 12px 20px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .ps-diag-btn {
        padding: 8px 14px;
        border-radius: 9px;
        border: 1px solid #C8B99E;
        background: #FFFDF8;
        color: #2B2823;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .ps-diag-btn:hover:not(:disabled) {
        background: #EFE4D0;
      }
      .ps-diag-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .ps-diag-btn.primary {
        background: #B45309;
        border-color: #B45309;
        color: #FFFDF8;
      }
      .ps-diag-btn.primary:hover:not(:disabled) {
        background: #964306;
      }
      .ps-diag-btn.sage {
        background: #2E6F5E;
        border-color: #2E6F5E;
        color: #FFFDF8;
      }
      .ps-diag-btn.pdf {
        background: #9F1239;
        border-color: #9F1239;
        color: #FFFDF8;
      }
      .ps-diag-btn.pdf:hover:not(:disabled) {
        background: #881337;
      }

      /* Hasil & Laporan Diagnostik */
      .ps-diag-report-header-card {
        background: #FFFDF8;
        border: 1.5px solid #D8CCB8;
        border-radius: 12px;
        padding: 14px 16px;
        margin-bottom: 14px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .ps-diag-summary-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
        gap: 10px;
        margin-bottom: 14px;
      }
      .ps-diag-stat-card {
        border-radius: 10px;
        padding: 12px;
        border: 1px solid #DFD3BE;
        background: #FFFDF8;
      }
      .ps-diag-stat-card .num {
        font-size: 22px;
        font-weight: 800;
        line-height: 1.2;
      }
      .ps-diag-stat-card .lbl {
        font-size: 12px;
        font-weight: 600;
        margin-top: 3px;
      }

      .ps-diag-badge-bb { background: #E7F3EE; color: #1E5B47; border-color: #A7D3C2; }
      .ps-diag-badge-bs { background: #FEF5E4; color: #8A5308; border-color: #F3D399; }
      .ps-diag-badge-sb { background: #EBF2FA; color: #234E7A; border-color: #B3CEEB; }
      .ps-diag-badge-ss { background: #FDECEC; color: #8F2626; border-color: #EBB5B5; }
      .ps-diag-badge-tt { background: #F3F2EF; color: #57534E; border-color: #D6D3CD; }

      .ps-diag-result-item {
        background: #FFFDF8;
        border: 1px solid #DFD3BE;
        border-radius: 12px;
        padding: 14px 16px;
        margin-bottom: 12px;
      }
      .ps-diag-fokus-box {
        margin-top: 10px;
        padding: 9px 12px;
        border-radius: 8px;
        background: #F6EFE2;
        border-left: 3.5px solid #B45309;
        font-size: 12.5px;
      }
      .ps-diag-compare-box {
        background: #F4EFE6;
        border: 1px solid #D8CCB8;
        border-radius: 10px;
        padding: 12px 14px;
        margin-bottom: 14px;
        font-size: 13px;
      }

      .ps-diag-table-wrap {
        overflow-x: auto;
        background: #FFFDF8;
        border: 1px solid #DFD3BE;
        border-radius: 12px;
      }
      .ps-diag-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12.5px;
      }
      .ps-diag-table th {
        background: #F3EBDC;
        color: #4A453D;
        font-weight: 700;
        text-align: left;
        padding: 10px 12px;
        border-bottom: 1px solid #DFD3BE;
      }
      .ps-diag-table td {
        padding: 9px 12px;
        border-bottom: 1px solid #EDE4D4;
        vertical-align: middle;
      }
      .ps-diag-table tr:last-child td {
        border-bottom: none;
      }

      @media (max-width: 640px) {
        .ps-diag-header, .ps-diag-toolbar, .ps-diag-subbar, .ps-diag-body, .ps-diag-footer {
          padding-left: 14px;
          padding-right: 14px;
        }
        .ps-diag-stem {
          font-size: 14px;
        }
        #ps-toolbar-diagnostik-btn {
          padding: 6px 10px;
          font-size: 12.5px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Pasang tombol "Tes Diagnostik" di bilah menu utama tepat di samping "Contoh Lembar Kerja"
  function injectToolbarButton() {
    const buttons = Array.from(document.querySelectorAll("button, a"));
    const contohLkpdBtn = buttons.find((el) => {
      const txt = (el.textContent || "").toLowerCase().trim();
      return txt.includes("contoh lembar kerja");
    });
    const lkpdAddonBtn = document.getElementById("btn-open-lkpd-generator");
    const glosariumBtn = buttons.find((el) => {
      const txt = (el.textContent || "").toLowerCase().trim();
      return txt.includes("glosarium");
    });

    const targetAnchor = contohLkpdBtn || lkpdAddonBtn || glosariumBtn;
    if (!targetAnchor) return;

    let btn = document.getElementById("ps-toolbar-diagnostik-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "ps-toolbar-diagnostik-btn";
      btn.type = "button";
      btn.className = "inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/70 dark:hover:bg-indigo-900/70 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold text-indigo-800 dark:text-indigo-200 transition cursor-pointer shadow-xs whitespace-nowrap";
      btn.innerHTML = `<span aria-hidden="true">🧠</span><span>Tes Diagnostik</span>`;
      btn.title = "Instrumen Diagnostik Two-Tier (Paket 1–3 • Pewaktu 3 Menit • Laporan PDF)";
      btn.addEventListener("click", () => openModal());
    }

    // Jika tombol sudah terpasang tetapi belum tepat di sebelah targetAnchor (misal Contoh Lembar Kerja baru dimuat), pindahkan posisinya
    if (targetAnchor.nextElementSibling !== btn) {
      targetAnchor.insertAdjacentElement("afterend", btn);
    }
  }

  // Bangun Modal Diagnostik Two-Tier
  function createModalDOM() {
    if (document.getElementById("ps-diag-overlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "ps-diag-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = `
      <div id="ps-diag-modal">
        <div class="ps-diag-header">
          <div class="ps-diag-title-wrap">
            <h2>Instrumen Diagnostik Two-Tier Multiple-Choice</h2>
            <p>38 Modul Fisika &amp; Biologi • Paket 1–3 (3 Butir) • Pewaktu 03:00 • Laporan PDF</p>
          </div>
          <div class="ps-diag-header-actions">
            <button type="button" class="ps-diag-nav-tab active" id="ps-tab-tes">🧪 Tes Diagnostik</button>
            <button type="button" class="ps-diag-nav-tab" id="ps-tab-laporan">📊 Laporan &amp; Riwayat (${state.history.length})</button>
            <button type="button" class="ps-diag-close" id="ps-diag-close-btn" title="Tutup">×</button>
          </div>
        </div>

        <div class="ps-diag-toolbar" id="ps-diag-toolbar"></div>
        <div class="ps-diag-subbar" id="ps-diag-subbar"></div>
        <div class="ps-diag-body" id="ps-diag-body"></div>
        <div class="ps-diag-footer" id="ps-diag-footer"></div>
      </div>
    `;

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });
    document.body.appendChild(overlay);

    document.getElementById("ps-diag-close-btn").addEventListener("click", closeModal);
    document.getElementById("ps-tab-tes").addEventListener("click", () => {
      state.activeView = "tes";
      renderAll();
    });
    document.getElementById("ps-tab-laporan").addEventListener("click", () => {
      stopTimer();
      state.activeView = "laporan";
      renderAll();
    });
  }

  function openModal(moduleQueryOrId) {
    createModalDOM();
    if (moduleQueryOrId) {
      const byId = BANK_SOAL_TWO_TIER.find((m) => m.id === moduleQueryOrId);
      const target = byId || matchModule(moduleQueryOrId);
      if (target) {
        state.bidang = target.bidang;
        state.modulId = target.id;
      }
    }
    state.activeView = "tes";
    resetTestSession();
    state.isOpen = true;
    document.getElementById("ps-diag-overlay").classList.add("open");
    renderAll();
  }

  function closeModal() {
    stopTimer();
    state.isOpen = false;
    const el = document.getElementById("ps-diag-overlay");
    if (el) el.classList.remove("open");
  }

  function updateHeaderTabs() {
    const tabTes = document.getElementById("ps-tab-tes");
    const tabLap = document.getElementById("ps-tab-laporan");
    if (!tabTes || !tabLap) return;
    tabTes.classList.toggle("active", state.activeView === "tes");
    tabLap.classList.toggle("active", state.activeView === "laporan");
    tabLap.textContent = `📊 Laporan & Riwayat (${state.history.length})`;
  }

  function renderToolbar() {
    const toolbar = document.getElementById("ps-diag-toolbar");
    if (state.activeView === "laporan") {
      toolbar.style.display = "none";
      return;
    }
    toolbar.style.display = "flex";

    const modulesInBidang = BANK_SOAL_TWO_TIER.filter((m) => m.bidang === state.bidang);

    toolbar.innerHTML = `
      <div class="ps-diag-control">
        <label for="ps-sel-bidang">Bidang (38 Modul)</label>
        <select id="ps-sel-bidang" class="ps-diag-select">
          <option value="Fisika" ${state.bidang === "Fisika" ? "selected" : ""}>Fisika (20 Modul)</option>
          <option value="Biologi" ${state.bidang === "Biologi" ? "selected" : ""}>Biologi (18 Modul)</option>
        </select>
      </div>

      <div class="ps-diag-control grow">
        <label for="ps-sel-modul">Modul Pembelajaran</label>
        <select id="ps-sel-modul" class="ps-diag-select">
          ${modulesInBidang
            .map(
              (m) =>
                `<option value="${m.id}" ${m.id === state.modulId ? "selected" : ""}>${m.nomor}. ${m.modul}</option>`
            )
            .join("")}
        </select>
      </div>

      <div class="ps-diag-control">
        <label for="ps-sel-jenjang">Jenjang</label>
        <select id="ps-sel-jenjang" class="ps-diag-select">
          <option value="SMP" ${state.jenjang === "SMP" ? "selected" : ""}>SMP</option>
          <option value="SMA/PT" ${state.jenjang === "SMA/PT" ? "selected" : ""}>SMA / Perguruan Tinggi</option>
        </select>
      </div>
    `;

    document.getElementById("ps-sel-bidang").addEventListener("change", (e) => {
      state.bidang = e.target.value;
      const first = BANK_SOAL_TWO_TIER.find((m) => m.bidang === state.bidang);
      if (first) state.modulId = first.id;
      resetTestSession();
      renderAll();
    });

    document.getElementById("ps-sel-modul").addEventListener("change", (e) => {
      state.modulId = e.target.value;
      resetTestSession();
      renderAll();
    });

    document.getElementById("ps-sel-jenjang").addEventListener("change", (e) => {
      state.jenjang = e.target.value;
      resetTestSession();
      renderAll();
    });
  }

  function renderSubbar() {
    const subbar = document.getElementById("ps-diag-subbar");
    if (state.activeView === "laporan") {
      subbar.style.display = "none";
      return;
    }
    subbar.style.display = "flex";

    const mod = getSelectedModule();
    const prevPre = state.history.find(
      (h) => h.modulId === mod.id && h.jenjang === state.jenjang && h.sesi === "Pre-Test"
    );
    const prevPost = state.history.find(
      (h) => h.modulId === mod.id && h.jenjang === state.jenjang && h.sesi === "Post-Test"
    );

    const timerClass =
      state.timerStarted && !state.submitted
        ? state.remainingSec <= 30
          ? "ps-diag-timer-val urgent"
          : "ps-diag-timer-val running"
        : "ps-diag-timer-val";

    subbar.innerHTML = `
      <div class="ps-diag-pill-group">
        <button type="button" class="ps-diag-chip ${state.sesi === "Pre-Test" ? "active" : ""}" data-sesi="Pre-Test">
          Sesi: Pre-Test
        </button>
        <button type="button" class="ps-diag-chip sage ${state.sesi === "Post-Test" ? "active" : ""}" data-sesi="Post-Test">
          Sesi: Post-Test
        </button>
      </div>

      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
        <span style="color:#5E584E; font-size:12px;">
          Rekam Modul: <strong>Pre ${prevPre ? prevPre.bbCount + "/3" : "—"}</strong> |
          <strong>Post ${prevPost ? prevPost.bbCount + "/3" : "—"}</strong>
        </span>

        <div class="ps-diag-timer-wrap" title="Alokasi waktu 3 menit untuk Paket 1 hingga Paket 3">
          <span>⏱️ Waktu:</span>
          <span id="ps-diag-timer-badge" class="${timerClass}">${formatSeconds(state.remainingSec)}</span>
        </div>
      </div>
    `;

    subbar.querySelectorAll("[data-sesi]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sesi = btn.getAttribute("data-sesi");
        resetTestSession();
        renderAll();
      });
    });
  }

  function renderBody() {
    const body = document.getElementById("ps-diag-body");

    if (state.activeView === "laporan") {
      renderLaporanHistoryView(body);
      return;
    }

    const mod = getSelectedModule();
    const items = getActiveItems();
    let html = "";

    if (state.jenjang === "SMP" && mod.catatan_smp) {
      html += `<div class="ps-diag-note-banner"><strong>ℹ️ ${formatScientificText(mod.catatan_smp)}</strong></div>`;
    }

    // 1. Layar Hasil & Laporan Diagnostik Setelah Tes Selesai
    if (state.submitted) {
      const latestRecord =
        state.history.find((h) => h.id === state.activeReportId) || state.history[0];
      html += renderDiagnosticReportCard(latestRecord);
      body.innerHTML = html;
      attachReportEvents(latestRecord);
      return;
    }

    // 2. Layar Kesiapan Sebelum Pewaktu 3 Menit Dimulai (Soal disembunyikan)
    if (!state.timerStarted) {
      html += `
        <div class="ps-diag-start-box">
          <h3>Siap Memulai Tes Diagnostik Two-Tier?</h3>
          <p style="margin:0; font-size:13px; color:#5E584E; line-height:1.5;">
            Soal akan ditampilkan setelah Anda menekan tombol mulai. Waktu pengerjaan adalah <strong>3 menit (03:00)</strong> untuk seluruh rangkaian <strong>Paket 1 hingga Paket 3 (3 butir soal)</strong> dan akan otomatis terkunci saat waktu habis.
          </p>

          <div class="ps-diag-start-meta">
            <div><strong>Bidang &amp; Modul:</strong><br/>${escapeHtml(mod.bidang)} — ${escapeHtml(mod.modul)}</div>
            <div><strong>Jenjang &amp; Sesi:</strong><br/>${escapeHtml(state.jenjang)} • ${escapeHtml(state.sesi)}</div>
            <div><strong>Cakupan &amp; Waktu:</strong><br/>Paket 1–3 (3 Butir) • 03:00</div>
          </div>

          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap:10px; margin-bottom:14px;">
            <div class="ps-diag-control">
              <label for="ps-start-nama">Nama / Kode Peserta Didik</label>
              <input id="ps-start-nama" class="ps-diag-input" type="text" placeholder="Contoh: Rina Sari / Mhs 04" value="${escapeHtml(state.profile.nama)}" />
            </div>
            <div class="ps-diag-control">
              <label for="ps-start-kelas">Kelas / NIM / Kelompok</label>
              <input id="ps-start-kelas" class="ps-diag-input" type="text" placeholder="Contoh: VIII-A / XI-IPA 2" value="${escapeHtml(state.profile.kelas)}" />
            </div>
          </div>

          <div style="background:#EFF5F2; border:1px solid #C5DDD3; color:#234F43; border-radius:9px; padding:10px 12px; font-size:12.5px; margin-bottom:14px; line-height:1.45;">
            <strong>Aturan Pengerjaan:</strong> Pada setiap paket, pilih jawaban pada <strong>Tier 1</strong> terlebih dahulu lalu pilih alasan ilmiah pada <strong>Tier 2</strong>. Kunci jawaban dan laporan profil konsepsi akan muncul setelah ke-3 paket selesai atau waktu 03:00 berakhir.
          </div>

          <button type="button" class="ps-diag-btn primary" id="ps-btn-start-timer" style="width:100%; justify-content:center; padding:11px 16px; font-size:14px;">
            ⏱️ Mulai Tes Diagnostik (03:00)
          </button>
        </div>
      `;

      body.innerHTML = html;
      document.getElementById("ps-btn-start-timer").addEventListener("click", () => {
        const namaVal = (document.getElementById("ps-start-nama").value || "").trim();
        const kelasVal = (document.getElementById("ps-start-kelas").value || "").trim();
        state.profile.nama = namaVal;
        state.profile.kelas = kelasVal;
        saveStorage(PROFILE_KEY, state.profile);
        startCountdownTimer();
      });
      return;
    }

    // 3. Layar Pengerjaan Aktif (Pewaktu Berjalan)
    const item = items[state.currentIndex] || items[0];
    const currentAns = state.answers[item.paket] || { t1: null, t2: null };
    const letters = ["A", "B", "C", "D"];

    html += `
      <div class="ps-diag-step-pills">
        ${items
          .map((it, idx) => {
            const ansIt = state.answers[it.paket];
            const isDone = Boolean(ansIt && ansIt.t1 && ansIt.t2);
            const isCurr = idx === state.currentIndex;
            return `
              <button type="button" class="ps-diag-step-pill ${isCurr ? "current" : isDone ? "done" : ""}" data-jump-idx="${idx}">
                ${isDone ? "✓" : `${idx + 1}.`} Paket ${it.paket}: ${escapeHtml(it.jenis)}
              </button>
            `;
          })
          .join("")}
      </div>

      <div class="ps-diag-question-card">
        <div class="ps-diag-q-meta">
          <span class="ps-diag-q-tag">Paket ${item.paket} — ${escapeHtml(item.jenis)}</span>
          <span style="font-size:12.5px; font-weight:600; color:#5E584E;">
            Butir ${state.currentIndex + 1} dari ${items.length} • Jenjang ${escapeHtml(state.jenjang)}
          </span>
        </div>

        <p class="ps-diag-stem">${formatScientificText(item.stem)}</p>

        <div class="ps-diag-tier-box">
          <div class="ps-diag-tier-title">
            <span>Tier 1 — Pilih satu jawaban konsep yang paling tepat:</span>
            <span>${currentAns.t1 ? "Terpilih: " + currentAns.t1 : "Belum dipilih"}</span>
          </div>
          <div class="ps-diag-options">
            ${item.t1
              .map((optText, idx) => {
                const letter = letters[idx];
                const isSel = currentAns.t1 === letter;
                return `
                  <button type="button" class="ps-diag-opt ${isSel ? "selected" : ""}" data-tier="1" data-val="${letter}">
                    <span class="ps-diag-opt-letter">${letter}</span>
                    <span>${formatScientificText(optText)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="ps-diag-tier-box ${!currentAns.t1 ? "locked" : ""}">
          <div class="ps-diag-tier-title">
            <span>Tier 2 — Pilih satu alasan ilmiah yang mendukung jawaban Tier 1:</span>
            <span>${!currentAns.t1 ? "Pilih Tier 1 terlebih dahulu" : currentAns.t2 ? "Terpilih: " + currentAns.t2 : "Belum dipilih"}</span>
          </div>
          <div class="ps-diag-options">
            ${item.t2
              .map((optText, idx) => {
                const letter = letters[idx];
                const isSel = currentAns.t2 === letter;
                return `
                  <button type="button" class="ps-diag-opt ${isSel ? "selected" : ""}" data-tier="2" data-val="${letter}" ${!currentAns.t1 ? "disabled" : ""}>
                    <span class="ps-diag-opt-letter">${letter}</span>
                    <span>${formatScientificText(optText)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;

    body.innerHTML = html;

    body.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentIndex = Number(btn.getAttribute("data-jump-idx")) || 0;
        renderBody();
        renderFooter();
      });
    });

    body.querySelectorAll(".ps-diag-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tier = btn.getAttribute("data-tier");
        const val = btn.getAttribute("data-val");
        if (!state.answers[item.paket]) {
          state.answers[item.paket] = { t1: null, t2: null };
        }
        if (tier === "1") {
          state.answers[item.paket].t1 = val;
        } else if (tier === "2" && state.answers[item.paket].t1) {
          state.answers[item.paket].t2 = val;
        }
        renderBody();
        renderFooter();
      });
    });
  }

  function renderDiagnosticReportCard(record) {
    if (!record) return "";

    const otherSesi = record.sesi === "Post-Test" ? "Pre-Test" : "Post-Test";
    const pairedRecord = state.history.find(
      (h) =>
        h.id !== record.id &&
        h.modulId === record.modulId &&
        h.jenjang === record.jenjang &&
        h.sesi === otherSesi
    );

    let compareHtml = "";
    if (pairedRecord) {
      const preBB = record.sesi === "Pre-Test" ? record.bbCount : pairedRecord.bbCount;
      const postBB = record.sesi === "Post-Test" ? record.bbCount : pairedRecord.bbCount;
      const delta = postBB - preBB;
      const deltaStr = delta > 0 ? `+${delta}` : `${delta}`;
      compareHtml = `
        <div class="ps-diag-compare-box">
          <strong>Perbandingan Pergeseran Konsepsi (Pre-Test → Post-Test):</strong><br/>
          Pemahaman Selaras (Benar/Benar): <strong>Pre-Test ${preBB}/${record.total}</strong> → <strong>Post-Test ${postBB}/${record.total}</strong> (Perubahan: <strong>${deltaStr}</strong> butir).
        </div>
      `;
    }

    const ssOrTtCount = (record.counts["Salah/Salah"] || 0) + (record.counts["Tidak Terjawab"] || 0);

    return `
      ${
        record.timedOut
          ? `<div class="ps-diag-timeout-banner">⏰ Waktu 3 menit (03:00) telah habis! Tes otomatis dikunci dan seluruh jawaban yang terisi telah dianalisis.</div>`
          : ""
      }

      <div class="ps-diag-report-header-card">
        <div>
          <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.04em; color:#9A3412;">
            Laporan Hasil Tes Diagnostik • ${escapeHtml(record.sesi)} • Jenjang ${escapeHtml(record.jenjang)}
          </div>
          <h3 style="margin:3px 0 4px; font-size:16px; color:#2B2823;">
            ${escapeHtml(record.bidang)} — ${escapeHtml(record.modul)}
          </h3>
          <div style="font-size:12.5px; color:#5E584E;">
            Peserta: <strong>${escapeHtml(record.nama)}</strong> (${escapeHtml(record.kelas)}) •
            Durasi: <strong>${escapeHtml(record.durationFormatted)} / 03:00</strong> •
            Waktu: ${escapeHtml(record.tanggalTampil)}
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="ps-diag-btn pdf" id="ps-btn-download-pdf">
            📥 Unduh Laporan (.PDF)
          </button>
          <button type="button" class="ps-diag-btn" id="ps-btn-export-csv">
            📊 Unduh .CSV
          </button>
          ${
            record.sesi === "Pre-Test"
              ? `<button type="button" class="ps-diag-btn sage" id="ps-btn-next-post">Lanjut Post-Test →</button>`
              : ""
          }
        </div>
      </div>

      <div class="ps-diag-summary-grid">
        <div class="ps-diag-stat-card ps-diag-badge-bb">
          <div class="num">${record.counts["Benar/Benar"]} / ${record.total}</div>
          <div class="lbl">Benar / Benar (Selaras)</div>
        </div>
        <div class="ps-diag-stat-card ps-diag-badge-bs">
          <div class="num">${record.counts["Benar/Salah"]} / ${record.total}</div>
          <div class="lbl">Benar / Salah (Tebakan/Hafalan)</div>
        </div>
        <div class="ps-diag-stat-card ps-diag-badge-sb">
          <div class="num">${record.counts["Salah/Benar"]} / ${record.total}</div>
          <div class="lbl">Salah / Benar (Penerapan Keliru)</div>
        </div>
        <div class="ps-diag-stat-card ps-diag-badge-ss">
          <div class="num">${ssOrTtCount} / ${record.total}</div>
          <div class="lbl">Salah / Salah &amp; Kosong</div>
        </div>
      </div>

      ${compareHtml}

      ${record.details
        .map((d) => {
          const info = INTERPRETASI_POLA[d.pola] || INTERPRETASI_POLA["Salah/Salah"];
          return `
            <div class="ps-diag-result-item">
              <div class="ps-diag-q-meta">
                <span class="ps-diag-q-tag">Paket ${d.paket} — ${escapeHtml(d.jenis)}</span>
                <span class="ps-diag-q-tag ${info.kelas}" style="border:1px solid;">
                  ${escapeHtml(info.label)} • ${escapeHtml(info.judul)}
                </span>
              </div>
              <p class="ps-diag-stem" style="font-size:14px; margin-bottom:10px;">${formatScientificText(d.stem)}</p>

              <div style="font-size:13px; line-height:1.55;">
                <div>
                  <strong>Tier 1 (Jawaban):</strong> Pilihan Anda <strong>${escapeHtml(d.t1Ans)}</strong>
                  (${formatScientificText(d.t1AnsText)})
                  ${
                    d.t1Benar
                      ? "— <span style='color:#1E5B47;font-weight:700;'>Tepat</span>"
                      : `— <span style='color:#8F2626;font-weight:700;'>Kunci: ${escapeHtml(d.t1Kunci)}</span> (${formatScientificText(d.t1KunciText)})`
                  }
                </div>
                <div style="margin-top:4px;">
                  <strong>Tier 2 (Alasan):</strong> Pilihan Anda <strong>${escapeHtml(d.t2Ans)}</strong>
                  (${formatScientificText(d.t2AnsText)})
                  ${
                    d.t2Benar
                      ? "— <span style='color:#1E5B47;font-weight:700;'>Tepat</span>"
                      : `— <span style='color:#8F2626;font-weight:700;'>Kunci: ${escapeHtml(d.t2Kunci)}</span> (${formatScientificText(d.t2KunciText)})`
                  }
                </div>
              </div>

              <div class="ps-diag-fokus-box">
                <strong>Fokus Diagnosis:</strong> ${formatScientificText(d.fokus)}<br/>
                <span style="color:#4F493F;">${escapeHtml(info.deskripsi)}</span>
              </div>
            </div>
          `;
        })
        .join("")}
    `;
  }

  function attachReportEvents(record) {
    const pdfBtn = document.getElementById("ps-btn-download-pdf");
    if (pdfBtn) {
      pdfBtn.addEventListener("click", () => downloadReportAsPdf(record));
    }
    const csvBtn = document.getElementById("ps-btn-export-csv");
    if (csvBtn) {
      csvBtn.addEventListener("click", exportCSV);
    }
    const nextPostBtn = document.getElementById("ps-btn-next-post");
    if (nextPostBtn) {
      nextPostBtn.addEventListener("click", () => {
        state.sesi = "Post-Test";
        resetTestSession();
        renderAll();
      });
    }
  }

  function renderLaporanHistoryView(container) {
    if (!state.history.length) {
      container.innerHTML = `
        <div class="ps-diag-start-box" style="text-align:center;">
          <div style="font-size:32px; margin-bottom:6px;">📊</div>
          <h3>Belum Ada Laporan Tes Diagnostik</h3>
          <p style="font-size:13px; color:#5E584E; margin:0 0 14px;">
            Kerjakan tes diagnostik berwaktu 3 menit (Paket 1 – Paket 3) pada tab <strong>Tes Diagnostik</strong> untuk melihat laporan profil konsepsi dan mengunduh file <strong>.PDF</strong>.
          </p>
          <button type="button" class="ps-diag-btn primary" id="ps-go-tes-btn">Mulai Tes Diagnostik</button>
        </div>
      `;
      document.getElementById("ps-go-tes-btn").addEventListener("click", () => {
        state.activeView = "tes";
        renderAll();
      });
      return;
    }

    container.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px;">
        <div>
          <h3 style="margin:0; font-size:15.5px;">Rekap Laporan Tes Diagnostik Tersimpan (${state.history.length} Sesi)</h3>
          <p style="margin:2px 0 0; font-size:12px; color:#5E584E;">Klik <strong>Unduh .PDF</strong> pada salah satu sesi untuk mengunduh laporan diagnostik individu.</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="ps-diag-btn" id="ps-hist-csv-btn">📊 Ekspor Semua (.CSV)</button>
          <button type="button" class="ps-diag-btn" id="ps-hist-clear-btn" style="color:#8F2626;">🗑️ Hapus Riwayat</button>
        </div>
      </div>

      <div class="ps-diag-table-wrap">
        <table class="ps-diag-table">
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Peserta / Kelas</th>
              <th>Modul &amp; Jenjang</th>
              <th>Sesi &amp; Durasi</th>
              <th style="text-align:center;">BB</th>
              <th style="text-align:center;">BS</th>
              <th style="text-align:center;">SB</th>
              <th style="text-align:center;">SS/TT</th>
              <th style="text-align:right;">Laporan PDF</th>
            </tr>
          </thead>
          <tbody>
            ${state.history
              .map((r, idx) => {
                const ssCount = (r.counts["Salah/Salah"] || 0) + (r.counts["Tidak Terjawab"] || 0);
                return `
                  <tr>
                    <td style="font-size:11.5px; color:#5E584E;">${escapeHtml(r.tanggalTampil)}</td>
                    <td>
                      <strong>${escapeHtml(r.nama)}</strong><br/>
                      <span style="font-size:11.5px; color:#5E584E;">${escapeHtml(r.kelas)}</span>
                    </td>
                    <td>
                      <strong>${escapeHtml(r.modul)}</strong><br/>
                      <span style="font-size:11.5px; color:#5E584E;">${escapeHtml(r.bidang)} • ${escapeHtml(r.jenjang)}</span>
                    </td>
                    <td>
                      <span class="ps-diag-q-tag">${escapeHtml(r.sesi)}</span><br/>
                      <span style="font-size:11.5px; color:#5E584E;">Durasi ${escapeHtml(r.durationFormatted)}</span>
                    </td>
                    <td style="text-align:center; font-weight:700; color:#1E5B47;">${r.counts["Benar/Benar"]}</td>
                    <td style="text-align:center; font-weight:700; color:#8A5308;">${r.counts["Benar/Salah"]}</td>
                    <td style="text-align:center; font-weight:700; color:#234E7A;">${r.counts["Salah/Benar"]}</td>
                    <td style="text-align:center; font-weight:700; color:#8F2626;">${ssCount}</td>
                    <td style="text-align:right; white-space:nowrap;">
                      <button type="button" class="ps-diag-btn pdf" data-pdf-idx="${idx}" style="padding:5px 10px; font-size:12px;">
                        📥 Unduh .PDF
                      </button>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("ps-hist-csv-btn").addEventListener("click", exportCSV);
    document.getElementById("ps-hist-clear-btn").addEventListener("click", () => {
      if (confirm("Hapus seluruh riwayat laporan diagnostik yang tersimpan di browser ini?")) {
        state.history = [];
        saveStorage(STORAGE_KEY, []);
        updateHeaderTabs();
        renderLaporanHistoryView(container);
      }
    });

    container.querySelectorAll("[data-pdf-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-pdf-idx"));
        if (state.history[idx]) {
          downloadReportAsPdf(state.history[idx]);
        }
      });
    });
  }

  function renderFooter() {
    const footer = document.getElementById("ps-diag-footer");

    if (state.activeView === "laporan") {
      footer.innerHTML = `
        <span style="font-size:12.5px; color:#5E584E;">
          BB: Benar/Benar • BS: Benar/Salah • SB: Salah/Benar • SS/TT: Salah/Salah atau Tidak Terjawab
        </span>
        <button type="button" class="ps-diag-btn primary" id="ps-close-lap-btn">Tutup</button>
      `;
      document.getElementById("ps-close-lap-btn").addEventListener("click", closeModal);
      return;
    }

    if (!state.timerStarted && !state.submitted) {
      footer.innerHTML = `
        <span style="font-size:12.5px; color:#5E584E;">
          Alokasi waktu 03:00 aktif segera setelah Anda menekan tombol Mulai Tes.
        </span>
        <button type="button" class="ps-diag-btn" id="ps-cancel-start-btn">Batal</button>
      `;
      document.getElementById("ps-cancel-start-btn").addEventListener("click", closeModal);
      return;
    }

    if (state.submitted) {
      footer.innerHTML = `
        <span style="font-size:12.5px; color:#5E584E;">
          Laporan tersimpan otomatis di menu <strong>Laporan &amp; Riwayat</strong>.
        </span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="ps-diag-btn" id="ps-retry-btn">🔄 Ulangi Tes (03:00)</button>
          <button type="button" class="ps-diag-btn primary" id="ps-done-btn">Selesai &amp; Kembali</button>
        </div>
      `;
      document.getElementById("ps-retry-btn").addEventListener("click", () => {
        resetTestSession();
        renderAll();
      });
      document.getElementById("ps-done-btn").addEventListener("click", closeModal);
      return;
    }

    // Sedang mengerjakan tes
    const items = getActiveItems();
    const item = items[state.currentIndex] || items[0];
    const currentAns = state.answers[item.paket] || { t1: null, t2: null };
    const currentComplete = Boolean(currentAns.t1 && currentAns.t2);
    const completedCount = items.filter(
      (it) => state.answers[it.paket] && state.answers[it.paket].t1 && state.answers[it.paket].t2
    ).length;
    const allComplete = completedCount === items.length;
    const isLast = state.currentIndex >= items.length - 1;

    footer.innerHTML = `
      <div style="display:flex; gap:8px;">
        <button type="button" class="ps-diag-btn" id="ps-prev-btn" ${state.currentIndex === 0 ? "disabled" : ""}>
          ← Paket Sebelumnya
        </button>
        ${
          !isLast
            ? `<button type="button" class="ps-diag-btn" id="ps-next-btn" ${!currentComplete ? "disabled" : ""}>
                Paket Berikutnya →
              </button>`
            : ""
        }
      </div>

      <button type="button" class="ps-diag-btn primary" id="ps-submit-btn" ${!allComplete ? "disabled" : ""}>
        Selesai &amp; Lihat Laporan (${completedCount}/${items.length})
      </button>
    `;

    const prevBtn = document.getElementById("ps-prev-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (state.currentIndex > 0) {
          state.currentIndex--;
          renderBody();
          renderFooter();
        }
      });
    }

    const nextBtn = document.getElementById("ps-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (state.currentIndex < items.length - 1 && currentComplete) {
          state.currentIndex++;
          renderBody();
          renderFooter();
        }
      });
    }

    const submitBtn = document.getElementById("ps-submit-btn");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        if (!allComplete) return;
        finalizeAndRecordSession(false);
        renderAll();
      });
    }
  }

  function renderAll() {
    updateHeaderTabs();
    renderToolbar();
    renderSubbar();
    renderBody();
    renderFooter();
  }

  // Ekspor Laporan Diagnostik Langsung ke File .PDF (jsPDF + fallback cetak PDF)
  function loadJsPdfLib() {
    if (window.jspdf && window.jspdf.jsPDF) {
      return Promise.resolve(window.jspdf.jsPDF);
    }
    return new Promise((resolve, reject) => {
      const existing = document.getElementById("ps-jspdf-cdn");
      if (existing) {
        existing.addEventListener("load", () => {
          if (window.jspdf && window.jspdf.jsPDF) resolve(window.jspdf.jsPDF);
          else reject(new Error("jsPDF tidak tersedia"));
        });
        existing.addEventListener("error", reject);
        return;
      }
      const s = document.createElement("script");
      s.id = "ps-jspdf-cdn";
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      s.onload = () => {
        if (window.jspdf && window.jspdf.jsPDF) resolve(window.jspdf.jsPDF);
        else reject(new Error("jsPDF gagal dimuat"));
      };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function sanitizePdfText(str) {
    return String(str || "")
      .replace(/₀/g, "0")
      .replace(/₁/g, "1")
      .replace(/₂/g, "2")
      .replace(/₃/g, "3")
      .replace(/₄/g, "4")
      .replace(/⁺/g, "+")
      .replace(/⁻/g, "-")
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/\^\{([^}]+)\}/g, "^($1)")
      .replace(/—|–/g, "-")
      .replace(/•/g, "|")
      .replace(/×/g, "x")
      .replace(/−/g, "-")
      .replace(/Δ/g, "Delta ")
      .replace(/Σ/g, "Sigma ")
      .replace(/Φ/g, "Phi")
      .replace(/θ/g, "theta")
      .replace(/ρ/g, "rho")
      .replace(/μ/g, "mu")
      .replace(/η/g, "eta")
      .replace(/π/g, "pi")
      .replace(/ω/g, "omega")
      .replace(/α/g, "alpha")
      .replace(/β/g, "beta")
      .replace(/γ/g, "gamma")
      .replace(/λ/g, "lambda")
      .replace(/ε/g, "epsilon")
      .replace(/ħ/g, "h-bar")
      .replace(/√/g, "akar ")
      .replace(/∫/g, "integral ")
      .replace(/∮/g, "integral_tertutup ")
      .replace(/≥/g, ">=")
      .replace(/≤/g, "<=")
      .replace(/∝/g, "sebanding ")
      .replace(/→/g, "->")
      .replace(/[^\x20-\x7E]/g, " ");
  }

  async function downloadReportAsPdf(record) {
    if (!record) return;
    try {
      const JsPDF = await loadJsPdfLib();
      const doc = new JsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 14;
      const contentW = pageW - margin * 2;
      let y = 15;

      const ensureSpace = (neededHeight) => {
        if (y + neededHeight > pageH - 16) {
          doc.addPage();
          y = 16;
        }
      };

      // Header Banner
      doc.setFillColor(43, 40, 35);
      doc.rect(margin, y - 4, contentW, 18, "F");
      doc.setTextColor(251, 191, 36);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.text("PORTASIMUSA - LAPORAN TES DIAGNOSTIK TWO-TIER MULTIPLE-CHOICE", margin + 4, y + 1.5);
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(11.5);
      doc.text(sanitizePdfText(`${record.bidang.toUpperCase()} - ${record.modul.toUpperCase()}`), margin + 4, y + 8.5);
      y += 18;

      // Kotak Identitas & Waktu
      doc.setFillColor(250, 246, 238);
      doc.setDrawColor(190, 178, 158);
      doc.rect(margin, y, contentW, 24, "FD");
      doc.setTextColor(35, 32, 28);
      doc.setFontSize(9);

      doc.setFont("helvetica", "bold");
      doc.text("Nama Peserta:", margin + 3, y + 6);
      doc.setFont("helvetica", "normal");
      doc.text(sanitizePdfText(record.nama), margin + 31, y + 6);

      doc.setFont("helvetica", "bold");
      doc.text("Kelas / NIM:", margin + 104, y + 6);
      doc.setFont("helvetica", "normal");
      doc.text(sanitizePdfText(record.kelas), margin + 127, y + 6);

      doc.setFont("helvetica", "bold");
      doc.text("Jenjang & Sesi:", margin + 3, y + 12.5);
      doc.setFont("helvetica", "normal");
      doc.text(sanitizePdfText(`${record.jenjang} | ${record.sesi}`), margin + 31, y + 12.5);

      doc.setFont("helvetica", "bold");
      doc.text("Cakupan:", margin + 104, y + 12.5);
      doc.setFont("helvetica", "normal");
      doc.text(sanitizePdfText(record.cakupan || "Paket 1 - Paket 3 (3 Butir)"), margin + 127, y + 12.5);

      doc.setFont("helvetica", "bold");
      doc.text("Waktu & Durasi:", margin + 3, y + 19);
      doc.setFont("helvetica", "normal");
      const statusWaktu = record.timedOut ? " [Waktu Habis - Auto Submit]" : "";
      doc.text(
        sanitizePdfText(`${record.tanggalTampil} | Durasi: ${record.durationFormatted} / 03:00${statusWaktu}`),
        margin + 31,
        y + 19
      );
      y += 29;

      // 4 Kartu Ringkasan Pola Konsepsi
      const ssTotal = (record.counts["Salah/Salah"] || 0) + (record.counts["Tidak Terjawab"] || 0);
      const cards = [
        { label: "Benar / Benar", sub: "Pemahaman Selaras", val: `${record.counts["Benar/Benar"]}/${record.total}`, fill: [231, 243, 238], stroke: [167, 211, 194], txt: [30, 91, 71] },
        { label: "Benar / Salah", sub: "Tebakan / Hafalan", val: `${record.counts["Benar/Salah"]}/${record.total}`, fill: [254, 245, 228], stroke: [243, 211, 153], txt: [138, 83, 8] },
        { label: "Salah / Benar", sub: "Penerapan Keliru", val: `${record.counts["Salah/Benar"]}/${record.total}`, fill: [235, 242, 250], stroke: [179, 206, 235], txt: [35, 78, 122] },
        { label: "Salah / Salah", sub: "Miskonsepsi / Kosong", val: `${ssTotal}/${record.total}`, fill: [253, 236, 236], stroke: [235, 181, 181], txt: [143, 38, 38] }
      ];

      const cardGap = 3;
      const cardW = (contentW - cardGap * 3) / 4;
      cards.forEach((c, idx) => {
        const cx = margin + idx * (cardW + cardGap);
        doc.setFillColor(...c.fill);
        doc.setDrawColor(...c.stroke);
        doc.rect(cx, y, cardW, 18, "FD");
        doc.setTextColor(...c.txt);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text(c.val, cx + cardW / 2, y + 6.5, { align: "center" });
        doc.setFontSize(7.5);
        doc.text(c.label, cx + cardW / 2, y + 11.5, { align: "center" });
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.8);
        doc.text(c.sub, cx + cardW / 2, y + 15.5, { align: "center" });
      });
      y += 23;

      // Rincian Analisis Butir Paket 1 - Paket 3
      doc.setTextColor(43, 40, 35);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text("RINCIAN ANALISIS DIAGNOSTIK PER BUTIR (PAKET 1 - PAKET 3)", margin, y);
      y += 5;

      record.details.forEach((d) => {
        const stemLines = doc.splitTextToSize(sanitizePdfText(`Soal: ${d.stem}`), contentW - 6);
        const t1Lines = doc.splitTextToSize(
          sanitizePdfText(`Tier 1 (Jawaban): ${d.t1Ans} (${d.t1AnsText}) | Kunci: ${d.t1Kunci}`),
          contentW - 6
        );
        const t2Lines = doc.splitTextToSize(
          sanitizePdfText(`Tier 2 (Alasan): ${d.t2Ans} (${d.t2AnsText}) | Kunci: ${d.t2Kunci}`),
          contentW - 6
        );
        const fokusLines = doc.splitTextToSize(
          sanitizePdfText(`Fokus Diagnosis: ${d.fokus} - ${d.polaDeskripsi}`),
          contentW - 6
        );

        const blockH =
          8 +
          stemLines.length * 4.1 +
          t1Lines.length * 4.1 +
          t2Lines.length * 4.1 +
          fokusLines.length * 4.0 +
          6;

        ensureSpace(blockH + 3);

        doc.setFillColor(255, 253, 248);
        doc.setDrawColor(210, 196, 172);
        doc.rect(margin, y, contentW, blockH, "FD");

        let cy = y + 5.5;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.8);
        doc.setTextColor(154, 52, 18);
        doc.text(
          sanitizePdfText(`Paket ${d.paket} (${d.jenis})  |  Pola: ${d.pola} (${d.polaJudul})`),
          margin + 3,
          cy
        );
        cy += 4.8;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5);
        doc.setTextColor(35, 32, 28);
        doc.text(stemLines, margin + 3, cy);
        cy += stemLines.length * 4.1 + 0.5;

        doc.setFont("helvetica", "normal");
        doc.setTextColor(55, 50, 45);
        doc.text(t1Lines, margin + 3, cy);
        cy += t1Lines.length * 4.1;

        doc.text(t2Lines, margin + 3, cy);
        cy += t2Lines.length * 4.1 + 0.5;

        doc.setFont("helvetica", "italic");
        doc.setTextColor(110, 71, 17);
        doc.text(fokusLines, margin + 3, cy);

        y += blockH + 3.5;
      });

      // Footer
      const totalPages = doc.getNumberOfPages();
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(120, 113, 108);
        doc.text(
          `Dihasilkan otomatis oleh PortaSimuSa - Instrumen Diagnostik Two-Tier (Halaman ${p}/${totalPages})`,
          margin,
          pageH - 8
        );
      }

      const safeMod = sanitizePdfText(record.modul).replace(/[^a-zA-Z0-9]+/g, "_");
      const safeJenjang = sanitizePdfText(record.jenjang).replace(/[^a-zA-Z0-9]+/g, "_");
      const safeNama = sanitizePdfText(record.nama).replace(/[^a-zA-Z0-9]+/g, "_");
      doc.save(`Laporan_Diagnostik_${safeMod}_${safeJenjang}_${safeNama}.pdf`);
    } catch (_) {
      // Fallback jika luring (offline) dan pustaka jsPDF CDN tidak termuat
      const win = window.open("", "_blank", "width=860,height=720");
      if (!win) {
        alert("Tidak dapat memuat pustaka PDF saat luring. Izinkan pop-up browser untuk menyimpan PDF melalui dialog cetak.");
        return;
      }
      win.document.write(`
        <html>
          <head>
            <title>Laporan Diagnostik — ${escapeHtml(record.modul)}</title>
            <style>
              body { font-family: system-ui, sans-serif; color: #222; padding: 24px; line-height: 1.5; }
              h1 { font-size: 18px; margin-bottom: 4px; }
              .meta { font-size: 13px; color: #555; margin-bottom: 14px; }
              .item { border: 1px solid #ccc; border-radius: 8px; padding: 12px; margin-bottom: 10px; }
            </style>
          </head>
          <body>
            <h1>Laporan Tes Diagnostik Two-Tier — PortaSimuSa</h1>
            <div class="meta">
              Modul: <strong>${escapeHtml(record.bidang)} — ${escapeHtml(record.modul)}</strong> | Jenjang: <strong>${escapeHtml(record.jenjang)}</strong> | Sesi: <strong>${escapeHtml(record.sesi)}</strong><br/>
              Peserta: <strong>${escapeHtml(record.nama)}</strong> (${escapeHtml(record.kelas)}) | Durasi: <strong>${escapeHtml(record.durationFormatted)} / 03:00</strong>
            </div>
            ${record.details
              .map(
                (d) => `
              <div class="item">
                <strong>Paket ${d.paket} (${escapeHtml(d.jenis)}) — ${escapeHtml(d.pola)}</strong><br/>
                <p>${formatScientificText(d.stem)}</p>
                <div>Tier 1: ${escapeHtml(d.t1Ans)} (${formatScientificText(d.t1AnsText)}) | Kunci: ${escapeHtml(d.t1Kunci)}</div>
                <div>Tier 2: ${escapeHtml(d.t2Ans)} (${formatScientificText(d.t2AnsText)}) | Kunci: ${escapeHtml(d.t2Kunci)}</div>
                <div style="margin-top:6px;"><em>Fokus Diagnosis: ${formatScientificText(d.fokus)}</em></div>
              </div>`
              )
              .join("")}
          </body>
        </html>
      `);
      win.document.close();
      win.focus();
      win.print();
    }
  }

  function exportCSV() {
    if (!state.history.length) {
      alert("Belum ada data laporan diagnostik yang tersimpan.");
      return;
    }
    const headers = [
      "Timestamp", "Nama_Peserta", "Kelas", "Sesi", "Durasi", "Bidang", "Modul",
      "Jenjang", "Paket", "Jenis_Butir", "T1_Jawab", "T1_Kunci", "T1_Skor",
      "T2_Jawab", "T2_Kunci", "T2_Skor", "Pola_Respons", "Fokus_Diagnosis"
    ];
    const rows = [headers.join(";")];

    for (const rec of state.history) {
      for (const d of rec.details) {
        const row = [
          rec.timestamp,
          `"${(rec.nama || "").replace(/"/g, '""')}"`,
          `"${(rec.kelas || "").replace(/"/g, '""')}"`,
          rec.sesi,
          rec.durationFormatted || "-",
          rec.bidang,
          `"${rec.modul.replace(/"/g, '""')}"`,
          rec.jenjang,
          d.paket,
          `"${d.jenis}"`,
          d.t1Ans,
          d.t1Kunci,
          d.t1Benar,
          d.t2Ans,
          d.t2Kunci,
          d.t2Benar,
          d.pola,
          `"${d.fokus.replace(/"/g, '""')}"`
        ];
        rows.push(row.join(";"));
      }
    }

    const blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Rekap_Diagnostik_TwoTier_PortaSimuSa_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Tempelkan tombol diagnostik pada kartu simulasi PortaSimuSa di DOM jika tersedia
  function attachCardTriggers() {
    const candidates = document.querySelectorAll(
      ".sim-card, .card, [data-sim-id], [data-modul], article"
    );
    candidates.forEach((card) => {
      if (card.querySelector(".ps-diag-card-trigger")) return;
      const heading = card.querySelector("h2, h3, h4, .card-title, .sim-title");
      const titleText =
        card.getAttribute("data-modul") ||
        card.getAttribute("data-title") ||
        (heading ? heading.textContent : "");
      if (!titleText || titleText.trim().length < 3) return;

      const matched = matchModule(titleText);
      if (!matched) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/70 dark:hover:bg-indigo-900/70 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold text-indigo-800 dark:text-indigo-200 transition cursor-pointer shadow-xs whitespace-nowrap";
      btn.innerHTML = `🧪 Tes Diagnostik`;
      btn.title = `Buka Tes Diagnostik Two-Tier: ${matched.modul}`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(matched.id);
      });

      const footerArea = card.querySelector(".card-actions, .card-footer, .sim-actions") || card;
      footerArea.appendChild(btn);
    });
  }

  function init() {
    injectStyles();
    injectToolbarButton();
    attachCardTriggers();

    // Pantau perubahan DOM agar tombol selalu menempel tepat di samping "Contoh Lembar Kerja"
    const observer = new MutationObserver(() => {
      injectToolbarButton();
      attachCardTriggers();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.PortaSimuSaDiagnostik = {
    open: openModal,
    close: closeModal,
    getBankSoal: () => BANK_SOAL_TWO_TIER,
    getResults: () => state.history,
    downloadPdf: (idx = 0) => {
      if (state.history[idx]) downloadReportAsPdf(state.history[idx]);
    },
    exportCSV,
    resetData: () => {
      state.history = [];
      saveStorage(STORAGE_KEY, []);
      if (state.isOpen) renderAll();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
