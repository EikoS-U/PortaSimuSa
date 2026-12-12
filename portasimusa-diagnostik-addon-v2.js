/**
 * PortaSimuSa — Add-on Diagnostik Miskonsepsi Cepat (Two-Tier Concept Check) v2
 * Fitur:
 * - Diferensiasi Jenjang: SMP / MTs vs SMA / Perguruan Tinggi
 * - 3 Paket Pertanyaan Diagnostik per Modul & Jenjang (Paket 1, Paket 2, Paket 3)
 * - Pewaktu Hitung Mundur 3 Menit (03:00): Soal tersembunyi sebelum pewaktu dimulai & auto-submit saat waktu habis
 * - Unduh Laporan Langsung dalam Format .PDF (jsPDF) + Cetak A4
 *
 * Cara pasang tanpa mengubah kode/tampilan lama:
 * Tambahkan <script src="portasimusa-diagnostik-addon.js?v=2"></script> tepat sebelum </body> di index.html Anda.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "portasimusa_diagnostik_v2";
  const TIMER_DURATION_SEC = 180; // 3 menit = 180 detik

  // 1. Bank Soal Two-Tier Terkurasi (Dibedakan SMP vs SMA/PT, masing-masing 3 Paket)
  // Setiap butir bebas delimiter LaTeX mentah dan memiliki panjang opsi yang seimbang.
  const CURATED_DIAGNOSTICS = {
    "Kinematika Gerak": {
      smp: {
        1: [
          {
            id: "kin-smp-1a",
            konsep: "Gerak Lurus Beraturan (GLB)",
            tier1Prompt: "Sebuah mobil mainan melaju lurus di lantai datar dengan kecepatan tetap 2 m/s selama 5 detik. Berapa jarak yang ditempuh mobil tersebut?",
            tier1Options: [
              { key: "A", text: "Jarak yang ditempuh mobil adalah 7 meter." },
              { key: "B", text: "Jarak yang ditempuh mobil adalah 10 meter." },
              { key: "C", text: "Jarak yang ditempuh mobil adalah 2,5 meter." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan jawabanmu adalah...",
            tier2Options: [
              { key: "1", text: "Pada kecepatan tetap, jarak tempuh diperoleh dari hasil kali kecepatan dan waktu." },
              { key: "2", text: "Pada gerak lurus beraturan, jarak tempuh dihitung dengan menjumlahkan kecepatan dan waktu." },
              { key: "3", text: "Jarak tempuh benda bergerak lurus selalu diperoleh dengan membagi waktu terhadap kecepatan." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menjumlahkan atau membagi besaran kecepatan dan waktu secara keliru",
            penjelasan: "Pada Gerak Lurus Beraturan (GLB), kecepatan v konstan sehingga jarak tempuh s = v × t = 2 m/s × 5 s = 10 meter."
          },
          {
            id: "kin-smp-1b",
            konsep: "Gerak Relatif Benda",
            tier1Prompt: "Dina duduk di dalam kereta yang melaju ke utara melewati stasiun. Menurut pengamat yang berdiri di peron stasiun, bagaimana keadaan gerak Dina dan kursi kereta?",
            tier1Options: [
              { key: "A", text: "Dina diam, sedangkan kursi kereta bergerak ke utara." },
              { key: "B", text: "Dina dan kursi kereta sama-sama bergerak ke utara." },
              { key: "C", text: "Dina bergerak ke selatan, sedangkan stasiun bergerak ke utara." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan peristiwa tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Suatu benda dikatakan bergerak jika posisinya berubah terhadap titik acuan yang dipilih." },
              { key: "2", text: "Orang yang duduk tenang di kursi tidak pernah mengalami perpindahan posisi di mana pun." },
              { key: "3", text: "Benda yang berada di dalam kendaraan tertutup tidak terpengaruh gerak kendaraannya." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menganggap benda yang duduk diam di kendaraan tidak bergerak terhadap pengamat luar",
            penjelasan: "Gerak bersifat relatif terhadap titik acuan. Terhadap peron stasiun sebagai acuan, posisi Dina dan kursi kereta terus berubah ke arah utara."
          }
        ],
        2: [
          {
            id: "kin-smp-2a",
            konsep: "Perbedaan Jarak dan Perpindahan",
            tier1Prompt: "Rani berjalan lurus ke timur sejauh 40 meter, lalu berbalik arah berjalan lurus ke barat sejauh 15 meter. Berapa besar jarak tempuh dan perpindahan Rani?",
            tier1Options: [
              { key: "A", text: "Jarak tempuh 55 meter dan perpindahan 25 meter ke timur." },
              { key: "B", text: "Jarak tempuh 25 meter dan perpindahan 55 meter ke timur." },
              { key: "C", text: "Jarak tempuh 55 meter dan perpindahan 55 meter ke barat." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk membedakan kedua besaran tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Jarak menghitung seluruh panjang lintasan, sedangkan perpindahan mengukur selisih posisi awal dan akhir." },
              { key: "2", text: "Jarak hanya dihitung saat benda maju, sedangkan perpindahan menjumlahkan seluruh langkah." },
              { key: "3", text: "Jarak dan perpindahan selalu bernilai sama asalkan benda bergerak pada lintasan lurus." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menyamakan nilai jarak tempuh dengan perpindahan saat arah gerak berbalik",
            penjelasan: "Jarak adalah panjang seluruh lintasan (40 m + 15 m = 55 m), sedangkan perpindahan hanya bergantung pada posisi awal dan akhir (40 m − 15 m = 25 m ke timur)."
          },
          {
            id: "kin-smp-2b",
            konsep: "Gerak Jatuh Bebas Sederhana",
            tier1Prompt: "Sebuah mangga matang terlepas dari tangkainya dan jatuh ke tanah. Bagaimana perubahan kelajuan mangga selama jatuh menuju tanah?",
            tier1Options: [
              { key: "A", text: "Kelajuannya tetap sama sejak terlepas hingga menyentuh tanah." },
              { key: "B", text: "Kelajuannya semakin bertambah cepat selama bergerak ke bawah." },
              { key: "C", text: "Kelajuannya bertambah cepat di awal lalu melambat sebelum tanah." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang mendasari perubahan kelajuan mangga tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Tarikan gravitasi Bumi mempercepat gerak benda secara terus-menerus ke arah bawah." },
              { key: "2", text: "Benda jatuh bergerak tanpa ada gaya luar sehingga kelajuannya otomatis konstan." },
              { key: "3", text: "Udara di dekat permukaan tanah mendorong benda ke atas sehingga gerak melambat." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira benda jatuh bergerak dengan kelajuan konstan",
            penjelasan: "Gaya gravitasi Bumi bekerja terus ke bawah sehingga mangga mengalami percepatan tetap (GLBB dipercepat) hingga menyentuh tanah."
          }
        ],
        3: [
          {
            id: "kin-smp-3a",
            konsep: "Membaca Tabel Waktu dan Jarak GLBB",
            tier1Prompt: "Sebuah sepeda menuruni jalan miring dengan catatan jarak tiap detik: detik ke-1 menempuh 2 m, detik ke-2 mencapai 8 m, dan detik ke-3 mencapai 18 m. Jenis gerak apakah yang dialami sepeda?",
            tier1Options: [
              { key: "A", text: "Gerak lurus beraturan karena lintasannya berupa garis lurus." },
              { key: "B", text: "Gerak lurus berubah beraturan dipercepat karena pertambahan jarak makin besar." },
              { key: "C", text: "Gerak lurus berubah beraturan diperlambat karena waktu tempuh makin lama." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat berdasarkan pola data tabel tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Selisih jarak tempuh tiap selang waktu 1 detik terus meningkat secara teratur." },
              { key: "2", text: "Setiap benda yang menempuh lintasan lurus pasti memiliki kecepatan yang konstan." },
              { key: "3", text: "Angka jarak yang semakin besar selalu menandakan kendaraan sedang direm." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira semua gerak pada lintasan lurus adalah GLB",
            penjelasan: "Pada detik ke-1 jarak bertambah 2 m, detik ke-2 bertambah 6 m, dan detik ke-3 bertambah 10 m. Pertambahan jarak per detik yang meningkat teratur menandakan GLBB dipercepat."
          },
          {
            id: "kin-smp-3b",
            konsep: "Kelajuan Rata-Rata Perjalanan",
            tier1Prompt: "Sebuah bus menempuh jarak 60 km dalam waktu 1 jam pertama, lalu terjebak macet sehingga menempuh 20 km dalam 1 jam berikutnya. Berapa kelajuan rata-rata bus selama 2 jam tersebut?",
            tier1Options: [
              { key: "A", text: "Kelajuan rata-rata bus adalah 40 km/jam." },
              { key: "B", text: "Kelajuan rata-rata bus adalah 80 km/jam." },
              { key: "C", text: "Kelajuan rata-rata bus adalah 30 km/jam." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menentukan kelajuan rata-rata adalah...",
            tier2Options: [
              { key: "1", text: "Kelajuan rata-rata dihitung dari total jarak tempuh dibagi total waktu perjalanan." },
              { key: "2", text: "Kelajuan rata-rata diperoleh dari selisih jarak terbesar dan terkecil dibagi dua." },
              { key: "3", text: "Kelajuan rata-rata hanya memperhitungkan kelajuan saat kendaraan melaju paling cepat." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengabaikan waktu tempuh total saat menghitung kelajuan rata-rata",
            penjelasan: "Total jarak = 60 km + 20 km = 80 km, dan total waktu = 1 jam + 1 jam = 2 jam, sehingga kelajuan rata-rata = 80 km / 2 jam = 40 km/jam."
          }
        ]
      },
      smapt: {
        1: [
          {
            id: "kin-sma-1a",
            konsep: "Kecepatan dan Percepatan di Titik Puncak Gerak Vertikal",
            tier1Prompt: "Sebuah bola dilempar vertikal ke atas hingga mencapai titik tertinggi sesaat sebelum jatuh kembali. Pada titik tertinggi tersebut, bagaimana keadaan vektor kecepatan dan percepatan bola?",
            tier1Options: [
              { key: "A", text: "Kecepatan sesaat nol dan percepatannya juga nol." },
              { key: "B", text: "Kecepatan sesaat nol, tetapi percepatannya tetap berarah ke bawah." },
              { key: "C", text: "Kecepatan sesaat minimum tidak nol, sedangkan percepatannya nol." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan jawabanmu pada tingkat pertama adalah...",
            tier2Options: [
              { key: "1", text: "Benda yang berhenti sesaat tidak memiliki gaya resultan maupun percepatan yang bekerja." },
              { key: "2", text: "Medan gravitasi tetap bekerja sehingga laju perubahan kecepatan (dv/dt) bernilai −g." },
              { key: "3", text: "Vektor percepatan benda selalu berbanding lurus dengan besar kecepatan sesaatnya." }
            ],
            tier2Correct: "2",
            miskonsepsiTag: "Menganggap kecepatan nol (v = 0) selalu berarti percepatan juga nol (a = 0)",
            penjelasan: "Pada titik puncak, v = 0 m/s sesaat, namun gaya gravitasi konstan menyebabkan percepatan a = −g ≈ −9,8 m/s² tetap berarah ke bawah untuk membalikkan arah vektor kecepatan."
          },
          {
            id: "kin-sma-1b",
            konsep: "Interpretasi Titik Potong Grafik Posisi–Waktu (x–t)",
            tier1Prompt: "Dua partikel A dan B bergerak pada sumbu-x. Pada grafik posisi terhadap waktu (x–t), kurva A dan kurva B berpotongan di t = 4 s. Apa makna fisis perpotongan tersebut?",
            tier1Options: [
              { key: "A", text: "Kedua partikel memiliki kecepatan sesaat yang sama pada t = 4 s." },
              { key: "B", text: "Kedua partikel berada pada koordinat posisi yang sama pada t = 4 s." },
              { key: "C", text: "Kedua partikel mengalami percepatan sesaat yang sama pada t = 4 s." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang mendasari kesimpulan tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Titik potong dua kurva menunjukkan nilai koordinat (t, x) yang identik pada saat bersamaan." },
              { key: "2", text: "Gradien garis singgung kurva posisi selalu identik ketika dua kurva saling berpotongan." },
              { key: "3", text: "Percepatan partikel ditentukan langsung oleh nilai ordinat titik temu pada grafik x–t." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menyamakan posisi yang sama dengan kecepatan yang sama pada grafik x–t",
            penjelasan: "Titik potong grafik x–t menandakan x_A(4) = x_B(4) (kedua partikel berpapasan), sedangkan kecepatan masing-masing ditentukan oleh turunan dx/dt (kemiringan garis singgung)."
          }
        ],
        2: [
          {
            id: "kin-sma-2a",
            konsep: "Komponen Kecepatan pada Gerak Parabola",
            tier1Prompt: "Sebuah proyektil ditembakkan dengan sudut elevasi 45° tanpa hambatan udara. Bagaimana perbandingan komponen kecepatan horizontal (vx) dan vertikal (vy) di titik puncak lintasan?",
            tier1Options: [
              { key: "A", text: "Komponen vx bernilai nol, sedangkan komponen vy bernilai maksimum." },
              { key: "B", text: "Komponen vx tetap konstan tidak nol, sedangkan komponen vy bernilai nol." },
              { key: "C", text: "Kedua komponen vx dan vy sama-sama bernilai nol di puncak lintasan." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan perilaku kedua komponen tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Tidak ada percepatan pada arah horizontal, sedangkan percepatan gravitasi hanya bekerja vertikal." },
              { key: "2", text: "Proyektil berhenti total sesaat di puncak lintasan sebelum mulai jatuh kembali ke bawah." },
              { key: "3", text: "Gaya dorong awal proyektil habis seluruhnya tepat ketika mencapai ketinggian maksimum." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira kelajuan total proyektil menjadi nol di puncak lintasan parabola",
            penjelasan: "Karena ax = 0, komponen vx = v0·cos(θ) konstan sepanjang lintasan; sedangkan ay = −g membuat vy berkurang hingga vy = 0 tepat di titik puncak."
          },
          {
            id: "kin-sma-2b",
            konsep: "Luas Daerah di Bawah Kurva Kecepatan–Waktu (v–t)",
            tier1Prompt: "Sebuah benda bergerak lurus dengan grafik kecepatan terhadap waktu (v–t) berbentuk trapesium di atas sumbu waktu dari t = 0 hingga t = 6 s. Besaran fisis apa yang diwakili oleh luas daerah di bawah kurva tersebut?",
            tier1Options: [
              { key: "A", text: "Percepatan rata-rata benda selama selang waktu 6 detik." },
              { key: "B", text: "Perpindahan benda selama selang waktu 6 detik." },
              { key: "C", text: "Perubahan momentum sudut benda selama 6 detik." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang mendasari hubungan geometris pada grafik v–t tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Integral kecepatan terhadap selang waktu (∫ v dt) menyatakan perubahan posisi benda." },
              { key: "2", text: "Luas di bawah kurva kecepatan selalu menyatakan laju perubahan percepatan benda." },
              { key: "3", text: "Perkalian sumbu vertikal kecepatan dengan sumbu waktu menghasilkan besaran gaya." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengacaukan kemiringan kurva v–t (percepatan) dengan luas di bawah kurva v–t (perpindahan)",
            penjelasan: "Secara matematis Δx = ∫ v(t) dt yang secara geometris sama dengan luas daerah antara kurva v–t dan sumbu waktu, sedangkan kemiringan kurva adalah percepatan dv/dt."
          }
        ],
        3: [
          {
            id: "kin-sma-3a",
            konsep: "Waktu Jatuh pada Gerak Proyektil Horizontal vs Jatuh Bebas",
            tier1Prompt: "Dari ketinggian yang sama di atas lantai datar, bola P dijatuhkan bebas tanpa kecepatan awal bersamaan dengan bola Q yang dilontarkan mendatar dengan kelajuan 12 m/s. Bola manakah yang menyentuh lantai lebih dulu?",
            tier1Options: [
              { key: "A", text: "Bola P menyentuh lantai lebih dulu karena lintasannya lebih pendek." },
              { key: "B", text: "Bola Q menyentuh lantai lebih dulu karena memiliki kelajuan awal besar." },
              { key: "C", text: "Kedua bola menyentuh lantai pada saat yang bersamaan." }
            ],
            tier1Correct: "C",
            tier2Prompt: "Alasan ilmiah yang menjelaskan waktu tempuh vertikal kedua bola tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Gerak arah vertikal dan horizontal saling independen dengan percepatan vertikal yang identik." },
              { key: "2", text: "Lintasan melengkung yang lebih panjang membuat bola Q tertahan lebih lama di udara." },
              { key: "3", text: "Kelajuan horizontal awal ikut menambah percepatan jatuh vertikal bola Q ke bawah." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira kecepatan horizontal memperlambat atau mempercepat gerak jatuh vertikal",
            penjelasan: "Prinsip superposisi/independensi gerak 2D: baik bola P maupun Q memiliki v0y = 0 dan ay = −g dari ketinggian h yang sama, sehingga waktu jatuhnya t = √(2h/g) identik."
          },
          {
            id: "kin-sma-3b",
            konsep: "Perlambatan dan Arah Vektor Percepatan",
            tier1Prompt: "Sebuah mobil bergerak ke arah barat (sumbu-x negatif) dan pengemudi menginjak rem sehingga laju mobil berkurang secara teratur. Ke arah mana vektor percepatan mobil tersebut?",
            tier1Options: [
              { key: "A", text: "Ke arah barat (searah dengan arah kecepatan mobil)." },
              { key: "B", text: "Ke arah timur (berlawanan dengan arah kecepatan mobil)." },
              { key: "C", text: "Percepatannya nol karena mobil sedang melambat menuju berhenti." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menentukan arah vektor percepatan adalah...",
            tier2Options: [
              { key: "1", text: "Perlambatan terjadi ketika vektor percepatan berlawanan arah dengan vektor kecepatan." },
              { key: "2", text: "Tanda percepatan negatif selalu berarti vektor percepatan berarah ke barat." },
              { key: "3", text: "Vektor percepatan selalu searah dengan arah gerak benda yang sedang berpindah." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira perlambatan selalu berarti arah percepatan ke kiri/barat tanpa melihat arah kecepatan",
            penjelasan: "Kelajuan benda berkurang apabila arah percepatan (a) berlawanan dengan arah kecepatan (v). Karena mobil bergerak ke barat, percepatan pengereman berarah ke timur."
          }
        ]
      }
    },
    "Hukum Newton dan Gerak Melingkar": {
      smp: {
        1: [
          {
            id: "dyn-smp-1a",
            konsep: "Kelembaman Benda (Hukum I Newton)",
            tier1Prompt: "Saat kamu berdiri di dalam bus yang semula diam lalu tiba-tiba bergerak maju dengan cepat, tubuhmu terasa terdorong ke belakang. Mengapa hal ini terjadi?",
            tier1Options: [
              { key: "A", text: "Ada gaya misterius yang mendorong tubuhmu ke arah belakang bus." },
              { key: "B", text: "Tubuhmu cenderung mempertahankan keadaan diamnya saat bus mulai maju." },
              { key: "C", text: "Udara di dalam bus menekan tubuhmu ke belakang saat mesin menyala." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan peristiwa tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Setiap benda memiliki sifat kelembaman (inersia) untuk mempertahankan keadaan geraknya." },
              { key: "2", text: "Benda yang diam akan selalu bergerak mundur ketika lantai di bawahnya bergeser." },
              { key: "3", text: "Gaya dorong mesin bus bekerja langsung berlawanan arah pada penumpang di dalamnya." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira ada gaya nyata ke belakang yang mendorong penumpang saat bus maju",
            penjelasan: "Sesuai Hukum I Newton (kelembaman), bagian kaki ikut terbawa lantai bus ke depan sementara tubuh bagian atas cenderung mempertahankan posisi diamnya."
          },
          {
            id: "dyn-smp-1b",
            konsep: "Hubungan Massa dan Percepatan (Hukum II Newton)",
            tier1Prompt: "Dua troli belanja didorong dengan besar gaya yang sama: troli A kosong (massa kecil) dan troli B penuh belanjaan (massa besar). Bagaimana perbandingan percepatan keduanya?",
            tier1Options: [
              { key: "A", text: "Troli A yang kosong mengalami percepatan lebih besar." },
              { key: "B", text: "Troli B yang penuh mengalami percepatan lebih besar." },
              { key: "C", text: "Kedua troli mengalami percepatan yang sama besar." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang mendasari perbedaan percepatan kedua troli adalah...",
            tier2Options: [
              { key: "1", text: "Untuk gaya dorong yang sama, percepatan benda berbanding terbalik dengan massanya." },
              { key: "2", text: "Benda yang lebih berat selalu lebih mudah dipercepat oleh gaya dorong yang sama." },
              { key: "3", text: "Percepatan benda hanya bergantung pada besar gaya tanpa dipengaruhi massa benda." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengacaukan pengaruh massa terhadap percepatan saat gaya tetap",
            penjelasan: "Menurut Hukum II Newton (a = F / m), jika gaya F sama, benda bermassa lebih kecil (troli A) memperoleh percepatan lebih besar."
          }
        ],
        2: [
          {
            id: "dyn-smp-2a",
            konsep: "Resultan Gaya Seimbang",
            tier1Prompt: "Sebuah meja berada di lantai dan didorong dua anak dari arah berlawanan: anak pertama mendorong ke kanan dengan gaya 40 N, anak kedua mendorong ke kiri dengan gaya 40 N. Bagaimana keadaan meja?",
            tier1Options: [
              { key: "A", text: "Meja tetap diam karena resultan gaya yang bekerja sama dengan nol." },
              { key: "B", text: "Meja bergetar ke kanan dan ke kiri karena kedua gaya saling menguatkan." },
              { key: "C", text: "Meja bergerak perlahan ke kanan mengikuti dorongan pertama." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan keadaan meja tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Dua gaya yang sama besar dan berlawanan arah pada satu benda saling meniadakan." },
              { key: "2", text: "Meja terlalu berat sehingga gaya dorong 40 N tidak pernah bisa memengaruhi benda." },
              { key: "3", text: "Gaya yang bekerja dari arah berlawanan selalu dijumlahkan menjadi 80 N." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menjumlahkan besar gaya berlawanan arah tanpa memperhatikan arah vektor",
            penjelasan: "Resultan gaya ΣF = 40 N − 40 N = 0 N. Karena resultan gaya nol dan meja awalnya diam, meja tetap dalam keadaan diam."
          },
          {
            id: "dyn-smp-2b",
            konsep: "Pasangan Gaya Aksi–Reaksi (Hukum III Newton)",
            tier1Prompt: "Seorang perenang mendorong dinding kolam ke belakang dengan kakinya sehingga tubuhnya meluncur ke depan. Manakah pasangan gaya aksi–reaksi pada peristiwa ini?",
            tier1Options: [
              { key: "A", text: "Gaya kaki pada dinding kolam dan gaya dinding kolam pada kaki." },
              { key: "B", text: "Gaya berat tubuh perenang dan gaya dorong kaki pada dinding." },
              { key: "C", text: "Gaya dorong kaki pada air dan gaya berat dinding kolam." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang menjelaskan pasangan gaya aksi–reaksi tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Gaya aksi dan reaksi bekerja pada dua benda yang saling berinteraksi dengan arah berlawanan." },
              { key: "2", text: "Gaya aksi dan reaksi selalu bekerja pada satu benda yang sama agar seimbang." },
              { key: "3", text: "Gaya reaksi dinding lebih besar daripada gaya dorong kaki sehingga perenang meluncur." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira gaya aksi–reaksi bekerja pada benda yang sama atau tidak sama besar",
            penjelasan: "Hukum III Newton menyatakan gaya aksi (kaki mendorong dinding) dan reaksi (dinding mendorong kaki) bekerja pada dua benda berbeda, sama besar, dan berlawanan arah."
          }
        ],
        3: [
          {
            id: "dyn-smp-3a",
            konsep: "Peran Gaya Gesek dalam Kehidupan",
            tier1Prompt: "Mengapa telapak sepatu olahraga dibuat beralur kasar dan tidak licin rata?",
            tier1Options: [
              { key: "A", text: "Untuk memperbesar gaya gesek dengan lantai agar tidak mudah terpeleset." },
              { key: "B", text: "Untuk menghilangkan gaya gesek sepenuhnya saat berlari cepat." },
              { key: "C", text: "Untuk mengurangi gaya gravitasi yang menarik tubuh ke permukaan lantai." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat mengenai fungsi gaya gesek saat berjalan adalah...",
            tier2Options: [
              { key: "1", text: "Gaya gesek statis memberi tumpuan dorong ke depan saat kaki menapak permukaan." },
              { key: "2", text: "Gaya gesek selalu merugikan gerak manusia sehingga harus selalu ditiadakan." },
              { key: "3", text: "Permukaan kasar mengubah massa tubuh menjadi lebih ringan saat melangkah." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menganggap gaya gesek selalu menghambat dan merugikan semua gerak",
            penjelasan: "Tanpa gaya gesek antara sepatu dan lantai, kaki akan tergelincir di tempat. Alur kasar memperbesar koefisien gesek sehingga pijakan kuat."
          },
          {
            id: "dyn-smp-3b",
            konsep: "Gerak Melingkar Sederhana pada Wahana Putar",
            tier1Prompt: "Sebuah batu kecil diikat ujung tali lalu diputar melingkar mendatar. Gaya apakah yang menahan batu tetap bergerak pada lintasan lingkarannya?",
            tier1Options: [
              { key: "A", text: "Gaya tegangan tali yang menarik batu menuju pusat lingkaran." },
              { key: "B", text: "Gaya dorong udara yang meniup batu dari bagian luar lingkaran." },
              { key: "C", text: "Gaya berat batu yang selalu mengarah ke samping pusat lingkaran." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan gerak melingkar batu adalah...",
            tier2Options: [
              { key: "1", text: "Gerak melingkar membutuhkan gaya ke arah pusat untuk terus membelokkan arah gerak benda." },
              { key: "2", text: "Benda secara alami akan bergerak melingkar sendiri tanpa memerlukan gaya penarik." },
              { key: "3", text: "Tali mendorong batu menjauhi pusat agar lintasan lingkaran tetap melebar." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira gerak melingkar tidak memerlukan gaya ke arah pusat",
            penjelasan: "Gaya sentripetal yang berasal dari tegangan tali menarik batu ke pusat lingkaran sehingga arah geraknya terus berbelok membentuk lingkaran."
          }
        ]
      },
      smapt: {
        1: [
          {
            id: "dyn-sma-1a",
            konsep: "Gaya dan Gerak Lurus Beraturan (Miskonsepsi Impetus)",
            tier1Prompt: "Sebuah balok meluncur di atas permukaan es sangat licin (gesekan diabaikan) dengan kecepatan konstan 5 m/s ke kanan. Bagaimana resultan gaya horizontal pada balok tersebut?",
            tier1Options: [
              { key: "A", text: "Terdapat gaya dorong konstan ke kanan yang mempertahankan gerak." },
              { key: "B", text: "Resultan gaya horizontal pada balok sama dengan nol." },
              { key: "C", text: "Gaya dorong ke kanan lebih besar daripada gaya hambat ke kiri." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan fenomena gerak tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Setiap benda yang bergerak wajib memiliki gaya searah gerak agar tidak berhenti." },
              { key: "2", text: "Gaya resultan diperlukan untuk mengubah vektor kecepatan, bukan mempertahankan kecepatan tetap." },
              { key: "3", text: "Besar gaya resultan berbanding lurus dengan kecepatan konstan yang dimiliki benda." }
            ],
            tier2Correct: "2",
            miskonsepsiTag: "Miskonsepsi Impetus (mengira gerak konstan membutuhkan gaya searah gerak)",
            penjelasan: "Menurut Hukum I & II Newton (ΣF = m·a), karena kecepatan konstan maka percepatan a = 0, sehingga resultan gaya horizontal ΣF = 0."
          },
          {
            id: "dyn-sma-1b",
            konsep: "Arah Lepas Benda pada Gerak Melingkar Beraturan",
            tier1Prompt: "Sebuah batu diikat tali dan diputar melingkar horizontal dengan laju konstan. Jika tali tiba-tiba putus saat batu di titik puncak lintasan (bergerak ke kanan), ke arah mana batu melesat?",
            tier1Options: [
              { key: "A", text: "Lurus menjauhi pusat lingkaran ke arah luar lintasan." },
              { key: "B", text: "Lurus ke kanan searah garis singgung lintasan saat tali putus." },
              { key: "C", text: "Melengkung ke arah luar sebelum akhirnya bergerak lurus." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang menjelaskan arah lintasan batu setelah tali putus adalah...",
            tier2Options: [
              { key: "1", text: "Gaya sentrifugal mendorong batu keluar tegak lurus menjauhi titik pusat putaran." },
              { key: "2", text: "Tanpa gaya sentripetal tali, batu mempertahankan vektor kecepatan tangensial terakhirnya." },
              { key: "3", text: "Sisa gaya putar membuat benda tetap bergerak melengkung beberapa saat setelah dilepas." }
            ],
            tier2Correct: "2",
            miskonsepsiTag: "Mengira ada gaya sentrifugal nyata yang melempar benda radial ke luar",
            penjelasan: "Saat tegangan tali hilang, ΣF_horizontal = 0. Menurut Hukum I Newton, batu bergerak lurus mengikuti arah vektor kecepatan tangensial saat tali putus."
          }
        ],
        2: [
          {
            id: "dyn-sma-2a",
            konsep: "Gaya Normal dan Gaya Berat (Bukan Pasangan Aksi–Reaksi)",
            tier1Prompt: "Sebuah buku diam di atas meja datar. Gaya berat buku (w) berarah ke bawah dan gaya normal meja pada buku (N) berarah ke atas. Mengapa N dan w BUKAN pasangan aksi–reaksi?",
            tier1Options: [
              { key: "A", text: "Karena besar gaya normal tidak pernah sama dengan gaya berat buku." },
              { key: "B", text: "Karena kedua gaya tersebut bekerja pada satu benda yang sama yaitu buku." },
              { key: "C", text: "Karena gaya normal hanya muncul ketika buku sedang bergerak ke atas." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang sesuai dengan syarat pasangan aksi–reaksi Hukum III Newton adalah...",
            tier2Options: [
              { key: "1", text: "Pasangan aksi–reaksi harus bekerja pada dua benda berbeda yang saling berinteraksi." },
              { key: "2", text: "Pasangan aksi–reaksi hanya berlaku pada benda yang mengalami percepatan." },
              { key: "3", text: "Gaya gravitasi tidak memiliki pasangan reaksi pada pusat massa Bumi." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira gaya normal dan gaya berat pada satu benda adalah pasangan aksi–reaksi",
            penjelasan: "N dan w sama-sama bekerja pada buku (kesetimbangan Hukum I Newton). Pasangan reaksi dari gaya berat buku adalah gaya tarik gravitasi buku terhadap Bumi."
          },
          {
            id: "dyn-sma-2b",
            konsep: "Percepatan Sentripetal pada Laju Konstan",
            tier1Prompt: "Sebuah mobil melaju mengitari bundaran lingkaran dengan kelajuan konstan 10 m/s. Bagaimana keadaan vektor percepatan mobil selama mengitari bundaran tersebut?",
            tier1Options: [
              { key: "A", text: "Percepatan mobil nol karena kelajuannya tidak bertambah maupun berkurang." },
              { key: "B", text: "Percepatan mobil tidak nol dan selalu mengarah ke pusat bundaran." },
              { key: "C", text: "Percepatan mobil tidak nol dan selalu mengarah searah gerak maju mobil." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan keberadaan percepatan tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Perubahan arah vektor kecepatan secara terus-menerus menghasilkan percepatan sentripetal." },
              { key: "2", text: "Percepatan hanya terjadi apabila nilai skalar kelajuan kendaraan mengalami perubahan." },
              { key: "3", text: "Gaya mesin kendaraan selalu menghasilkan percepatan tangensial di lintasan melingkar." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira percepatan nol ketika kelajuan konstan pada lintasan melengkung",
            penjelasan: "Kecepatan adalah besaran vektor. Meskipun besarnya (kelajuan) konstan, arah vektor kecepatan terus berubah sehingga timbul percepatan sentripetal as = v²/R menuju pusat."
          }
        ],
        3: [
          {
            id: "dyn-sma-3a",
            konsep: "Gaya Gesek Statis pada Balok Diam di Bidang Miring",
            tier1Prompt: "Sebuah balok bermassa m diam di atas bidang miring kasar dengan sudut kemiringan θ terhadap horizontal. Berapa besar gaya gesek statis yang bekerja pada balok tersebut?",
            tier1Options: [
              { key: "A", text: "Selalu sama dengan nilai maksimum koefisien gesek statis dikali gaya normal." },
              { key: "B", text: "Sama besar dengan komponen gaya berat sejajar bidang miring (m·g·sin θ)." },
              { key: "C", text: "Sama dengan nol karena balok tidak sedang meluncur menuruni bidang." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menentukan gaya gesek statis tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Gaya gesek statis menyesuaikan besarnya hingga mencapai batas maksimum untuk menjaga keseimbangan." },
              { key: "2", text: "Rumus fs = μs·N selalu berlaku mutlak di setiap kondisi benda diam." },
              { key: "3", text: "Gaya gesek hanya bekerja apabila dua permukaan saling bergeser relatif." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Selalu memakai fs = μs·N meskipun balok belum tepat akan bergerak",
            penjelasan: "Selama balok diam seimbang, ΣF_sejajar = 0 sehingga fs = m·g·sin(θ). Nilai μs·N hanyalah batas maksimum gaya gesek statis sesaat sebelum slip."
          },
          {
            id: "dyn-sma-3b",
            konsep: "Tegangan Tali pada Titik Terendah Ayunan / Lingkaran Vertikal",
            tier1Prompt: "Sebuah bandul bermassa m berayun melewati titik terendah lintasannya dengan kelajuan v dan panjang tali L. Bagaimana perbandingan gaya tegangan tali (T) dengan gaya berat bandul (m·g) di titik terendah?",
            tier1Options: [
              { key: "A", text: "Tegangan tali T lebih besar daripada gaya berat m·g." },
              { key: "B", text: "Tegangan tali T sama persis dengan gaya berat m·g." },
              { key: "C", text: "Tegangan tali T lebih kecil daripada gaya berat m·g." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang menjelaskan hubungan T dan m·g di titik terendah adalah...",
            tier2Options: [
              { key: "1", text: "Selisih gaya ke atas dan ke bawah (T − m·g) menyediakan gaya sentripetal menuju pusat." },
              { key: "2", text: "Pada titik terendah bandul bergerak mendatar sehingga gaya vertikal saling meniadakan." },
              { key: "3", text: "Gaya berat bandul berkurang saat kelajuan ayunan mencapai nilai maksimum di dasar." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menganggap T = m·g pada titik terendah gerak melingkar vertikal",
            penjelasan: "Di titik terendah, pusat lingkaran berada di atas bandul sehingga ΣF_sentripetal = T − m·g = m·v²/L, yang berarti T = m·g + m·v²/L > m·g."
          }
        ]
      }
    },
    "Energi Mekanik dan Energi Terbarukan": {
      smp: {
        1: [
          {
            id: "ene-smp-1a",
            konsep: "Perubahan Energi Potensial dan Kinetik",
            tier1Prompt: "Sebuah buah kelapa jatuh dari pohon yang tinggi menuju tanah. Bagaimana perubahan energi potensial dan energi kinetik kelapa selama jatuh?",
            tier1Options: [
              { key: "A", text: "Energi potensial berkurang dan energi kinetik bertambah." },
              { key: "B", text: "Energi potensial bertambah dan energi kinetik berkurang." },
              { key: "C", text: "Energi potensial dan energi kinetik sama-sama berkurang." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan perubahan energi tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Ketinggian benda semakin berkurang sementara kelajuan jatuhnya semakin bertambah." },
              { key: "2", text: "Energi benda hilang di udara sehingga energi potensialnya menurun drastis." },
              { key: "3", text: "Energi potensial hanya bergantung pada kelajuan benda saat mendekati tanah." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengacaukan ketergantungan ketinggian (Ep) dan kelajuan (Ek)",
            penjelasan: "Saat jatuh, ketinggian h berkurang sehingga Ep menurun, sementara kelajuan v bertambah sehingga Ek meningkat."
          },
          {
            id: "ene-smp-1b",
            konsep: "Transformasi Energi pada Pembangkit Listrik Tenaga Air (PLTA)",
            tier1Prompt: "Pada PLTA, air dari bendungan tinggi dialirkan memutar turbin yang terhubung ke generator. Urutan perubahan bentuk energi yang paling tepat adalah...",
            tier1Options: [
              { key: "A", text: "Energi potensial air → energi kinetik turbin → energi listrik." },
              { key: "B", text: "Energi listrik air → energi panas turbin → energi potensial." },
              { key: "C", text: "Energi kimia air → energi cahaya turbin → energi listrik." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang menjelaskan aliran energi pada sistem PLTA adalah...",
            tier2Options: [
              { key: "1", text: "Air di ketinggian menyimpan energi potensial yang diubah menjadi gerak turbin dan listrik." },
              { key: "2", text: "Air di dalam bendungan sudah mengandung arus listrik siap pakai sebelum mengalir." },
              { key: "3", text: "Turbin menciptakan energi baru dari ketiadaan saat terkena aliran air bendungan." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira energi diciptakan oleh turbin, bukan diubah bentuknya",
            penjelasan: "Sesuai hukum kekekalan energi, energi tidak dapat diciptakan melainkan diubah dari Ep air bendungan menjadi Ek aliran/turbin lalu energi listrik di generator."
          }
        ],
        2: [
          {
            id: "ene-smp-2a",
            konsep: "Faktor yang Memengaruhi Energi Potensial Gravitasi",
            tier1Prompt: "Dua buah batu dengan massa sama diletakkan di rak lemari: batu X di rak ketinggian 1 meter dan batu Y di rak ketinggian 2 meter. Bagaimana perbandingan energi potensial kedua batu?",
            tier1Options: [
              { key: "A", text: "Energi potensial batu Y dua kali lebih besar daripada batu X." },
              { key: "B", text: "Energi potensial batu X dan batu Y sama besar karena diam." },
              { key: "C", text: "Energi potensial batu X lebih besar karena lebih dekat ke lantai." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk membandingkan energi potensial keduanya adalah...",
            tier2Options: [
              { key: "1", text: "Energi potensial gravitasi sebanding lurus dengan ketinggian benda dari acuan lantai." },
              { key: "2", text: "Benda yang berada dalam keadaan diam tidak memiliki bentuk energi apa pun." },
              { key: "3", text: "Semakin dekat posisi benda ke tanah, semakin besar energi potensial yang tersimpan." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira benda diam tidak memiliki energi potensial",
            penjelasan: "Ep = m·g·h. Karena massa dan percepatan gravitasi sama, ketinggian 2 m menghasilkan energi potensial dua kali lebih besar daripada ketinggian 1 m."
          },
          {
            id: "ene-smp-2b",
            konsep: "Sumber Energi Terbarukan vs Tak Terbarukan",
            tier1Prompt: "Manakah kelompok sumber energi berikut yang seluruhnya termasuk energi terbarukan ramah lingkungan?",
            tier1Options: [
              { key: "A", text: "Sinar surya, angin, dan aliran air sungai." },
              { key: "B", text: "Batu bara, minyak bumi, dan gas alam." },
              { key: "C", text: "Angin, solar diesel, dan gelombang laut." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah pengelompokan sumber energi terbarukan tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Sumber energi tersebut tersedia berkelanjutan di alam dan cepat pulih secara alami." },
              { key: "2", text: "Sumber energi tersebut terbentuk dari fosil tumbuhan purba selama jutaan tahun." },
              { key: "3", text: "Sumber energi tersebut hanya dapat digunakan satu kali sebelum cadangannya habis." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Tertukar antara sumber energi terbarukan dan energi fosil",
            penjelasan: "Sinar surya, angin, dan aliran air terus diperbarui oleh siklus alam secara berkelanjutan, berbeda dengan bahan bakar fosil yang membutuhkan jutaan tahun."
          }
        ],
        3: [
          {
            id: "ene-smp-3a",
            konsep: "Pengaruh Kelajuan terhadap Energi Kinetik",
            tier1Prompt: "Sebuah sepeda motor melaju dengan kelajuan awal 10 m/s, lalu pengendaranya menambah gas sehingga kelajuannya menjadi 20 m/s. Bagaimana perubahan energi kinetik motor tersebut?",
            tier1Options: [
              { key: "A", text: "Energi kinetiknya menjadi dua kali lipat dari semula." },
              { key: "B", text: "Energi kinetiknya menjadi empat kali lipat dari semula." },
              { key: "C", text: "Energi kinetiknya tetap sama karena massa motor tidak berubah." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan peningkatan energi kinetik tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Energi kinetik sebanding dengan kuadrat kelajuan benda (v²)." },
              { key: "2", text: "Energi kinetik selalu sebanding lurus dengan pangkat satu kelajuan benda." },
              { key: "3", text: "Energi kinetik hanya ditentukan oleh massa kendaraan tanpa pengaruh kelajuan." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira energi kinetik naik 2 kali lipat (bukan 4 kali) saat kelajuan naik 2 kali",
            penjelasan: "Karena Ek = ½·m·v², ketika kelajuan v menjadi 2 kali lipat, energi kinetiknya meningkat sebesar 2² = 4 kali lipat."
          },
          {
            id: "ene-smp-3b",
            konsep: "Kekekalan Energi Mekanik pada Ayunan",
            tier1Prompt: "Sebuah ayunan bergerak bolak-balik (gesekan udara diabaikan). Di posisi manakah energi mekanik ayunan bernilai paling besar?",
            tier1Options: [
              { key: "A", text: "Di titik tertinggi saat ayunan berhenti sesaat." },
              { key: "B", text: "Di titik terendah saat ayunan melaju paling cepat." },
              { key: "C", text: "Sama besar di setiap titik sepanjang lintasan ayunan." }
            ],
            tier1Correct: "C",
            tier2Prompt: "Alasan ilmiah yang mendasari prinsip kekekalan energi mekanik adalah...",
            tier2Options: [
              { key: "1", text: "Jumlah energi potensial dan energi kinetik tetap konstan selama tidak ada gaya gesek." },
              { key: "2", text: "Energi mekanik hanya menghitung energi kinetik ketika benda bergerak cepat." },
              { key: "3", text: "Pada titik tertinggi semua energi benda hilang sehingga energi mekaniknya nol." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengacaukan energi mekanik total (Em = Ep + Ek) dengan salah satu komponennya",
            penjelasan: "Tanpa gaya non-konservatif (gesekan), Em = Ep + Ek selalu bernilai tetap di setiap titik lintasan."
          }
        ]
      },
      smapt: {
        1: [
          {
            id: "ene-sma-1a",
            konsep: "Kekekalan Energi Mekanik pada Lintasan Lengkung Berbeda",
            tier1Prompt: "Dua bola identik dilepas dari ketinggian h yang sama pada dua lintasan licin: lintasan P curam lalu landai, sedangkan lintasan Q landai lalu curam. Bagaimana laju kedua bola di dasar lintasan?",
            tier1Options: [
              { key: "A", text: "Bola pada lintasan P memiliki laju akhir lebih besar." },
              { key: "B", text: "Bola pada lintasan Q memiliki laju akhir lebih besar." },
              { key: "C", text: "Kedua bola memiliki laju akhir yang sama besar di dasar." }
            ],
            tier1Correct: "C",
            tier2Prompt: "Alasan ilmiah yang menjelaskan perbandingan laju akhir kedua bola adalah...",
            tier2Options: [
              { key: "1", text: "Gaya gravitasi bersifat konservatif sehingga perubahan Ep hanya bergantung pada Δh." },
              { key: "2", text: "Lintasan yang lebih curam di awal memberikan kerja gravitasi total yang lebih besar." },
              { key: "3", text: "Panjang lintasan yang lebih jauh mengurangi besar energi kinetik akhir di dasar." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengacaukan waktu tempuh (yang lebih singkat di lintasan curam) dengan laju akhir",
            penjelasan: "Pada lintasan licin, v = √(2·g·Δh) tidak bergantung pada bentuk lintasan maupun panjang lintasan, melainkan hanya pada selisih ketinggian vertikal Δh."
          },
          {
            id: "ene-sma-1b",
            konsep: "Teorema Usaha–Energi Kinetik pada Gerak Melingkar",
            tier1Prompt: "Sebuah satelit mengorbit Bumi pada lintasan lingkaran dengan kelajuan konstan. Berapa usaha total yang dilakukan oleh gaya gravitasi Bumi terhadap satelit selama seperempat putaran orbit?",
            tier1Options: [
              { key: "A", text: "Usaha total bernilai positif karena satelit berpindah tempat." },
              { key: "B", text: "Usaha total bernilai nol karena gaya selalu tegak lurus perpindahan." },
              { key: "C", text: "Usaha total bernilai negatif karena gravitasi menahan satelit." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang menjelaskan besar usaha gaya sentripetal tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Gaya sentripetal hanya mengubah arah kecepatan tanpa mengubah energi kinetik satelit." },
              { key: "2", text: "Setiap gaya yang bekerja pada benda berpindah selalu menghasilkan usaha tidak nol." },
              { key: "3", text: "Satelit tidak mengalami gaya gravitasi saat berada pada orbit lingkaran stabil." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira setiap perpindahan benda di bawah pengaruh gaya pasti menghasilkan usaha W ≠ 0",
            penjelasan: "Karena vektor gaya gravitasi radial tegak lurus terhadap perpindahan tangensial (cos 90° = 0) dan ΔEk = 0, maka W_total = 0."
          }
        ],
        2: [
          {
            id: "ene-sma-2a",
            konsep: "Daya Maksimum Turbin Angin & Batas Betz",
            tier1Prompt: "Jika kecepatan aliran angin yang melewati sudu turbin angin meningkat menjadi dua kali lipat, bagaimana perubahan daya kinetik angin yang tersedia untuk turbin?",
            tier1Options: [
              { key: "A", text: "Daya angin meningkat menjadi dua kali lipat." },
              { key: "B", text: "Daya angin meningkat menjadi delapan kali lipat." },
              { key: "C", text: "Daya angin meningkat menjadi empat kali lipat." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah berdasarkan persamaan fluks energi kinetik fluida adalah...",
            tier2Options: [
              { key: "1", text: "Daya angin P = ½·ρ·A·v³ berbanding lurus dengan pangkat tiga kecepatan angin." },
              { key: "2", text: "Energi kinetik udara hanya bergantung pada kuadrat kecepatan tanpa pengaruh debit massa." },
              { key: "3", text: "Laju aliran massa udara yang melewati sapuan rotor tetap konstan saat angin kencang." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira daya turbin angin naik proporsional v atau v² (lupa faktor debit massa ρAv)",
            penjelasan: "Laju aliran massa dm/dt = ρ·A·v dan energi per satuan massa ½v², sehingga daya angin P = ½·ρ·A·v³ naik 2³ = 8 kali lipat."
          },
          {
            id: "ene-sma-2b",
            konsep: "Energi Potensial Pegas",
            tier1Prompt: "Sebuah pegas ideal ditarik sehingga bertambah panjang sejauh x dari posisi setimbangnya dan menyimpan energi potensial pegas E. Jika pegas ditarik hingga bertambah panjang 3x, berapa energi potensial yang tersimpan?",
            tier1Options: [
              { key: "A", text: "Energi potensial pegas menjadi 3E." },
              { key: "B", text: "Energi potensial pegas menjadi 9E." },
              { key: "C", text: "Energi potensial pegas menjadi 6E." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah berdasarkan hukum Hooke dan luas kurva F–x adalah...",
            tier2Options: [
              { key: "1", text: "Energi potensial elastis Ep = ½·k·x² berbanding lurus dengan kuadrat simpangan." },
              { key: "2", text: "Gaya pemulih pegas bernilai konstan sepanjang proses penarikan pegas." },
              { key: "3", text: "Konstanta pegas k ikut membesar tiga kali lipat ketika pegas diregangkan." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menggunakan Ep = F·x dengan gaya konstan sehingga mengira Ep naik linear",
            penjelasan: "Gaya pegas bertambah linear (F = k·x), sehingga usaha/energi potensialnya Ep = ∫ k·x dx = ½·k·x² naik 3² = 9 kali lipat."
          }
        ],
        3: [
          {
            id: "ene-sma-3a",
            konsep: "Gaya Non-Konservatif & Perubahan Energi Mekanik",
            tier1Prompt: "Sebuah balok meluncur menuruni bidang miring kasar dengan kelajuan tetap dari atas ke bawah. Bagaimana perubahan energi mekanik (Em) balok selama meluncur?",
            tier1Options: [
              { key: "A", text: "Energi mekanik balok tetap konstan sepanjang lintasan." },
              { key: "B", text: "Energi mekanik balok berkurang sebesar usaha gaya gesek." },
              { key: "C", text: "Energi mekanik balok bertambah karena ketinggiannya menurun." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang menjelaskan kesetimbangan energi pada sistem kasar tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Penurunan Ep diubah seluruhnya menjadi energi termal akibat gesekan sementara Ek tetap." },
              { key: "2", text: "Energi mekanik selalu kekal meskipun terdapat gaya gesek kinetik pada lintasan." },
              { key: "3", text: "Kelajuan konstan membuktikan tidak ada perubahan energi bentuk apa pun pada sistem." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira Em tetap kekal pada permukaan kasar saat kelajuan konstan",
            penjelasan: "Karena kelajuan tetap, ΔEk = 0, sedangkan ΔEp < 0. Jadi ΔEm = ΔEp + ΔEk < 0; energi mekanik terdisipasi menjadi kalor oleh gaya gesek."
          },
          {
            id: "ene-sma-3b",
            konsep: "Efisiensi Konversi Energi Panel Surya",
            tier1Prompt: "Sebuah panel surya seluas 2 m² menerima intensitas radiasi matahari 1000 W/m² dan menghasilkan daya listrik keluaran 400 W. Berapa efisiensi konversi energi panel surya tersebut?",
            tier1Options: [
              { key: "A", text: "Efisiensi panel surya adalah 20%." },
              { key: "B", text: "Efisiensi panel surya adalah 40%." },
              { key: "C", text: "Efisiensi panel surya adalah 50%." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang mendasari perhitungan efisiensi termodinamika tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Daya radiasi masuk total adalah I × A = 2000 W, sehingga η = (400 W / 2000 W) × 100%." },
              { key: "2", text: "Efisiensi dihitung dengan membagi daya listrik langsung terhadap intensitas per meter persegi." },
              { key: "3", text: "Luas permukaan kolektor tidak memengaruhi total daya radiasi matahari yang diterima panel." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Lupa mengalikan intensitas radiasi dengan luas permukaan kolektor",
            penjelasan: "Daya masukan total P_in = I · A = 1000 W/m² × 2 m² = 2000 W. Maka efisiensi η = (400 / 2000) × 100% = 20%."
          }
        ]
      }
    },
    "Momentum Linear": {
      smp: {
        1: [
          {
            id: "mom-smp-1a",
            konsep: "Pengaruh Massa dan Kecepatan terhadap Momentum",
            tier1Prompt: "Sebuah truk bermuatan penuh dan sebuah sepeda melaju dengan kecepatan yang sama di jalan raya. Manakah yang lebih sulit dihentikan?",
            tier1Options: [
              { key: "A", text: "Truk bermuatan penuh karena memiliki massa jauh lebih besar." },
              { key: "B", text: "Sepeda karena ukuran rodanya lebih kecil daripada roda truk." },
              { key: "C", text: "Keduanya sama mudah dihentikan karena kecepatannya sama." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan tingkat kesulitan menghentikan benda adalah...",
            tier2Options: [
              { key: "1", text: "Momentum benda bergantung pada hasil kali massa dan kecepatannya." },
              { key: "2", text: "Momentum benda hanya ditentukan oleh kecepatan tanpa dipengaruhi massa." },
              { key: "3", text: "Benda bermassa besar selalu bergerak lebih lambat sehingga tidak punya momentum." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengabaikan peran massa dalam menentukan momentum benda bergerak",
            penjelasan: "Momentum p = m × v. Pada kecepatan yang sama, massa truk yang jauh lebih besar menghasilkan momentum yang jauh lebih besar sehingga butuh gaya/waktu pengereman lebih besar."
          },
          {
            id: "mom-smp-1b",
            konsep: "Prinsip Sabuk Pengaman & Kantung Udara (Impuls)",
            tier1Prompt: "Mengapa mobil modern dilengkapi kantung udara (airbag) yang mengembang saat terjadi benturan keras?",
            tier1Options: [
              { key: "A", text: "Untuk memperlama waktu kontak benturan sehingga gaya benturan mengecil." },
              { key: "B", text: "Untuk mempercepat waktu benturan agar tubuh pengemudi terpental balik." },
              { key: "C", text: "Untuk menghilangkan massa pengemudi saat kendaraan berhenti mendadak." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang mendasari cara kerja alat keselamatan tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Memperpanjang selang waktu perubahan momentum akan mengurangi gaya rata-rata." },
              { key: "2", text: "Permukaan empuk selalu menghilangkan seluruh energi gerak tanpa gaya sama sekali." },
              { key: "3", text: "Kantung udara memperbesar gaya dorong ke depan agar pengemudi tetap terjaga." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Tidak memahami hubungan antara waktu sentuh dan besar gaya benturan",
            penjelasan: "Untuk perubahan momentum yang sama (I = F × Δt), memperbesar selang waktu sentuh Δt akan memperkecil gaya benturan F."
          }
        ],
        2: [
          {
            id: "mom-smp-2a",
            konsep: "Tumbukan Dua Benda",
            tier1Prompt: "Dua kelereng identik: kelereng A bergerak ke kanan dan menumbuk tepat di tengah kelereng B yang diam di lintasan licin. Setelah tumbukan lenting, kelereng A berhenti. Bagaimana gerak kelereng B?",
            tier1Options: [
              { key: "A", text: "Kelereng B bergerak ke kanan dengan kelajuan sama seperti kelereng A semula." },
              { key: "B", text: "Kelereng B tetap diam di tempat karena tidak mendapat dorongan tangan." },
              { key: "C", text: "Kelereng B bergerak ke kiri berlawanan dengan arah datang kelereng A." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan perpindahan gerak tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Momentum kelereng A berpindah seluruhnya ke kelereng B sehingga total momentum tetap." },
              { key: "2", text: "Momentum kelereng A hilang saat bertumbukan sehingga tidak ada benda yang bergerak." },
              { key: "3", text: "Kelereng yang diam selalu memantulkan benda penumbuk tanpa ikut berpindah." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira momentum hilang setelah tumbukan",
            penjelasan: "Pada tumbukan lenting dua benda bermassa sama, seluruh momentum dan energi kinetik kelereng A ditransfer ke kelereng B."
          },
          {
            id: "mom-smp-2b",
            konsep: "Gerak Melompat dari Perahu Kecil",
            tier1Prompt: "Seseorang berdiri di atas perahu kecil yang mengapung tenang di air, lalu ia melompat ke arah dermaga di depan. Ke arah mana perahu terdorong?",
            tier1Options: [
              { key: "A", text: "Perahu terdorong mundur menjauhi dermaga." },
              { key: "B", text: "Perahu ikut bergerak maju mendekati dermaga." },
              { key: "C", text: "Perahu tetap diam tak bergeming di tempatnya." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang menjelaskan gerak perahu tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Momentum maju orang diimbangi momentum mundur perahu agar totalnya tetap nol." },
              { key: "2", text: "Air kolam menarik perahu ke belakang secara otomatis setiap ada gerakan." },
              { key: "3", text: "Berat tubuh orang menekan perahu ke bawah tanpa menghasilkan dorongan mendatar." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengabaikan momentum rekoil (tolak balik) pada sistem awal diam",
            penjelasan: "Momentum awal sistem (orang + perahu) adalah nol. Saat orang memperoleh momentum ke depan, perahu memperoleh momentum yang sama besar ke belakang."
          }
        ],
        3: [
          {
            id: "mom-smp-3a",
            konsep: "Memukul Bola dengan Gerak Lanjutan (Follow-Through)",
            tier1Prompt: "Mengapa pemain tenis atau kasti dianjurkan melakukan ayunan lanjutan (follow-through) saat memukul bola agar bola melesat sangat cepat?",
            tier1Options: [
              { key: "A", text: "Memperpanjang waktu kontak raket dengan bola sehingga impuls bertambah besar." },
              { key: "B", text: "Mengurangi waktu sentuh antara raket dan bola agar bola tidak berat." },
              { key: "C", text: "Mengubah massa bola menjadi lebih ringan saat melayang di udara." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah hubungan impuls dan perubahan kecepatan bola adalah...",
            tier2Options: [
              { key: "1", text: "Impuls yang lebih besar menghasilkan perubahan momentum dan kelajuan bola lebih tinggi." },
              { key: "2", text: "Ayunan lanjutan hanya berfungsi untuk menjaga keseimbangan tanpa memengaruhi bola." },
              { key: "3", text: "Gaya pukul tidak berpengaruh terhadap seberapa jauh bola akan melesat." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Tidak dapat membedakan tujuan memperpanjang Δt untuk memperbesar impuls vs memperkecil gaya",
            penjelasan: "Dengan gaya pukul F yang maksimal, memperpanjang waktu kontak Δt memperbesar impuls I = F·Δt sehingga perubahan kecepatan bola semakin besar."
          },
          {
            id: "mom-smp-3b",
            konsep: "Benda Diam Memiliki Momentum Nol",
            tier1Prompt: "Sebuah batu besar bermassa 500 kg terletak diam di tepi lapangan. Berapa besar momentum batu tersebut?",
            tier1Options: [
              { key: "A", text: "Momentum batu sama dengan nol karena kecepatannya nol." },
              { key: "B", text: "Momentum batu sangat besar karena massanya mencapai 500 kg." },
              { key: "C", text: "Momentum batu sama dengan gaya beratnya yaitu 5000 N." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menentukan momentum benda diam adalah...",
            tier2Options: [
              { key: "1", text: "Momentum merupakan besaran gerak sehingga benda dengan kecepatan nol bermomentum nol." },
              { key: "2", text: "Semua benda bermassa besar otomatis memiliki momentum meskipun tidak bergerak." },
              { key: "3", text: "Momentum dan massa merupakan dua istilah yang memiliki arti dan satuan identik." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menyamakan massa/inersia benda diam dengan momentum",
            penjelasan: "Batu diam memiliki inersia (massa 500 kg), tetapi karena kecepatannya v = 0, momentumnya p = m × 0 = 0 kg·m/s."
          }
        ]
      },
      smapt: {
        1: [
          {
            id: "mom-sma-1a",
            konsep: "Gaya Interaksi saat Tumbukan Truk vs Mobil Kecil",
            tier1Prompt: "Sebuah truk bermassa besar bertabrakan langsung dengan mobil kecil yang melaju berlawanan arah. Selama tumbukan berlangsung, bagaimana perbandingan besar gaya interaksi keduanya?",
            tier1Options: [
              { key: "A", text: "Truk memberikan gaya jauh lebih besar kepada mobil kecil." },
              { key: "B", text: "Besar gaya yang dialami truk dan mobil sama persis." },
              { key: "C", text: "Kendaraan yang memiliki kelajuan awal lebih besar memberi gaya lebih besar." }
            ],
            tier1Correct: "B",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan peristiwa tumbukan tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Massa yang lebih besar menghasilkan gaya kontak aksi yang lebih kuat saat bertumbukan." },
              { key: "2", text: "Gaya kontak kedua benda merupakan pasangan aksi–reaksi yang sama besar berlawanan arah." },
              { key: "3", text: "Kerusakan mobil yang lebih parah membuktikan gaya yang diterimanya lebih besar." }
            ],
            tier2Correct: "2",
            miskonsepsiTag: "Mengira benda bermassa besar memberikan gaya tumbukan lebih besar (kerancuan gaya vs percepatan)",
            penjelasan: "Sesuai Hukum III Newton, |F_truk| = |F_mobil| dan waktu kontaknya sama, sehingga impulsnya juga sama besar; mobil mengalami perubahan kecepatan jauh lebih besar karena massanya kecil."
          },
          {
            id: "mom-sma-1b",
            konsep: "Bola Memantul vs Bola Menempel (Perubahan Momentum)",
            tier1Prompt: "Dua bola bermassa dan berkelajuan sama dilemparkan tegak lurus ke dinding: bola karet memantul balik dengan laju sama, sedangkan bola tanah liat menempel diam di dinding. Bola manakah yang mengalami perubahan momentum lebih besar?",
            tier1Options: [
              { key: "A", text: "Bola karet karena arah vektor momentumnya berbalik sehingga |Δp| = 2mv." },
              { key: "B", text: "Bola tanah liat karena seluruh energinya diserap habis oleh dinding." },
              { key: "C", text: "Keduanya mengalami perubahan momentum yang sama besar yaitu mv." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah berdasarkan sifat vektor momentum adalah...",
            tier2Options: [
              { key: "1", text: "Perubahan momentum adalah selisih vektor p_akhir − p_awal sehingga pembalikan arah menjumlahkan besarnya." },
              { key: "2", text: "Momentum adalah besaran skalar sehingga arah pantulan tidak memengaruhi selisih momentum." },
              { key: "3", text: "Bola yang berhenti memiliki selisih momentum lebih besar daripada bola yang tetap bergerak." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menghitung Δp secara skalar (mv − mv = 0) alih-alih vektor (−mv − mv = −2mv)",
            penjelasan: "Momentum adalah besaran vektor. Untuk bola memantul, Δp = (−mv) − (+mv) = −2mv (besar 2mv), dua kali lebih besar daripada bola yang berhenti (|Δp| = mv)."
          }
        ],
        2: [
          {
            id: "mom-sma-2a",
            konsep: "Kekekalan Momentum vs Energi Kinetik pada Tumbukan Tak Lenting",
            tier1Prompt: "Dua gerobak kereta api bertumbukan dan saling mengait sehingga bergerak bersama-sama setelah tumbukan (gaya gesek rel diabaikan). Besaran manakah yang kekal pada peristiwa ini?",
            tier1Options: [
              { key: "A", text: "Momentum linear total sistem kekal, sedangkan energi kinetik total berkurang." },
              { key: "B", text: "Baik momentum linear total maupun energi kinetik total sistem sama-sama kekal." },
              { key: "C", text: "Energi kinetik total sistem kekal, sedangkan momentum linear total berkurang." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang menjelaskan perbedaan perilaku kedua besaran tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Tidak ada gaya eksternal neto pada arah gerak, tetapi sebagian Ek berubah menjadi kalor/bunyi." },
              { key: "2", text: "Setiap tumbukan antara dua benda terisolasi selalu mempertahankan energi kinetik sistem." },
              { key: "3", text: "Penggabungan massa kedua benda menghilangkan sebagian momentum linear sistem." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira energi kinetik selalu kekal pada semua jenis tumbukan terisolasi",
            penjelasan: "Karena ΣF_eksternal = 0, momentum linear total selalu kekal; namun pada tumbukan tak lenting sama sekali terjadi deformasi sehingga sebagian Ek terkonversi menjadi energi internal."
          },
          {
            id: "mom-sma-2b",
            konsep: "Prinsip Dorongan Roket di Ruang Hampa",
            tier1Prompt: "Bagaimana sebuah roket dapat mempercepat lajunya di ruang hampa udara yang tidak memiliki molekul atmosfer untuk didorong?",
            tier1Options: [
              { key: "A", text: "Melalui kekekalan momentum antara badan roket dan gas panas yang disemburkan ke belakang." },
              { key: "B", text: "Gas buang roket mendorong gelombang gravitasi di ruang hampa agar roket maju." },
              { key: "C", text: "Roket hanya dapat berakselerasi saat masih berada di dalam lapisan atmosfer Bumi." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang mendasari gaya dorong (thrust) roket adalah...",
            tier2Options: [
              { key: "1", text: "Semburan massa gas berkecepatan tinggi ke belakang memberi impuls maju pada roket." },
              { key: "2", text: "Gaya dorong roket membutuhkan medium udara sebagai tumpuan tolakan gas buang." },
              { key: "3", text: "Berkurangnya massa bahan bakar secara otomatis menambah kecepatan tanpa semburan gas." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira roket membutuhkan udara luar sebagai tumpuan dorong",
            penjelasan: "Roket bekerja berdasarkan interaksi internal antara roket dan gas hasil pembakaran (kekekalan momentum sistem variabel massa), sehingga justru lebih efisien di ruang hampa."
          }
        ],
        3: [
          {
            id: "mom-sma-3a",
            konsep: "Tumbukan 2 Dimensi & Kekekalan Momentum per Komponen Sumbu",
            tier1Prompt: "Sebuah bola biliar putih bergerak ke arah timur (+x) menumbuk secara menyerempet bola merah yang diam. Setelah tumbukan, bola merah terpental ke arah timur laut (kuadran I). Ke arah manakah bola putih terpental?",
            tier1Options: [
              { key: "A", text: "Ke arah tenggara (kuadran IV) agar komponen momentum arah utara–selatan saling meniadakan." },
              { key: "B", text: "Ke arah timur laut juga (kuadran I) sejajar dengan arah terpentalnya bola merah." },
              { key: "C", text: "Lurus ke arah utara (sumbu +y) tegak lurus terhadap lintasan awalnya." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah berdasarkan hukum kekekalan momentum vektor 2D adalah...",
            tier2Options: [
              { key: "1", text: "Momentum awal pada sumbu-y bernilai nol sehingga jumlah py akhir kedua bola harus tetap nol." },
              { key: "2", text: "Kedua bola selalu bergerak simetris ke kuadran yang sama setelah tumbukan menyerempet." },
              { key: "3", text: "Kekekalan momentum hanya berlaku pada sumbu-x dan tidak berlaku pada sumbu-y." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Lupa menerapkan kekekalan momentum secara terpisah pada komponen sumbu-y",
            penjelasan: "Karena p_y,awal = 0, jika bola merah memiliki komponen p_y positif (+y), bola putih wajib memiliki komponen p_y negatif (−y) menuju tenggara."
          },
          {
            id: "mom-sma-3b",
            konsep: "Luas Daerah di Bawah Kurva Gaya–Waktu (F–t)",
            tier1Prompt: "Grafik gaya impulsif F terhadap waktu t saat pemukul mengenai bola berbentuk segitiga dengan gaya puncak 400 N dan durasi kontak 0,02 s. Berapa besar perubahan momentum bola?",
            tier1Options: [
              { key: "A", text: "Perubahan momentum bola adalah 4 N·s." },
              { key: "B", text: "Perubahan momentum bola adalah 8 N·s." },
              { key: "C", text: "Perubahan momentum bola adalah 20.000 N·s." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang menghubungkan grafik F–t dengan perubahan momentum adalah...",
            tier2Options: [
              { key: "1", text: "Impuls Δp = ∫ F dt sama dengan luas segitiga di bawah kurva F–t (½ × alas × tinggi)." },
              { key: "2", text: "Impuls selalu dihitung dengan mengalikan gaya puncak langsung terhadap waktu kontak." },
              { key: "3", text: "Perubahan momentum ditentukan oleh gradien kemiringan kurva gaya terhadap waktu." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menggunakan F_maks × Δt tanpa faktor ½ pada kurva gaya berbentuk segitiga",
            penjelasan: "Impuls sama dengan luas segitiga kurva F–t: I = ½ × 0,02 s × 400 N = 4 N·s = Δp."
          }
        ]
      }
    },
    "Fotosintesis & Reproduksi Tumbuhan": {
      smp: {
        1: [
          {
            id: "bio-foto-smp-1a",
            konsep: "Bahan dan Hasil Utama Fotosintesis",
            tier1Prompt: "Tumbuhan hijau memerlukan bahan-bahan tertentu untuk membuat makanannya sendiri melalui fotosintesis di daun. Manakah pasangan bahan baku dan hasil utama fotosintesis yang tepat?",
            tier1Options: [
              { key: "A", text: "Bahan: karbon dioksida dan air; Hasil: glukosa dan oksigen." },
              { key: "B", text: "Bahan: oksigen dan glukosa; Hasil: karbon dioksida dan air." },
              { key: "C", text: "Bahan: oksigen dan mineral tanah; Hasil: karbon dioksida dan uap air." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan proses fotosintesis tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Klorofil menangkap energi cahaya matahari untuk mengubah CO₂ dan H₂O menjadi glukosa dan O₂." },
              { key: "2", text: "Daun menyerap gas oksigen dari udara untuk membakar zat hara di dalam akar." },
              { key: "3", text: "Fotosintesis merupakan proses pernapasan tumbuhan yang mengeluarkan karbon dioksida." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Menukar bahan dan hasil fotosintesis dengan respirasi",
            penjelasan: "Dengan bantuan energi cahaya dan klorofil, tumbuhan mengubah karbon dioksida (CO₂) dan air (H₂O) menjadi glukosa (C₆H₁₂O₆) serta melepaskan oksigen (O₂)."
          },
          {
            id: "bio-foto-smp-1b",
            konsep: "Pengaruh Warna Cahaya terhadap Laju Fotosintesis",
            tier1Prompt: "Dalam percobaan Ingenhousz menggunakan tanaman air Hydrilla, warna cahaya manakah yang menghasilkan gelembung oksigen paling sedikit?",
            tier1Options: [
              { key: "A", text: "Cahaya hijau karena sebagian besar dipantulkan oleh klorofil." },
              { key: "B", text: "Cahaya merah karena panjang gelombangnya paling panjang." },
              { key: "C", text: "Cahaya biru-ungu karena energinya terlalu besar bagi daun." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah mengapa daun tampak berwarna hijau sekaligus kurang efektif menyerap cahaya hijau adalah...",
            tier2Options: [
              { key: "1", text: "Pigmen klorofil menyerap kuat cahaya biru dan merah, tetapi memantulkan cahaya hijau." },
              { key: "2", text: "Klorofil hanya mampu menyerap cahaya yang warnanya sama dengan warna daun itu sendiri." },
              { key: "3", text: "Cahaya hijau merusak kloroplas sehingga pembentukan oksigen berhenti total." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira daun hijau menyerap cahaya hijau paling baik",
            penjelasan: "Daun terlihat hijau karena pigmen klorofil memantulkan spektrum hijau dan justru menyerap spektrum biru-ungu serta merah secara optimal."
          }
        ],
        2: [
          {
            id: "bio-foto-smp-2a",
            konsep: "Sumber Pertambahan Massa Tumbuhan",
            tier1Prompt: "Sebuah bibit pohon mangga ditanam di dalam pot berisi tanah kering. Setelah beberapa tahun tumbuh menjadi pohon besar, dari manakah sebagian besar pertambahan berat kering pohon itu berasal?",
            tier1Options: [
              { key: "A", text: "Dari karbon dioksida (CO₂) di udara yang diolah saat fotosintesis." },
              { key: "B", text: "Dari tanah dan pupuk di dalam pot yang habis dimakan akar." },
              { key: "C", text: "Dari udara oksigen yang dihirup daun setiap malam hari." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang mendukung asal massa tubuh tumbuhan tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Atom karbon dari gas CO₂ udara dirangkai menjadi gula dan selulosa penyusun kayu." },
              { key: "2", text: "Akar menyerap zat makanan jadi dari tanah sehingga berat tanah berkurang drastis." },
              { key: "3", text: "Tumbuhan memperoleh karbohidrat langsung dari mineral anorganik di dalam tanah." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira tumbuhan memperoleh makanan/biomassa utamanya dari tanah melalui akar",
            penjelasan: "Sebagian besar massa kering tumbuhan (selulosa, pati) tersusun dari karbon yang difiksasi dari CO₂ udara melalui fotosintesis, bukan dari tanah."
          },
          {
            id: "bio-foto-smp-2b",
            konsep: "Fungsi Bagian Bunga dalam Reproduksi Generatif",
            tier1Prompt: "Bagian bunga manakah yang berfungsi menghasilkan serbuk sari (sel kelamin jantan) dan bagian manakah yang menerima serbuk sari saat penyerbukan?",
            tier1Options: [
              { key: "A", text: "Kepala sari menghasilkan serbuk sari, sedangkan kepala putik menerimanya." },
              { key: "B", text: "Kelopak bunga menghasilkan serbuk sari, sedangkan mahkota menerimanya." },
              { key: "C", text: "Kepala putik menghasilkan serbuk sari, sedangkan benang sari menerimanya." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah peran kedua struktur bunga tersebut dalam pembuahan adalah...",
            tier2Options: [
              { key: "1", text: "Serbuk sari yang jatuh di kepala putik akan tumbuh menuju bakal biji untuk membuahi sel telur." },
              { key: "2", text: "Mahkota bunga yang berwarna cerah merupakan alat kelamin utama penghasil biji." },
              { key: "3", text: "Pembuahan tumbuhan terjadi di kelopak bunga tanpa memerlukan serbuk sari." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Tertukar antara benang sari (jantan) dan putik (betina)",
            penjelasan: "Benang sari (kepala sari) menghasilkan serbuk sari (gametofit jantan), sedangkan putik (kepala putik) menangkap serbuk sari untuk proses penyerbukan dan pembuahan."
          }
        ],
        3: [
          {
            id: "bio-foto-smp-3a",
            konsep: "Respirasi Tumbuhan Siang dan Malam",
            tier1Prompt: "Kapan tumbuhan hijau melakukan pernapasan (respirasi sel) untuk menghasilkan energi bagi pertumbuhan dan aktivitas selnya?",
            tier1Options: [
              { key: "A", text: "Terus-menerus sepanjang siang dan malam hari." },
              { key: "B", text: "Hanya pada malam hari saat fotosintesis berhenti." },
              { key: "C", text: "Hanya pada siang hari saat stomata daun terbuka lebar." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah mengapa tumbuhan terus melakukan respirasi setiap saat adalah...",
            tier2Options: [
              { key: "1", text: "Semua sel hidup tumbuhan (termasuk akar) memerlukan energi ATP setiap waktu." },
              { key: "2", text: "Fotosintesis dan respirasi tidak pernah dapat berlangsung bersamaan di siang hari." },
              { key: "3", text: "Tumbuhan hanya membutuhkan energi hidup ketika suasana gelap di malam hari." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira tumbuhan hanya berfotosintesis di siang hari dan hanya berespirasi di malam hari",
            penjelasan: "Respirasi berlangsung 24 jam penuh di semua sel tumbuhan. Di siang hari laju fotosintesis lebih cepat daripada respirasi sehingga oksigen berlebih dilepaskan ke udara."
          },
          {
            id: "bio-foto-smp-3b",
            konsep: "Perkembangbiakan Vegetatif Alami vs Buatan",
            tier1Prompt: "Seorang petani ingin memperbanyak pohon mangga unggul dengan cara mencangkok cabang pohon induknya. Apa keunggulan utama metode perkembangbiakan vegetatif buatan ini?",
            tier1Options: [
              { key: "A", text: "Sifat tanaman anakan sama persis dengan induknya dan lebih cepat berbuah." },
              { key: "B", text: "Menghasilkan variasi sifat baru yang berbeda jauh dari tanaman induknya." },
              { key: "C", text: "Tanaman hasil cangkokan memiliki akar tunggang yang sangat dalam dan kuat." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah mengenai sifat keturunan hasil cangkok tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Perkembangbiakan vegetatif tidak melibatkan peleburan sel kelamin sehingga materi genetiknya identik." },
              { key: "2", text: "Mencangkok menggabungkan dua sifat genetik berbeda melalui penyerbukan silang." },
              { key: "3", text: "Akar serabut yang tumbuh pada cangkokan otomatis berubah menjadi akar tunggang." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira hasil cangkok memiliki variasi genetik atau berakar tunggang",
            penjelasan: "Cangkok merupakan reproduksi aseksual/vegetatif sehingga keturunannya mewarisi 100% sifat genetik induk dan berakar serabut."
          }
        ]
      },
      smapt: {
        1: [
          {
            id: "bio-foto-sma-1a",
            konsep: "Sumber Gas O₂ pada Reaksi Terang Fotosintesis",
            tier1Prompt: "Melalui percobaan penandaan isotop oksigen berat (¹⁸O), dibuktikan bahwa gas oksigen (O₂) yang dilepaskan tumbuhan saat fotosintesis berasal dari pemecahan molekul...",
            tier1Options: [
              { key: "A", text: "Molekul air (H₂O) pada proses fotolisis di membran tilakoid." },
              { key: "B", text: "Molekul karbon dioksida (CO₂) pada Siklus Calvin di stroma." },
              { key: "C", text: "Molekul glukosa (C₆H₁₂O₆) yang dipecah kembali di sitoplasma." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang menjelaskan mekanisme pelepasan O₂ pada Reaksi Terang adalah...",
            tier2Options: [
              { key: "1", text: "Fotosistem II (P680) mengoksidasi H₂O untuk mengganti elektron yang tereksitasi oleh foton." },
              { key: "2", text: "Enzim RuBisCO memecah CO₂ menjadi atom karbon dan gas O₂ bebas di stroma." },
              { key: "3", text: "Atom oksigen dari CO₂ tidak pernah masuk ke dalam struktur molekul karbohidrat." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira gas O₂ hasil fotosintesis berasal dari pemecahan gas CO₂",
            penjelasan: "Eksperimen Ruben & Kamen membuktikan O₂ berasal dari fotolisis H₂O di kompleks pemecah air Fotosistem II, sedangkan atom oksigen CO₂ masuk ke gula dan air produk."
          },
          {
            id: "bio-foto-sma-1b",
            konsep: "Keterkaitan Reaksi Terang dan Siklus Calvin",
            tier1Prompt: "Apabila sebuah tanaman dipindahkan secara mendadak dari tempat terang ke ruangan gelap total, mengapa fiksasi CO₂ pada Siklus Calvin ikut terhenti dalam beberapa detik?",
            tier1Options: [
              { key: "A", text: "Pasokan ATP dan NADPH dari Reaksi Terang segera habis terpakai." },
              { key: "B", text: "Enzim RuBisCO membutuhkan foton cahaya secara langsung untuk mengikat CO₂." },
              { key: "C", text: "Membran stroma hancur apabila tidak terkena radiasi cahaya matahari." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah mengenai ketergantungan Siklus Calvin terhadap cahaya adalah...",
            tier2Options: [
              { key: "1", text: "Reduksi 3-PGA menjadi G3P memerlukan energi kimia ATP dan daya pereduksi NADPH." },
              { key: "2", text: "Siklus Calvin disebut reaksi gelap karena hanya dapat berlangsung pada malam hari." },
              { key: "3", text: "Cahaya berfungsi membuka ikatan kovalen molekul CO₂ secara langsung di stroma." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira 'reaksi gelap' (Siklus Calvin) hanya terjadi di malam hari atau tidak butuh produk reaksi terang",
            penjelasan: "Siklus Calvin tidak menyerap cahaya secara langsung, tetapi bergantung pada suplai kontinu ATP dan NADPH hasil Reaksi Terang sehingga segera berhenti saat gelap."
          }
        ],
        2: [
          {
            id: "bio-foto-sma-2a",
            konsep: "Kemiosmosis & Arah Gradien Proton H⁺ di Kloroplas",
            tier1Prompt: "Selama transpor elektron fotosintetik di membran tilakoid, ke arah manakah ion proton (H⁺) dipompa sehingga terbentuk gradien elektrokimia untuk sintesis ATP?",
            tier1Options: [
              { key: "A", text: "Dari stroma menuju lumen (ruang dalam) tilakoid, lalu berdifusi keluar lewat ATP sintase." },
              { key: "B", text: "Dari lumen tilakoid menuju stroma, lalu masuk kembali melewati kompleks sitokrom." },
              { key: "C", text: "Dari ruang antar-membran kloroplas menuju sitoplasma sel mesofil." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah yang menjelaskan mekanisme kemiosmotik pada kloroplas adalah...",
            tier2Options: [
              { key: "1", text: "Akumulasi H⁺ di lumen tilakoid menurunkan pH lumen dan menggerakkan ATP sintase ke arah stroma." },
              { key: "2", text: "ATP disintesis di dalam lumen tilakoid sehingga langsung digunakan Siklus Calvin di dalam lumen." },
              { key: "3", text: "Gradien proton terbentuk tanpa melibatkan kompleks sitokrom b6f maupun fotolisis air." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Tertukar arah pemompaan proton H⁺ antara kloroplas dan mitokondria",
            penjelasan: "Di kloroplas, H⁺ dipompa dari stroma ke lumen tilakoid (pH lumen menjadi asam), lalu mengalir keluar melalui ATP sintase menghasilkan ATP di sisi stroma."
          },
          {
            id: "bio-foto-sma-2b",
            konsep: "Pembuahan Ganda pada Angiospermae",
            tier1Prompt: "Pada tumbuhan berbiji tertutup (Angiospermae), satu inti generatif membuahi ovum menghasilkan zigot diploid (2n), sedangkan inti generatif kedua membuahi inti kandung lembaga sekunder menghasilkan...",
            tier1Options: [
              { key: "A", text: "Endosperma triploid (3n) sebagai jaringan cadangan makanan embrio." },
              { key: "B", text: "Kulit biji haploid (n) yang melindungi embrio dari kekeringan." },
              { key: "C", text: "Zigote kembar diploid (2n) yang tumbuh menjadi dua kecambah terpisah." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah ploidi jaringan hasil peleburan kedua tersebut adalah...",
            tier2Options: [
              { key: "1", text: "Peleburan satu inti sperma haploid (n) dengan dua inti polar (n + n) menghasilkan jaringan 3n." },
              { key: "2", text: "Inti kandung lembaga sekunder bersifat diploid sehingga hasil pembuahannya tetap 2n." },
              { key: "3", text: "Endosperma terbentuk secara mitosis dari sel dinding bakal buah tanpa pembuahan." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira endosperma hasil pembuahan ganda bersifat diploid (2n)",
            penjelasan: "Pembuahan kedua menggabungkan satu inti sperma (n) dengan dua inti polar (n + n) membentuk inti endosperma primer triploid (3n)."
          }
        ],
        3: [
          {
            id: "bio-foto-sma-3a",
            konsep: "Fotorespirasi & Adaptasi Tumbuhan C4 / CAM",
            tier1Prompt: "Pada kondisi suhu tinggi dan intensitas cahaya terik sehingga stomata menutup, mengapa tumbuhan C4 (seperti jagung) memiliki efisiensi fotosintesis lebih tinggi dibanding tumbuhan C3 (seperti padi)?",
            tier1Options: [
              { key: "A", text: "Tumbuhan C4 memekatkan CO₂ di sel seludang pembuluh melalui PEP karboksilase sehingga menekan fotorespirasi." },
              { key: "B", text: "Enzim RuBisCO pada tumbuhan C4 tidak dapat mengikat oksigen pada suhu tinggi." },
              { key: "C", text: "Tumbuhan C4 tidak memerlukan Siklus Calvin untuk menyusun molekul glukosa." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah keunggulan biokimiawi jalur C4 dalam menekan fotorespirasi adalah...",
            tier2Options: [
              { key: "1", text: "PEP karboksilase memiliki afinitas tinggi terhadap HCO₃⁻ dan tidak memiliki aktivitas oksigenase." },
              { key: "2", text: "Tumbuhan C4 menutup stomatanya sepanjang malam dan membukanya saat siang terik." },
              { key: "3", text: "Fotorespirasi menghasilkan lebih banyak ATP daripada Siklus Calvin normal." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira RuBisCO tumbuhan C4 berbeda struktur sehingga kebal terhadap O₂",
            penjelasan: "RuBisCO tumbuhan C4 tetap bisa mengikat O₂, namun pemompaan CO₂ oleh PEP karboksilase menjaga rasio [CO₂]/[O₂] tinggi di sel seludang pembuluh sehingga fotorespirasi minimal."
          },
          {
            id: "bio-foto-sma-3b",
            konsep: "Titik Kompensasi Cahaya",
            tier1Prompt: "Apa yang terjadi secara fisiologis ketika daun tumbuhan berada tepat pada titik kompensasi cahaya (light compensation point)?",
            tier1Options: [
              { key: "A", text: "Laju fiksasi CO₂ oleh fotosintesis sama persis dengan laju pelepasan CO₂ oleh respirasi." },
              { key: "B", text: "Baik proses fotosintesis maupun respirasi seluler terhenti sepenuhnya." },
              { key: "C", text: "Laju fotosintesis mencapai kapasitas jenuh maksimum sehingga pertukaran gas berhenti." }
            ],
            tier1Correct: "A",
            tier2Prompt: "Alasan ilmiah mengapa pertukaran gas neto terukur nol pada titik kompensasi adalah...",
            tier2Options: [
              { key: "1", text: "O₂ yang dihasilkan fotosintesis habis digunakan respirasi, dan CO₂ respirasi habis difiksasi kembali." },
              { key: "2", text: "Seluruh stomata menutup rapat pada intensitas cahaya rendah sehingga difusi gas terhenti." },
              { key: "3", text: "Mitokondria berhenti bekerja begitu kloroplas mulai menangkap foton cahaya." }
            ],
            tier2Correct: "1",
            miskonsepsiTag: "Mengira pertukaran gas neto = 0 berarti fotosintesis dan respirasi berhenti",
            penjelasan: "Pada titik kompensasi cahaya, laju fotosintesis kotor = laju respirasi, sehingga pertukaran gas bersih (netto) dengan atmosfer sama dengan nol."
          }
        ]
      }
    }
  };

  // 2. Generator Otomatis 3 Paket (SMP vs SMA/PT) bagi Seluruh Modul DATA_SIMULASI
  function getDiagnosticItemsForModule(mod, jenjang, paketNum) {
    const customBank = loadState().customQuestions[mod.judul] || [];
    const jKey = jenjang === "smp" ? "smp" : "smapt";
    const pKey = Number(paketNum) || 1;

    if (CURATED_DIAGNOSTICS[mod.judul] && CURATED_DIAGNOSTICS[mod.judul][jKey] && CURATED_DIAGNOSTICS[mod.judul][jKey][pKey]) {
      return [...CURATED_DIAGNOSTICS[mod.judul][jKey][pKey], ...(pKey === 1 ? customBank : [])];
    }

    const isFisika = mod.kategori === "Fisika";
    const isSmp = jKey === "smp";

    // Diferensiasi fokus 3 paket otomatis:
    // Paket 1: Konsep Dasar & Identifikasi Variabel
    // Paket 2: Hubungan Sebab-Akibat & Prediksi Perubahan Parameter
    // Paket 3: Penerapan Kontekstual & Keterkaitan Lintas Konsep
    const packTemplates = {
      1: [
        {
          id: `auto-${jKey}-p1-1-${mod.judul}`,
          konsep: isSmp ? `Konsep Dasar ${mod.judul}` : `Prinsip Fundamental & Variabel Keadaan ${mod.judul}`,
          tier1Prompt: isSmp
            ? `Saat kamu mengamati fenomena ${mod.judul} pada simulasi, faktor utama apakah yang paling menentukan perubahan keadaan sistem?`
            : `Dalam kerangka teoretis ${mod.judul}, bagaimana hubungan antara variabel kontrol utama dan variabel respons sistem?`,
          tier1Options: isSmp
            ? [
                { key: "A", text: "Perubahan hanya terjadi secara acak tanpa dipengaruhi pengaturan parameter." },
                { key: "B", text: "Perubahan parameter penggerak memengaruhi keadaan sistem secara teratur." },
                { key: "C", text: "Semua bagian sistem selalu tetap diam meskipun pengaturan diubah." }
              ]
            : [
                { key: "A", text: "Respons sistem bersifat linear mutlak pada seluruh rentang parameter tanpa batas." },
                { key: "B", text: "Respons sistem mengikuti hubungan fungsional tertentu sesuai syarat batas model." },
                { key: "C", text: "Variabel keadaan sistem bersifat independen dan tidak dipengaruhi parameter kontrol." }
              ],
          tier1Correct: "B",
          tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan jawabanmu adalah...",
          tier2Options: isSmp
            ? [
                { key: "1", text: `Dalam gejala ${isFisika ? "alam fisika" : "makhluk hidup"}, perubahan faktor penyebab menghasilkan akibat yang dapat diamati.` },
                { key: "2", text: "Simulasi komputer menampilkan animasi acak yang tidak mengikuti aturan sains." },
                { key: "3", text: "Faktor penyebab dan hasil pengamatan tidak pernah memiliki hubungan satu sama lain." }
              ]
            : [
                { key: "1", text: `Model ${isFisika ? "fisis" : "biofisik/biologis"} diatur oleh hukum kekekalan atau mekanisme regulasi dengan asumsi idealisasi tertentu.` },
                { key: "2", text: "Semua persamaan sains berbentuk proporsional langsung tanpa konstanta maupun titik jenuh." },
                { key: "3", text: "Setiap besaran fisis maupun biologis bekerja terisolasi tanpa kopling antarvariabel." }
              ],
          tier2Correct: "1",
          miskonsepsiTag: isSmp
            ? `Menganggap perubahan pada ${mod.judul} terjadi tanpa pola sebab-akibat`
            : `Generalisasi linear berlebihan tanpa memperhatikan syarat batas pada ${mod.judul}`,
          penjelasan: `Fenomena ${mod.judul} (${mod.misi}) menunjukkan keteraturan hubungan sebab-akibat antarvariabel sesuai prinsip dasar ${mod.kategori}.`
        },
        {
          id: `auto-${jKey}-p1-2-${mod.judul}`,
          konsep: isSmp ? `Pengamatan Ciri Utama ${mod.judul}` : `Analisis Kondisi Batas pada ${mod.judul}`,
          tier1Prompt: isSmp
            ? `Jika salah satu pengaturan pada simulasi ${mod.judul} diperbesar dari nilai kecil ke nilai besar, apa yang harus dilakukan agar pengamatan kita adil dan akurat?`
            : `Ketika menguji sensitivitas parameter X terhadap respons Y pada model ${mod.judul}, perlakuan metodologis manakah yang tepat?`,
          tier1Options: isSmp
            ? [
                { key: "A", text: "Mengubah semua tombol secara bersamaan dalam satu kali percobaan." },
                { key: "B", text: "Menjaga pengaturan lain tetap sama sambil mengubah satu faktor saja." },
                { key: "C", text: "Menebak hasil akhir tanpa perlu melihat perubahan pada layar simulasi." }
              ]
            : [
                { key: "A", text: "Memvariasikan seluruh parameter bebas secara simultan untuk menghemat waktu uji." },
                { key: "B", text: "Memvariasikan parameter X secara sistematis sambil mempertahankan variabel kontrol konstan." },
                { key: "C", text: "Mengabaikan kondisi awal sistem karena keluaran akhir selalu identik." }
              ],
          tier1Correct: "B",
          tier2Prompt: "Alasan ilmiah yang mendasari prinsip penyelidikan tersebut adalah...",
          tier2Options: [
            { key: "1", text: "Mengisolasi satu variabel bebas memastikan perubahan yang teramati benar-benar disebabkan oleh faktor tersebut." },
            { key: "2", text: "Mengubah banyak faktor sekaligus memudahkan identifikasi penyebab utama perubahan sistem." },
            { key: "3", text: "Variabel kontrol tidak memengaruhi hasil pengukuran dalam eksperimen maupun simulasi." }
          ],
          tier2Correct: "1",
          miskonsepsiTag: "Tidak mengendalikan variabel kontrol saat menguji pengaruh suatu parameter",
          penjelasan: "Prinsip kontrol variabel memastikan validitas hubungan sebab-akibat antara variabel manipulasi dan variabel respons."
        }
      ],
      2: [
        {
          id: `auto-${jKey}-p2-1-${mod.judul}`,
          konsep: isSmp ? `Prediksi Perubahan pada ${mod.judul}` : `Dinamika Non-Linear & Kesetimbangan pada ${mod.judul}`,
          tier1Prompt: isSmp
            ? `Pada peristiwa ${mod.judul}, apabila faktor penghambat diperkecil sementara faktor penggerak diperbesar, bagaimana keadaan sistem yang teramati?`
            : `Pada sistem ${mod.judul}, apabila laju masukan energi atau fluks penggerak melampaui ambang kesetimbangan awal, bagaimana perilaku sistem selanjutnya?`,
          tier1Options: isSmp
            ? [
                { key: "A", text: "Respons sistem meningkat lebih kuat dibandingkan kondisi sebelumnya." },
                { key: "B", text: "Respons sistem berhenti total karena faktor penghambat berkurang." },
                { key: "C", text: "Keadaan sistem sama persis seperti saat faktor penggerak bernilai nol." }
              ]
            : [
                { key: "A", text: "Sistem mengalami transisi keadaan menuju rezim atau titik kesetimbangan baru." },
                { key: "B", text: "Sistem tetap terkunci pada keadaan awal akibat inersia mutlak." },
                { key: "C", text: "Seluruh hukum kekekalan yang berlaku pada sistem menjadi tidak valid." }
              ],
          tier1Correct: "A",
          tier2Prompt: "Alasan ilmiah yang paling tepat untuk mendukung prediksi tersebut adalah...",
          tier2Options: [
            { key: "1", text: "Ketidakseimbangan antara faktor pendorong dan penghambat memicu perubahan keadaan sistem." },
            { key: "2", text: "Pengurangan faktor penghambat selalu meniadakan pengaruh faktor pendorong." },
            { key: "3", text: "Keadaan sistem alam tidak pernah berubah meskipun kondisi lingkungannya berubah." }
          ],
          tier2Correct: "1",
          miskonsepsiTag: "Mengabaikan peran kesetimbangan antara faktor pendorong dan penghambat",
          penjelasan: `Pada ${mod.judul}, interaksi antara faktor pendorong dan penghambat menentukan arah serta laju perubahan sistem.`
        },
        {
          id: `auto-${jKey}-p2-2-${mod.judul}`,
          konsep: isSmp ? `Penerapan Sehari-hari ${mod.judul}` : `Keterbatasan Idealisasi Model ${mod.judul}`,
          tier1Prompt: isSmp
            ? `Mengapa gejala ${mod.judul} yang diamati di lingkungan nyata terkadang sedikit berbeda dengan hasil perhitungan sederhana di buku?`
            : `Mengapa keluaran simulasi ideal pada ${mod.judul} dapat menunjukkan deviasi ketika dibandingkan dengan pengukuran eksperimental nyata?`,
          tier1Options: isSmp
            ? [
                { key: "A", text: "Di alam nyata terdapat pengaruh lingkungan seperti gesekan atau suhu yang ikut bekerja." },
                { key: "B", text: "Hukum sains yang dipelajari di sekolah hanya berlaku di dalam layar komputer." },
                { key: "C", text: "Benda-benda di lingkungan sekitar tidak tunduk pada aturan alam." }
              ]
            : [
                { key: "A", text: "Model simulasi mengabaikan efek disipatif, fluktuasi termal, atau interaksi orde tinggi." },
                { key: "B", text: "Prinsip dasar fisika dan biologi berubah ketika diterapkan di luar laboratorium." },
                { key: "C", text: "Pengukuran eksperimental nyata selalu bebas dari ketidakpastian maupun gangguan luar." }
              ],
          tier1Correct: "A",
          tier2Prompt: "Alasan ilmiah yang menjelaskan hubungan antara model ideal dan fenomena nyata adalah...",
          tier2Options: [
            { key: "1", text: "Penyederhanaan asumsi membantu memahami mekanisme inti sebelum menambahkan faktor gangguan nyata." },
            { key: "2", text: "Model sains sengaja dibuat bertentangan dengan cara kerja alam sesungguhnya." },
            { key: "3", text: "Faktor lingkungan seperti gesekan atau hambatan tidak pernah ada di dunia nyata." }
          ],
          tier2Correct: "1",
          miskonsepsiTag: "Menganggap model ideal tidak berlaku di dunia nyata atau sebaliknya melupakan asumsi idealisasi",
          penjelasan: "Model ideal mengisolasi mekanisme utama agar mudah dianalisis, sedangkan sistem nyata menyertakan faktor lingkungan tambahan."
        }
      ],
      3: [
        {
          id: `auto-${jKey}-p3-1-${mod.judul}`,
          konsep: `Jembatan Lintas Ilmu (${mod.judul} ↔ ${mod.bridgeJudul})`,
          tier1Prompt: isSmp
            ? `Bagaimana hubungan antara konsep ${mod.judul} dengan peristiwa ${mod.bridgeJudul} yang dipelajari dalam IPA?`
            : `Bagaimana sintesis konseptual antara mekanisme ${mod.judul} dan sistem ${mod.bridgeJudul} dalam perspektif sains terpadu?`,
          tier1Options: isSmp
            ? [
                { key: "A", text: "Keduanya terpisah sama sekali dan tidak memiliki kesamaan prinsip kerja." },
                { key: "B", text: "Keduanya menerapkan prinsip aliran energi atau interaksi materi yang saling berkaitan." },
                { key: "C", text: "Konsep pertama hanya terjadi pada benda mati sedangkan konsep kedua tidak mengikuti aturan alam." }
              ]
            : [
                { key: "A", text: "Keduanya beroperasi berdasarkan hukum alam yang terpisah dan saling bertentangan." },
                { key: "B", text: "Keduanya terhubung melalui prinsip transfer energi, gradien, atau mekanisme regulasi yang konsisten." },
                { key: "C", text: "Prinsip fisika tidak dapat digunakan untuk menjelaskan fenomena pada sistem kehidupan." }
              ],
          tier1Correct: "B",
          tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan keterpaduan lintas ilmu tersebut adalah...",
          tier2Options: [
            { key: "1", text: "Hukum dasar alam berlaku universal baik pada sistem fisika maupun pada organisme hidup." },
            { key: "2", text: "Cabang ilmu fisika dan biologi memiliki aturan energi dan materi yang berlawanan." },
            { key: "3", text: "Fenomena pada skala sel tidak pernah dipengaruhi oleh gaya maupun energi." }
          ],
          tier2Correct: "1",
          miskonsepsiTag: "Memandang konsep fisika dan biologi secara terkotak-kotak tanpa keterkaitan prinsip",
          penjelasan: `Keterkaitan antara ${mod.judul} dan ${mod.bridgeJudul} menunjukkan kesatuan prinsip sains dalam menjelaskan sistem alam.`
        },
        {
          id: `auto-${jKey}-p3-2-${mod.judul}`,
          konsep: isSmp ? `Pemecahan Masalah pada ${mod.judul}` : `Evaluasi Klaim Ilmiah pada ${mod.judul}`,
          tier1Prompt: isSmp
            ? `Seorang teman berpendapat bahwa pada ${mod.judul}, hasil akhir tidak akan pernah berubah meskipun parameter utama diubah berkali-kali. Bagaimana tanggapanmu?`
            : `Sebuah klaim menyatakan bahwa sistem ${mod.judul} mempertahankan keluaran konstan tanpa bergantung pada gradien atau gaya penggerak eksternal. Bagaimana evaluasi ilmiahmu?`,
          tier1Options: isSmp
            ? [
                { key: "A", text: "Pendapat tersebut keliru karena perubahan parameter utama mengubah hasil sistem." },
                { key: "B", text: "Pendapat tersebut benar karena semua sistem alam bersifat kaku dan tetap." },
                { key: "C", text: "Pendapat tersebut benar asalkan kita tidak mencatat hasil pengamatannya." }
              ]
            : [
                { key: "A", text: "Klaim tersebut keliru karena keluaran sistem bergantung pada besaran penggerak dan kondisi batas." },
                { key: "B", text: "Klaim tersebut benar karena sistem terisolasi selalu menghasilkan keluaran identik di semua kondisi." },
                { key: "C", text: "Klaim tersebut benar apabila seluruh variabel keadaan diabaikan." }
              ],
          tier1Correct: "A",
          tier2Prompt: "Alasan ilmiah yang paling tepat untuk memverifikasi klaim tersebut adalah...",
          tier2Options: [
            { key: "1", text: "Bukti empiris dan simulasi menunjukkan variasi variabel bebas menghasilkan perubahan terukur pada respons." },
            { key: "2", text: "Klaim ilmiah dapat diterima tanpa perlu diuji melalui data maupun pengamatan." },
            { key: "3", text: "Variabel dalam suatu sistem tidak saling terhubung secara fungsional." }
          ],
          tier2Correct: "1",
          miskonsepsiTag: "Menerima klaim tanpa verifikasi hubungan variabel",
          penjelasan: `Pengujian langsung pada simulasi ${mod.judul} membuktikan adanya ketergantungan terukur antara parameter masukan dan keluaran sistem.`
        }
      ]
    };

    const chosen = packTemplates[pKey] || packTemplates[1];
    return [...chosen, ...(pKey === 1 ? customBank : [])];
  }

  // 3. Klasifikasi Profil Konsepsi Two-Tier
  function classifyTwoTier(t1Right, t2Right) {
    if (t1Right && t2Right) {
      return {
        code: "PK",
        label: "Paham Konsep (Scientific Conception)",
        badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
        pdfColor: [6, 95, 70],
        desc: "Jawaban konsep dan alasan ilmiah keduanya tepat dan konsisten."
      };
    }
    if (!t1Right && !t2Right) {
      return {
        code: "MK",
        label: "Miskonsepsi (Misconception)",
        badgeClass: "bg-rose-100 text-rose-900 border-rose-300",
        pdfColor: [159, 18, 57],
        desc: "Jawaban konsep keliru dan didukung oleh penalaran/alasan alternatif yang keliru."
      };
    }
    if (t1Right && !t2Right) {
      return {
        code: "MKT",
        label: "Miskonsepsi Tersembunyi (False Positive)",
        badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
        pdfColor: [146, 64, 14],
        desc: "Jawaban akhir benar, tetapi alasan ilmiah di baliknya masih mengandung miskonsepsi."
      };
    }
    return {
      code: "KP",
      label: "Kurang Paham / Menebak (Lack of Knowledge)",
      badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
      pdfColor: [7, 89, 133],
      desc: "Memahami prinsip dasar pada alasan, tetapi keliru menerapkannya pada konteks soal."
    };
  }

  // 4. Manajemen State & localStorage
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          studentName: parsed.studentName || "",
          studentClass: parsed.studentClass || "",
          history: Array.isArray(parsed.history) ? parsed.history : [],
          customQuestions: parsed.customQuestions && typeof parsed.customQuestions === "object" ? parsed.customQuestions : {}
        };
      }
    } catch (e) {}
    return { studentName: "", studentClass: "", history: [], customQuestions: {} };
  }

  function saveState(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  let uiState = {
    selectedIndex: 0,
    jenjang: "smp",   // "smp" | "smapt"
    paket: 1,         // 1 | 2 | 3
    phase: "pre",     // "pre" | "post"
    answers: {},      // { [qId]: { t1: "A", t2: "1" } }
    submitted: false,
    activeTab: "tes", // "tes" | "riwayat" | "tambah"
    timerStarted: false,
    remainingSec: TIMER_DURATION_SEC,
    timedOut: false
  };

  let timerInterval = null;

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function resetSessionState() {
    stopTimer();
    uiState.answers = {};
    uiState.submitted = false;
    uiState.timerStarted = false;
    uiState.remainingSec = TIMER_DURATION_SEC;
    uiState.timedOut = false;
  }

  function startTimer() {
    stopTimer();
    uiState.timerStarted = true;
    uiState.remainingSec = TIMER_DURATION_SEC;
    uiState.timedOut = false;
    uiState.submitted = false;
    uiState.answers = {};
    renderBody();

    timerInterval = setInterval(() => {
      uiState.remainingSec -= 1;
      const badgeEl = document.getElementById("diag-timer-display");
      if (badgeEl) {
        badgeEl.textContent = formatSeconds(uiState.remainingSec);
        if (uiState.remainingSec <= 30) {
          badgeEl.className = "font-mono font-black text-base px-3 py-1 rounded-lg bg-rose-600 text-white animate-pulse";
        }
      }

      if (uiState.remainingSec <= 0) {
        stopTimer();
        uiState.remainingSec = 0;
        uiState.timedOut = true;
        uiState.submitted = true;
        const mod = getActiveModule();
        const items = getDiagnosticItemsForModule(mod, uiState.jenjang, uiState.paket);
        recordDiagnosticSession(mod, items, true);
        renderBody();
      }
    }, 1000);
  }

  // 5. Inject Style & Tombol Toolbar di Samping Contoh Lembar Kerja / Glosarium
  function injectStyles() {
    if (document.getElementById("diagnostik-addon-styles")) return;
    const style = document.createElement("style");
    style.id = "diagnostik-addon-styles";
    style.textContent = `
      @media print {
        body > *:not(#diagnostik-print-root) { display: none !important; }
        #diagnostik-print-root {
          display: block !important;
          background: #ffffff !important;
          color: #1c1917 !important;
          padding: 12mm !important;
          font-family: system-ui, -apple-system, sans-serif;
        }
        .diag-no-print { display: none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  function injectToolbarButton() {
    if (document.getElementById("btn-open-diagnostik")) return;

    const buttons = Array.from(document.querySelectorAll("button"));
    const anchorBtn =
      buttons.find((b) => b.id === "btn-open-lkpd-generator") ||
      buttons.find((b) => b.textContent && b.textContent.toLowerCase().includes("glosarium"));

    if (!anchorBtn) return;

    const btn = document.createElement("button");
    btn.id = "btn-open-diagnostik";
    btn.type = "button";
    btn.className = anchorBtn.className
      .replace(/bg-\S+|text-\S+|border-\S+/g, "")
      .trim() + " px-2 py-1 text-[11px] font-semibold rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 inline-flex items-center gap-1 whitespace-nowrap transition-all";
    btn.style.marginLeft = "0.25rem";
    btn.innerHTML = `<span aria-hidden="true">🧠</span> <span>Diagnostik</span>`;
    btn.title = "Diagnostik Miskonsepsi Cepat (SMP vs SMA/PT • 3 Paket • Pewaktu 3 Menit)";

    btn.addEventListener("click", () => openDiagnostikModal());
    anchorBtn.insertAdjacentElement("afterend", btn);
  }

  // 6. Bangun Modal Diagnostik Two-Tier
  function ensureModal() {
    if (document.getElementById("diagnostik-modal")) return;

    const modules = typeof DATA_SIMULASI !== "undefined" ? DATA_SIMULASI : [];
    const fisikaOpts = modules
      .map((m, idx) => ({ m, idx }))
      .filter((x) => x.m.kategori === "Fisika")
      .map((x) => `<option value="${x.idx}">⚡ ${escapeHtml(x.m.judul)}</option>`)
      .join("");
    const biologiOpts = modules
      .map((m, idx) => ({ m, idx }))
      .filter((x) => x.m.kategori === "Biologi")
      .map((x) => `<option value="${x.idx}">🧬 ${escapeHtml(x.m.judul)}</option>`)
      .join("");

    const saved = loadState();

    const modal = document.createElement("div");
    modal.id = "diagnostik-modal";
    modal.className = "diag-no-print fixed inset-0 z-[9999] hidden bg-stone-950/75 backdrop-blur-sm overflow-y-auto p-3 sm:p-5";
    modal.innerHTML = `
      <div class="max-w-5xl mx-auto bg-[#FAF6F0] text-stone-900 rounded-2xl shadow-2xl border border-stone-300 overflow-hidden my-2">
        <!-- Header -->
        <div class="bg-[#292524] text-amber-50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="bg-amber-400 text-stone-950 font-extrabold text-xs px-2.5 py-1 rounded-lg">TWO-TIER CHECK</span>
            <div>
              <h2 class="font-bold text-base sm:text-lg leading-tight">Diagnostik Miskonsepsi Cepat (3 Paket • Pewaktu 3 Menit)</h2>
              <p class="text-xs text-stone-300">Diferensiasi SMP vs SMA/PT • Tingkat 1: Konsep &amp; Tingkat 2: Alasan Ilmiah</p>
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-tab="tes" class="diag-tab-btn bg-amber-400 text-stone-950 font-bold text-xs px-3 py-1.5 rounded-lg transition">
              📝 Tes Diagnostik
            </button>
            <button type="button" data-tab="riwayat" class="diag-tab-btn bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition">
              📊 Rekap &amp; Unduh PDF
            </button>
            <button type="button" data-tab="tambah" class="diag-tab-btn bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition">
              ➕ Tambah Butir
            </button>
            <button type="button" id="diag-btn-close" class="bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-2.5 py-1.5 rounded-lg ml-1 transition" title="Tutup">
              ✕
            </button>
          </div>
        </div>

        <!-- Bar Pengaturan Topik, Jenjang, Paket, Tahap & Identitas -->
        <div class="bg-[#F3ECE1] border-b border-stone-300 px-5 py-3 space-y-2.5">
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div class="sm:col-span-4">
              <label class="block text-[11px] font-bold text-stone-700 mb-1">1. Topik Simulasi</label>
              <select id="diag-select-modul" class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold">
                <optgroup label="Kelompok Fisika">${fisikaOpts}</optgroup>
                <optgroup label="Kelompok Biologi">${biologiOpts}</optgroup>
              </select>
            </div>
            <div class="sm:col-span-3">
              <label class="block text-[11px] font-bold text-stone-700 mb-1">2. Jenjang Pendidikan</label>
              <select id="diag-select-jenjang" class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold">
                <option value="smp">🎒 SMP / MTs (Fase D)</option>
                <option value="smapt">🎓 SMA / MA / Perguruan Tinggi</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-[11px] font-bold text-stone-700 mb-1">3. Paket Soal</label>
              <select id="diag-select-paket" class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold">
                <option value="1">Paket 1</option>
                <option value="2">Paket 2</option>
                <option value="3">Paket 3</option>
              </select>
            </div>
            <div class="sm:col-span-3">
              <label class="block text-[11px] font-bold text-stone-700 mb-1">4. Tahap Pengujian</label>
              <select id="diag-select-phase" class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold">
                <option value="pre">🔍 Pre-Test (Sebelum Simulasi)</option>
                <option value="post">🚀 Post-Test (Sesudah Simulasi)</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center pt-1 border-t border-stone-300/70">
            <div class="sm:col-span-4">
              <input id="diag-in-name" type="text" value="${escapeHtml(saved.studentName)}" placeholder="Nama Peserta Didik / Mahasiswa..." class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs" />
            </div>
            <div class="sm:col-span-3">
              <input id="diag-in-class" type="text" value="${escapeHtml(saved.studentClass)}" placeholder="Kelas / Kelompok / NIM..." class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs" />
            </div>
            <div class="sm:col-span-5 flex items-center justify-end gap-2">
              <span class="text-[11px] font-semibold text-stone-600">Batas Waktu Pengerjaan:</span>
              <span id="diag-timer-display" class="font-mono font-black text-base px-3 py-1 rounded-lg bg-stone-800 text-amber-300">03:00</span>
            </div>
          </div>
        </div>

        <!-- Area Konten Dinamis -->
        <div id="diag-body-container" class="p-4 sm:p-6"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const printRoot = document.createElement("div");
    printRoot.id = "diagnostik-print-root";
    printRoot.className = "hidden";
    document.body.appendChild(printRoot);

    document.getElementById("diag-btn-close").addEventListener("click", closeDiagnostikModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDiagnostikModal();
    });

    modal.querySelectorAll(".diag-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        uiState.activeTab = btn.getAttribute("data-tab");
        updateTabButtons();
        renderBody();
      });
    });

    document.getElementById("diag-select-modul").addEventListener("change", (e) => {
      uiState.selectedIndex = parseInt(e.target.value, 10) || 0;
      resetSessionState();
      renderBody();
    });

    document.getElementById("diag-select-jenjang").addEventListener("change", (e) => {
      uiState.jenjang = e.target.value;
      resetSessionState();
      renderBody();
    });

    document.getElementById("diag-select-paket").addEventListener("change", (e) => {
      uiState.paket = parseInt(e.target.value, 10) || 1;
      resetSessionState();
      renderBody();
    });

    document.getElementById("diag-select-phase").addEventListener("change", (e) => {
      uiState.phase = e.target.value;
      resetSessionState();
      renderBody();
    });

    const saveIdentity = () => {
      const st = loadState();
      st.studentName = document.getElementById("diag-in-name").value.trim();
      st.studentClass = document.getElementById("diag-in-class").value.trim();
      saveState(st);
    };
    document.getElementById("diag-in-name").addEventListener("input", saveIdentity);
    document.getElementById("diag-in-class").addEventListener("input", saveIdentity);
  }

  function updateTabButtons() {
    const modal = document.getElementById("diagnostik-modal");
    if (!modal) return;
    modal.querySelectorAll(".diag-tab-btn").forEach((btn) => {
      const isAct = btn.getAttribute("data-tab") === uiState.activeTab;
      btn.className = isAct
        ? "diag-tab-btn bg-amber-400 text-stone-950 font-bold text-xs px-3 py-1.5 rounded-lg transition"
        : "diag-tab-btn bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition";
    });
  }

  function getActiveModule() {
    const modules = typeof DATA_SIMULASI !== "undefined" ? DATA_SIMULASI : [];
    return (
      modules[uiState.selectedIndex] || {
        judul: "Kinematika Gerak",
        kategori: "Fisika",
        misi: "Amati perubahan posisi dan kecepatan benda.",
        bridgeJudul: "Gerak Organisme",
        links: [{ url: "https://eikos-u.github.io/kinematika/" }]
      }
    );
  }

  function getJenjangLabel(j) {
    return j === "smp" ? "SMP / MTs (Fase D)" : "SMA / MA / Perguruan Tinggi";
  }

  function renderBody() {
    const container = document.getElementById("diag-body-container");
    const timerDisplay = document.getElementById("diag-timer-display");
    if (timerDisplay) {
      timerDisplay.textContent = formatSeconds(uiState.remainingSec);
      if (!uiState.timerStarted && !uiState.submitted) {
        timerDisplay.className = "font-mono font-black text-base px-3 py-1 rounded-lg bg-stone-800 text-amber-300";
      } else if (uiState.remainingSec <= 30 && !uiState.submitted) {
        timerDisplay.className = "font-mono font-black text-base px-3 py-1 rounded-lg bg-rose-600 text-white animate-pulse";
      } else {
        timerDisplay.className = "font-mono font-black text-base px-3 py-1 rounded-lg bg-emerald-800 text-white";
      }
    }
    if (!container) return;

    if (uiState.activeTab === "riwayat") {
      renderHistoryTab(container);
      return;
    }
    if (uiState.activeTab === "tambah") {
      renderAddQuestionTab(container);
      return;
    }

    const mod = getActiveModule();
    const items = getDiagnosticItemsForModule(mod, uiState.jenjang, uiState.paket);
    const simUrl = (mod.links && mod.links[0] && mod.links[0].url) || "#";

    // Gerbang Pewaktu 3 Menit: Soal tidak muncul sebelum tombol "Mulai Pewaktu (03:00)" ditekan!
    if (!uiState.timerStarted && !uiState.submitted) {
      container.innerHTML = `
        <div class="bg-white border-2 border-stone-300 rounded-2xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-4 shadow-sm">
          <div class="inline-flex items-center gap-2 bg-amber-100 text-amber-950 border border-amber-300 px-3 py-1 rounded-full text-xs font-extrabold">
            <span>⏱️</span> <span>PEWAKTU DIAGNOSTIK 3 MENIT (03:00)</span>
          </div>
          <h3 class="text-lg font-extrabold text-stone-950">
            ${escapeHtml(mod.judul)} — Paket ${uiState.paket}
          </h3>
          <p class="text-xs font-semibold text-stone-700">
            Jenjang: <strong>${getJenjangLabel(uiState.jenjang)}</strong> • Tahap: <strong>${uiState.phase === "pre" ? "Pre-Test (Sebelum Simulasi)" : "Post-Test (Sesudah Simulasi)"}</strong> • Jumlah Butir: <strong>${items.length} Soal Two-Tier</strong>
          </p>
          <div class="bg-[#FAF6F0] border border-stone-300 rounded-xl p-3.5 text-left text-xs text-stone-700 space-y-1.5">
            <p><strong>Petunjuk Pengerjaan:</strong></p>
            <ul class="list-disc list-inside space-y-1">
              <li>Pastikan <strong>Nama Peserta</strong> dan <strong>Kelas/NIM</strong> di bagian atas sudah diisi.</li>
              <li>Soal akan muncul segera setelah tombol <strong>Mulai Pewaktu (03:00)</strong> diklik.</li>
              <li>Setiap butir terdiri dari <strong>Tingkat 1 (Konsep)</strong> dan <strong>Tingkat 2 (Alasan Ilmiah)</strong>.</li>
              <li>Apabila waktu 3 menit habis, jawaban yang sudah dipilih akan otomatis tersimpan dan dianalisis.</li>
            </ul>
          </div>
          <div class="pt-1">
            <button type="button" id="diag-btn-start-timer" class="bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-sm px-6 py-3 rounded-xl shadow-md transition">
              ▶️ Mulai Pewaktu (03:00) &amp; Tampilkan Soal
            </button>
          </div>
        </div>
      `;

      document.getElementById("diag-btn-start-timer").addEventListener("click", () => {
        startTimer();
      });
      return;
    }

    let summaryHtml = "";
    if (uiState.submitted) {
      let counts = { PK: 0, MK: 0, MKT: 0, KP: 0, KS: 0 };
      items.forEach((item) => {
        const ans = uiState.answers[item.id] || {};
        if (!ans.t1 || !ans.t2) {
          counts.KS++;
        } else {
          const res = classifyTwoTier(ans.t1 === item.tier1Correct, ans.t2 === item.tier2Correct);
          counts[res.code]++;
        }
      });

      const phaseLabel = uiState.phase === "pre" ? "Pre-Test (Sebelum Simulasi)" : "Post-Test (Sesudah Simulasi)";
      const timeUsedSec = TIMER_DURATION_SEC - uiState.remainingSec;

      summaryHtml = `
        <div class="mb-5 rounded-2xl border-2 border-stone-400 bg-white p-4 shadow-sm space-y-3">
          ${
            uiState.timedOut
              ? `<div class="bg-rose-100 border border-rose-300 text-rose-950 text-xs font-bold px-3 py-2 rounded-xl">⏰ Waktu 3 menit telah habis! Jawaban otomatis terkunci dan dianalisis.</div>`
              : ""
          }
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2.5">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                Hasil Profil Konsepsi • ${phaseLabel} • Paket ${uiState.paket} (${getJenjangLabel(uiState.jenjang)})
              </span>
              <h3 class="text-base font-extrabold text-stone-950">${escapeHtml(mod.judul)}</h3>
              <p class="text-[11px] text-stone-600">Durasi Pengerjaan: <strong>${formatSeconds(timeUsedSec)}</strong> dari 03:00</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" id="diag-btn-download-pdf" class="bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow transition">
                📥 Unduh Laporan (.PDF)
              </button>
              <button type="button" id="diag-btn-print-report" class="bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition">
                🖨️ Cetak A4
              </button>
              ${
                uiState.phase === "pre"
                  ? `<a href="${simUrl}" target="_blank" rel="noopener" class="bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl transition">🚀 Uji di Simulasi</a>`
                  : ""
              }
              <button type="button" id="diag-btn-retry" class="bg-stone-200 hover:bg-stone-300 text-stone-900 text-xs font-bold px-3 py-2 rounded-xl transition">🔄 Ulangi</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div class="rounded-xl border border-emerald-300 bg-emerald-50 p-2.5">
              <div class="text-xl font-black text-emerald-900">${counts.PK}</div>
              <div class="text-[11px] font-bold text-emerald-950">Paham Konsep</div>
              <div class="text-[10px] text-emerald-800">T1 Benar + T2 Benar</div>
            </div>
            <div class="rounded-xl border border-amber-300 bg-amber-50 p-2.5">
              <div class="text-xl font-black text-amber-900">${counts.MKT}</div>
              <div class="text-[11px] font-bold text-amber-950">Miskonsepsi Tersembunyi</div>
              <div class="text-[10px] text-amber-800">T1 Benar + T2 Salah</div>
            </div>
            <div class="rounded-xl border border-sky-300 bg-sky-50 p-2.5">
              <div class="text-xl font-black text-sky-900">${counts.KP}</div>
              <div class="text-[11px] font-bold text-sky-950">Kurang Paham</div>
              <div class="text-[10px] text-sky-800">T1 Salah + T2 Benar</div>
            </div>
            <div class="rounded-xl border border-rose-300 bg-rose-50 p-2.5">
              <div class="text-xl font-black text-rose-900">${counts.MK + counts.KS}</div>
              <div class="text-[11px] font-bold text-rose-950">Miskonsepsi / Kosong</div>
              <div class="text-[10px] text-rose-800">T1 Salah + T2 Salah / Tidak Terjawab</div>
            </div>
          </div>
        </div>
      `;
    }

    const questionsHtml = items
      .map((item, idx) => {
        const ans = uiState.answers[item.id] || {};
        const incompleteAns = !ans.t1 || !ans.t2;
        const t1Right = ans.t1 === item.tier1Correct;
        const t2Right = ans.t2 === item.tier2Correct;
        const profile = uiState.submitted
          ? incompleteAns
            ? {
                label: "Tidak Lengkap / Waktu Habis",
                badgeClass: "bg-stone-200 text-stone-800 border-stone-400"
              }
            : classifyTwoTier(t1Right, t2Right)
          : null;

        const feedbackHtml = uiState.submitted
          ? `
          <div class="mt-3 rounded-xl border border-stone-300 bg-[#FAF6F0] p-3 text-xs space-y-1.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-block font-extrabold px-2.5 py-0.5 rounded-full border ${profile.badgeClass}">
                ${profile.label}
              </span>
              <span class="text-[11px] font-semibold text-stone-600">
                Kunci: Tingkat 1 (${item.tier1Correct}) • Tingkat 2 (${item.tier2Correct})
              </span>
            </div>
            <p class="text-stone-700"><strong>Target Miskonsepsi:</strong> ${escapeHtml(item.miskonsepsiTag)}</p>
            <p class="text-stone-900 leading-relaxed"><strong>Penjelasan Ilmiah:</strong> ${escapeHtml(item.penjelasan)}</p>
          </div>`
          : "";

        return `
        <div class="rounded-2xl border border-stone-300 bg-white p-4 sm:p-5 shadow-sm space-y-3.5">
          <div class="flex items-center justify-between gap-2 border-b border-stone-200 pb-2">
            <span class="text-xs font-extrabold text-stone-900">Butir ${idx + 1} • ${escapeHtml(item.konsep)}</span>
            <span class="text-[11px] font-semibold text-stone-500">${getJenjangLabel(uiState.jenjang)} • Paket ${uiState.paket}</span>
          </div>

          <!-- Tingkat 1 -->
          <div>
            <div class="text-xs font-bold text-stone-900 mb-2">
              <span class="bg-stone-800 text-white text-[10px] px-2 py-0.5 rounded mr-1">TINGKAT 1 (KONSEP)</span>
              ${escapeHtml(item.tier1Prompt)}
            </div>
            <div class="space-y-1.5">
              ${item.tier1Options
                .map((opt) => {
                  const checked = ans.t1 === opt.key ? "checked" : "";
                  const disabled = uiState.submitted ? "disabled" : "";
                  let ringClass = "border-stone-200 hover:bg-stone-50";
                  if (uiState.submitted) {
                    if (opt.key === item.tier1Correct) ringClass = "border-emerald-400 bg-emerald-50/70";
                    else if (ans.t1 === opt.key) ringClass = "border-rose-400 bg-rose-50/70";
                  } else if (checked) {
                    ringClass = "border-amber-500 bg-amber-50/60";
                  }
                  return `
                  <label class="flex items-start gap-2.5 p-2.5 rounded-xl border ${ringClass} cursor-pointer text-xs text-stone-800 transition">
                    <input type="radio" name="t1_${item.id}" value="${opt.key}" ${checked} ${disabled} class="mt-0.5 text-amber-600" />
                    <span><strong>${opt.key}.</strong> ${escapeHtml(opt.text)}</span>
                  </label>`;
                })
                .join("")}
            </div>
          </div>

          <!-- Tingkat 2 -->
          <div class="pt-2 border-t border-dashed border-stone-300">
            <div class="text-xs font-bold text-stone-900 mb-2">
              <span class="bg-amber-700 text-white text-[10px] px-2 py-0.5 rounded mr-1">TINGKAT 2 (ALASAN ILMIAH)</span>
              ${escapeHtml(item.tier2Prompt)}
            </div>
            <div class="space-y-1.5">
              ${item.tier2Options
                .map((opt) => {
                  const checked = ans.t2 === opt.key ? "checked" : "";
                  const disabled = uiState.submitted ? "disabled" : "";
                  let ringClass = "border-stone-200 hover:bg-stone-50";
                  if (uiState.submitted) {
                    if (opt.key === item.tier2Correct) ringClass = "border-emerald-400 bg-emerald-50/70";
                    else if (ans.t2 === opt.key) ringClass = "border-rose-400 bg-rose-50/70";
                  } else if (checked) {
                    ringClass = "border-amber-500 bg-amber-50/60";
                  }
                  return `
                  <label class="flex items-start gap-2.5 p-2.5 rounded-xl border ${ringClass} cursor-pointer text-xs text-stone-800 transition">
                    <input type="radio" name="t2_${item.id}" value="${opt.key}" ${checked} ${disabled} class="mt-0.5 text-amber-600" />
                    <span><strong>${opt.key}.</strong> ${escapeHtml(opt.text)}</span>
                  </label>`;
                })
                .join("")}
            </div>
          </div>

          ${feedbackHtml}
        </div>`;
      })
      .join("");

    const footerActionHtml = !uiState.submitted
      ? `
      <div class="mt-5 flex flex-wrap items-center justify-between gap-3 bg-white border border-stone-300 rounded-2xl p-4">
        <p class="text-xs text-stone-600">Lengkapi pilihan Tingkat 1 dan Tingkat 2 sebelum waktu 3 menit habis.</p>
        <button type="button" id="diag-btn-submit" class="bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow transition">
          ✅ Selesai &amp; Analisis Profil Konsepsi
        </button>
      </div>`
      : "";

    container.innerHTML = `
      ${summaryHtml}
      <div class="space-y-4">${questionsHtml}</div>
      ${footerActionHtml}
    `;

    items.forEach((item) => {
      container.querySelectorAll(`input[name="t1_${item.id}"]`).forEach((el) => {
        el.addEventListener("change", () => {
          uiState.answers[item.id] = uiState.answers[item.id] || {};
          uiState.answers[item.id].t1 = el.value;
          renderBody();
        });
      });
      container.querySelectorAll(`input[name="t2_${item.id}"]`).forEach((el) => {
        el.addEventListener("change", () => {
          uiState.answers[item.id] = uiState.answers[item.id] || {};
          uiState.answers[item.id].t2 = el.value;
          renderBody();
        });
      });
    });

    const submitBtn = document.getElementById("diag-btn-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        const incomplete = items.some((it) => !uiState.answers[it.id] || !uiState.answers[it.id].t1 || !uiState.answers[it.id].t2);
        if (incomplete) {
          alert("Silakan lengkapi pilihan Tingkat 1 dan Tingkat 2 pada semua butir soal terlebih dahulu.");
          return;
        }
        stopTimer();
        uiState.submitted = true;
        recordDiagnosticSession(mod, items, false);
        renderBody();
      });
    }

    const retryBtn = document.getElementById("diag-btn-retry");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        resetSessionState();
        renderBody();
      });
    }

    const downloadPdfBtn = document.getElementById("diag-btn-download-pdf");
    if (downloadPdfBtn) {
      downloadPdfBtn.addEventListener("click", () => {
        const st = loadState();
        if (st.history[0]) exportDiagnosticToPdf(st.history[0]);
      });
    }

    const printReportBtn = document.getElementById("diag-btn-print-report");
    if (printReportBtn) {
      printReportBtn.addEventListener("click", () => {
        const st = loadState();
        if (st.history[0]) printDiagnosticReport(st.history[0]);
      });
    }
  }

  function recordDiagnosticSession(mod, items, wasTimedOut) {
    const st = loadState();
    let counts = { PK: 0, MK: 0, MKT: 0, KP: 0, KS: 0 };
    const details = items.map((item) => {
      const ans = uiState.answers[item.id] || {};
      if (!ans.t1 || !ans.t2) {
        counts.KS++;
        return {
          konsep: item.konsep,
          t1: ans.t1 || "-",
          t2: ans.t2 || "-",
          kunci: `${item.tier1Correct} / ${item.tier2Correct}`,
          status: "KS",
          label: "Tidak Lengkap (Waktu Habis)",
          miskonsepsiTag: item.miskonsepsiTag,
          penjelasan: item.penjelasan
        };
      }
      const res = classifyTwoTier(ans.t1 === item.tier1Correct, ans.t2 === item.tier2Correct);
      counts[res.code]++;
      return {
        konsep: item.konsep,
        t1: ans.t1,
        t2: ans.t2,
        kunci: `${item.tier1Correct} / ${item.tier2Correct}`,
        status: res.code,
        label: res.label,
        miskonsepsiTag: item.miskonsepsiTag,
        penjelasan: item.penjelasan
      };
    });

    st.history.unshift({
      id: "rec-" + Date.now(),
      timestamp: new Date().toLocaleString("id-ID"),
      studentName: st.studentName || "Peserta Anonim",
      studentClass: st.studentClass || "-",
      modul: mod.judul,
      kategori: mod.kategori,
      jenjang: getJenjangLabel(uiState.jenjang),
      paket: uiState.paket,
      phase: uiState.phase,
      durationUsed: formatSeconds(TIMER_DURATION_SEC - uiState.remainingSec),
      timedOut: Boolean(wasTimedOut),
      total: items.length,
      counts,
      details
    });
    if (st.history.length > 100) st.history = st.history.slice(0, 100);
    saveState(st);
  }

  // 7. Tab Rekap & Unduh Laporan PDF / CSV
  function renderHistoryTab(container) {
    const st = loadState();
    const rows = st.history;

    if (rows.length === 0) {
      container.innerHTML = `
        <div class="bg-white border border-stone-300 rounded-2xl p-8 text-center space-y-2">
          <div class="text-3xl">📊</div>
          <h3 class="font-bold text-sm text-stone-900">Belum Ada Rekaman Diagnostik</h3>
          <p class="text-xs text-stone-600">Kerjakan tes diagnostik Pre-Test atau Post-Test pada tab pertama untuk merekam dan mengunduh laporan PDF.</p>
        </div>
      `;
      return;
    }

    const tableRows = rows
      .map(
        (r, idx) => `
      <tr class="border-b border-stone-200 hover:bg-stone-50">
        <td class="px-2.5 py-2 text-[11px] text-stone-600">${escapeHtml(r.timestamp)}</td>
        <td class="px-2.5 py-2 text-xs font-bold text-stone-900">${escapeHtml(r.studentName)} <span class="font-normal text-stone-500">(${escapeHtml(r.studentClass)})</span></td>
        <td class="px-2.5 py-2 text-xs font-semibold text-stone-800">
          ${escapeHtml(r.modul)}
          <div class="text-[10px] text-stone-500">${escapeHtml(r.jenjang || "-")} • Paket ${r.paket || 1} • Durasi ${escapeHtml(r.durationUsed || "-")}</div>
        </td>
        <td class="px-2.5 py-2 text-[11px]">
          <span class="px-2 py-0.5 rounded-full font-bold ${r.phase === "pre" ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-900"}">
            ${r.phase === "pre" ? "Pre-Test" : "Post-Test"}
          </span>
        </td>
        <td class="px-2 py-2 text-xs font-bold text-emerald-800 text-center">${r.counts.PK}</td>
        <td class="px-2 py-2 text-xs font-bold text-amber-800 text-center">${r.counts.MKT}</td>
        <td class="px-2 py-2 text-xs font-bold text-sky-800 text-center">${r.counts.KP}</td>
        <td class="px-2 py-2 text-xs font-bold text-rose-800 text-center">${r.counts.MK + (r.counts.KS || 0)}</td>
        <td class="px-2.5 py-2 text-right whitespace-nowrap">
          <button type="button" data-pdf-idx="${idx}" class="diag-row-pdf bg-rose-700 hover:bg-rose-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg transition">📥 .PDF</button>
          <button type="button" data-print-idx="${idx}" class="diag-row-print bg-stone-200 hover:bg-stone-300 text-stone-900 text-[11px] font-bold px-2 py-1 rounded-lg ml-1 transition">🖨️</button>
        </td>
      </tr>`
      )
      .join("");

    container.innerHTML = `
      <div class="bg-white border border-stone-300 rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-extrabold text-stone-900">Rekapitulasi Profil Konsepsi Peserta (Tersimpan Lokal)</h3>
            <p class="text-xs text-stone-600">PK = Paham Konsep • MKT = Miskonsepsi Tersembunyi • KP = Kurang Paham • MK = Miskonsepsi</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="diag-btn-latest-pdf" class="bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition">📥 Unduh Laporan Terbaru (.PDF)</button>
            <button type="button" id="diag-btn-csv" class="bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition">📊 Unduh Rekap .CSV</button>
            <button type="button" id="diag-btn-clear" class="bg-stone-200 hover:bg-stone-300 text-stone-900 text-xs font-bold px-3 py-1.5 rounded-xl transition">🗑️ Hapus</button>
          </div>
        </div>

        <div class="overflow-x-auto border border-stone-300 rounded-xl">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-stone-800 text-white text-[11px]">
                <th class="px-2.5 py-2">Waktu</th>
                <th class="px-2.5 py-2">Peserta</th>
                <th class="px-2.5 py-2">Topik, Jenjang &amp; Paket</th>
                <th class="px-2.5 py-2">Tahap</th>
                <th class="px-2 py-2 text-center">PK</th>
                <th class="px-2 py-2 text-center">MKT</th>
                <th class="px-2 py-2 text-center">KP</th>
                <th class="px-2 py-2 text-center">MK</th>
                <th class="px-2.5 py-2 text-right">Laporan</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("diag-btn-latest-pdf").addEventListener("click", () => {
      if (rows[0]) exportDiagnosticToPdf(rows[0]);
    });

    container.querySelectorAll(".diag-row-pdf").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-pdf-idx"), 10);
        if (rows[idx]) exportDiagnosticToPdf(rows[idx]);
      });
    });

    container.querySelectorAll(".diag-row-print").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-print-idx"), 10);
        if (rows[idx]) printDiagnosticReport(rows[idx]);
      });
    });

    document.getElementById("diag-btn-csv").addEventListener("click", exportHistoryCsv);
    document.getElementById("diag-btn-clear").addEventListener("click", () => {
      if (confirm("Hapus seluruh riwayat diagnostik di perangkat ini?")) {
        const s = loadState();
        s.history = [];
        saveState(s);
        renderBody();
      }
    });
  }

  // 8. Tab Tambah Butir Soal Two-Tier Kustom oleh Pengajar
  function renderAddQuestionTab(container) {
    const mod = getActiveModule();
    container.innerHTML = `
      <div class="bg-white border border-stone-300 rounded-2xl p-4 sm:p-5 space-y-3">
        <div class="border-b border-stone-200 pb-2">
          <h3 class="text-sm font-extrabold text-stone-900">Tambah Butir Two-Tier Kustom untuk: ${escapeHtml(mod.judul)}</h3>
          <p class="text-xs text-stone-600">Butir soal tersimpan otomatis di browser ini dan muncul pada Paket 1 topik terpilih.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label class="block font-bold text-stone-700 mb-1">Label Konsep / Indikator</label>
            <input id="new-q-konsep" type="text" placeholder="Contoh: Arah Percepatan Sentripetal" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label class="block font-bold text-stone-700 mb-1">Miskonsepsi yang Diuji</label>
            <input id="new-q-miskon" type="text" placeholder="Contoh: Mengira percepatan sentripetal nol saat laju tetap" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5" />
          </div>
        </div>

        <div class="text-xs space-y-2 border-t border-stone-200 pt-2">
          <div class="font-bold text-stone-900">Tingkat 1 — Pertanyaan Konsep &amp; Opsi Jawaban</div>
          <textarea id="new-q-t1" rows="2" placeholder="Tuliskan pertanyaan konsep Tingkat 1..." class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5"></textarea>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input id="new-q-t1a" type="text" placeholder="Opsi A..." class="rounded-lg border border-stone-300 px-2.5 py-1.5" />
            <input id="new-q-t1b" type="text" placeholder="Opsi B..." class="rounded-lg border border-stone-300 px-2.5 py-1.5" />
            <input id="new-q-t1c" type="text" placeholder="Opsi C..." class="rounded-lg border border-stone-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label class="font-bold mr-2">Kunci Tingkat 1:</label>
            <select id="new-q-t1key" class="rounded-lg border border-stone-300 px-2 py-1">
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>
        </div>

        <div class="text-xs space-y-2 border-t border-stone-200 pt-2">
          <div class="font-bold text-stone-900">Tingkat 2 — Alasan Ilmiah</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input id="new-q-t21" type="text" placeholder="Alasan 1..." class="rounded-lg border border-stone-300 px-2.5 py-1.5" />
            <input id="new-q-t22" type="text" placeholder="Alasan 2..." class="rounded-lg border border-stone-300 px-2.5 py-1.5" />
            <input id="new-q-t23" type="text" placeholder="Alasan 3..." class="rounded-lg border border-stone-300 px-2.5 py-1.5" />
          </div>
          <div>
            <label class="font-bold mr-2">Kunci Tingkat 2:</label>
            <select id="new-q-t2key" class="rounded-lg border border-stone-300 px-2 py-1">
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>
        </div>

        <div class="text-xs">
          <label class="block font-bold text-stone-700 mb-1">Penjelasan Ilmiah Umpan Balik</label>
          <textarea id="new-q-exp" rows="2" placeholder="Penjelasan singkat mengapa kunci jawaban benar..." class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5"></textarea>
        </div>

        <div class="flex justify-end pt-2">
          <button type="button" id="new-q-save" class="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs px-4 py-2 rounded-xl shadow transition">
            💾 Simpan Butir Two-Tier
          </button>
        </div>
      </div>
    `;

    document.getElementById("new-q-save").addEventListener("click", () => {
      const konsep = document.getElementById("new-q-konsep").value.trim();
      const miskonsepsiTag = document.getElementById("new-q-miskon").value.trim() || "Miskonsepsi konseptual";
      const tier1Prompt = document.getElementById("new-q-t1").value.trim();
      const t1a = document.getElementById("new-q-t1a").value.trim();
      const t1b = document.getElementById("new-q-t1b").value.trim();
      const t1c = document.getElementById("new-q-t1c").value.trim();
      const tier1Correct = document.getElementById("new-q-t1key").value;
      const t21 = document.getElementById("new-q-t21").value.trim();
      const t22 = document.getElementById("new-q-t22").value.trim();
      const t23 = document.getElementById("new-q-t23").value.trim();
      const tier2Correct = document.getElementById("new-q-t2key").value;
      const penjelasan = document.getElementById("new-q-exp").value.trim() || "Sesuai prinsip dasar konsep pada simulasi.";

      if (!konsep || !tier1Prompt || !t1a || !t1b || !t1c || !t21 || !t22 || !t23) {
        alert("Mohon lengkapi semua kolom pertanyaan dan pilihan jawaban Tingkat 1 serta Tingkat 2.");
        return;
      }

      const st = loadState();
      st.customQuestions[mod.judul] = st.customQuestions[mod.judul] || [];
      st.customQuestions[mod.judul].push({
        id: "custom-" + Date.now(),
        konsep,
        tier1Prompt,
        tier1Options: [
          { key: "A", text: t1a },
          { key: "B", text: t1b },
          { key: "C", text: t1c }
        ],
        tier1Correct,
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan jawabanmu pada tingkat pertama adalah...",
        tier2Options: [
          { key: "1", text: t21 },
          { key: "2", text: t22 },
          { key: "3", text: t23 }
        ],
        tier2Correct,
        miskonsepsiTag,
        penjelasan
      });
      saveState(st);
      uiState.activeTab = "tes";
      uiState.paket = 1;
      document.getElementById("diag-select-paket").value = "1";
      resetSessionState();
      updateTabButtons();
      renderBody();
    });
  }

  // 9. Ekspor Laporan Diagnostik Langsung ke File .PDF (jsPDF dengan fallback Cetak PDF A4)
  async function loadJsPdfLib() {
    if (window.jspdf && window.jspdf.jsPDF) return window.jspdf.jsPDF;
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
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
      .replace(/₂/g, "2")
      .replace(/₃/g, "3")
      .replace(/₆/g, "6")
      .replace(/₁₂/g, "12")
      .replace(/⁺/g, "+")
      .replace(/⁻/g, "-")
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/¹⁸/g, "18")
      .replace(/—|–/g, "-")
      .replace(/•/g, "|")
      .replace(/↔/g, "<->")
      .replace(/≈/g, "~=")
      .replace(/≠/g, "!=")
      .replace(/×/g, "x")
      .replace(/−/g, "-")
      .replace(/Δ/g, "Delta ")
      .replace(/Σ/g, "Sigma ")
      .replace(/θ/g, "theta")
      .replace(/ρ/g, "rho")
      .replace(/μ/g, "mu")
      .replace(/η/g, "eta")
      .replace(/√/g, "akar ")
      .replace(/∫/g, "integral ")
      .replace(/[^\x20-\x7E]/g, " ");
  }

  async function exportDiagnosticToPdf(record) {
    try {
      const JsPDF = await loadJsPdfLib();
      const doc = new JsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW = doc.internal.pageSize.getWidth();
      const margin = 15;
      const contentW = pageW - margin * 2;
      let y = 16;

      // Header Banner
      doc.setFillColor(41, 37, 36);
      doc.rect(margin, y - 5, contentW, 18, "F");
      doc.setTextColor(251, 191, 36);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("PORTASIMUSA - LAPORAN DIAGNOSTIK KONSEPSI (TWO-TIER CONCEPT CHECK)", margin + 4, y + 1);
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.text(sanitizePdfText(record.modul).toUpperCase(), margin + 4, y + 8);
      y += 18;

      // Kotak Identitas
      doc.setFillColor(250, 246, 240);
      doc.setDrawColor(168, 162, 158);
      doc.rect(margin, y, contentW, 24, "FD");
      doc.setTextColor(28, 25, 23);
      doc.setFontSize(9.5);
      doc.setFont("helvetica", "bold");
      doc.text("Nama Peserta:", margin + 3, y + 6);
      doc.setFont("helvetica", "normal");
      doc.text(sanitizePdfText(record.studentName), margin + 32, y + 6);

      doc.setFont("helvetica", "bold");
      doc.text("Kelas / NIM:", margin + 100, y + 6);
      doc.setFont("helvetica", "normal");
      doc.text(sanitizePdfText(record.studentClass), margin + 125, y + 6);

      doc.setFont("helvetica", "bold");
      doc.text("Jenjang & Paket:", margin + 3, y + 12.5);
      doc.setFont("helvetica", "normal");
      doc.text(sanitizePdfText(`${record.jenjang || "-"} | Paket ${record.paket || 1}`), margin + 32, y + 12.5);

      doc.setFont("helvetica", "bold");
      doc.text("Tahap Tes:", margin + 100, y + 12.5);
      doc.setFont("helvetica", "normal");
      doc.text(record.phase === "pre" ? "Pre-Test (Sebelum Simulasi)" : "Post-Test (Sesudah Simulasi)", margin + 125, y + 12.5);

      doc.setFont("helvetica", "bold");
      doc.text("Waktu & Durasi:", margin + 3, y + 19);
      doc.setFont("helvetica", "normal");
      doc.text(sanitizePdfText(`${record.timestamp} (Durasi: ${record.durationUsed || "-"} / 03:00)`), margin + 32, y + 19);
      y += 29;

      // Ringkasan 4 Kategori Konsepsi
      const boxW = (contentW - 9) / 4;
      const summaryCards = [
        { title: "Paham Konsep (PK)", val: record.counts.PK, fill: [236, 253, 245], stroke: [110, 231, 183], text: [6, 95, 70] },
        { title: "Miskon. Tersembunyi", val: record.counts.MKT, fill: [255, 251, 235], stroke: [252, 211, 77], text: [146, 64, 14] },
        { title: "Kurang Paham (KP)", val: record.counts.KP, fill: [240, 249, 255], stroke: [125, 211, 252], text: [7, 89, 133] },
        { title: "Miskonsepsi / Kosong", val: record.counts.MK + (record.counts.KS || 0), fill: [255, 241, 242], stroke: [253, 164, 175], text: [159, 18, 57] }
      ];

      summaryCards.forEach((c, i) => {
        const bx = margin + i * (boxW + 3);
        doc.setFillColor(...c.fill);
        doc.setDrawColor(...c.stroke);
        doc.rect(bx, y, boxW, 16, "FD");
        doc.setTextColor(...c.text);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text(String(c.val), bx + boxW / 2, y + 7.5, { align: "center" });
        doc.setFontSize(7.5);
        doc.text(c.title, bx + boxW / 2, y + 13, { align: "center" });
      });
      y += 22;

      // Rincian Per Butir
      doc.setTextColor(28, 25, 23);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.text("RINCIAN ANALISIS PROFIL KONSEPSI PER BUTIR", margin, y);
      y += 5;

      record.details.forEach((d, idx) => {
        const konsepLines = doc.splitTextToSize(`Butir ${idx + 1}: ${sanitizePdfText(d.konsep)}`, contentW - 6);
        const miskonLines = doc.splitTextToSize(`Target Miskonsepsi: ${sanitizePdfText(d.miskonsepsiTag || "-")}`, contentW - 6);
        const expLines = doc.splitTextToSize(`Penjelasan Ilmiah: ${sanitizePdfText(d.penjelasan || "-")}`, contentW - 6);
        const blockH = 12 + (konsepLines.length + miskonLines.length + expLines.length) * 4.2;

        if (y + blockH > 280) {
          doc.addPage();
          y = 18;
        }

        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(214, 211, 209);
        doc.rect(margin, y, contentW, blockH, "FD");

        let cy = y + 5;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.5);
        doc.setTextColor(28, 25, 23);
        doc.text(konsepLines, margin + 3, cy);
        cy += konsepLines.length * 4.2;

        doc.setFontSize(8.5);
        doc.setTextColor(87, 83, 78);
        doc.text(
          sanitizePdfText(`Jawaban Peserta (T1 / T2): ${d.t1} / ${d.t2}   |   Kunci: ${d.kunci || "-"}   |   Status: ${d.label}`),
          margin + 3,
          cy
        );
        cy += 4.8;

        doc.setFont("helvetica", "normal");
        doc.setTextColor(120, 53, 15);
        doc.text(miskonLines, margin + 3, cy);
        cy += miskonLines.length * 4.2;

        doc.setTextColor(28, 25, 23);
        doc.text(expLines, margin + 3, cy);

        y += blockH + 4;
      });

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(120, 113, 108);
      doc.text("Dihasilkan otomatis oleh PortaSimuSa — Add-on Diagnostik Miskonsepsi Two-Tier", margin, 290);

      const safeName = sanitizePdfText(record.modul).replace(/[^a-zA-Z0-9]+/g, "_");
      const safeStudent = sanitizePdfText(record.studentName).replace(/[^a-zA-Z0-9]+/g, "_");
      doc.save(`Diagnostik_${safeName}_${safeStudent}.pdf`);
    } catch (err) {
      printDiagnosticReport(record);
    }
  }

  function exportHistoryCsv() {
    const st = loadState();
    const header = ["Waktu", "Nama", "Kelas_NIM", "Topik", "Jenjang", "Paket", "Tahap", "Durasi", "Paham_Konsep", "Miskonsepsi_Tersembunyi", "Kurang_Paham", "Miskonsepsi"];
    const lines = [header.join(",")];
    st.history.forEach((r) => {
      const row = [
        `"${r.timestamp}"`,
        `"${r.studentName.replace(/"/g, '""')}"`,
        `"${r.studentClass.replace(/"/g, '""')}"`,
        `"${r.modul.replace(/"/g, '""')}"`,
        `"${(r.jenjang || "-").replace(/"/g, '""')}"`,
        r.paket || 1,
        r.phase === "pre" ? "Pre-Test" : "Post-Test",
        `"${r.durationUsed || "-"}"`,
        r.counts.PK,
        r.counts.MKT,
        r.counts.KP,
        r.counts.MK + (r.counts.KS || 0)
      ];
      lines.push(row.join(","));
    });
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Rekap_Diagnostik_TwoTier_PortaSimuSa.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function printDiagnosticReport(record) {
    if (!record) return;
    const printRoot = document.getElementById("diagnostik-print-root");
    printRoot.innerHTML = `
      <h2 style="margin:0 0 4px 0;font-size:18px;">LAPORAN DIAGNOSTIK KONSEPSI (TWO-TIER CONCEPT CHECK)</h2>
      <p style="margin:0 0 12px 0;font-size:12px;color:#57534e;">PortaSimuSa • Waktu: ${escapeHtml(record.timestamp)} • Durasi: ${escapeHtml(record.durationUsed || "-")} / 03:00</p>
      <p style="font-size:13px;">
        <strong>Nama:</strong> ${escapeHtml(record.studentName)} &nbsp;|&nbsp;
        <strong>Kelas/NIM:</strong> ${escapeHtml(record.studentClass)} &nbsp;|&nbsp;
        <strong>Jenjang:</strong> ${escapeHtml(record.jenjang || "-")} &nbsp;|&nbsp;
        <strong>Paket:</strong> ${record.paket || 1}<br/>
        <strong>Topik:</strong> ${escapeHtml(record.modul)} (${record.phase === "pre" ? "Pre-Test" : "Post-Test"})
      </p>
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:10px;">
        <thead>
          <tr style="background:#292524;color:#fff;">
            <th style="border:1px solid #a8a29e;padding:6px;text-align:left;">Konsep</th>
            <th style="border:1px solid #a8a29e;padding:6px;text-align:center;">Jawaban (T1 / T2)</th>
            <th style="border:1px solid #a8a29e;padding:6px;text-align:left;">Kategori Profil Konsepsi &amp; Penjelasan</th>
          </tr>
        </thead>
        <tbody>
          ${record.details
            .map(
              (d) => `
            <tr>
              <td style="border:1px solid #a8a29e;padding:6px;vertical-align:top;"><strong>${escapeHtml(d.konsep)}</strong></td>
              <td style="border:1px solid #a8a29e;padding:6px;text-align:center;vertical-align:top;">${escapeHtml(d.t1)} / ${escapeHtml(d.t2)}</td>
              <td style="border:1px solid #a8a29e;padding:6px;vertical-align:top;">
                <strong>${escapeHtml(d.label)}</strong><br/>
                <span style="color:#44403c;">${escapeHtml(d.penjelasan || "")}</span>
              </td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
    window.print();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function openDiagnostikModal(moduleIndex) {
    ensureModal();
    if (typeof moduleIndex === "number" && !isNaN(moduleIndex)) {
      uiState.selectedIndex = moduleIndex;
      document.getElementById("diag-select-modul").value = String(moduleIndex);
    }
    resetSessionState();
    updateTabButtons();
    document.getElementById("diagnostik-modal").classList.remove("hidden");
    renderBody();
  }

  function closeDiagnostikModal() {
    stopTimer();
    const modal = document.getElementById("diagnostik-modal");
    if (modal) modal.classList.add("hidden");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectStyles();
      injectToolbarButton();
    });
  } else {
    injectStyles();
    injectToolbarButton();
  }
})();
