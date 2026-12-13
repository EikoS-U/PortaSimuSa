/**
 * PortaSimuSa — Add-on Generator Lembar Kerja (LKPD / LKM) Mandiri (v7 — Profiling 38 Modul + Masalah Autentik & Konteks Rekayasa)
 * Mengimplementasikan 4 Identitas Pedagogis secara penuh pada struktur A–E:
 * 1. Inkuiri Terbimbing (Menyelidiki / Investigate)
 * 2. POE: Predict – Observe – Explain (Memprediksi dan Menjelaskan)
 * 3. Konflik Kognitif (Mengevaluasi dan Merekonstruksi + Two-Tier Terbuka)
 * 4. STEM (Merancang dan Mengoptimalkan berbasis Engineering Design Process)
 *
 * Cara pasang tanpa mengubah kode/tampilan lama:
 * Cukup tambahkan <script src="portasimusa-lkpd-addon-profiling-38-modul-v7.js?v=7"></script> tepat sebelum </body> di index.html Anda.
 */
(function () {
  "use strict";

  // Helper aman untuk mengekstrak nama & tahun tokoh (mencegah [object Object])
  function formatTokoh(tokoh, includeYear = true) {
    if (!tokoh) return "para ilmuwan sains";
    if (typeof tokoh === "string") return tokoh;
    if (typeof tokoh === "object") {
      const nama = tokoh.nama || tokoh.name || "";
      const tahun = tokoh.tahun || tokoh.year || "";
      if (nama && tahun && includeYear) return `${nama} (${tahun})`;
      if (nama) return nama;
    }
    return "para ilmuwan sains";
  }

  // Helper notifikasi ringan pengganti alert()
  function notifyUser(message, isError = false) {
    if (typeof window.showToast === "function") {
      window.showToast(message);
      return;
    }
    let toast = document.getElementById("lkpd-addon-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "lkpd-addon-toast";
      toast.style.cssText =
        "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:10050;padding:10px 18px;border-radius:12px;font-size:13px;font-weight:600;box-shadow:0 10px 25px rgba(0,0,0,0.25);transition:opacity 0.25s ease;";
      document.body.appendChild(toast);
    }
    toast.style.backgroundColor = isError ? "#991b1b" : "#1e1b4b";
    toast.style.color = "#ffffff";
    toast.textContent = message;
    toast.style.opacity = "1";
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = "0";
    }, 3500);
  }

  // Helper untuk memisahkan teks multiline menjadi daftar item bersih
  function parseLines(text) {
    if (!text) return [];
    return text
      .split(/\r?\n/)
      .map((line) => line.replace(/^\d+[\.\)]\s*/, "").trim())
      .filter((line) => line.length > 0);
  }

  // Helper istilah subjek & pengajar sesuai jenjang (SMP/SMA -> Murid/Guru, PT -> Mahasiswa/Dosen)
  function getTerm(jenjang) {
    if (jenjang === "pt") {
      return {
        subjek: "mahasiswa",
        SubjekCap: "Mahasiswa",
        pengajar: "dosen",
        PengajarCap: "Dosen",
        doc: "LEMBAR KERJA MAHASISWA (LKM)",
        idField: "NIM / Kelompok",
        pesertaLabel: "Nama Mahasiswa",
        pengampuLabel: "Dosen Pengampu"
      };
    }
    return {
      subjek: "murid",
      SubjekCap: "Murid",
      pengajar: "guru",
      PengajarCap: "Guru",
      doc: "LEMBAR KERJA MURID (LKM)",
      idField: "Kelas / Kelompok",
      pesertaLabel: "Nama Murid",
      pengampuLabel: "Guru Pengampu"
    };
  }

  // =========================================================================
  // 1. PROFIL SPESIFIK MENDALAM UNTUK MODUL-MODUL UTAMA (4 PENDEKATAN × 3 JENJANG)
  // =========================================================================
  const SPECIFIC_PROFILES = {
    "Fotosintesis & Reproduksi Tumbuhan": {
      smp: {
        varBebas: "Warna / panjang gelombang cahaya (ungu-biru, hijau, merah)",
        varTerikat: "Tingkat penyerapan klorofil & jumlah gelembung oksigen (O₂)",
        varKontrol: "Jenis tumbuhan air, suhu air, dan jarak lampu ke tumbuhan",
        tujuan: {
          inkuiri: [
            "Menyelidiki pengaruh perbedaan warna cahaya terhadap penyerapan klorofil dan jumlah gelembung O₂ melalui pengumpulan data simulasi.",
            "Menguji hipotesis mengenai warna cahaya paling efektif dalam fotosintesis serta mengidentifikasi peran bagian bunga pada pembuahan."
          ],
          poe: [
            "Memprediksi warna cahaya yang menghasilkan gelembung oksigen (O₂) terbanyak beserta alasannya sebelum menjalankan simulasi.",
            "Mengamati hasil eksperimen virtual dan menjelaskan kesesuaian atau perbedaan antara prediksi awal dengan data penyerapan klorofil."
          ],
          miskonsepsi: [
            "Mengungkap konsepsi awal tentang sumber makanan utama tumbuhan dan peran cahaya hijau pada daun.",
            "Mengevaluasi konsepsi awal berdasarkan bukti simulasi dan merekonstruksi pemahaman ilmiah mengenai fotosintesis."
          ],
          stem: [
            "Menganalisis masalah pertumbuhan tanaman dalam ruangan (indoor farming) dan mengeksplorasi pengaturan spektrum cahaya pada simulasi.",
            "Memilih kombinasi warna cahaya paling hemat energi untuk memaksimalkan produksi oksigen dan fotosintesis tanaman."
          ]
        },
        inkuiri: {
          pertanyaanApa:
            "Apa pengaruh perbedaan warna cahaya (ungu-biru, hijau, dan merah) terhadap tingkat penyerapan klorofil dan jumlah gelembung oksigen (O₂) yang dihasilkan tumbuhan?",
          langkah: [
            "Pindai QR Code di pojok kanan atas untuk membuka simulasi Fotosintesis & Reproduksi Tumbuhan.",
            "[Selaras Tujuan 1] Rancang pengujian untuk 4 variasi warna/kondisi cahaya sambil menjaga kondisi tumbuhan tetap, lalu catat hasilnya pada tabel penyelidikan.",
            "[Selaras Tujuan 2] Amati bagian Reaksi Fotosintesis dan Reproduksi Tumbuhan untuk mencatat input-output proses dan peran bagian bunga."
          ],
          tabelHeader: ["Percobaan", "Variabel Bebas (Warna Cahaya)", "Variabel Terikat (Serapan & Gelembung O₂)", "Variabel Kontrol", "Hasil Pengamatan"],
          tabelRows: [
            ["1", "Cahaya Ungu – Biru (± 440 nm)", "", "Tumbuhan & suhu tetap", ""],
            ["2", "Cahaya Hijau (± 540 nm)", "", "Tumbuhan & suhu tetap", ""],
            ["3", "Cahaya Merah (± 660 nm)", "", "Tumbuhan & suhu tetap", ""],
            ["4", "Cahaya Putih / Gabungan", "", "Tumbuhan & suhu tetap", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Berdasarkan pola data tabel penyelidikanmu, bagaimana hubungan antara warna cahaya dengan banyaknya gelembung O₂ yang terbentuk?",
            "[Terkait Tujuan 2] Apakah data simulasi mendukung atau menolak hipotesis awalmu pada Bagian A? Jelaskan bukti empiris dan mekanisme fotosintesisnya!"
          ],
          transfer:
            "Jika variabel kontrol diubah dengan menempatkan tumbuhan pada cahaya merah optimal tetapi kadar CO₂ di dalam air dibuat sangat rendah (hampir nol), bagaimana perubahan jumlah gelembung O₂ yang terjadi? Jelaskan batas keberlakuan kesimpulanmu!"
        },
        poe: {
          situasiAwal:
            "Sebuah tumbuhan air disinari secara bergantian dengan cahaya ungu-biru (± 440 nm), cahaya hijau (± 540 nm), dan cahaya merah (± 660 nm) pada intensitas yang sama.",
          pertanyaanPrediksi:
            "Warna cahaya manakah yang akan menghasilkan gelembung oksigen (O₂) paling banyak dan paling sedikit? Jelaskan alasan ilmiahmu sebelum menjalankan simulasi!",
          langkah: [
            "Pastikan kamu sudah menuliskan prediksi dan memilih tingkat keyakinan pada Bagian A SEBELUM menjalankan simulasi.",
            "[Selaras Tujuan 1] Jalankan simulasi untuk ketiga kondisi warna cahaya dan catat hasil pengamatanmu berdampingan dengan prediksi awal.",
            "[Selaras Tujuan 2] Periksa apakah hasil pengamatan pada grafik spektrum serapan klorofil sesuai atau berbeda dengan prediksimu."
          ],
          tabelHeader: ["Kondisi Eksperimen", "Prediksi Awal (Bagian A)", "Hasil Pengamatan Simulasi", "Kesesuaian & Bukti Data"],
          tabelRows: [
            ["Cahaya Ungu – Biru (± 440 nm)", "", "", ""],
            ["Cahaya Hijau (± 540 nm)", "", "", ""],
            ["Cahaya Merah (± 660 nm)", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bandingkan prediksi awalmu pada Bagian A dengan hasil pengamatan di Bagian B: pada warna cahaya mana prediksimu sesuai atau berbeda?",
            "[Terkait Tujuan 2] Berdasarkan bukti penyerapan klorofil pada simulasi, jelaskan mengapa perbedaan jumlah gelembung O₂ tersebut terjadi!"
          ],
          miniPoe:
            "Fenomena Baru (Mini-POE): Jika sehelai daun yang biasanya hijau ditutup kertas hitam rapat selama 3 hari lalu diuji fotosintesisnya, bagaimana prediksimu terhadap produksi glukosa dan O₂? Apakah penjelasanmu pada Bagian C tetap konsisten berlaku di sini?"
        },
        konflik: {
          fenomena:
            "Banyak orang beranggapan bahwa daun berwarna hijau karena klorofil menyerap cahaya hijau paling banyak, serta tumbuhan memperoleh makanan utamanya dari tanah melalui akar.",
          pertanyaanDiagnostik:
            "Menurutmu, dari manakah bahan utama pembentuk makanan (glukosa) tumbuhan berasal, dan mengapa daun tampak berwarna hijau? Tuliskan klaim awalmu serta perkiraanmu jika tumbuhan hanya diberi cahaya hijau!",
          langkah: [
            "Tuliskan konsepsi awalmu secara jujur pada Bagian A terlebih dahulu.",
            "[Selaras Tujuan 1] Uji kondisi cahaya hijau, cahaya merah/biru, serta input H₂O dan CO₂ pada simulasi, lalu bandingkan dengan konsepsi awalmu.",
            "[Selaras Tujuan 2] Tandai secara spesifik bagian konsepsi awalmu yang sesuai maupun yang bertentangan dengan bukti simulasi."
          ],
          tabelHeader: ["Kondisi Simulasi", "Konsepsi Awal (Bagian A)", "Hasil & Bukti Simulasi", "Letak Kesesuaian / Ketidaksesuaian"],
          tabelRows: [
            ["Tumbuhan disinari cahaya hijau (± 540 nm)", "", "", ""],
            ["Tumbuhan disinari cahaya merah/biru", "", "", ""],
            ["Input bahan baku reaksi fotosintesis (H₂O & CO₂)", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bagian manakah dari konsepsi awalmu pada Bagian A yang tidak mampu menjelaskan bukti simulasi pada tabel Bagian B? Mengapa demikian?",
            "[Terkait Tujuan 2] Rumuskan konsepsi baru yang lebih tepat mengenai sumber makanan tumbuhan dan peran warna cahaya dalam fotosintesis!"
          ],
          twoTierSkenario:
            "Situasi Baru: Dua tanaman identik ditanam dalam pot tertutup transparan. Tanaman P disinari lampu LED hijau penuh, sedangkan Tanaman Q disinari lampu LED campuran merah-biru dengan suplai air dan CO₂ cukup."
        },
        stem: {
          masalahAutentik:
            "Sebuah kebun sayur vertikal dalam ruangan (indoor vertical farm) mengalami tagihan listrik tinggi karena memakai lampu putih penuh 24 jam, sementara pertumbuhan daun selada masih lambat.",
          sains: "Spektrum absorpsi klorofil (puncak biru 440 nm & merah 660 nm) dan reaksi fotosintesis.",
          teknologi: "Simulasi Spektrum Fotosintesis & lampu LED pertanian terkendali.",
          rekayasa: "Memilih kombinasi panjang gelombang LED untuk memaksimalkan laju O₂ dengan daya minimal.",
          matematika: "Membandingkan rasio jumlah gelembung O₂ terhadap konsumsi energi relatif tiap warna.",
          kriteriaBatasan:
            "Kriteria: Laju pembentukan gelembung O₂ tinggi (>80% kondisi optimal). Batasan: Tidak menggunakan spektrum cahaya yang tidak diserap klorofil agar hemat daya.",
          langkah: [
            "Identifikasi kebutuhan kebun vertikal dan kriteria desain pada Bagian A.",
            "[Selaras Tujuan 1] Uji 4 alternatif pengaturan cahaya pada simulasi sebagai purwarupa virtual dan catat kinerja gelembung O₂ pada tabel.",
            "[Selaras Tujuan 2] Evaluasi alternatif mana yang paling memenuhi kriteria efisiensi cahaya tanpa membuang energi pada spektrum hijau."
          ],
          tabelHeader: ["Alternatif Rancangan", "Parameter Diubah (Spektrum)", "Parameter Dipertahankan", "Kinerja Simulasi (Gelembung O₂)", "Pemenuhan Kriteria & Batasan"],
          tabelRows: [
            ["Alternatif 1", "Hanya cahaya hijau (540 nm)", "Intensitas & tumbuhan", "", ""],
            ["Alternatif 2", "Hanya cahaya merah (660 nm)", "Intensitas & tumbuhan", "", ""],
            ["Alternatif 3", "Hanya cahaya biru (440 nm)", "Intensitas & tumbuhan", "", ""],
            ["Alternatif 4", "Kombinasi Merah + Biru", "Intensitas & tumbuhan", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Alternatif rancangan manakah yang menghasilkan kinerja terbaik sekaligus paling efisien energi? Jelaskan trade-off jika hanya memakai satu warna cahaya!",
            "[Terkait Tujuan 2] Tetapkan keputusan rancangan lampu LED terbaik untuk kebun vertikal tersebut berdasarkan bukti tabel dan prinsip fotosintesis!"
          ],
          improvePrompt:
            "Evaluasi kelemahan jika tanaman hanya diberi cahaya merah-biru tanpa pengaturan kadar CO₂ ruangan, lalu usulkan satu perbaikan sistem (Improve)!"
        },
        lintasIlmu:
          "Cahaya matahari terdiri atas berbagai panjang gelombang gelombang elektromagnetik. Jelaskan mengapa daun tampak berwarna hijau saat terkena cahaya putih berdasarkan pemantulan dan penyerapan cahaya!"
      },
      sma: {
        varBebas: "Panjang gelombang cahaya (nm), intensitas cahaya, dan konsentrasi CO₂",
        varTerikat: "Laju Reaksi Terang (ATP, NADPH, O₂) dan laju Siklus Calvin (glukosa)",
        varKontrol: "Suhu lingkungan kloroplas dan jenis pigmen fotosintetik",
        tujuan: {
          inkuiri: [
            "Menyelidiki pengaruh variasi panjang gelombang cahaya dan konsentrasi CO₂ terhadap efektivitas Reaksi Terang dan Siklus Calvin melalui simulasi.",
            "Menguji hipotesis keterkaitan antara produk Reaksi Terang (ATP & NADPH) dengan fiksasi karbon pada Siklus Calvin serta pembuahan ganda."
          ],
          poe: [
            "Memprediksi dampak penurunan konsentrasi CO₂ dan perubahan spektrum cahaya terhadap Reaksi Terang dan Siklus Calvin sebelum simulasi.",
            "Mengamati hasil simulasi dan menjelaskan kesesuaian atau perbedaan antara prediksi awal dengan data keterkaitan tilakoid dan stroma."
          ],
          miskonsepsi: [
            "Mengungkap konsepsi awal tentang sumber gas O₂ pada fotosintesis dan waktu terjadinya respirasi seluler pada tumbuhan.",
            "Mengevaluasi konsepsi awal terhadap bukti simulasi dan merekonstruksi pemahaman tentang fotolisis air serta kopling Reaksi Terang–Siklus Calvin."
          ],
          stem: [
            "Menganalisis masalah optimasi produktivitas fotobioreaktor mikroalga penghasil O₂ dan biomassa menggunakan prinsip fotosintesis.",
            "Mengevaluasi kombinasi parameter panjang gelombang, intensitas cahaya, dan suplai CO₂ untuk merancang sistem fotobioreaktor optimal."
          ]
        },
        inkuiri: {
          pertanyaanApa:
            "Apa pengaruh variasi panjang gelombang cahaya, intensitas cahaya, dan konsentrasi CO₂ terhadap laju Reaksi Terang dan Siklus Calvin pada kloroplas?",
          langkah: [
            "Buka simulasi Fotosintesis & Reproduksi Tumbuhan melalui QR Code.",
            "[Selaras Tujuan 1] Lakukan penyelidikan sistematis dengan memvariasikan panjang gelombang cahaya dan konsentrasi CO₂ pada 4 percobaan di tabel.",
            "[Selaras Tujuan 2] Amati bagian Reaksi Terang, Siklus Calvin, dan Pembuahan Ganda untuk melengkapi data input-output serta menguji hipotesismu."
          ],
          tabelHeader: ["Percobaan", "Variabel Bebas (Cahaya & CO₂)", "Variabel Terikat (Output Terang & Calvin)", "Variabel Kontrol", "Hasil Pengamatan"],
          tabelRows: [
            ["1", "λ = 440/660 nm, CO₂ Optimal", "", "Suhu & klorofil tetap", ""],
            ["2", "λ = 540 nm (Hijau), CO₂ Optimal", "", "Suhu & klorofil tetap", ""],
            ["3", "λ = 660 nm, CO₂ Sangat Rendah", "", "Suhu & klorofil tetap", ""],
            ["4", "Cahaya Gelap (0 lx), CO₂ Optimal", "", "Suhu & klorofil tetap", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bagaimana pola hubungan antara ketersediaan ATP/NADPH dari Reaksi Terang dengan keberlangsungan Siklus Calvin berdasarkan data tabel?",
            "[Terkait Tujuan 2] Apakah data penyelidikan mendukung hipotesis awalmu? Jelaskan bukti empiris dan mekanisme fotolisis H₂O serta pembuahan ganda!"
          ],
          transfer:
            "Jika variabel kontrol suhu dinaikkan secara ekstrem hingga merusak struktur enzim RuBisCO meskipun cahaya dan CO₂ optimal, apa yang terjadi pada Siklus Calvin? Jelaskan batas keberlakuan kesimpulanmu!"
        },
        poe: {
          situasiAwal:
            "Kloroplas diberi cahaya merah (660 nm) dengan intensitas tinggi, namun suplai gas CO₂ di dalam stroma diturunkan hingga mendekati nol.",
          pertanyaanPrediksi:
            "Apa yang akan terjadi pada laju pelepasan O₂ di membran tilakoid dan pembentukan glukosa di stroma ketika CO₂ dihentikan meskipun cahaya tetap menyala? Jelaskan alasanmu!",
          langkah: [
            "Tuliskan prediksimu dan pilih tingkat keyakinan pada Bagian A SEBELUM membuka simulasi.",
            "[Selaras Tujuan 1] Uji 3 skenario variasi cahaya dan CO₂ pada simulasi, lalu catat hasil pengamatan nyata pada tabel perbandingan.",
            "[Selaras Tujuan 2] Identifikasi kesesuaian maupun perbedaan antara prediksimu dengan mekanisme Reaksi Terang, Siklus Calvin, dan Pembuahan Ganda."
          ],
          tabelHeader: ["Kondisi Eksperimen", "Prediksi Awal (Bagian A)", "Hasil Pengamatan Simulasi", "Kesesuaian & Bukti Data"],
          tabelRows: [
            ["Cahaya Merah (660 nm) + CO₂ Tinggi", "", "", ""],
            ["Cahaya Merah (660 nm) + CO₂ Rendah", "", "", ""],
            ["Cahaya Hijau (540 nm) + CO₂ Tinggi", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bandingkan prediksi awalmu dengan hasil simulasi pada kondisi CO₂ rendah: bagian mana yang sesuai dan bagian mana yang berbeda?",
            "[Terkait Tujuan 2] Jelaskan secara biokimia mengapa terhentinya Siklus Calvin pada akhirnya juga menghambat laju Reaksi Terang (keterbatasan NADP⁺ dan ADP)!"
          ],
          miniPoe:
            "Fenomena Baru (Mini-POE): Jika tumbuhan diberi air bertanda isotop oksigen berat (H₂¹⁸O) dan CO₂ biasa, gas O₂ jenis apakah yang terdeteksi keluar dari stomata? Prediksikan dan uji konsistensi penjelasanmu!"
        },
        konflik: {
          fenomena:
            "Sebagian besar murid meyakini bahwa gas oksigen (O₂) yang dilepaskan tumbuhan berasal dari pemecahan molekul CO₂, serta tumbuhan hanya berfotosintesis di siang hari dan baru bernapas (respirasi) di malam hari.",
          pertanyaanDiagnostik:
            "Dari molekul manakah (H₂O atau CO₂) atom oksigen pada gas O₂ berasal, dan kapan respirasi seluler terjadi pada tumbuhan? Tuliskan klaim awal dan alasanmu!",
          langkah: [
            "Ungkapkan konsepsi awalmu pada Bagian A sebelum melihat simulasi.",
            "[Selaras Tujuan 1] Jalankan simulasi Reaksi Terang (fotolisis air) dan Siklus Calvin (fiksasi CO₂) untuk menguji klaim awalmu.",
            "[Selaras Tujuan 2] Catat letak ketidaksesuaian antara konsepsi awal dengan alur atom O pada membran tilakoid dan stroma."
          ],
          tabelHeader: ["Kondisi Simulasi", "Konsepsi Awal (Bagian A)", "Hasil & Bukti Simulasi", "Letak Kesesuaian / Ketidaksesuaian"],
          tabelRows: [
            ["Pemecahan molekul H₂O pada Reaksi Terang", "", "", ""],
            ["Pengikatan CO₂ oleh RuBisCO pada Siklus Calvin", "", "", ""],
            ["Ketiadaan cahaya pada Reaksi Terang vs Siklus Calvin", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Mengapa anggapan bahwa O₂ berasal dari CO₂ bertentangan dengan bukti mekanisme Reaksi Terang dan Siklus Calvin pada simulasi?",
            "[Terkait Tujuan 2] Bangun penjelasan baru yang akurat mengenai asal-usul O₂, peran ATP/NADPH, serta hasil pembuahan ganda (zigot 2n dan endosperma 3n)!"
          ],
          twoTierSkenario:
            "Situasi Baru: Seorang peneliti memberi tumbuhan gas C¹⁸O₂ (oksigen berlabel) dan H₂¹⁶O (oksigen normal), lalu menyinarinya dengan cahaya merah 660 nm."
        },
        stem: {
          masalahAutentik:
            "Sebuah stasiun riset tertutup merancang fotobioreaktor mikroalga Chlorella untuk mendaur ulang CO₂ napas awak sekaligus memproduksi O₂ secara berkelanjutan dengan daya lampu terbatas.",
          sains: "Fotolisis H₂O, puncak serapan klorofil a/b, serta stoikiometri Siklus Calvin.",
          teknologi: "Simulasi Fotosintesis & kontroler LED spektrum sempit.",
          rekayasa: "Mengoptimalkan laju evolusi O₂ per watt daya listrik pada fotobioreaktor.",
          matematika: "Menghitung efisiensi konversi foton dan rasio input CO₂ terhadap output O₂.",
          kriteriaBatasan:
            "Kriteria: Evolusi O₂ maksimum dan fiksasi CO₂ stabil. Batasan: Fluks foton tidak boleh memicu fotoinhibisi dan menghindari panjang gelombang yang terbuang.",
          langkah: [
            "Rumuskan masalah desain fotobioreaktor, kriteria keberhasilan, dan batasannya pada Bagian A.",
            "[Selaras Tujuan 1] Uji 4 konfigurasi spektrum dan suplai CO₂ pada simulasi dan catat kinerjanya di tabel.",
            "[Selaras Tujuan 2] Analisis trade-off kinerja tiap alternatif untuk menetapkan rancangan fotobioreaktor terbaik."
          ],
          tabelHeader: ["Alternatif Rancangan", "Parameter Diubah", "Parameter Dipertahankan", "Hasil / Kinerja Simulasi", "Pemenuhan Kriteria & Batasan"],
          tabelRows: [
            ["Alternatif 1", "λ = 540 nm, CO₂ tinggi", "Volume kultur & suhu", "", ""],
            ["Alternatif 2", "λ = 440 nm, CO₂ rendah", "Volume kultur & suhu", "", ""],
            ["Alternatif 3", "λ = 660 nm, CO₂ optimal", "Volume kultur & suhu", "", ""],
            ["Alternatif 4", "λ = 440 + 660 nm, CO₂ optimal", "Volume kultur & suhu", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bandingkan kinerja Alternatif 1–4: mengapa Alternatif 2 tetap terhambat meski memakai cahaya biru berenergi tinggi, dan apa trade-off Alternatif 4?",
            "[Terkait Tujuan 2] Tetapkan keputusan rancangan fotobioreaktor terbaik beserta justifikasi prinsip Reaksi Terang dan Siklus Calvin!"
          ],
          improvePrompt:
            "Jika kepadatan mikroalga meningkat sehingga bagian dalam tabung terhalang cahaya (self-shading), usulkan perbaikan rekayasa (Improve) pada desain fotobioreaktor!"
        },
        lintasIlmu:
          "Hubungkan energi foton cahaya biru (λ ≈ 440 nm) dan merah (λ ≈ 660 nm) menggunakan persamaan E = hc/λ dengan eksitasi elektron pada fotosistem P680 dan P700!"
      },
      pt: {
        varBebas: "Panjang gelombang monokromatik (nm), fluks foton, dan rasio konsentrasi O₂/CO₂",
        varTerikat: "Gradien proton H⁺ tilakoid, sintesis ATP/NADPH, dan efisiensi karboksilasi RuBisCO",
        varKontrol: "Suhu inkubasi kloroplas dan konsentrasi pigmen antena",
        tujuan: {
          inkuiri: [
            "Menyelidiki kesesuaian spektrum aksi terhadap spektrum absorpsi pigmen antena serta pengaruh rasio CO₂/O₂ pada efisiensi fiksasi karbon.",
            "Menguji hipotesis kopling kemiosmotik dan faktor pembatas bioenergetika pada membran tilakoid serta stroma kloroplas."
          ],
          poe: [
            "Memprediksi respons gaya gerak proton (proton-motive force) dan potensi fotorespirasi pada berbagai rezim fluks foton dan CO₂.",
            "Mengamati keluaran simulasi dan menjelaskan kesesuaian maupun penyimpangan antara prediksi teoretis dengan hasil simulasi."
          ],
          miskonsepsi: [
            "Mengungkap konsepsi alternatif mengenai sumber pertambahan biomassa tumbuhan dan pembatas kinetika enzim RuBisCO.",
            "Mengevaluasi konsepsi awal dengan bukti bioenergetika simulasi dan merekonstruksi model konseptual fiksasi karbon."
          ],
          stem: [
            "Menganalisis masalah rekayasa biosistem fotosintetik buatan / fotobioreaktor skala pilot untuk penangkapan karbon (carbon capture).",
            "Mengoptimalkan parameter fluks foton monokromatik dan rasio CO₂ untuk memaksimalkan efisiensi termodinamika fiksasi karbon."
          ]
        },
        inkuiri: {
          pertanyaanApa:
            "Apa pengaruh variasi panjang gelombang monokromatik, fluks foton, dan konsentrasi CO₂ terhadap gradien proton H⁺ tilakoid serta efisiensi fiksasi karbon oleh RuBisCO?",
          langkah: [
            "Akses simulasi Fotosintesis & Reproduksi Tumbuhan melalui QR Code.",
            "[Selaras Tujuan 1] Uji 4 kombinasi rezim parameter monokromatik dan konsentrasi CO₂ sambil mempertahankan suhu sistem tetap.",
            "[Selaras Tujuan 2] Analisis data gradien H⁺, evolusi O₂, dan laju Siklus Calvin untuk menguji hipotesis bioenergetikamu."
          ],
          tabelHeader: ["Percobaan", "Variabel Bebas (λ, Fluks & CO₂)", "Variabel Terikat (Gradien H⁺ & Laju Calvin)", "Variabel Kontrol", "Hasil Pengamatan"],
          tabelRows: [
            ["1", "λ = 440/660 nm, Fluks & CO₂ Optimal", "", "Suhu & densitas tilakoid", ""],
            ["2", "λ = 540 nm, Fluks & CO₂ Optimal", "", "Suhu & densitas tilakoid", ""],
            ["3", "λ = 660 nm, Fluks Tinggi, CO₂ Rendah", "", "Suhu & densitas tilakoid", ""],
            ["4", "λ = 660 nm, Fluks Rendah, CO₂ Optimal", "", "Suhu & densitas tilakoid", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Identifikasi rezim pembatas cahaya (light-limited) versus pembatas karbon (CO₂-limited) dari pola data tabel!",
            "[Terkait Tujuan 2] Apakah bukti simulasi mendukung hipotesismu? Jelaskan mekanisme kemiosmotik dan konsekuensi fotorespirasi saat rasio CO₂ rendah!"
          ],
          transfer:
            "Jika zat uncoupler (ionofor proton) ditambahkan ke membran tilakoid sehingga membran menjadi bocor terhadap ion H⁺, bagaimana keberlakuan hubungan antara fluks foton dan sintesis ATP?"
        },
        poe: {
          situasiAwal:
            "Suspensi tilakoid dan stroma utuh diberi fluks foton saturasi pada λ = 660 nm, namun konsentrasi CO₂ diturunkan tajam sehingga rasio [O₂]/[CO₂] meningkat tinggi.",
          pertanyaanPrediksi:
            "Prediksikan secara kuantitatif/kualitatif perubahan laju sintesis ATP, akumulasi NADPH, dan aktivitas oksigenase enzim RuBisCO! Sertakan justifikasi termodinamika/biokimia.",
          langkah: [
            "Tuliskan prediksi dan tingkat keyakinan pada Bagian A sebelum membuka simulasi.",
            "[Selaras Tujuan 1] Jalankan ketiga skenario perlakuan pada simulasi dan dokumentasikan perbandingannya dengan prediksi.",
            "[Selaras Tujuan 2] Jelaskan penyebab kesesuaian atau deviasi antara prediksi awal dan perilaku aktual sistem."
          ],
          tabelHeader: ["Kondisi Eksperimen", "Prediksi Awal (Bagian A)", "Hasil Pengamatan Simulasi", "Kesesuaian & Bukti Data"],
          tabelRows: [
            ["Fluks Saturasi (660 nm), CO₂ Tinggi", "", "", ""],
            ["Fluks Saturasi (660 nm), CO₂ Rendah", "", "", ""],
            ["Fluks Saturasi (540 nm), CO₂ Tinggi", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Evaluasi ketepatan prediksi awalmu terhadap hasil simulasi pada setiap skenario perlakuan!",
            "[Terkait Tujuan 2] Jelaskan mekanisme regulasi umpan balik antara penumpukan NADPH/ATP di stroma dengan transpor elektron siklik/nonsiklik di tilakoid!"
          ],
          miniPoe:
            "Fenomena Baru (Mini-POE): Pada tumbuhan C4 yang memiliki selubung berkas pembuluh (bundle sheath) dengan pompa pemekat CO₂, prediksikan responsnya pada kondisi cahaya tinggi & CO₂ atmosfer rendah. Konsistenkah penjelasanmu?"
        },
        konflik: {
          fenomena:
            "Konsepsi umum (bahkan di tingkat mahasiswa awal) sering menganggap pertambahan massa kering (biomassa) pohon berasal terutama dari mineral tanah, serta mengira efisiensi fotosintesis meningkat linear tanpa batas seiring kenaikan intensitas cahaya.",
          pertanyaanDiagnostik:
            "Dari komponen manakah >90% massa kering biomassa tumbuhan berasal, dan mengapa kurva laju fotosintesis mengalami kejenuhan (saturasi) pada intensitas cahaya tinggi?",
          langkah: [
            "Nyatakan klaim dan model konseptual awalmu pada Bagian A.",
            "[Selaras Tujuan 1] Uji skenario variasi CO₂ dan intensitas cahaya pada simulasi untuk menguji asumsi linearitas dan sumber biomassa.",
            "[Selaras Tujuan 2] Identifikasi secara eksplisit bagian model mental awal yang tidak memadai."
          ],
          tabelHeader: ["Kondisi Simulasi", "Konsepsi Awal (Bagian A)", "Hasil & Bukti Simulasi", "Letak Kesesuaian / Ketidaksesuaian"],
          tabelRows: [
            ["Penelusuran atom karbon pada Siklus Calvin", "", "", ""],
            ["Peningkatan intensitas cahaya pada CO₂ terbatas", "", "", ""],
            ["Penyinaran pada jendela hijau (540 nm)", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Mengapa model konseptual awal tidak mampu menjelaskan fenomena kejenuhan (light saturation) dan asal massa kering biomassa?",
            "[Terkait Tujuan 2] Rekonstruksi penjelasan bioenergetika lengkap mengenai konversi energi foton menjadi energi bebas kimia (ΔG) dalam glukosa!"
          ],
          twoTierSkenario:
            "Situasi Baru: Dua kultivar tanaman diuji dalam ruang tumbuh tertutup dengan fluks foton tinggi (1800 μmol·m⁻²·s⁻¹) dan suhu daun meningkat hingga 38°C."
        },
        stem: {
          masalahAutentik:
            "Tim rekayasa bioproses merancang unit Carbon Capture & Utilization (CCU) berbasis fotobioreaktor panel datar untuk menyerap emisi CO₂ gas buang industri dengan efisiensi energi foton maksimal.",
          sains: "Spektrum aksi fotosistem I/II, kemiosmosis tilakoid, dan kinetika karboksilasi RuBisCO.",
          teknologi: "Simulasi Fotosintesis & array LED monokromatik berdensitas tinggi.",
          rekayasa: "Mengoptimalkan laju fiksasi karbon per satuan energi listrik tanpa memicu fotoinhibisi.",
          matematika: "Pemodelan efisiensi kuantum (mol O₂ / mol foton) dan kurva respons cahaya–CO₂.",
          kriteriaBatasan:
            "Kriteria: Laju fiksasi karbon & evolusi O₂ maksimal. Batasan: Menghindari ekses foton tak terpakai (panas) dan menekan fotorespirasi.",
          langkah: [
            "Tetapkan spesifikasi masalah CCU, kriteria optimasi, dan batasan termodinamika pada Bagian A.",
            "[Selaras Tujuan 1] Eksplorasi 4 alternatif kombinasi parameter pada simulasi untuk menguji kinerja purwarupa.",
            "[Selaras Tujuan 2] Evaluasi trade-off efisiensi kuantum vs laju produksi total untuk mengambil keputusan desain."
          ],
          tabelHeader: ["Alternatif Rancangan", "Parameter Diubah", "Parameter Dipertahankan", "Hasil / Kinerja Simulasi", "Pemenuhan Kriteria & Batasan"],
          tabelRows: [
            ["Alternatif 1", "λ = 540 nm, Fluks tinggi, CO₂ tinggi", "Suhu & pH media", "", ""],
            ["Alternatif 2", "λ = 440+660 nm, Fluks tinggi, CO₂ rendah", "Suhu & pH media", "", ""],
            ["Alternatif 3", "λ = 440+660 nm, Fluks sedang, CO₂ optimal", "Suhu & pH media", "", ""],
            ["Alternatif 4", "λ = 440+660 nm, Fluks tinggi, CO₂ optimal", "Suhu & pH media", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bandingkan Alternatif 3 dan Alternatif 4 dari segi efisiensi kuantum (output per unit energi) dan laju fiksasi total!",
            "[Terkait Tujuan 2] Rumuskan keputusan rancangan operasional CCU terbaik berbasis bukti simulasi!"
          ],
          improvePrompt:
            "Gas buang industri mengandung kadar O₂ sisa yang dapat memicu fotorespirasi. Rancang modifikasi sistem (Improve) pada suplai gas atau pemilihan strain!"
        },
        lintasIlmu:
          "Jelaskan bagaimana penangkapan foton berentropi rendah diubah menjadi energi bebas kimia (ΔG) dalam ikatan glukosa ditinjau dari Hukum I dan II Termodinamika!"
      }
    },

    "Sistem Saraf": {
      smp: {
        varBebas: "Jenis rangsangan (gerak sadar vs refleks) dan keberadaan selubung mielin",
        varTerikat: "Urutan jalur impuls, pusat pengendali, dan kecepatan rambatan impuls",
        varKontrol: "Jenis reseptor kulit/indera dan kondisi kesehatan sel saraf",
        tujuan: {
          inkuiri: [
            "Menyelidiki perbedaan jalur impuls dan pusat pengendali antara gerak sadar dan gerak refleks melalui simulasi.",
            "Menguji hipotesis pengaruh selubung mielin terhadap kecepatan penghantaran impuls pada sel saraf."
          ],
          poe: [
            "Memprediksi perbedaan kecepatan respons antara gerak sadar dan gerak refleks serta pengaruh selubung mielin sebelum simulasi.",
            "Mengamati jalannya impuls pada simulasi dan menjelaskan kesesuaian maupun perbedaan dengan prediksi awal."
          ],
          miskonsepsi: [
            "Mengungkap konsepsi awal tentang cara impuls saraf merambat di dalam tubuh (apakah sama seperti arus listrik di kabel tembaga).",
            "Mengevaluasi konsepsi awal berdasarkan bukti simulasi dan merekonstruksi pemahaman tentang loncatan impuls di nodus Ranvier."
          ],
          stem: [
            "Menganalisis masalah keterlambatan waktu reaksi pengereman darurat pada sistem keselamatan kendaraan.",
            "Mengeksplorasi parameter jalur refleks dan selubung mielin pada simulasi untuk merancang sistem peringatan dini (early warning) bagi pengemudi."
          ]
        },
        inkuiri: {
          pertanyaanApa:
            "Apa perbedaan jalur perjalanan impuls antara gerak sadar dengan gerak refleks, serta apa pengaruh selubung mielin terhadap kecepatan rambatan impuls saraf?",
          langkah: [
            "Buka simulasi Sistem Saraf melalui QR Code.",
            "[Selaras Tujuan 1] Simulasikan rangsangan pada gerak sadar dan gerak refleks, lalu catat jalur dan kecepatannya pada tabel penyelidikan.",
            "[Selaras Tujuan 2] Bandingkan kecepatan rambatan impuls pada akson bermielin dan tanpa mielin untuk menguji hipotesismu."
          ],
          tabelHeader: ["Percobaan", "Variabel Bebas (Jenis Gerak / Mielin)", "Variabel Terikat (Jalur & Kecepatan)", "Variabel Kontrol", "Hasil Pengamatan"],
          tabelRows: [
            ["1", "Gerak Sadar (Menulis / Mengambil benda)", "", "Reseptor & efektor", ""],
            ["2", "Gerak Refleks (Menghindari benda panas)", "", "Reseptor & efektor", ""],
            ["3", "Akson Bermielin Utuh", "", "Panjang akson tetap", ""],
            ["4", "Akson Tanpa Mielin", "", "Panjang akson tetap", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bagaimana hubungan antara panjang jalur impuls (melalui otak vs sumsum tulang belakang) dengan kecepatan respons tubuh?",
            "[Terkait Tujuan 2] Apakah data simulasi mendukung hipotesismu mengenai fungsi selubung mielin? Jelaskan buktinya!"
          ],
          transfer:
            "Jika seseorang mengalami kerusakan pada saraf penghubung (interneuron) di sumsum tulang belakang tetapi otaknya sehat, bagaimana keberlakuan gerak refleks pada bagian tubuh tersebut?"
        },
        poe: {
          situasiAwal:
            "Tangan seseorang tanpa sengaja menyentuh panci panas (gerak refleks), dibandingkan dengan saat ia sengaja mengangkat gelas air (gerak sadar), serta dibandingkan rambatan sinyal pada akson bermielin dan tanpa mielin.",
          pertanyaanPrediksi:
            "Manakah yang menghasilkan waktu reaksi paling cepat dan bagaimana selubung mielin memengaruhi cara impuls bergerak di sepanjang akson? Tuliskan prediksimu!",
          langkah: [
            "Isi prediksi dan pilih tingkat keyakinan pada Bagian A sebelum membuka simulasi.",
            "[Selaras Tujuan 1] Jalankan ketiga kondisi pada simulasi Sistem Saraf dan bandingkan dengan prediksimu.",
            "[Selaras Tujuan 2] Jelaskan penyebab perbedaan kecepatan yang tampak pada animasi simulasi."
          ],
          tabelHeader: ["Kondisi Eksperimen", "Prediksi Awal (Bagian A)", "Hasil Pengamatan Simulasi", "Kesesuaian & Bukti Data"],
          tabelRows: [
            ["Gerak Sadar (Jalur Otak)", "", "", ""],
            ["Gerak Refleks (Jalur Sumsum Tulang Belakang)", "", "", ""],
            ["Akson Bermielin vs Tanpa Mielin", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bandingkan prediksi awalmu dengan hasil pengamatan simulasi: apakah urutan jalur dan kecepatan rambatan sesuai perkiraanmu?",
            "[Terkait Tujuan 2] Jelaskan mengapa impuls pada akson bermielin dapat melompat melalui nodus Ranvier sehingga jauh lebih cepat!"
          ],
          miniPoe:
            "Fenomena Baru (Mini-POE): Ketika dokter mengetuk lutut bagian bawah dengan palu karet (refleks patela), kaki langsung menendang ke depan sebelum otak menyadari ketukan tersebut. Prediksikan jalur impulsnya dan uji konsistensi penjelasanmu!"
        },
        konflik: {
          fenomena:
            "Banyak murid membayangkan saraf seperti kabel tembaga tempat listrik mengalir lurus tanpa putus, dan mengira semua perintah bergerak pasti diputuskan oleh otak terlebih dahulu.",
          pertanyaanDiagnostik:
            "Apakah sinyal saraf mengalir seperti arus listrik di kabel logam, dan apakah otak selalu terlibat sebelum tangan menarik diri dari api? Tuliskan klaim awal dan alasanmu!",
          langkah: [
            "Tuliskan konsepsi awalmu pada Bagian A sebelum menjalankan simulasi.",
            "[Selaras Tujuan 1] Amati lengkung refleks dan rambatan impuls pada akson bermielin di simulasi.",
            "[Selaras Tujuan 2] Identifikasi bagian konsepsi awalmu yang bertentangan dengan visualisasi simulasi."
          ],
          tabelHeader: ["Kondisi Simulasi", "Konsepsi Awal (Bagian A)", "Hasil & Bukti Simulasi", "Letak Kesesuaian / Ketidaksesuaian"],
          tabelRows: [
            ["Jalur impuls saat tangan menyentuh api (refleks)", "", "", ""],
            ["Pergerakan impuls pada akson dengan nodus Ranvier", "", "", ""],
            ["Perpindahan sinyal di celah sinapsis antar-neuron", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Mengapa perumpamaan 'saraf adalah kabel tembaga biasa' tidak mampu menjelaskan apa yang terjadi di selubung mielin dan celah sinapsis?",
            "[Terkait Tujuan 2] Susun penjelasan baru mengenai cara kerja lengkung refleks dan penghantaran impuls saraf yang benar!"
          ],
          twoTierSkenario:
            "Situasi Baru: Pada penderita gangguan mielin (selubung mielin menipis/rusak sebagian), impuls saraf dari mata menuju otot tangan harus melewati akson yang mielinnya rusak."
        },
        stem: {
          masalahAutentik:
            "Waktu reaksi rata-rata manusia saat melihat bahaya di jalan hingga menginjak rem membutuhkan ±0,7–1,2 detik karena impuls harus diproses melalui jalur gerak sadar di otak, sehingga sering terlambat mencegah tabrakan.",
          sains: "Perbedaan waktu tempuh jalur gerak sadar (otak) vs gerak refleks dan kecepatan konduksi saraf.",
          teknologi: "Simulasi Sistem Saraf & sensor radar pengereman darurat otomatis (AEB).",
          rekayasa: "Merancang sistem bantu pengereman yang meniru kecepatan lengkung refleks.",
          matematika: "Menghitung selisih waktu reaksi (Δt) dan jarak henti kendaraan (s = v · Δt).",
          kriteriaBatasan:
            "Kriteria: Memangkas waktu tunda respons hingga <0,2 detik. Batasan: Tetap memberi sinyal peringatan yang dapat diterima indera pengemudi tanpa mengejutkan berlebihan.",
          langkah: [
            "Identifikasi masalah waktu reaksi pengemudi dan kebutuhan sistem pada Bagian A.",
            "[Selaras Tujuan 1] Uji perbedaan waktu respons jalur saraf pada simulasi untuk membandingkan kinerja pemrosesan sinyal.",
            "[Selaras Tujuan 2] Evaluasi alternatif desain sistem bantuan refleks kendaraan berdasarkan data waktu tempuh impuls."
          ],
          tabelHeader: ["Alternatif Rancangan", "Parameter Diubah (Jalur Sinyal)", "Parameter Dipertahankan", "Hasil / Kinerja Waktu Respons", "Pemenuhan Kriteria & Batasan"],
          tabelRows: [
            ["Alternatif 1", "Manual penuh (jalur gerak sadar otak)", "Kecepatan kendaraan", "", ""],
            ["Alternatif 2", "Peringatan audio saja (masih lewat otak)", "Kecepatan kendaraan", "", ""],
            ["Alternatif 3", "Sensor otomatis bypass ke aktuator rem", "Kecepatan kendaraan", "", ""],
            ["Alternatif 4", "Sensor otomatis + umpan balik taktil", "Kecepatan kendaraan", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Mengapa Alternatif 3 dan 4 jauh lebih cepat dibandingkan Alternatif 1 dan 2 jika dianalogikan dengan sistem saraf manusia?",
            "[Terkait Tujuan 2] Pilih alternatif rancangan terbaik dan jelaskan dasar ilmiahnya!"
          ],
          improvePrompt:
            "Bagaimana cara memperbaiki sistem (Improve) agar pengereman otomatis tidak aktif secara keliru (false alarm) saat kendaraan hanya melewati daun kering?"
        },
        lintasIlmu:
          "Hubungkan perpindahan ion bermuatan pada membran sel saraf dengan konsep beda potensial listrik dan kecepatan rambatan sinyal!"
      },
      sma: {
        varBebas: "Kuat stimulus (mV), keberadaan selubung mielin, dan blokade kanal ion Na⁺/K⁺",
        varTerikat: "Amplitudo & frekuensi potensial aksi (mV) serta kecepatan konduksi saltatori",
        varKontrol: "Potensial istirahat membran (-70 mV) dan suhu fisiologis",
        tujuan: {
          inkuiri: [
            "Menyelidiki perubahan status kanal ion Na⁺ dan K⁺ serta tegangan membran selama fase depolarisasi, repolarisasi, dan hiperpolarisasi.",
            "Menguji hipotesis prinsip 'all-or-none' dan pengaruh konduksi saltatori terhadap kecepatan propagasi potensial aksi."
          ],
          poe: [
            "Memprediksi bentuk kurva potensial aksi (mV) dan dampak stimulus di bawah/di atas ambang batas (-55 mV) sebelum menjalankan simulasi.",
            "Mengamati pergerakan ion Na⁺/K⁺ pada simulasi dan menjelaskan kesesuaian maupun perbedaan dengan prediksi awal."
          ],
          miskonsepsi: [
            "Mengungkap konsepsi awal tentang hubungan antara kekuatan rangsangan dengan tinggi tegangan (mV) satu potensial aksi.",
            "Mengevaluasi konsepsi awal terhadap bukti simulasi dan merekonstruksi pemahaman tentang hukum 'all-or-none' serta kode frekuensi."
          ],
          stem: [
            "Menganalisis mekanisme kerja anestesi lokal (penghambat kanal Na⁺) dalam memblokir transmisi sinyal nyeri tanpa merusak neuron.",
            "Mengevaluasi parameter blokade kanal ion pada simulasi untuk merancang dosis/target hambatan konduksi saraf yang aman."
          ]
        },
        inkuiri: {
          pertanyaanApa:
            "Apa pengaruh variasi kuat stimulus (di bawah vs di atas nilai ambang -55 mV) dan keberadaan selubung mielin terhadap pembentukan potensial aksi dan kecepatan konduksinya?",
          langkah: [
            "Buka simulasi Sistem Saraf melalui QR Code.",
            "[Selaras Tujuan 1] Uji stimulus di bawah ambang, tepat ambang, dan di atas ambang batas pada simulasi serta catat status kanal Na⁺/K⁺.",
            "[Selaras Tujuan 2] Bandingkan kecepatan propagasi pada akson bermielin dan tak bermielin untuk menguji hipotesismu."
          ],
          tabelHeader: ["Percobaan", "Variabel Bebas (Stimulus & Mielin)", "Variabel Terikat (Puncak mV & Kecepatan)", "Variabel Kontrol", "Hasil Pengamatan"],
          tabelRows: [
            ["1", "Stimulus lemah (< -55 mV), Bermielin", "", "Potensial istirahat -70 mV", ""],
            ["2", "Stimulus ambang (-55 mV), Bermielin", "", "Potensial istirahat -70 mV", ""],
            ["3", "Stimulus sangat kuat, Bermielin", "", "Potensial istirahat -70 mV", ""],
            ["4", "Stimulus ambang (-55 mV), Tanpa Mielin", "", "Potensial istirahat -70 mV", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bagaimana perbandingan nilai puncak tegangan potensial aksi pada Percobaan 2 dan Percobaan 3? Apa makna pola tersebut?",
            "[Terkait Tujuan 2] Apakah data simulasi mendukung hipotesismu tentang peran mielin dan hukum all-or-none? Jelaskan mekanisme ioniknya!"
          ],
          transfer:
            "Jika variabel kontrol konsentrasi ion Na⁺ di cairan ekstraseluler diturunkan drastis, apakah puncak depolarisasi (+30 mV) masih dapat tercapai? Jelaskan batas keberlakuan kesimpulanmu!"
        },
        poe: {
          situasiAwal:
            "Sebuah akson berada pada potensial istirahat -70 mV, kemudian diberi dua jenis rangsangan: Rangsangan P (mengubah potensial ke -60 mV) dan Rangsangan Q (mencapai -50 mV, lalu dinaikkan lagi 2 kali lipat).",
          pertanyaanPrediksi:
            "Prediksikan apa yang terjadi pada grafik potensial membran untuk Rangsangan P maupun saat Rangsangan Q digandakan kekuatannya! Jelaskan alasan ilmiahmu.",
          langkah: [
            "Tuliskan prediksimu dan pilih skala keyakinan pada Bagian A sebelum membuka simulasi.",
            "[Selaras Tujuan 1] Jalankan simulasi untuk memantau pembukaan kanal Na⁺, kanal K⁺, dan transmisi sinapsis.",
            "[Selaras Tujuan 2] Bandingkan grafik potensial aksi yang muncul dengan prediksi awalmu."
          ],
          tabelHeader: ["Kondisi Eksperimen", "Prediksi Awal (Bagian A)", "Hasil Pengamatan Simulasi", "Kesesuaian & Bukti Data"],
          tabelRows: [
            ["Stimulus Sub-ambang (-60 mV)", "", "", ""],
            ["Stimulus Melampaui Ambang (-50 mV)", "", "", ""],
            ["Stimulus Kuat (2× lipat di atas ambang)", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Pada kondisi manakah prediksimu sesuai atau berbeda dengan grafik potensial aksi pada simulasi?",
            "[Terkait Tujuan 2] Jelaskan urutan pembukaan kanal Na⁺ dan K⁺ selama depolarisasi dan repolarisasi serta peran ion Ca²⁺ di sinapsis!"
          ],
          miniPoe:
            "Fenomena Baru (Mini-POE): Jika zat penghambat kanal K⁺ diberikan pada akson tepat setelah puncak depolarisasi (+30 mV), prediksikan apa yang terjadi pada fase repolarisasi! Konsistenkah penjelasanmu?"
        },
        konflik: {
          fenomena:
            "Banyak murid mengira bahwa semakin kuat cubitan atau rangsangan yang diberikan pada saraf, semakin tinggi pula puncak tegangan potensial aksi (mV) yang dihasilkan oleh satu impuls.",
          pertanyaanDiagnostik:
            "Jika kekuatan stimulus dinaikkan 3 kali lipat di atas nilai ambang batas, apakah puncak tegangan potensial aksi ikut naik menjadi +90 mV? Tuliskan klaim awal dan alasanmu!",
          langkah: [
            "Ungkapkan klaim awalmu pada Bagian A sebelum melihat simulasi.",
            "[Selaras Tujuan 1] Uji stimulus sedang dan stimulus kuat pada simulasi potensial aksi.",
            "[Selaras Tujuan 2] Bandingkan tinggi puncak (mV) dan frekuensi impuls pada simulasi dengan konsepsi awalmu."
          ],
          tabelHeader: ["Kondisi Simulasi", "Konsepsi Awal (Bagian A)", "Hasil & Bukti Simulasi", "Letak Kesesuaian / Ketidaksesuaian"],
          tabelRows: [
            ["Stimulus tepat melewati nilai ambang (-55 mV)", "", "", ""],
            ["Stimulus diperbesar 3× lipat di atas ambang", "", "", ""],
            ["Pelepasan neurotransmiter di celah sinapsis", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Mengapa gagasan bahwa 'stimulus lebih kuat menghasilkan puncak mV lebih tinggi' bertentangan dengan bukti simulasi?",
            "[Terkait Tujuan 2] Rekonstruksi pemahaman baru mengenai bagaimana sistem saraf mengkodekan intensitas rangsangan yang kuat (frekuensi impuls & jumlah neuron)!"
          ],
          twoTierSkenario:
            "Situasi Baru: Seorang murid menyentuh air hangat (40°C) dan kemudian menyentuh air sangat panas (70°C); kedua suhu tersebut sudah melampaui ambang aktivasi reseptor nyeri."
        },
        stem: {
          masalahAutentik:
            "Dalam prosedur bedah minor gigi, dokter membutuhkan agen anestesi lokal yang dapat menghentikan sinyal nyeri sementara secara terlokalisasi tanpa memengaruhi kesadaran pasien.",
          sains: "Mekanisme kanal ion Na⁺ bergerbang tegangan pada depolarisasi dan transmisi sinapsis.",
          teknologi: "Simulasi Potensial Aksi & pemodelan farmakodinamika blokade kanal ion.",
          rekayasa: "Menentukan tingkat blokade kanal Na⁺ agar potensial membran gagal mencapai ambang -55 mV.",
          matematika: "Menghitung selisih potensial depolarisasi (ΔV) terhadap nilai ambang batas (-55 mV).",
          kriteriaBatasan:
            "Kriteria: Potensial aksi nyeri terblokir sempurna (tidak terjadi depolarisasi penuh). Batasan: Pompa Na⁺/K⁺ tetap menjaga potensial istirahat -70 mV agar sel pulih normal.",
          langkah: [
            "Analisis masalah blokade nyeri lokal dan kriteria desain pada Bagian A.",
            "[Selaras Tujuan 1] Uji 4 skenario intervensi pada kanal ion dan mielin di simulasi.",
            "[Selaras Tujuan 2] Evaluasi skenario mana yang paling memenuhi kriteria pemblokiran sinyal secara reversibel."
          ],
          tabelHeader: ["Alternatif Rancangan", "Parameter Diubah (Target Kanal)", "Parameter Dipertahankan", "Hasil / Kinerja Simulasi", "Pemenuhan Kriteria & Batasan"],
          tabelRows: [
            ["Alternatif 1", "Blokade sebagian kecil kanal Na⁺ (20%)", "Potensial istirahat -70 mV", "", ""],
            ["Alternatif 2", "Blokade mayoritas kanal Na⁺ (>80%)", "Potensial istirahat -70 mV", "", ""],
            ["Alternatif 3", "Blokade kanal K⁺ (repolarisasi)", "Potensial istirahat -70 mV", "", ""],
            ["Alternatif 4", "Merusak selubung mielin permanen", "Potensial istirahat -70 mV", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Mengapa Alternatif 2 berhasil mencegah potensial aksi sedangkan Alternatif 3 justru memperpanjang depolarisasi?",
            "[Terkait Tujuan 2] Pilih alternatif rancangan anestesi lokal terbaik dan jelaskan mekanisme biofisikanya!"
          ],
          improvePrompt:
            "Serabut saraf nyeri (serabut C tak bermielin) lebih tipis dibanding serabut motorik bermielin tebal. Bagaimana prinsip ini dimanfaatkan untuk memperbaiki selektivitas dosis (Improve)?"
        },
        lintasIlmu:
          "Bandingkan distribusi muatan listrik di kedua sisi membran lipid bilayer akson dengan konsep kapasitor keping sejajar dan beda potensial listrik!"
      },
      pt: {
        varBebas: "Densitas selubung mielin, konsentrasi Na⁺ ekstraseluler, dan durasi periode refrakter",
        varTerikat: "Kecepatan konduksi saltatori, arah propagasi impuls, dan amplitudo potensial aksi",
        varKontrol: "Suhu membran dan gradien konsentrasi K⁺ intraseluler",
        tujuan: {
          inkuiri: [
            "Menyelidiki dinamika permeabilitas selektif membran terhadap Na⁺/K⁺ serta peran periode refrakter absolut dalam menentukan arah propagasi impuls.",
            "Menguji hipotesis pengaruh demyelinasi dan perubahan gradien elektrokimia Na⁺ terhadap kegagalan konduksi saltatori."
          ],
          poe: [
            "Memprediksi dampak demyelinasi segmental dan perubahan konsentrasi Na⁺ ekstraseluler terhadap konstanta panjang (λ) dan propagasi impuls.",
            "Mengamati keluaran simulasi biofisika membran dan menjelaskan kesesuaian maupun penyimpangan prediksi teoretis."
          ],
          miskonsepsi: [
            "Mengungkap konsepsi alternatif mengenai sifat eksitatori/inhibitori neurotransmiter dan arah propagasi potensial aksi.",
            "Mengevaluasi konsepsi awal terhadap bukti simulasi dan merekonstruksi model mekanistik sinapsis serta periode refrakter."
          ],
          stem: [
            "Menganalisis tantangan rekayasa antarmuka otak-komputer (Brain-Computer Interface / neuroprostetik) untuk memulihkan konduksi saraf yang mengalami demyelinasi.",
            "Mengoptimalkan parameter stimulasi elektroda eksternal pada simulasi untuk menjembatani segmen akson yang kehilangan mielin."
          ]
        },
        inkuiri: {
          pertanyaanApa:
            "Apa pengaruh demyelinasi, penurunan konsentrasi Na⁺ ekstraseluler, dan periode refrakter kanal Na⁺ terhadap kecepatan dan arah propagasi potensial aksi?",
          langkah: [
            "Akses simulasi Sistem Saraf melalui QR Code.",
            "[Selaras Tujuan 1] Uji 4 variasi parameter biofisika membran secara sistematis pada simulasi.",
            "[Selaras Tujuan 2] Analisis dinamika inaktivasi kanal Na⁺ dan konduksi saltatori untuk menguji hipotesismu."
          ],
          tabelHeader: ["Percobaan", "Variabel Bebas (Parameter Biofisika)", "Variabel Terikat (Propagasi & Amplitudo)", "Variabel Kontrol", "Hasil Pengamatan"],
          tabelRows: [
            ["1", "Mielin utuh, [Na⁺]ekstra normal", "", "Suhu & [K⁺]intra tetap", ""],
            ["2", "Demyelinasi, [Na⁺]ekstra normal", "", "Suhu & [K⁺]intra tetap", ""],
            ["3", "Mielin utuh, [Na⁺]ekstra menurun", "", "Suhu & [K⁺]intra tetap", ""],
            ["4", "Periode refrakter absolut aktif", "", "Suhu & [K⁺]intra tetap", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bagaimana inaktivasi gerbang-h pada kanal Na⁺ selama periode refrakter absolut menjamin propagasi searah (ortodromik)?",
            "[Terkait Tujuan 2] Apakah bukti simulasi mendukung hipotesismu mengenai dampak demyelinasi dan gradien Na⁺? Jelaskan menggunakan persamaan Nernst!"
          ],
          transfer:
            "Jika stimulus diberikan tepat di bagian tengah akson yang sedang dalam kondisi istirahat (bukan di bukit akson/axon hillock), ke arah manakah potensial aksi merambat? Jelaskan batas keberlakuan aturan arah rambatan!"
        },
        poe: {
          situasiAwal:
            "Sebuah akson bermielin mengalami demyelinasi pada ruas internodus tengah, sementara konsentrasi Na⁺ ekstraseluler diturunkan 40% dari nilai fisiologis.",
          pertanyaanPrediksi:
            "Prediksikan perubahan potensial kesetimbangan Na⁺ (E_Na), puncak depolarisasi, serta kemampuan arus lokal mencapai nodus Ranvier berikutnya! Sertakan alasan biofisika.",
          langkah: [
            "Tuliskan prediksi dan tingkat keyakinan pada Bagian A sebelum membuka simulasi.",
            "[Selaras Tujuan 1] Jalankan skenario pengujian pada simulasi dan catat bukti pengamatan pada tabel.",
            "[Selaras Tujuan 2] Jelaskan penyebab kesesuaian atau perbedaan antara prediksi teoretis dan keluaran simulasi."
          ],
          tabelHeader: ["Kondisi Eksperimen", "Prediksi Awal (Bagian A)", "Hasil Pengamatan Simulasi", "Kesesuaian & Bukti Data"],
          tabelRows: [
            ["Kondisi Fisiologis Normal", "", "", ""],
            ["Demyelinasi Internodus", "", "", ""],
            ["Penurunan [Na⁺] Ekstraseluler", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Bandingkan prediksi awalmu dengan keluaran simulasi pada setiap skenario biofisika membran!",
            "[Terkait Tujuan 2] Jelaskan bagaimana kebocoran arus transmembran akibat hilangnya mielin menurunkan konstanta panjang (λ) membran!"
          ],
          miniPoe:
            "Fenomena Baru (Mini-POE): Jika sebuah sinapsis melepaskan asetilkolin pada otot rangka (reseptor nikotinik) versus pada otot jantung (reseptor muskarinik), prediksikan efek pascasinapsisnya. Konsistenkah penjelasanmu?"
        },
        konflik: {
          fenomena:
            "Mahasiswa sering beranggapan bahwa satu jenis neurotransmiter (seperti asetilkolin atau dopamin) selalu bersifat eksitatori di seluruh tubuh, dan mengira potensial aksi tidak merambat mundur semata-mata karena ada katup fisik di akson.",
          pertanyaanDiagnostik:
            "Apa yang sebenarnya menentukan apakah suatu sinapsis bersifat eksitatori (EPSP) atau inhibitori (IPSP), dan mekanisme molekuler apa yang mencegah rambatan balik potensial aksi?",
          langkah: [
            "Nyatakan klaim dan model awalmu pada Bagian A sebelum simulasi.",
            "[Selaras Tujuan 1] Amati perilaku kanal Na⁺ selama refrakter dan transmisi kimiawi di celah sinapsis pada simulasi.",
            "[Selaras Tujuan 2] Identifikasi secara spesifik bagian model konseptual awal yang perlu direkonstruksi."
          ],
          tabelHeader: ["Kondisi Simulasi", "Konsepsi Awal (Bagian A)", "Hasil & Bukti Simulasi", "Letak Kesesuaian / Ketidaksesuaian"],
          tabelRows: [
            ["Status gerbang kanal Na⁺ tepat setelah puncak +30 mV", "", "", ""],
            ["Interaksi neurotransmiter dengan reseptor pascasinapsis", "", "", ""],
            ["Peran ion Ca²⁺ pada terminal prasinapsis", "", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Mengapa konsepsi awal tidak memadai untuk menjelaskan arah propagasi impuls dan sifat sinapsis?",
            "[Terkait Tujuan 2] Rumuskan model konseptual baru yang memadukan konformasi kanal ion dan spesifisitas reseptor pascasinapsis!"
          ],
          twoTierSkenario:
            "Situasi Baru: Peneliti merekayasa neuron dengan kanal Na⁺ yang tidak memiliki mekanisme inaktivasi cepat (gerbang-h tetap terbuka saat depolarisasi)."
        },
        stem: {
          masalahAutentik:
            "Pasien dengan sklerosis multipel mengalami kegagalan blok konduksi impuls motorik akibat demyelinasi segmental, sehingga memerlukan desain neuroprostetik bypass sinyal berbasis elektroda mikro.",
          sains: "Konduksi saltatori, konstanta waktu (τ = R_m·C_m), dan konstanta panjang (λ = √(r_m/r_i)) membran.",
          teknologi: "Simulasi Biofisika Saraf & stimulator mikro-elektroda tertutup (closed-loop).",
          rekayasa: "Menentukan amplitudo dan frekuensi pulsa stimulasi pada nodus Ranvier distal.",
          matematika: "Memodelkan peluruhan eksponensial tegangan sepanjang akson V(x) = V₀·e^(-x/λ).",
          kriteriaBatasan:
            "Kriteria: Memulihkan propagasi potensial aksi melewati segmen demyelinasi. Batasan: Arus stimulasi tidak boleh memicu eksitotoksisitas atau kelelahan sinaptik.",
          langkah: [
            "Rumuskan kebutuhan neuroprostetik, kriteria keberhasilan, dan batasan fisiologis pada Bagian A.",
            "[Selaras Tujuan 1] Uji 4 alternatif parameter stimulasi pada simulasi untuk mengevaluasi pemulihan sinyal.",
            "[Selaras Tujuan 2] Analisis trade-off antara keandalan konduksi dan risiko kelelahan kanal/sinapsis."
          ],
          tabelHeader: ["Alternatif Rancangan", "Parameter Diubah", "Parameter Dipertahankan", "Hasil / Kinerja Simulasi", "Pemenuhan Kriteria & Batasan"],
          tabelRows: [
            ["Alternatif 1", "Pulsa sub-ambang frekuensi rendah", "Lokasi elektroda distal", "", ""],
            ["Alternatif 2", "Pulsa tepat ambang, frekuensi fisiologis", "Lokasi elektroda distal", "", ""],
            ["Alternatif 3", "Pulsa super-ambang, frekuensi sangat tinggi", "Lokasi elektroda distal", "", ""],
            ["Alternatif 4", "Pulsa adaptif sinkron dengan deteksi proksimal", "Lokasi elektroda distal", "", ""]
          ],
          analisis: [
            "[Terkait Tujuan 1] Mengapa Alternatif 3 berisiko gagal akibat periode refrakter absolut dibandingkan Alternatif 4?",
            "[Terkait Tujuan 2] Tetapkan keputusan desain neuroprostetik terbaik berdasarkan model biofisika membran!"
          ],
          improvePrompt:
            "Bagaimana perbaikan algoritma (Improve) dapat dilakukan agar neuroprostetik menyesuaikan amplitudo pulsa secara otomatis jika terjadi regenerasi mielin parsial?"
        },
        lintasIlmu:
          "Modelkan membran lipid bilayer sebagai rangkaian RC paralel yang bocor dan jelaskan persamaan arus total membran I_m = C_m(dV/dt) + I_ion!"
      }
    }
  };

  // Alias kompatibilitas judul
  SPECIFIC_PROFILES["Sistem Koordinasi"] = SPECIFIC_PROFILES["Sistem Saraf"];

  // =========================================================================
  // 2. ANALYZER METADATA DATA_SIMULASI UNTUK KE-38 MODUL (SPESIFIK PER MODUL)
  // =========================================================================
  const DOMAIN_TEMPLATES = [
    {
      match: /kinematika|glbb|glb|gerak lurus|parabola|proyektil/i,
      varBebas: "Kecepatan awal (v₀), sudut elevasi, dan percepatan konstan (a)",
      varTerikat: "Posisi (x, y), kecepatan sesaat (v_t), dan waktu tempuh (t)",
      varKontrol: "Percepatan gravitasi (g) dan hambatan udara (diabaikan)",
      poeSituasi: "Sebuah benda bergerak dipercepat beraturan dari keadaan diam dengan percepatan konstan a, kemudian percepatannya digandakan pada selang waktu yang sama.",
      poePrediksi: "Bagaimana perbandingan jarak tempuh dan bentuk grafik posisi terhadap waktu (x–t) serta kecepatan terhadap waktu (v–t)? Jelaskan alasanmu!",
      konflikKlaim: "Benda yang bergerak dengan kecepatan lebih besar pasti memiliki percepatan yang lebih besar pula, dan pada puncak lintasan parabola kecepatan benda sama dengan nol.",
      konflikSituasiBaru: "Sebuah bola dilempar miring ke atas dengan sudut 45°; bola berada tepat di titik tertinggi lintasannya.",
      stemMasalah: "Perancangan zona pengereman aman pada persimpangan jalan raya agar kendaraan yang melaju pada batas kecepatan kota dapat berhenti sebelum garis henti.",
      stemSains: "Persamaan kinematika GLBB (v_t² = v₀² + 2as) dan waktu reaksi.",
      stemTeknologi: "Simulasi Kinematika Gerak & sensor kecepatan radar.",
      stemRekayasa: "Menentukan jarak minimum marka peringatan sebelum persimpangan.",
      stemMatematika: "Menghitung jarak henti kuadratik terhadap kecepatan awal (s ∝ v₀²).",
      stemKriteria: "Kriteria: Kendaraan berhenti total sebelum garis batas (v_akhir = 0). Batasan: Perlambatan maksimum aman bagi penumpang.",
      t1: "Percepatan kecil (a₁), v₀ = 0",
      t2: "Percepatan sedang (a₂ = 2a₁), v₀ = 0",
      t3: "Kecepatan awal v₀ > 0, a = 0 (GLB)",
      t4: "Perlambatan (a < 0) hingga berhenti"
    },
    {
      match: /newton|dinamika|gaya|gesek|melingkar|sentripetal/i,
      varBebas: "Resultan gaya luar (ΣF), massa benda (m), dan koefisien gesek / jari-jari lintasan",
      varTerikat: "Percepatan benda (a) atau gaya sentripetal (F_s)",
      varKontrol: "Permukaan lintasan dan percepatan gravitasi (g)",
      poeSituasi: "Sebuah balok bermassa m ditarik dengan gaya mendatar F di atas permukaan datar hingga bergerak dengan percepatan a, lalu massa balok digandakan menjadi 2m dengan gaya tarik tetap F.",
      poePrediksi: "Apa yang akan terjadi pada percepatan balok dan gaya normal permukaan? Jelaskan alasan ilmiahmu sebelum menjalankan simulasi!",
      konflikKlaim: "Agar sebuah benda terus bergerak dengan kecepatan konstan, harus selalu ada gaya dorong yang bekerja padanya; jika gaya dihentikan, benda seketika berhenti.",
      konflikSituasiBaru: "Sebuah wahana meluncur di atas lintasan es sangat licin (gesekan ≈ 0) setelah didorong sesaat lalu gaya dorongnya dilepaskan.",
      stemMasalah: "Perancangan kemiringan tikungan jalan tol (banking angle) agar kendaraan dapat menikung dengan kecepatan tinggi tanpa tergelincir keluar lintasan.",
      stemSains: "Hukum I–III Newton, gaya gesek statis, dan gaya sentripetal (F_s = mv²/R).",
      stemTeknologi: "Simulasi Dinamika & pemodelan lintasan melingkar.",
      stemRekayasa: "Menentukan batas kecepatan aman dan radius tikungan optimal.",
      stemMatematika: "Menghitung gaya sentripetal dan gaya gesek maksimum (f_s,max = μ_s·N).",
      stemKriteria: "Kriteria: Gaya sentripetal terpenuhi tanpa slip. Batasan: Koefisien gesek jalan basah yang rendah.",
      t1: "Gaya F₁ kecil, massa m tetap",
      t2: "Gaya F₂ = 2F₁, massa m tetap",
      t3: "Gaya F₂ tetap, massa digandakan (2m)",
      t4: "Gaya F seimbang dengan gaya gesek (ΣF = 0)"
    },
    {
      match: /energi|usaha|daya|terbarukan|kinetik|potensial/i,
      varBebas: "Ketinggian awal (h), massa benda (m), dan koefisien gesekan lintasan",
      varTerikat: "Energi Potensial (Ep), Energi Kinetik (Ek), Energi Mekanik (Em), dan Energi Termal",
      varKontrol: "Percepatan gravitasi (g) dan bentuk profil lintasan",
      poeSituasi: "Sebuah benda dilepaskan dari ketinggian h pada lintasan lengkung tanpa gesekan, kemudian diulang pada lintasan dengan gesekan.",
      poePrediksi: "Bagaimana perubahan nilai Ep, Ek, dan total Energi Mekanik (Em) di titik terendah pada kedua kondisi lintasan tersebut? Jelaskan alasanmu!",
      konflikKlaim: "Energi mekanik selalu bernilai tetap dalam keadaan apa pun; ketika benda berhenti akibat gesekan, energinya hilang musnah.",
      konflikSituasiBaru: "Sebuah kereta luncur meluncur turun dari puncak bukit tinggi melewati lintasan kasar dan akhirnya berhenti di ujung lintasan datar.",
      stemMasalah: "Perancangan sistem Pembangkit Listrik Tenaga Mikrohidro (PLTMH) pedesaan untuk memaksimalkan konversi energi potensial air menjadi energi listrik.",
      stemSains: "Hukum Kekekalan Energi, konversi Ep → Ek → E_listrik, dan efisiensi.",
      stemTeknologi: "Simulasi Energi Mekanik & turbin air.",
      stemRekayasa: "Memilih ketinggian jatuh air (head) dan meminimalkan rugi gesekan pipa.",
      stemMatematika: "Menghitung daya keluaran P = η · ρ · g · Q · h.",
      stemKriteria: "Kriteria: Daya listrik keluaran memenuhi kebutuhan warga. Batasan: Ketinggian terjunan air dan efisiensi turbin.",
      t1: "Ketinggian h₁, tanpa gesekan",
      t2: "Ketinggian h₂ = 2h₁, tanpa gesekan",
      t3: "Ketinggian h₂ = 2h₁, dengan gesekan",
      t4: "Massa digandakan (2m), ketinggian h₁"
    },
    {
      match: /momentum|impuls|tumbukan/i,
      varBebas: "Massa benda (m₁, m₂), kecepatan awal (v₁, v₂), dan koefisien restitusi (e)",
      varTerikat: "Momentum total sistem (p_total), kecepatan setelah tumbukan (v₁', v₂'), dan Ek total",
      varKontrol: "Sistem terisolasi (resultan gaya luar = 0)",
      poeSituasi: "Dua benda bermassa berbeda bertumbukan sentral pada kondisi lenting sempurna (e = 1) dibandingkan dengan tidak lenting sama sekali (e = 0).",
      poePrediksi: "Apakah momentum total dan energi kinetik total keduanya tetap kekal pada masing-masing jenis tumbukan? Jelaskan alasan ilmiahmu!",
      konflikKlaim: "Dalam tumbukan antara truk besar dan mobil kecil, truk memberikan gaya tumbukan yang jauh lebih besar kepada mobil daripada gaya mobil kepada truk.",
      konflikSituasiBaru: "Sebuah truk bermassa 4 kali massa sedan bertabrakan secara berhadapan pada kelajuan yang sama dengan koefisien restitusi e = 0.",
      stemMasalah: "Perancangan zona remuk (crumple zone) dan kantung udara (airbag) kendaraan untuk menurunkan gaya impulsif pada pengemudi saat benturan.",
      stemSains: "Teorema Impuls–Momentum (F · Δt = Δp) dan Hukum Kekekalan Momentum.",
      stemTeknologi: "Simulasi Momentum Linear & sensor akselerometer benturan.",
      stemRekayasa: "Memperpanjang selang waktu kontak benturan (Δt) tanpa merusak kabin.",
      stemMatematika: "Menghitung gaya rata-rata benturan F = Δp / Δt.",
      stemKriteria: "Kriteria: Gaya puncak pada penumpang berada di bawah ambang cedera. Batasan: Panjang ruang deformasi depan kendaraan.",
      t1: "Tumbukan lenting sempurna (e = 1), m₁ = m₂",
      t2: "Tumbukan lenting sempurna (e = 1), m₁ > m₂",
      t3: "Tumbukan lenting sebagian (0 < e < 1)",
      t4: "Tumbukan tidak lenting (e = 0)"
    },
    {
      match: /gelombang|bunyi|getaran|harmonik|bandul|pegas|frekuensi/i,
      varBebas: "Frekuensi (f), amplitudo (A), dan panjang tali / konstanta pegas / medium rambat",
      varTerikat: "Periode (T), panjang gelombang (λ), dan cepat rambat gelombang (v)",
      varKontrol: "Kondisi batas sistem dan percepatan gravitasi",
      poeSituasi: "Frekuensi sumber getar digandakan menjadi 2 kali lipat pada medium yang sama tanpa mengubah tegangan atau kerapatan medium.",
      poePrediksi: "Apa yang akan terjadi pada panjang gelombang (λ) dan cepat rambat gelombang (v)? Jelaskan alasan ilmiahmu!",
      konflikKlaim: "Memperbesar amplitudo getaran (mengayun lebih lebar atau memetik senar lebih keras) akan membuat gelombang merambat jauh lebih cepat.",
      konflikSituasiBaru: "Sebuah gelombang merambat pada tali tegang dengan amplitudo diperbesar dua kali lipat sementara frekuensi dan tegangan tali dijaga tetap.",
      stemMasalah: "Perancangan peredam akustik ruang studio rekaman atau isolator getaran bangunan tahan gempa berbasis prinsip resonansi dan redaman.",
      stemSains: "Hubungan v = λ · f, intensitas gelombang, dan fenomena resonansi.",
      stemTeknologi: "Simulasi Gelombang / Getaran & analisis spektrum frekuensi.",
      stemRekayasa: "Mencegah frekuensi pribadi struktur berimpit dengan frekuensi gangguan.",
      stemMatematika: "Menghitung periode alami T dan rasio redaman energi.",
      stemKriteria: "Kriteria: Amplitudo transmisi gangguan turun >70%. Batasan: Ketebalan dan massa material peredam.",
      t1: "Frekuensi rendah, amplitudo kecil",
      t2: "Frekuensi tinggi (2f), amplitudo kecil",
      t3: "Frekuensi tetap, amplitudo diperbesar",
      t4: "Perubahan karakteristik medium / parameter sistem"
    },
    {
      match: /cahaya|optik|lensa|cermin|pembiasan|pemantulan|interferensi|difraksi/i,
      varBebas: "Jarak benda (s), jarak fokus (f), dan indeks bias medium / lebar celah",
      varTerikat: "Jarak bayangan (s'), perbesaran (M), sifat bayangan, atau sudut bias",
      varKontrol: "Panjang gelombang sumber cahaya (monokromatik)",
      poeSituasi: "Sebuah benda digeser mendekati lensa/cermin hingga berada di antara titik fokus (F) dan pusat optik (O).",
      poePrediksi: "Bagaimana perubahan posisi, ukuran, dan sifat bayangan (nyata/maya, tegak/terbalik) yang terbentuk? Jelaskan alasanmu!",
      konflikKlaim: "Jika separuh bagian permukaan lensa cembung ditutup kertas hitam, maka separuh bagian bayangan benda di layar akan hilang terpotong.",
      konflikSituasiBaru: "Sebuah lilin menyala diletakkan di depan lensa cembung pada jarak s > 2f sehingga terbentuk bayangan tajam di layar, lalu bagian bawah lensa ditutup karton.",
      stemMasalah: "Perancangan sistem optik instrumen medis (endoskopi / mikroskop portabel) atau pemandu serat optik untuk transmisi sinyal cahaya tanpa rugi pantulan.",
      stemSains: "Hukum Snellius, pemantulan internal total, dan persamaan lensa tipis (1/f = 1/s + 1/s').",
      stemTeknologi: "Simulasi Optik / Cahaya & pemandu gelombang optik.",
      stemRekayasa: "Memilih indeks bias inti-selubung dan jarak fokus sistem optik.",
      stemMatematika: "Menghitung sudut kritis θ_c = arcsin(n₂/n₁) dan perbesaran bayangan.",
      stemKriteria: "Kriteria: Bayangan tajam dengan efisiensi transmisi cahaya tinggi. Batasan: Ukuran kompak dan indeks bias bahan tersedia.",
      t1: "Benda pada jarak jauh (s > 2f)",
      t2: "Benda tepat di titik kelengkungan (s = 2f)",
      t3: "Benda di antara F dan 2F (f < s < 2f)",
      t4: "Benda di ruang I (s < f)"
    },
    {
      match: /listrik|rangkaian|ohm|hambatan|arus|tegangan|kapasitor|magnet|induksi/i,
      varBebas: "Beda potensial sumber (V), nilai hambatan (R) / susunan seri-paralel, atau fluks magnet",
      varTerikat: "Kuat arus listrik (I), daya disipasi (P), atau GGL induksi (ε)",
      varKontrol: "Suhu konduktor dan spesifikasi sumber ideal",
      poeSituasi: "Dua buah lampu identik yang semula dirangkai secara seri dihubungkan kembali secara paralel pada sumber tegangan V yang sama.",
      poePrediksi: "Bagaimana perubahan kuat arus total yang keluar dari baterai dan nyala masing-masing lampu? Jelaskan alasan ilmiahmu!",
      konflikKlaim: "Arus listrik habis terpakai saat melewati lampu pertama, sehingga lampu kedua pada rangkaian seri pasti menyala lebih redup daripada lampu pertama.",
      konflikSituasiBaru: "Tiga resistor identik dihubungkan secara seri dengan sumber tegangan DC, lalu arus diukur sebelum resistor pertama dan setelah resistor ketiga.",
      stemMasalah: "Perancangan jaringan distribusi kelistrikan rumah tangga hemat energi dan aman dari beban lebih (overload) menggunakan kombinasi rangkaian.",
      stemSains: "Hukum Ohm (V = I·R), Hukum Kirchhoff, dan daya listrik (P = V·I).",
      stemTeknologi: "Simulasi Listrik / Elektromagnetisme & alat ukur multimeter virtual.",
      stemRekayasa: "Menjaga tegangan tiap beban tetap stabil dan membatasi arus total aman.",
      stemMatematika: "Menghitung hambatan ekivalen, arus cabang, dan total daya terpakai.",
      stemKriteria: "Kriteria: Setiap perangkat bekerja pada tegangan nominalnya. Batasan: Arus total tidak melampaui batas sekering/MCB.",
      t1: "Beban tunggal (1 komponen)",
      t2: "Susunan Seri (2 komponen)",
      t3: "Susunan Paralel (2 komponen)",
      t4: "Variasi tegangan / parameter sumber"
    },
    {
      match: /suhu|kalor|termodinamika|gas|tekanan|fluida|archimedes|bernoulli/i,
      varBebas: "Suhu (T), tekanan (P), volume (V), atau massa jenis / kecepatan aliran fluida",
      varTerikat: "Perubahan fase/energi dalam (ΔU), gaya apung (F_a), atau beda tekanan aliran",
      varKontrol: "Massa/jumlah mol zat dan konstanta lingkungan",
      poeSituasi: "Gas ideal di dalam silinder berpiston dipanaskan pada kondisi volume tetap dibandingkan dengan pada kondisi tekanan tetap.",
      poePrediksi: "Pada kondisi manakah kenaikan suhu gas menghasilkan usaha luar (W) dan mengapa kalor yang dibutuhkan berbeda? Jelaskan alasanmu!",
      konflikKlaim: "Benda yang lebih berat pasti tenggelam di dalam air, dan saat air mendidih suhunya terus naik selama kompor tetap menyala.",
      konflikSituasiBaru: "Sebuah balok kayu besar bermassa 5 kg dan sebuah kelereng besi kecil bermassa 20 gram dimasukkan ke dalam bak berisi air.",
      stemMasalah: "Perancangan sistem penukar kalor (heat exchanger) atau lambung kapal/sensor hidrodinamika dengan efisiensi termal dan daya angkat optimal.",
      stemSains: "Asas Black / Hukum Termodinamika / Hukum Archimedes & Bernoulli.",
      stemTeknologi: "Simulasi Termodinamika / Fluida & pemantauan variabel keadaan.",
      stemRekayasa: "Mengoptimalkan transfer energi atau gaya angkat berdasarkan luas dan perbedaan parameter.",
      stemMatematika: "Menghitung neraca energi Q = ΔU + W atau gaya apung F_a = ρ_f · g · V_celup.",
      stemKriteria: "Kriteria: Efisiensi perpindahan energi / stabilitas apung tinggi. Batasan: Batas suhu/tekanan kerja material.",
      t1: "Parameter keadaan rendah (T₁ / P₁ / ρ₁)",
      t2: "Parameter keadaan menengah (T₂ / P₂ / ρ₂)",
      t3: "Parameter keadaan tinggi (T₃ / P₃ / ρ₃)",
      t4: "Kondisi batas / perubahan proses"
    },
    {
      match: /jantung|peredaran darah|pernapasan|pencernaan|ekskresi|ginjal|enzim|sel|genetika|ekosistem/i,
      varBebas: "Intensitas aktivitas / konsentrasi substrat / faktor lingkungan pada sistem biologis",
      varTerikat: "Laju respons fisiologis / aktivitas enzim / keseimbangan sistem biologis",
      varKontrol: "Suhu tubuh/lingkungan normal dan kondisi homeostasis dasar",
      poeSituasi: "Sistem biologis pada simulasi diuji dari kondisi istirahat/normal menuju kondisi beban tinggi atau gangguan salah satu komponen.",
      poePrediksi: "Bagaimana mekanisme kompensasi dan perubahan variabel respons biologis yang akan terjadi? Jelaskan alasan ilmiahmu!",
      konflikKlaim: "Setiap organ atau komponen dalam sistem biologis bekerja secara terpisah satu sama lain sehingga gangguan pada satu bagian tidak memengaruhi bagian lainnya.",
      konflikSituasiBaru: "Salah satu parameter regulasi utama pada sistem biologis tersebut diubah melampaui rentang homeostasis normalnya.",
      stemMasalah: "Perancangan perangkat pemantauan kesehatan / bioreaktor biologis berbasis indikator fisiologis kuantitatif untuk menjaga kondisi homeostasis optimal.",
      stemSains: "Mekanisme fisiologis, regulasi umpan balik, dan prinsip homeostasis.",
      stemTeknologi: "Simulasi Sistem Biologi & sensor pemantau parameter hayati.",
      stemRekayasa: "Menetapkan ambang batas peringatan dini dan intervensi korektif.",
      stemMatematika: "Menganalisis laju perubahan parameter biologis terhadap waktu/konsentrasi.",
      stemKriteria: "Kriteria: Mempertahankan parameter dalam zona optimal. Batasan: Menghindari kondisi jenuh atau kerusakan fungsi biologis.",
      t1: "Kondisi basal / istirahat (nilai rendah)",
      t2: "Kondisi aktivitas sedang (nilai menengah)",
      t3: "Kondisi beban tinggi (nilai tinggi)",
      t4: "Kondisi gangguan regulasi / batas"
    }
  ];

  // Pembangun profil spesifik otomatis berbasis seluruh metadata DATA_SIMULASI untuk 32+ modul lainnya
  function buildMetadataDrivenProfile(mod, jenjang) {
    const judul = mod.judul || "Simulasi Sains";
    const kategori = mod.kategori || "Sains";
    const isFisika = kategori === "Fisika";
    const misi = mod.deskripsi || mod.misi || `Mengamati perubahan fenomena ${judul} ketika parameter simulasi diubah.`;
    const bridge = mod.bridgeJudul || "Konsep Sains Terkait";
    const bridgeDesc = mod.bridgeDesc || "";

    const matched = DOMAIN_TEMPLATES.find((tpl) =>
      tpl.match.test(`${judul} ${misi} ${bridge}`)
    );

    const ctx = matched || {
      varBebas: `Parameter kontrol utama pada simulasi ${judul}`,
      varTerikat: `Besaran/indikator hasil yang teramati pada ${judul}`,
      varKontrol: `Kondisi batas dan parameter pendukung sistem ${judul}`,
      poeSituasi: `Pada simulasi ${judul} (${misi}), parameter utama diubah secara bertahap dari kondisi awal menuju nilai maksimum.`,
      poePrediksi: `Apa yang akan terjadi pada keluaran fenomena ${judul} ketika parameter utama diperbesar? Jelaskan alasan ilmiahmu sebelum menjalankan simulasi!`,
      konflikKlaim: `Perubahan pada satu parameter di dalam fenomena ${judul} selalu menghasilkan perubahan yang sebanding lurus tanpa batas, dan tidak berkaitan dengan ${bridge}.`,
      konflikSituasiBaru: `Sistem ${judul} dioperasikan pada kondisi ekstrem dengan mengubah parameter pendukungnya sekaligus.`,
      stemMasalah: `Penerapan konsep ${judul} dan ${bridge} untuk merancang solusi teknologi tepat guna yang efisien dan terukur.`,
      stemSains: `Prinsip dan hukum dasar ${kategori.toLowerCase()} pada ${judul}.`,
      stemTeknologi: `Simulasi interaktif ${judul} sebagai alat uji purwarupa virtual.`,
      stemRekayasa: `Optimasi pengaturan parameter ${judul} agar memenuhi target kinerja.`,
      stemMatematika: `Pengukuran kuantitatif hubungan antarparameter pada ${judul}.`,
      stemKriteria: `Kriteria: Kinerja keluaran optimal dan stabil. Batasan: Beroperasi dalam rentang aman sistem ${judul}.`,
      t1: `Pengaturan parameter rendah pada ${judul}`,
      t2: `Pengaturan parameter menengah pada ${judul}`,
      t3: `Pengaturan parameter tinggi pada ${judul}`,
      t4: `Pengaturan kondisi batas / ekstrem pada ${judul}`
    };

    // Kalibrasi kedalaman bahasa & tabel berdasarkan jenjang (SMP, SMA, PT)
    const levelDepth = {
      smp: {
        fokus: "pola perubahan yang teramati secara visual dan penerapannya dalam kehidupan sehari-hari",
        analisis2: `Jelaskan penyebab perubahan tersebut secara sederhana serta kaitannya dengan konsep ${bridge}!`,
        transfer: `Jika kondisi lingkungan atau pengaturan pendukung pada simulasi ${judul} ikut diubah, apakah kesimpulanmu masih berlaku? Jelaskan!`
      },
      sma: {
        fokus: `hubungan kuantitatif maupun kualitatif antarvariabel serta mekanisme ${isFisika ? "fisis" : "biologis"}nya`,
        analisis2: `Jelaskan mekanisme ${isFisika ? "fisis" : "biologis"} yang mendasari pola data tersebut serta keterkaitannya dengan ${bridge}!`,
        transfer: `Jika variabel kontrol yang sebelumnya dipertahankan ikut diubah pada fenomena ${judul}, prediksikan perubahan hasilnya dan jelaskan batas keberlakuan kesimpulanmu!`
      },
      pt: {
        fokus: `kesesuaian keluaran model simulasi terhadap prediksi teoretis dan analisis kondisi batas (boundary conditions)`,
        analisis2: `Evaluasi konsistensi data simulasi dengan prinsip fundamental ${isFisika ? "fisika" : "biologi"} serta sintesis lintas disiplinnya dengan ${bridge}!`,
        transfer: `Analisis deviasi atau keterbatasan idealisasi model pada simulasi ${judul} ketika diuji pada rezim parameter ekstrem!`
      }
    }[jenjang];

    return {
      varBebas: ctx.varBebas,
      varTerikat: ctx.varTerikat,
      varKontrol: ctx.varKontrol,
      tujuan: {
        inkuiri: [
          `Menyelidiki pengaruh ${ctx.varBebas.toLowerCase()} terhadap ${ctx.varTerikat.toLowerCase()} pada simulasi ${judul}.`,
          `Menganalisis ${levelDepth.fokus} dan menguji hipotesis berdasarkan bukti pengamatan.`
        ],
        poe: [
          `Memprediksi perilaku fenomena ${judul} beserta alasan ilmiahnya sebelum menjalankan simulasi.`,
          `Mengamati hasil eksperimen virtual dan menjelaskan kesesuaian maupun perbedaan dengan prediksi awal.`
        ],
        miskonsepsi: [
          `Mengungkap konsepsi awal tentang ${judul} dan mengevaluasinya menggunakan bukti visual simulasi.`,
          `Merekonstruksi pemahaman ilmiah yang akurat mengenai ${judul} serta keterkaitannya dengan ${bridge}.`
        ],
        stem: [
          `Menganalisis masalah autentik yang melibatkan ${judul} dan ${bridge} melalui eksplorasi parameter simulasi.`,
          `Mengevaluasi alternatif konfigurasi parameter berdasarkan kriteria desain dan memilih solusi optimal.`
        ]
      },
      inkuiri: {
        pertanyaanApa: `Apa pengaruh perubahan ${ctx.varBebas.toLowerCase()} terhadap ${ctx.varTerikat.toLowerCase()} pada fenomena ${judul} ketika ${ctx.varKontrol.toLowerCase()} dijaga tetap?`,
        langkah: [
          `Pindai QR Code di pojok kanan atas untuk membuka simulasi ${judul}.`,
          `[Selaras Tujuan 1] Rancang dan lakukan 4 variasi pengujian parameter secara sistematis pada simulasi sambil menjaga variabel kontrol tetap.`,
          `[Selaras Tujuan 2] Catat data hasil pengamatan pada tabel penyelidikan untuk menganalisis pola hubungan dan menguji hipotesismu.`
        ],
        tabelHeader: ["Percobaan", "Variabel Bebas (X)", "Variabel Terikat (Y)", "Variabel Kontrol", "Hasil Pengamatan / Data"],
        tabelRows: [
          ["1", ctx.t1, "", "Tetap", ""],
          ["2", ctx.t2, "", "Tetap", ""],
          ["3", ctx.t3, "", "Tetap", ""],
          ["4", ctx.t4, "", "Tetap", ""]
        ],
        analisis: [
          `[Terkait Tujuan 1] Berdasarkan data tabel penyelidikan pada simulasi ${judul}, bagaimana pola hubungan antara variabel bebas dan variabel terikat?`,
          `[Terkait Tujuan 2] Apakah data simulasi mendukung atau menolak hipotesis awalmu? ${levelDepth.analisis2}`
        ],
        transfer: levelDepth.transfer
      },
      poe: {
        situasiAwal: ctx.poeSituasi,
        pertanyaanPrediksi: ctx.poePrediksi,
        langkah: [
          `Pastikan kamu telah menuliskan prediksi dan memilih tingkat keyakinan pada Bagian A SEBELUM menjalankan simulasi ${judul}.`,
          `[Selaras Tujuan 1] Jalankan 3 kondisi eksperimen pada simulasi ${judul} dan catat hasil pengamatannya berdampingan dengan prediksi awal.`,
          `[Selaras Tujuan 2] Bandingkan hasil observasi dengan prediksi untuk membangun penjelasan ilmiah yang utuh.`
        ],
        tabelHeader: ["Kondisi Eksperimen", "Prediksi Awal (Bagian A)", "Hasil Pengamatan Simulasi", "Kesesuaian & Bukti Data"],
        tabelRows: [
          [ctx.t1, "", "", ""],
          [ctx.t2, "", "", ""],
          [ctx.t3, "", "", ""]
        ],
        analisis: [
          `[Terkait Tujuan 1] Bandingkan prediksi awalmu dengan hasil pengamatan simulasi pada Bagian B: bagian mana yang sesuai dan bagian mana yang berbeda?`,
          `[Terkait Tujuan 2] ${levelDepth.analisis2}`
        ],
        miniPoe: `Fenomena Baru (Mini-POE): ${ctx.konflikSituasiBaru} Prediksikan hasil yang terjadi dan jelaskan apakah penjelasanmu pada Bagian C tetap konsisten berlaku di sini!`
      },
      konflik: {
        fenomena: `Dalam mempelajari ${judul}, sering muncul pemahaman intuitif: “${ctx.konflikKlaim}”`,
        pertanyaanDiagnostik: `Apakah kamu sependapat dengan pernyataan/intuisi tersebut terkait ${judul}? Tuliskan klaim awalmu, alasan atau gambaran yang mendasarinya, serta perkiraanmu jika kondisi pengujian diubah!`,
        langkah: [
          `Ungkapkan konsepsi awalmu secara jujur pada Bagian A sebelum membuka simulasi ${judul}.`,
          `[Selaras Tujuan 1] Jalankan 3 kondisi pengujian pada simulasi untuk menguji validitas konsepsi awalmu.`,
          `[Selaras Tujuan 2] Identifikasi secara spesifik letak kesesuaian maupun ketidaksesuaian antara konsepsi awal dengan bukti simulasi.`
        ],
        tabelHeader: ["Kondisi Simulasi", "Konsepsi Awal (Bagian A)", "Hasil & Bukti Simulasi", "Letak Kesesuaian / Ketidaksesuaian"],
        tabelRows: [
          [ctx.t1, "", "", ""],
          [ctx.t3, "", "", ""],
          [ctx.t4, "", "", ""]
        ],
        analisis: [
          `[Terkait Tujuan 1] Bagian manakah dari konsepsi awalmu pada Bagian A yang tidak mampu menjelaskan bukti simulasi pada tabel Bagian B? Jelaskan mengapa!`,
          `[Terkait Tujuan 2] Rekonstruksi konsepsi baru yang lebih tepat mengenai ${judul}! ${levelDepth.analisis2}`
        ],
        twoTierSkenario: `Situasi Baru: ${ctx.konflikSituasiBaru}`
      },
      stem: {
        masalahAutentik: `${ctx.stemMasalah} (Konteks misi simulasi: ${misi})`,
        sains: ctx.stemSains,
        teknologi: ctx.stemTeknologi,
        rekayasa: ctx.stemRekayasa,
        matematika: ctx.stemMatematika,
        kriteriaBatasan: ctx.stemKriteria,
        langkah: [
          `Analisis masalah autentik, keterkaitan fungsional S-T-E-M, serta kriteria dan batasan desain pada Bagian A.`,
          `[Selaras Tujuan 1] Uji 4 alternatif konfigurasi parameter pada simulasi ${judul} dan catat kinerjanya pada tabel.`,
          `[Selaras Tujuan 2] Bandingkan kinerja tiap alternatif terhadap kriteria desain untuk menetapkan keputusan solusi terbaik.`
        ],
        tabelHeader: ["Alternatif Rancangan", "Parameter Diubah", "Parameter Dipertahankan", "Hasil / Kinerja Simulasi", "Pemenuhan Kriteria & Batasan"],
        tabelRows: [
          ["Alternatif 1", ctx.t1, "Parameter kontrol tetap", "", ""],
          ["Alternatif 2", ctx.t2, "Parameter kontrol tetap", "", ""],
          ["Alternatif 3", ctx.t3, "Parameter kontrol tetap", "", ""],
          ["Alternatif 4", ctx.t4, "Parameter kontrol tetap", "", ""]
        ],
        analisis: [
          `[Terkait Tujuan 1] Bandingkan kinerja Alternatif 1–4 pada tabel: alternatif manakah yang memberikan hasil terbaik dan apa trade-off antarparameternya?`,
          `[Terkait Tujuan 2] Tetapkan keputusan rancangan terbaikmu dan jelaskan justifikasinya menggunakan prinsip ${judul} dan ${bridge}!`
        ],
        improvePrompt: `Identifikasi satu keterbatasan atau kelemahan dari alternatif rancangan yang kamu pilih, lalu usulkan langkah perbaikan desain (Improve)!`
      },
      lintasIlmu: `Jembatan Lintas Ilmu (${bridge}): ${bridgeDesc ? bridgeDesc + " — " : ""}Analisis keterkaitan prinsip kerja antara ${judul} dengan ${bridge}!`
    };
  }

  function getModuleProfile(mod, jenjang) {
    if (SPECIFIC_PROFILES[mod.judul] && SPECIFIC_PROFILES[mod.judul][jenjang]) {
      return SPECIFIC_PROFILES[mod.judul][jenjang];
    }
    return buildMetadataDrivenProfile(mod, jenjang);
  }


  // =========================================================================
  // 2B. PROFILING TERINTEGRASI 38 MODUL × 3 JENJANG × 3 PENDEKATAN
  // Data konten diambil dari blueprint profiling; alur pedagogis dibangun
  // sesuai jenjang dan identitas pendekatan, bukan sekadar mengganti istilah.
  // =========================================================================
  const MODULE_PROFILING_DATA = [
  {
    "title": "Kinematika Gerak",
    "scope": "posisi, perpindahan, kecepatan, percepatan, grafik GLB/GLBB, jatuh bebas, dan gerak parabola",
    "parameters": "kecepatan awal, percepatan, sudut, dan waktu",
    "outputs": "posisi, kecepatan, percepatan, lintasan, serta bentuk grafik",
    "conception": "Benda yang bergerak lebih cepat pasti memiliki percepatan lebih besar; di titik tertinggi gerak parabola semua komponen kecepatan nol.",
    "transfer": "Bandingkan grafik x-t dan v-t untuk GLB dan GLBB, lalu jelaskan arti kemiringan dan luas grafik."
  },
  {
    "title": "Hukum Newton dan Gerak Melingkar",
    "scope": "Hukum I–III Newton, diagram gaya bebas, gesekan statis-kinetis, dan gaya sentripetal",
    "parameters": "resultan gaya, massa, koefisien gesek, kelajuan, dan jari-jari",
    "outputs": "percepatan, gaya normal, gaya gesek, dan gaya sentripetal",
    "conception": "Gaya diperlukan agar benda terus bergerak; gaya aksi-reaksi saling meniadakan pada satu benda.",
    "transfer": "Bangun FBD untuk tiap kondisi, tentukan resultan gaya, dan jelaskan perubahan gerak ketika satu gaya atau parameter diubah."
  },
  {
    "title": "Energi Mekanik dan Energi Terbarukan",
    "scope": "usaha, energi kinetik/potensial, kekekalan energi, gesekan, daya, efisiensi, dan konversi energi terbarukan",
    "parameters": "ketinggian, massa, gesekan, debit, dan efisiensi",
    "outputs": "energi kinetik, potensial, termal, daya, dan energi keluaran",
    "conception": "Energi mekanik selalu kekal termasuk pada lintasan kasar; energi yang tidak tampak dianggap hilang.",
    "transfer": "Lacak perubahan bentuk energi dan buat neraca energi; bedakan kekekalan energi total dari kekekalan energi mekanik."
  },
  {
    "title": "Momentum Linear",
    "scope": "impuls, momentum, perubahan momentum, tumbukan 1D/2D, dan koefisien restitusi",
    "parameters": "massa, kecepatan awal, arah gerak, waktu kontak, dan koefisien restitusi",
    "outputs": "momentum tiap benda, momentum total, impuls, dan energi kinetik",
    "conception": "Benda yang lebih besar selalu memberi gaya lebih besar pada benda kecil saat tumbukan; momentum dan energi kinetik selalu sama-sama kekal.",
    "transfer": "Gunakan data sebelum-sesudah tumbukan untuk menguji momentum total dan membedakannya dari energi kinetik."
  },
  {
    "title": "Rotasi Benda Tegar",
    "scope": "torsi, momen inersia, energi rotasi-translasi, dan gerak menggelinding",
    "parameters": "gaya, lengan momen, distribusi massa, bentuk benda, dan kemiringan bidang",
    "outputs": "percepatan sudut, torsi, momen inersia, serta energi rotasi dan translasi",
    "conception": "Benda dengan massa sama selalu memiliki momen inersia sama; gaya lebih besar selalu menghasilkan rotasi lebih besar tanpa memperhatikan lengan momen.",
    "transfer": "Bandingkan torsi dan momen inersia; jelaskan mengapa distribusi massa memengaruhi percepatan sudut dan gerak menggelinding."
  },
  {
    "title": "Momentum Sudut",
    "scope": "kekekalan momentum sudut, perubahan momen inersia, presesi giroskop, dan gasing",
    "parameters": "momen inersia, laju sudut, torsi luar, dan orientasi sumbu",
    "outputs": "momentum sudut, laju rotasi, dan arah/perilaku sumbu putar",
    "conception": "Penari atau benda berputar mempercepat putaran karena memperoleh momentum sudut baru, bukan karena momen inersianya berubah.",
    "transfer": "Gunakan hubungan momentum sudut dan momen inersia untuk memprediksi perubahan laju sudut serta mengidentifikasi batas kekekalan."
  },
  {
    "title": "Kesetimbangan Benda Tegar",
    "scope": "kesetimbangan translasi dan rotasi, lengan momen, titik berat, dan stabilitas",
    "parameters": "besar/arah gaya, titik kerja gaya, posisi beban, dan geometri benda",
    "outputs": "resultan gaya, resultan torsi, posisi titik berat, dan kecenderungan berotasi",
    "conception": "Benda yang tidak berpindah pasti berada dalam kesetimbangan; gaya yang sama besar selalu menghasilkan torsi sama.",
    "transfer": "Susun diagram gaya dan torsi, lalu tentukan syarat kesetimbangan serta pengaruh posisi titik berat."
  },
  {
    "title": "Mekanika Fluida",
    "scope": "tekanan hidrostatis, Archimedes, kontinuitas, dan Bernoulli",
    "parameters": "kedalaman, massa jenis, volume tercelup, luas penampang, dan kecepatan aliran",
    "outputs": "tekanan, gaya apung, debit, dan tekanan/kecepatan fluida",
    "conception": "Benda lebih berat pasti tenggelam; fluida mengalir lebih cepat pada bagian sempit karena tekanannya lebih besar tanpa hubungan energi.",
    "transfer": "Hubungkan data simulasi dengan model tekanan, gaya apung, kontinuitas, dan Bernoulli; nyatakan asumsi model."
  },
  {
    "title": "Molekul dan Zat Padat",
    "scope": "kisi kristal 3D, ikatan, getaran termal, elastisitas, dan pita energi",
    "parameters": "suhu, gaya/deformasi, jarak antarpartikel, dan jenis struktur/material",
    "outputs": "amplitudo getaran, jarak kisi, respons elastis, serta karakter konduktivitas",
    "conception": "Atom dalam zat padat diam sepenuhnya; benda padat tidak berubah bentuk karena partikel tidak bergerak.",
    "transfer": "Hubungkan representasi partikel dengan sifat makroskopis; pada PT evaluasi keterbatasan model kisi dan pengantar pita energi."
  },
  {
    "title": "Principle of Least Action",
    "scope": "aksi, lintasan stasioner, prinsip variasional, dan kaitan mekanika klasik-modern",
    "parameters": "lintasan kandidat, waktu tempuh, energi kinetik/potensial, dan kondisi batas",
    "outputs": "nilai aksi atau besaran pembanding lintasan dan lintasan stasioner",
    "conception": "Partikel selalu memilih lintasan geometris terpendek; aksi terkecil selalu berarti jarak terpendek.",
    "transfer": "Gunakan visualisasi lintasan untuk membedakan panjang lintasan, waktu, dan aksi; tekankan bahwa prinsip umum adalah aksi stasioner, bukan selalu minimum."
  },
  {
    "title": "Gelombang dan Bunyi",
    "scope": "perambatan gelombang mekanik, parameter gelombang, superposisi dasar, dan efek Doppler",
    "parameters": "frekuensi sumber, amplitudo, tegangan/medium, serta kecepatan relatif sumber-pengamat",
    "outputs": "panjang gelombang, cepat rambat, periode, dan frekuensi teramati",
    "conception": "Amplitudo lebih besar membuat gelombang merambat lebih cepat; bunyi sirene berubah frekuensi karena sumber mengubah frekuensi pancarnya.",
    "transfer": "Pisahkan sifat sumber, medium, dan pengamat; interpretasikan pola gelombang dan perubahan frekuensi."
  },
  {
    "title": "Hukum I Termodinamika & Teori Kinetik",
    "scope": "tumbukan partikel gas, suhu, kalorimetri, usaha gas, energi dalam, dan Hukum I",
    "parameters": "suhu, volume, tekanan, jumlah partikel/mol, dan lintasan proses",
    "outputs": "energi kinetik rata-rata, tekanan, kalor, usaha, dan perubahan energi dalam",
    "conception": "Suhu adalah jumlah kalor; gas yang mengembang selalu melakukan usaha positif pada sistem menurut semua konvensi.",
    "transfer": "Bangun neraca energi dengan konvensi tanda eksplisit; hubungkan model mikroskopik tumbukan dengan variabel makroskopik."
  },
  {
    "title": "Hukum II Termodinamika",
    "scope": "arah proses spontan, mesin kalor, pompa kalor, efisiensi, dan entropi",
    "parameters": "suhu reservoir, kalor masuk/keluar, kerja, dan jumlah keadaan/parameter proses",
    "outputs": "efisiensi, COP, arah aliran energi, dan perubahan entropi",
    "conception": "Mesin kalor dapat mengubah seluruh kalor menjadi kerja dalam siklus; entropi selalu berarti energi yang hilang.",
    "transfer": "Gunakan diagram aliran energi dan batas sistem; pada PT bedakan entropi sistem, lingkungan, dan total."
  },
  {
    "title": "Hukum Gauss, Medan Listrik, Hukum Biot-Savart",
    "scope": "fluks listrik, permukaan Gauss, medan listrik, dan medan magnet akibat arus",
    "parameters": "muatan, geometri permukaan, jarak, arus, dan bentuk elemen arus",
    "outputs": "fluks, distribusi medan listrik, dan medan magnet",
    "conception": "Fluks listrik hanya bergantung pada besar medan di satu titik; medan magnet arus selalu seragam melingkar pada semua geometri.",
    "transfer": "Bedakan medan lokal dari fluks total; gunakan simetri sebagai syarat penerapan bentuk sederhana Hukum Gauss."
  },
  {
    "title": "Kemagnetan",
    "scope": "medan magnet, gaya Lorentz, kaidah tangan kanan, dan induksi magnetik",
    "parameters": "muatan/arus, kecepatan, orientasi medan, dan kuat medan",
    "outputs": "arah dan besar gaya Lorentz serta lintasan partikel",
    "conception": "Muatan bergerak selalu dipercepat searah medan magnet; gaya magnet melakukan usaha pada partikel bermuatan.",
    "transfer": "Gunakan vektor untuk menentukan arah gaya; bedakan perubahan arah gerak dari perubahan energi kinetik."
  },
  {
    "title": "Hukum Ampere, Faraday, dan Persamaan Maxwell",
    "scope": "hubungan arus-medan magnet, fluks berubah, GGL induksi, dan sintesis Maxwell",
    "parameters": "arus, geometri lintasan, luas/orientasi kumparan, dan laju perubahan medan/fluks",
    "outputs": "medan magnet, sirkulasi medan, fluks, dan GGL/arus induksi",
    "conception": "Induksi terjadi karena adanya medan magnet saja; arus induksi selalu muncul tanpa perubahan fluks.",
    "transfer": "Bangun hubungan sebab-akibat dari perubahan fluks; pada PT telaah bentuk integral/diferensial dan kondisi simetri."
  },
  {
    "title": "Gelombang Elektromagnetik",
    "scope": "medan listrik dan magnet transversal, arah rambat, spektrum, dan energi radiasi",
    "parameters": "frekuensi, panjang gelombang, amplitudo, dan medium",
    "outputs": "arah E, B, rambat, serta hubungan frekuensi-panjang gelombang",
    "conception": "Gelombang elektromagnetik memerlukan medium; medan E dan B berosilasi sejajar arah rambat.",
    "transfer": "Gunakan representasi tiga vektor saling tegak lurus; evaluasi model gelombang bidang dan spektrum."
  },
  {
    "title": "Relativitas",
    "scope": "postulat Einstein, dilatasi waktu, kontraksi panjang, dan ruang-waktu",
    "parameters": "kecepatan relatif, interval waktu, panjang benda, dan kerangka acuan",
    "outputs": "waktu wajar, panjang terukur, dan urutan kejadian",
    "conception": "Dilatasi waktu hanya efek jam rusak; kontraksi panjang adalah perubahan fisik yang diamati semua pengamat secara sama.",
    "transfer": "Gunakan diagram kerangka acuan dan eksperimen pikiran; pada PT telaah transformasi Lorentz dan simultanitas."
  },
  {
    "title": "Bilangan Imajiner dalam Fisika",
    "scope": "bilangan kompleks, rotasi bidang kompleks, rumus Euler, gelombang, dan fungsi gelombang",
    "parameters": "sudut fase, amplitudo, frekuensi, dan representasi kompleks",
    "outputs": "bagian real-imajiner, modulus, fase, dan evolusi fase",
    "conception": "Bilangan imajiner tidak memiliki makna fisik sehingga tidak dapat membantu mendeskripsikan besaran terukur.",
    "transfer": "Hubungkan representasi kompleks dengan observabel real; pada PT jelaskan peran fase dan amplitudo dalam formalisme kuantum."
  },
  {
    "title": "Fenomena Kuantum",
    "scope": "dualisme gelombang-partikel, fungsi gelombang, tunneling, dan superposisi",
    "parameters": "energi partikel, lebar/tinggi penghalang, kondisi pengukuran, dan keadaan awal",
    "outputs": "pola probabilitas, transmisi, dan hasil pengukuran",
    "conception": "Partikel harus selalu memiliki lintasan klasik yang diketahui; pengukuran hanya membaca sifat yang sudah pasti tanpa memengaruhi deskripsi keadaan.",
    "transfer": "Gunakan probabilitas dan interpretasi fungsi gelombang; hindari memvisualisasikan fungsi gelombang sebagai lintasan atau gelombang material biasa."
  },
  {
    "title": "Genetika Dasar",
    "scope": "DNA, kromosom, gen, alel, dominansi-resesivitas, dan persilangan Mendel",
    "parameters": "genotipe induk, alel, dan kombinasi gamet",
    "outputs": "rasio genotipe/fenotipe dan peluang keturunan",
    "conception": "Sifat dominan selalu lebih umum/lebih kuat; alel resesif menghilang ketika ada alel dominan.",
    "transfer": "Bedakan genotipe, fenotipe, peluang, dan frekuensi; gunakan kotak Punnett sebagai model probabilistik."
  },
  {
    "title": "Genetika Lanjut",
    "scope": "ekspresi gen, sintesis protein, mutasi, crossing-over, dan genetika populasi",
    "parameters": "urutan DNA, regulasi ekspresi, jenis mutasi, frekuensi alel, dan rekombinasi",
    "outputs": "RNA/protein, variasi genetik, frekuensi genotipe/alel",
    "conception": "Satu gen selalu menghasilkan satu sifat sederhana; mutasi selalu merugikan; individu berevolusi karena kebutuhan.",
    "transfer": "Hubungkan skala molekuler, individu, dan populasi; pada PT evaluasi asumsi model Hardy-Weinberg dan seleksi."
  },
  {
    "title": "Virus",
    "scope": "struktur kapsid, DNA/RNA, reseptor inang, siklus litik dan lisogenik",
    "parameters": "jenis virus/inang, reseptor, dan kondisi siklus",
    "outputs": "tahap infeksi, replikasi, lisis, dan integrasi genom",
    "conception": "Virus adalah sel hidup yang membelah sendiri; semua virus memiliki DNA dan menggunakan satu siklus yang sama.",
    "transfer": "Bedakan replikasi virus dari pembelahan sel; telaah ketergantungan virus pada mesin sel inang."
  },
  {
    "title": "Sel Makhluk Hidup (2D & 3D)",
    "scope": "sel prokariotik/eukariotik, organel, membran, dan fungsi struktur sel",
    "parameters": "tipe sel, keberadaan organel, dan kondisi lingkungan",
    "outputs": "lokasi proses, transport membran, dan fungsi organel",
    "conception": "Semua sel memiliki inti dan organel bermembran; organel bekerja secara terpisah.",
    "transfer": "Hubungkan struktur-fungsi dan aliran materi/energi; pada PT analisis kompartementalisasi dan membran."
  },
  {
    "title": "Protista",
    "scope": "keanekaragaman protista, cara memperoleh nutrisi, dan alat gerak",
    "parameters": "jenis protista, kondisi lingkungan, dan struktur gerak",
    "outputs": "pola gerak, bentuk tubuh, dan strategi memperoleh energi",
    "conception": "Semua protista adalah hewan mikroskopis; semua alga termasuk tumbuhan sejati.",
    "transfer": "Gunakan bukti ciri seluler dan filogenetik; hindari klasifikasi hanya berdasarkan kemiripan visual."
  },
  {
    "title": "Kingdom Animalia",
    "scope": "filogeni, simetri tubuh, selom, perkembangan embrio, dan keragaman hewan",
    "parameters": "ciri anatomi, pola perkembangan, dan karakter turunan",
    "outputs": "pola kekerabatan dan pengelompokan filogenetik",
    "conception": "Hewan dikelompokkan hanya berdasarkan habitat atau ukuran; organisme yang mirip pasti berkerabat dekat.",
    "transfer": "Bangun pohon kekerabatan dari karakter; pada PT bedakan homologi, analogi, dan karakter turunan bersama."
  },
  {
    "title": "Sistem Gerak (2D & 3D)",
    "scope": "rangka, sendi, kontraksi aktin-miosin, dan gerak hewan",
    "parameters": "beban, posisi sendi, aktivitas saraf, dan interaksi aktin-miosin",
    "outputs": "sudut gerak, gaya otot, dan perubahan panjang sarkomer",
    "conception": "Otot menarik dan mendorong tulang; kontraksi otot terjadi karena filamen aktin dan miosin memendek.",
    "transfer": "Hubungkan skala molekuler, jaringan, dan sistem gerak; analisis peran ATP dan Ca2+."
  },
  {
    "title": "Sistem Pencernaan dan Nutrisi",
    "scope": "pencernaan mekanis/enzimatis, enzim, penyerapan vili, dan variasi hewan",
    "parameters": "jenis makanan, enzim, pH, dan luas permukaan penyerapan",
    "outputs": "pemecahan makromolekul dan penyerapan nutrien",
    "conception": "Makanan berubah menjadi energi secara langsung di lambung; semua nutrien diserap di lambung.",
    "transfer": "Hubungkan struktur organ, katalisis enzim, dan transport membran; pada PT evaluasi kinetika enzim."
  },
  {
    "title": "Sistem Pertukaran Gas (2D & 3D)",
    "scope": "ventilasi, difusi gas, alveolus, insang, trakea, dan paru-paru",
    "parameters": "gradien tekanan parsial, luas permukaan, ketebalan membran, dan ventilasi",
    "outputs": "arah/laju difusi O2 dan CO2 serta perubahan volume rongga dada",
    "conception": "Paru-paru mengisi udara karena udara ditarik oleh paru; pertukaran gas terjadi karena oksigen aktif dipompa masuk darah.",
    "transfer": "Bedakan ventilasi, difusi, dan transport gas; analisis gradien tekanan parsial dan adaptasi struktur."
  },
  {
    "title": "Sistem Sirkulasi",
    "scope": "peredaran sistemik/pulmonalis, siklus jantung, darah, dan variasi vertebrata",
    "parameters": "frekuensi jantung, volume sekuncup, resistansi, dan tipe jantung",
    "outputs": "aliran darah, tekanan, dan distribusi oksigen",
    "conception": "Darah di sisi kanan dan kiri jantung bercampur normal; arteri selalu membawa darah kaya oksigen.",
    "transfer": "Hubungkan struktur, tekanan, dan arah aliran; pada PT analisis curah jantung dan regulasi."
  },
  {
    "title": "Osmoregulasi dan Ekskresi",
    "scope": "nefron, filtrasi, reabsorpsi, augmentasi, serta regulasi air/ion",
    "parameters": "tekanan filtrasi, permeabilitas, hormon, dan konsentrasi zat terlarut",
    "outputs": "volume/komposisi urin dan keseimbangan air-ion",
    "conception": "Ginjal menyaring darah lalu semua hasil filtrasi dibuang; urin terbentuk hanya dari air berlebih.",
    "transfer": "Bedakan filtrasi, reabsorpsi selektif, dan sekresi; pada PT telaah neraca zat dan umpan balik hormonal."
  },
  {
    "title": "Sistem Reproduksi",
    "scope": "anatomi reproduksi, gametogenesis, hormon, siklus menstruasi, fertilisasi, dan blastula",
    "parameters": "kadar hormon, tahap siklus, dan kondisi gamet",
    "outputs": "perubahan folikel/endometrium, pembentukan gamet, dan perkembangan embrio",
    "conception": "Menstruasi adalah keluarnya sel telur; fertilisasi terjadi di uterus; semua tahap siklus dikendalikan satu hormon.",
    "transfer": "Integrasikan regulasi endokrin, meiosis, dan perkembangan; gunakan bahasa ilmiah yang tepat dan sensitif."
  },
  {
    "title": "Sistem Saraf",
    "scope": "potensial aksi, sinapsis, refleks, gerak sadar, evolusi, dan sistem saraf manusia",
    "parameters": "intensitas rangsang, kanal ion, mielin, neurotransmiter, dan jalur saraf",
    "outputs": "potensial membran, frekuensi impuls, dan waktu/jalur respons",
    "conception": "Impuls saraf adalah aliran zat dari otak ke otot; impuls makin kuat jika amplitudo potensial aksi makin besar.",
    "transfer": "Hubungkan ion-channel, potensial aksi, sinapsis, dan sistem; pada PT analisis kinetika kanal dan integrasi jaringan."
  },
  {
    "title": "Sistem Sensori",
    "scope": "reseptor, transduksi, penglihatan, pendengaran, penciuman, pengecap, dan peraba",
    "parameters": "jenis rangsang, intensitas, frekuensi, dan adaptasi reseptor",
    "outputs": "respons reseptor, impuls saraf, dan persepsi",
    "conception": "Mata melihat karena mengeluarkan sinar; semua reseptor merespons semua jenis rangsang.",
    "transfer": "Bedakan stimulus, transduksi, impuls, dan interpretasi saraf; evaluasi batas model persepsi."
  },
  {
    "title": "Fisiologi Tumbuhan",
    "scope": "transport xilem/floem, stomata, fotosintesis, dan hormon tumbuhan",
    "parameters": "intensitas cahaya, ketersediaan air, kelembapan, dan hormon",
    "outputs": "laju transpirasi, aliran air/floem, pertukaran gas, dan respons pertumbuhan",
    "conception": "Air naik di xilem hanya karena akar mendorong; floem selalu mengalir ke atas; stomata terbuka terus saat terang.",
    "transfer": "Integrasikan mekanisme fisik, osmotik, dan regulasi hormonal; bedakan sumber dan arah aliran."
  },
  {
    "title": "Fotosintesis & Reproduksi Tumbuhan",
    "scope": "reaksi terang, siklus Calvin, penyerbukan, pembuahan ganda, dan siklus hidup",
    "parameters": "spektrum/intensitas cahaya, CO2, air, dan faktor reproduksi",
    "outputs": "O2, ATP/NADPH, fiksasi karbon, dan keberhasilan reproduksi",
    "conception": "O2 fotosintesis berasal dari CO2; tumbuhan mengambil makanan jadi dari tanah; penyerbukan sama dengan pembuahan.",
    "transfer": "Hubungkan reaksi biokimia dan reproduksi; pada PT analisis aliran elektron/karbon dan batas model."
  },
  {
    "title": "Tumbuhan Berbiji & Tak Berbiji",
    "scope": "lumut, paku, tumbuhan berbiji terbuka/tertutup, klasifikasi, dan pergiliran keturunan",
    "parameters": "kelompok tumbuhan, kondisi habitat, dan tahap siklus hidup",
    "outputs": "fase gametofit/sporofit, struktur reproduksi, dan ciri adaptasi",
    "conception": "Semua tumbuhan berkembang biak dengan biji; paku dan lumut adalah kelompok yang sama karena tidak berbunga.",
    "transfer": "Gunakan diagram siklus hidup dan karakter reproduksi; analisis perubahan dominansi generasi dan adaptasi."
  },
  {
    "title": "Ekologi Komunitas",
    "scope": "predasi, kompetisi, simbiosis, jaring makanan, dan suksesi",
    "parameters": "ukuran populasi, sumber daya, gangguan, dan kondisi lingkungan",
    "outputs": "kelimpahan, interaksi, aliran energi, dan komposisi komunitas",
    "conception": "Predator selalu menurunkan populasi mangsa secara permanen; satu spesies dapat berubah tanpa memengaruhi jejaring.",
    "transfer": "Analisis hubungan sebab-akibat nonlinier, umpan balik, dan skala waktu; pada PT evaluasi asumsi model ekologi."
  }
];

  // Profil masalah autentik dan konteks rekayasa khusus per modul dan jenjang.
  // Dua modul dengan profil mendalam lama (Fotosintesis & Reproduksi Tumbuhan; Sistem Saraf) dipertahankan.
  const AUTHENTIC_ENGINEERING_PROFILES = [
  {
    "title": "Kinematika Gerak",
    "authenticProblem": {
      "smp": {
        "problem": "Di depan gerbang sekolah, kendaraan kadang melaju terlalu cepat. Sekolah perlu menentukan jarak penempatan tanda peringatan agar pengemudi memiliki cukup waktu untuk memperlambat kendaraan.",
        "engineeringContext": "Merancang prototipe zona pengingat kecepatan berbasis jarak dan waktu tempuh; bandingkan gerak kendaraan pada beberapa kecepatan untuk menentukan jarak penempatan tanda.",
        "criteria": [
          "Pengemudi memiliki waktu cukup untuk merespons.",
          "Tanda terlihat jelas dan ditempatkan pada jarak yang sesuai.",
          "Rancangan mudah diterapkan di lingkungan sekolah."
        ],
        "alternatives": [
          "Kecepatan rendah dengan tanda dekat gerbang",
          "Kecepatan sedang dengan tanda pada jarak menengah",
          "Kecepatan lebih tinggi dengan tanda pada jarak lebih jauh"
        ]
      },
      "sma": {
        "problem": "Kawasan industri memerlukan pengaturan kecepatan kendaraan pada jalur dengan tanjakan, turunan, dan persimpangan. Sistem perlu memperkirakan posisi dan perubahan gerak kendaraan.",
        "engineeringContext": "Merancang sistem pemantauan gerak dengan model GLB, GLBB, dan gerak parabola untuk memperkirakan posisi, kecepatan, percepatan, serta jarak pengereman.",
        "criteria": [
          "Prediksi posisi dan waktu tiba memenuhi ketelitian yang ditetapkan.",
          "Sistem mengidentifikasi kondisi percepatan dan perlambatan.",
          "Model dinyatakan valid hanya pada kondisi lintasan yang ditentukan."
        ],
        "alternatives": [
          "Model GLB pada jalur datar",
          "Model GLBB untuk perlambatan",
          "Model lintasan dengan perubahan kemiringan atau kondisi awal"
        ]
      },
      "pt": {
        "problem": "Kawasan industri memerlukan pengaturan kecepatan kendaraan pada jalur dengan tanjakan, turunan, dan persimpangan. Sistem perlu memperkirakan posisi dan perubahan gerak kendaraan.",
        "engineeringContext": "Merancang sistem pemantauan gerak dengan model GLB, GLBB, dan gerak parabola untuk memperkirakan posisi, kecepatan, percepatan, serta jarak pengereman.",
        "criteria": [
          "Prediksi posisi dan waktu tiba memenuhi ketelitian yang ditetapkan.",
          "Sistem mengidentifikasi kondisi percepatan dan perlambatan.",
          "Model dinyatakan valid hanya pada kondisi lintasan yang ditentukan."
        ],
        "alternatives": [
          "Model GLB pada jalur datar",
          "Model GLBB untuk perlambatan",
          "Model lintasan dengan perubahan kemiringan atau kondisi awal"
        ]
      }
    }
  },
  {
    "title": "Hukum Newton dan Gerak Melingkar",
    "authenticProblem": {
      "smp": {
        "problem": "Rak buku perpustakaan mudah bergeser ketika didorong atau saat lantai dibersihkan. Sekolah membutuhkan alas antigeser agar rak tetap stabil.",
        "engineeringContext": "Merancang alas rak dengan membandingkan bahan permukaan dan pengaruh gaya dorong terhadap gerak rak.",
        "criteria": [
          "Rak tidak mudah bergeser saat mendapat dorongan ringan.",
          "Alas tidak merusak lantai.",
          "Bahan mudah dipasang dan diperoleh."
        ],
        "alternatives": [
          "Alas berbahan licin",
          "Alas berbahan bertekstur sedang",
          "Alas berbahan berdaya cengkeram tinggi"
        ]
      },
      "sma": {
        "problem": "Wahana permainan berputar harus menjaga penumpang tetap aman pada berbagai kecepatan operasi. Perancang perlu mempertimbangkan gaya sentripetal, gaya normal, dan gesekan.",
        "engineeringContext": "Merancang sistem gerak melingkar dan pengaman wahana dengan menentukan batas kecepatan, jari-jari lintasan, dan kebutuhan gaya gesek.",
        "criteria": [
          "Penumpang tetap mengikuti lintasan yang dirancang.",
          "Gaya kontak berada dalam batas rancangan.",
          "Sistem stabil pada variasi massa dan kecepatan."
        ],
        "alternatives": [
          "Kecepatan rendah pada jari-jari besar",
          "Kecepatan menengah pada jari-jari tetap",
          "Kecepatan lebih tinggi dengan evaluasi batas gaya"
        ]
      },
      "pt": {
        "problem": "Wahana permainan berputar harus menjaga penumpang tetap aman pada berbagai kecepatan operasi. Perancang perlu mempertimbangkan gaya sentripetal, gaya normal, dan gesekan.",
        "engineeringContext": "Merancang sistem gerak melingkar dan pengaman wahana dengan menentukan batas kecepatan, jari-jari lintasan, dan kebutuhan gaya gesek.",
        "criteria": [
          "Penumpang tetap mengikuti lintasan yang dirancang.",
          "Gaya kontak berada dalam batas rancangan.",
          "Sistem stabil pada variasi massa dan kecepatan."
        ],
        "alternatives": [
          "Kecepatan rendah pada jari-jari besar",
          "Kecepatan menengah pada jari-jari tetap",
          "Kecepatan lebih tinggi dengan evaluasi batas gaya"
        ]
      }
    }
  },
  {
    "title": "Energi Mekanik dan Energi Terbarukan",
    "authenticProblem": {
      "smp": {
        "problem": "Sekolah di daerah yang sering mengalami pemadaman membutuhkan sumber energi alternatif untuk menyalakan lampu halaman.",
        "engineeringContext": "Merancang pembangkit listrik sederhana berbasis kincir air atau panel surya mini; bandingkan energi masukan, keluaran, dan faktor yang memengaruhi efisiensi.",
        "criteria": [
          "Energi keluaran mencukupi kebutuhan lampu sasaran.",
          "Sumber energi tersedia di lingkungan.",
          "Sistem mudah dirawat dan aman."
        ],
        "alternatives": [
          "Kincir air dengan aliran rendah",
          "Kincir air dengan aliran lebih besar",
          "Panel surya mini pada kondisi penyinaran berbeda"
        ]
      },
      "sma": {
        "problem": "Desa dengan aliran sungai kecil ingin mengembangkan pembangkit mikrohidro, tetapi debit air berubah menurut musim dan lokasi.",
        "engineeringContext": "Mengoptimalkan turbin mikrohidro berdasarkan debit, ketinggian jatuh air, efisiensi konversi, dan kebutuhan daya.",
        "criteria": [
          "Daya keluaran memenuhi kebutuhan minimum.",
          "Efisiensi konversi ditingkatkan.",
          "Dampak pada aliran dan ekosistem sungai diminimalkan."
        ],
        "alternatives": [
          "Debit rendah dan head rendah",
          "Debit sedang dengan head tetap",
          "Debit bervariasi dan pilihan geometri turbin"
        ]
      },
      "pt": {
        "problem": "Desa dengan aliran sungai kecil ingin mengembangkan pembangkit mikrohidro, tetapi debit air berubah menurut musim dan lokasi.",
        "engineeringContext": "Mengoptimalkan turbin mikrohidro berdasarkan debit, ketinggian jatuh air, efisiensi konversi, dan kebutuhan daya.",
        "criteria": [
          "Daya keluaran memenuhi kebutuhan minimum.",
          "Efisiensi konversi ditingkatkan.",
          "Dampak pada aliran dan ekosistem sungai diminimalkan."
        ],
        "alternatives": [
          "Debit rendah dan head rendah",
          "Debit sedang dengan head tetap",
          "Debit bervariasi dan pilihan geometri turbin"
        ]
      }
    }
  },
  {
    "title": "Momentum Linear",
    "authenticProblem": {
      "smp": {
        "problem": "Paket ekspedisi sering rusak akibat benturan selama pengangkutan. Perusahaan membutuhkan kemasan yang dapat mengurangi dampak benturan.",
        "engineeringContext": "Merancang bantalan pelindung paket dengan membandingkan bahan dan ketebalan; uji pengaruh waktu tumbukan dan perubahan kecepatan.",
        "criteria": [
          "Mengurangi risiko kerusakan benda di dalam kemasan.",
          "Bahan mudah diperoleh dan aman.",
          "Biaya pembuatan rendah."
        ],
        "alternatives": [
          "Bantalan tipis dan kaku",
          "Bantalan lebih tebal dan lentur",
          "Kombinasi lapisan bahan berbeda"
        ]
      },
      "sma": {
        "problem": "Kendaraan listrik membutuhkan sistem keselamatan yang mengurangi dampak tumbukan pada penumpang dan komponen baterai.",
        "engineeringContext": "Merancang zona deformasi kendaraan dengan mempertimbangkan impuls, perubahan momentum, waktu tumbukan, massa, dan koefisien restitusi.",
        "criteria": [
          "Gaya rata-rata tumbukan dapat dikurangi.",
          "Struktur mampu menyerap energi secara terkendali.",
          "Perlindungan penumpang dan baterai diprioritaskan."
        ],
        "alternatives": [
          "Zona deformasi pendek dan kaku",
          "Zona deformasi lebih panjang",
          "Struktur berlapis dengan karakter deformasi berbeda"
        ]
      },
      "pt": {
        "problem": "Kendaraan listrik membutuhkan sistem keselamatan yang mengurangi dampak tumbukan pada penumpang dan komponen baterai.",
        "engineeringContext": "Merancang zona deformasi kendaraan dengan mempertimbangkan impuls, perubahan momentum, waktu tumbukan, massa, dan koefisien restitusi.",
        "criteria": [
          "Gaya rata-rata tumbukan dapat dikurangi.",
          "Struktur mampu menyerap energi secara terkendali.",
          "Perlindungan penumpang dan baterai diprioritaskan."
        ],
        "alternatives": [
          "Zona deformasi pendek dan kaku",
          "Zona deformasi lebih panjang",
          "Struktur berlapis dengan karakter deformasi berbeda"
        ]
      }
    }
  },
  {
    "title": "Rotasi Benda Tegar",
    "authenticProblem": {
      "smp": {
        "problem": "Petugas kebersihan kesulitan memindahkan pot tanaman besar. Menggeser pot berisiko merusak lantai.",
        "engineeringContext": "Merancang alat pemindah pot menggunakan roda atau rol; bandingkan posisi roda, ukuran roda, dan distribusi beban.",
        "criteria": [
          "Beban dapat dipindahkan dengan gaya lebih kecil.",
          "Alat stabil dan tidak mudah terguling.",
          "Lantai tidak rusak."
        ],
        "alternatives": [
          "Roda kecil dekat pusat beban",
          "Roda lebih besar",
          "Empat roda dengan distribusi beban merata"
        ]
      },
      "sma": {
        "problem": "Produsen kendaraan roda dua ingin mengembangkan roda dengan respons akselerasi baik, stabil, dan efisien pada berbagai kondisi jalan.",
        "engineeringContext": "Mengoptimalkan distribusi massa roda dan karakteristik rotasinya dengan mempertimbangkan momen inersia, torsi, energi rotasi, dan gerak menggelinding.",
        "criteria": [
          "Respons akselerasi memenuhi kebutuhan.",
          "Stabilitas tetap terjaga.",
          "Massa dan energi untuk memutar roda ditekan tanpa mengorbankan kekuatan."
        ],
        "alternatives": [
          "Massa terkonsentrasi dekat sumbu",
          "Massa tersebar di tepi roda",
          "Distribusi massa antara pusat dan tepi"
        ]
      },
      "pt": {
        "problem": "Produsen kendaraan roda dua ingin mengembangkan roda dengan respons akselerasi baik, stabil, dan efisien pada berbagai kondisi jalan.",
        "engineeringContext": "Mengoptimalkan distribusi massa roda dan karakteristik rotasinya dengan mempertimbangkan momen inersia, torsi, energi rotasi, dan gerak menggelinding.",
        "criteria": [
          "Respons akselerasi memenuhi kebutuhan.",
          "Stabilitas tetap terjaga.",
          "Massa dan energi untuk memutar roda ditekan tanpa mengorbankan kekuatan."
        ],
        "alternatives": [
          "Massa terkonsentrasi dekat sumbu",
          "Massa tersebar di tepi roda",
          "Distribusi massa antara pusat dan tepi"
        ]
      }
    }
  },
  {
    "title": "Momentum Sudut",
    "authenticProblem": {
      "smp": {
        "problem": "Gasing permainan tradisional sering cepat berhenti berputar. Siswa ingin mengetahui bentuk dan cara penggunaan gasing yang membuat putarannya lebih lama.",
        "engineeringContext": "Merancang gasing dengan variasi bentuk, distribusi massa, dan ukuran; bandingkan lama putaran serta kestabilan sumbu.",
        "criteria": [
          "Gasing berputar lebih lama.",
          "Sumbu putaran relatif stabil.",
          "Mudah dibuat dari bahan sederhana."
        ],
        "alternatives": [
          "Gasing bermassa terkumpul dekat sumbu",
          "Gasing bermassa tersebar ke tepi",
          "Gasing dengan bentuk dan distribusi massa berbeda"
        ]
      },
      "sma": {
        "problem": "Satelit kecil memerlukan pengendalian orientasi tanpa menggunakan bahan bakar secara terus-menerus.",
        "engineeringContext": "Merancang sistem reaction wheel dengan variasi momen inersia dan kecepatan rotasi untuk mengubah orientasi satelit melalui pertukaran momentum sudut.",
        "criteria": [
          "Perubahan orientasi dapat dikendalikan.",
          "Konsumsi energi sesuai batas rancangan.",
          "Sistem mampu mempertahankan orientasi sasaran."
        ],
        "alternatives": [
          "Roda reaksi bermomen inersia rendah",
          "Roda reaksi bermomen inersia lebih tinggi",
          "Variasi kecepatan dan arah putaran roda"
        ]
      },
      "pt": {
        "problem": "Satelit kecil memerlukan pengendalian orientasi tanpa menggunakan bahan bakar secara terus-menerus.",
        "engineeringContext": "Merancang sistem reaction wheel dengan variasi momen inersia dan kecepatan rotasi untuk mengubah orientasi satelit melalui pertukaran momentum sudut.",
        "criteria": [
          "Perubahan orientasi dapat dikendalikan.",
          "Konsumsi energi sesuai batas rancangan.",
          "Sistem mampu mempertahankan orientasi sasaran."
        ],
        "alternatives": [
          "Roda reaksi bermomen inersia rendah",
          "Roda reaksi bermomen inersia lebih tinggi",
          "Variasi kecepatan dan arah putaran roda"
        ]
      }
    }
  },
  {
    "title": "Kesetimbangan Benda Tegar",
    "authenticProblem": {
      "smp": {
        "problem": "Rak tanaman bertingkat di sekolah sering miring atau terjatuh ketika pot diletakkan di bagian tepi.",
        "engineeringContext": "Merancang rak tanaman stabil dengan mengatur posisi kaki, letak pot, dan distribusi beban.",
        "criteria": [
          "Rak tidak mudah terguling.",
          "Mampu menahan beban beberapa pot.",
          "Penggunaan bahan tetap hemat."
        ],
        "alternatives": [
          "Pot ditempatkan di tengah",
          "Pot ditempatkan pada sisi rak",
          "Kaki rak diperlebar dan beban didistribusikan"
        ]
      },
      "sma": {
        "problem": "Jembatan penyeberangan sederhana membutuhkan struktur penyangga yang aman terhadap beban pejalan kaki.",
        "engineeringContext": "Merancang model struktur jembatan dengan menganalisis gaya, torsi, titik berat, dan distribusi beban pada penyangga.",
        "criteria": [
          "Resultan gaya dan torsi memenuhi syarat kesetimbangan.",
          "Struktur tidak cenderung terguling atau berotasi.",
          "Material digunakan secara efisien."
        ],
        "alternatives": [
          "Struktur dengan satu titik penyangga sederhana",
          "Struktur dengan dua penyangga",
          "Struktur dengan penyangga tambahan atau posisi beban berbeda"
        ]
      },
      "pt": {
        "problem": "Jembatan penyeberangan sederhana membutuhkan struktur penyangga yang aman terhadap beban pejalan kaki.",
        "engineeringContext": "Merancang model struktur jembatan dengan menganalisis gaya, torsi, titik berat, dan distribusi beban pada penyangga.",
        "criteria": [
          "Resultan gaya dan torsi memenuhi syarat kesetimbangan.",
          "Struktur tidak cenderung terguling atau berotasi.",
          "Material digunakan secara efisien."
        ],
        "alternatives": [
          "Struktur dengan satu titik penyangga sederhana",
          "Struktur dengan dua penyangga",
          "Struktur dengan penyangga tambahan atau posisi beban berbeda"
        ]
      }
    }
  },
  {
    "title": "Mekanika Fluida",
    "authenticProblem": {
      "smp": {
        "problem": "Tanaman kebun sekolah tidak memperoleh air secara merata karena penyiraman manual memerlukan waktu dan sebagian air terbuang.",
        "engineeringContext": "Merancang sistem penyiraman sederhana menggunakan tangki, selang, dan lubang keluaran; uji pengaruh ketinggian air dan ukuran lubang.",
        "criteria": [
          "Air menjangkau beberapa tanaman secara merata.",
          "Aliran cukup untuk kebutuhan penyiraman.",
          "Pemborosan air diminimalkan."
        ],
        "alternatives": [
          "Tangki rendah dengan lubang kecil",
          "Tangki lebih tinggi dengan lubang sama",
          "Diameter lubang atau jumlah keluaran diubah"
        ]
      },
      "sma": {
        "problem": "Desa di daerah berbukit membutuhkan distribusi air bersih dengan tekanan cukup pada rumah dengan ketinggian berbeda.",
        "engineeringContext": "Merancang jaringan pipa berdasarkan tekanan hidrostatis, debit, luas penampang, kontinuitas, dan prinsip Bernoulli.",
        "criteria": [
          "Tekanan dan debit memenuhi kebutuhan pengguna.",
          "Kehilangan energi diminimalkan.",
          "Sistem bekerja pada variasi ketinggian dan kebutuhan air."
        ],
        "alternatives": [
          "Jaringan dengan tangki pada elevasi rendah",
          "Jaringan dengan tangki pada elevasi lebih tinggi",
          "Variasi diameter pipa dan percabangan"
        ]
      },
      "pt": {
        "problem": "Desa di daerah berbukit membutuhkan distribusi air bersih dengan tekanan cukup pada rumah dengan ketinggian berbeda.",
        "engineeringContext": "Merancang jaringan pipa berdasarkan tekanan hidrostatis, debit, luas penampang, kontinuitas, dan prinsip Bernoulli.",
        "criteria": [
          "Tekanan dan debit memenuhi kebutuhan pengguna.",
          "Kehilangan energi diminimalkan.",
          "Sistem bekerja pada variasi ketinggian dan kebutuhan air."
        ],
        "alternatives": [
          "Jaringan dengan tangki pada elevasi rendah",
          "Jaringan dengan tangki pada elevasi lebih tinggi",
          "Variasi diameter pipa dan percabangan"
        ]
      }
    }
  },
  {
    "title": "Molekul dan Zat Padat",
    "authenticProblem": {
      "smp": {
        "problem": "Gagang alat masak di kantin sekolah menjadi panas ketika digunakan. Sekolah ingin memilih bahan gagang yang lebih aman.",
        "engineeringContext": "Merancang gagang panci dengan membandingkan bahan berdasarkan sifat termal dan elastisitas serta mengamati perubahan suhu dan kenyamanan.",
        "criteria": [
          "Gagang tidak cepat panas.",
          "Cukup kuat menahan beban.",
          "Nyaman digunakan dan tidak mudah rusak."
        ],
        "alternatives": [
          "Gagang logam",
          "Gagang polimer atau kayu",
          "Gagang berlapis bahan isolator"
        ]
      },
      "sma": {
        "problem": "Produsen perangkat elektronik membutuhkan material dengan karakter konduktivitas listrik tertentu, stabilitas termal, dan sifat mekanik memadai.",
        "engineeringContext": "Memilih dan mengevaluasi material semikonduktor atau isolator berdasarkan struktur kisi, ikatan, getaran termal, deformasi, dan pita energi.",
        "criteria": [
          "Konduktivitas sesuai kebutuhan komponen.",
          "Stabil pada rentang suhu operasi.",
          "Sifat mekanik memadai untuk penggunaan."
        ],
        "alternatives": [
          "Material dengan karakter pita energi konduktor",
          "Material semikonduktor",
          "Material isolator sebagai pembanding"
        ]
      },
      "pt": {
        "problem": "Produsen perangkat elektronik membutuhkan material dengan karakter konduktivitas listrik tertentu, stabilitas termal, dan sifat mekanik memadai.",
        "engineeringContext": "Memilih dan mengevaluasi material semikonduktor atau isolator berdasarkan struktur kisi, ikatan, getaran termal, deformasi, dan pita energi.",
        "criteria": [
          "Konduktivitas sesuai kebutuhan komponen.",
          "Stabil pada rentang suhu operasi.",
          "Sifat mekanik memadai untuk penggunaan."
        ],
        "alternatives": [
          "Material dengan karakter pita energi konduktor",
          "Material semikonduktor",
          "Material isolator sebagai pembanding"
        ]
      }
    }
  },
  {
    "title": "Principle of Least Action",
    "authenticProblem": {
      "smp": {
        "problem": "Semut harus bergerak dari satu titik ke titik lain pada meja yang sebagian tertutup penghalang. Jalur terpendek secara geometris belum tentu paling mudah dilalui.",
        "engineeringContext": "Merancang jalur gerak robot mini pada permukaan dengan beberapa hambatan; bandingkan lintasan berdasarkan jarak dan waktu tempuh sebagai pengantar intuitif.",
        "criteria": [
          "Robot mencapai tujuan.",
          "Lintasan tidak melewati penghalang.",
          "Jarak dan waktu tempuh dapat dibandingkan."
        ],
        "alternatives": [
          "Lintasan langsung yang terhalang",
          "Lintasan memutar dengan jarak lebih panjang",
          "Lintasan alternatif dengan waktu tempuh berbeda"
        ]
      },
      "sma": {
        "problem": "Algoritma navigasi robot otonom perlu memilih lintasan dengan mempertimbangkan biaya gerak, energi, dan kondisi lingkungan, bukan hanya jarak.",
        "engineeringContext": "Mengembangkan model pemilihan lintasan berbasis fungsi objektif atau prinsip variasional; pada PT bandingkan nilai aksi lintasan kandidat dan kondisi stasioner.",
        "criteria": [
          "Lintasan memenuhi kondisi batas.",
          "Fungsi objektif didefinisikan dengan tepat.",
          "Asumsi dan keterbatasan solusi dievaluasi; aksi stasioner tidak disamakan dengan jarak terpendek."
        ],
        "alternatives": [
          "Lintasan dengan jarak terpendek",
          "Lintasan dengan waktu tempuh minimum",
          "Lintasan dengan fungsi biaya/aksi berbeda"
        ]
      },
      "pt": {
        "problem": "Algoritma navigasi robot otonom perlu memilih lintasan dengan mempertimbangkan biaya gerak, energi, dan kondisi lingkungan, bukan hanya jarak.",
        "engineeringContext": "Mengembangkan model pemilihan lintasan berbasis fungsi objektif atau prinsip variasional; pada PT bandingkan nilai aksi lintasan kandidat dan kondisi stasioner.",
        "criteria": [
          "Lintasan memenuhi kondisi batas.",
          "Fungsi objektif didefinisikan dengan tepat.",
          "Asumsi dan keterbatasan solusi dievaluasi; aksi stasioner tidak disamakan dengan jarak terpendek."
        ],
        "alternatives": [
          "Lintasan dengan jarak terpendek",
          "Lintasan dengan waktu tempuh minimum",
          "Lintasan dengan fungsi biaya/aksi berbeda"
        ]
      }
    }
  },
  {
    "title": "Gelombang dan Bunyi",
    "authenticProblem": {
      "smp": {
        "problem": "Ruang kelas dekat jalan raya terganggu suara kendaraan sehingga kegiatan belajar kurang nyaman.",
        "engineeringContext": "Merancang peredam bunyi sederhana dengan membandingkan bahan dan pengaruhnya terhadap intensitas bunyi yang diteruskan.",
        "criteria": [
          "Intensitas bunyi yang diterima berkurang.",
          "Bahan aman dan terjangkau.",
          "Pemasangan tidak mengganggu ventilasi."
        ],
        "alternatives": [
          "Lapisan bahan tipis",
          "Lapisan bahan berpori lebih tebal",
          "Kombinasi beberapa bahan peredam"
        ]
      },
      "sma": {
        "problem": "Sistem peringatan perlintasan kereta harus menghasilkan bunyi yang dapat dikenali pada berbagai jarak dan kondisi gerak sumber maupun pengamat.",
        "engineeringContext": "Merancang sistem peringatan akustik dengan mempertimbangkan frekuensi sumber, efek Doppler, intensitas, dan rambatan gelombang.",
        "criteria": [
          "Bunyi mudah dikenali pada kondisi operasi.",
          "Frekuensi teramati sesuai rentang peringatan.",
          "Efektif pada variasi kecepatan dan jarak."
        ],
        "alternatives": [
          "Sumber diam dan pengamat diam",
          "Sumber bergerak mendekati pengamat",
          "Sumber bergerak menjauhi pengamat"
        ]
      },
      "pt": {
        "problem": "Sistem peringatan perlintasan kereta harus menghasilkan bunyi yang dapat dikenali pada berbagai jarak dan kondisi gerak sumber maupun pengamat.",
        "engineeringContext": "Merancang sistem peringatan akustik dengan mempertimbangkan frekuensi sumber, efek Doppler, intensitas, dan rambatan gelombang.",
        "criteria": [
          "Bunyi mudah dikenali pada kondisi operasi.",
          "Frekuensi teramati sesuai rentang peringatan.",
          "Efektif pada variasi kecepatan dan jarak."
        ],
        "alternatives": [
          "Sumber diam dan pengamat diam",
          "Sumber bergerak mendekati pengamat",
          "Sumber bergerak menjauhi pengamat"
        ]
      }
    }
  },
  {
    "title": "Hukum I Termodinamika & Teori Kinetik",
    "authenticProblem": {
      "smp": {
        "problem": "Nelayan membutuhkan wadah penyimpan ikan yang mempertahankan suhu rendah selama perjalanan dari tempat penangkapan ke pasar.",
        "engineeringContext": "Merancang kotak pendingin sederhana dengan variasi bahan isolator, ketebalan dinding, dan jumlah es; amati perubahan suhu terhadap waktu.",
        "criteria": [
          "Suhu ikan bertahan lebih lama.",
          "Bahan aman untuk penyimpanan pangan.",
          "Biaya pembuatan terjangkau."
        ],
        "alternatives": [
          "Kotak tanpa isolator",
          "Kotak dengan lapisan isolator tipis",
          "Kotak dengan isolator lebih tebal"
        ]
      },
      "sma": {
        "problem": "Industri pengolahan pangan ingin memanfaatkan panas buangan untuk mengurangi konsumsi energi pada tahap pemanasan berikutnya.",
        "engineeringContext": "Merancang sistem pemulihan kalor dengan menganalisis perpindahan energi, kalor, usaha gas, energi dalam, serta hubungan suhu dan gerak partikel.",
        "criteria": [
          "Kalor buangan dapat dimanfaatkan kembali.",
          "Neraca energi konsisten.",
          "Efisiensi pemanfaatan kalor meningkat."
        ],
        "alternatives": [
          "Pemulihan kalor tanpa penukar panas khusus",
          "Penukar panas dengan luas kontak kecil",
          "Penukar panas dengan luas kontak lebih besar"
        ]
      },
      "pt": {
        "problem": "Industri pengolahan pangan ingin memanfaatkan panas buangan untuk mengurangi konsumsi energi pada tahap pemanasan berikutnya.",
        "engineeringContext": "Merancang sistem pemulihan kalor dengan menganalisis perpindahan energi, kalor, usaha gas, energi dalam, serta hubungan suhu dan gerak partikel.",
        "criteria": [
          "Kalor buangan dapat dimanfaatkan kembali.",
          "Neraca energi konsisten.",
          "Efisiensi pemanfaatan kalor meningkat."
        ],
        "alternatives": [
          "Pemulihan kalor tanpa penukar panas khusus",
          "Penukar panas dengan luas kontak kecil",
          "Penukar panas dengan luas kontak lebih besar"
        ]
      }
    }
  },
  {
    "title": "Hukum II Termodinamika",
    "authenticProblem": {
      "smp": {
        "problem": "Makanan di lemari pendingin sekolah membutuhkan energi listrik cukup besar. Sekolah ingin menjaga suhu makanan tetap rendah dengan energi lebih hemat.",
        "engineeringContext": "Merancang model kotak pendingin dengan membandingkan bahan isolator dan kondisi penempatan; amati perubahan suhu serta kebutuhan pendinginan.",
        "criteria": [
          "Suhu makanan bertahan lebih lama.",
          "Kebutuhan energi pendinginan berkurang.",
          "Bahan aman digunakan."
        ],
        "alternatives": [
          "Kotak tanpa isolasi",
          "Kotak dengan isolasi pada dinding",
          "Kotak dengan isolasi dinding dan penutup"
        ]
      },
      "sma": {
        "problem": "Industri ingin meningkatkan efisiensi mesin kalor dan mengurangi energi yang terbuang ke lingkungan.",
        "engineeringContext": "Mengevaluasi dan mengoptimalkan mesin kalor atau pompa kalor dengan mempertimbangkan reservoir suhu, kalor, kerja, efisiensi, COP, dan perubahan entropi.",
        "criteria": [
          "Efisiensi atau COP meningkat.",
          "Rancangan tidak melanggar Hukum II Termodinamika.",
          "Neraca energi dan entropi dapat dipertanggungjawabkan."
        ],
        "alternatives": [
          "Mesin dengan beda suhu reservoir kecil",
          "Mesin dengan beda suhu lebih besar",
          "Pompa kalor sebagai alternatif pembanding"
        ]
      },
      "pt": {
        "problem": "Industri ingin meningkatkan efisiensi mesin kalor dan mengurangi energi yang terbuang ke lingkungan.",
        "engineeringContext": "Mengevaluasi dan mengoptimalkan mesin kalor atau pompa kalor dengan mempertimbangkan reservoir suhu, kalor, kerja, efisiensi, COP, dan perubahan entropi.",
        "criteria": [
          "Efisiensi atau COP meningkat.",
          "Rancangan tidak melanggar Hukum II Termodinamika.",
          "Neraca energi dan entropi dapat dipertanggungjawabkan."
        ],
        "alternatives": [
          "Mesin dengan beda suhu reservoir kecil",
          "Mesin dengan beda suhu lebih besar",
          "Pompa kalor sebagai alternatif pembanding"
        ]
      }
    }
  },
  {
    "title": "Hukum Gauss, Medan Listrik, Hukum Biot-Savart",
    "authenticProblem": {
      "smp": {
        "problem": "Perangkat elektronik di laboratorium sekolah perlu dilindungi dari gangguan medan listrik dan magnet yang dapat memengaruhi pengukuran.",
        "engineeringContext": "Membuat model pelindung sederhana dengan variasi bahan dan bentuk; amati pengaruh muatan, jarak, dan arus terhadap pola medan.",
        "criteria": [
          "Gangguan medan pada area yang dilindungi berkurang.",
          "Bahan mudah diperoleh.",
          "Rancangan aman."
        ],
        "alternatives": [
          "Pelindung tanpa bahan konduktif",
          "Pelindung berbentuk selubung konduktif",
          "Variasi bentuk atau jarak sumber medan"
        ]
      },
      "sma": {
        "problem": "Laboratorium pengukuran membutuhkan ruang dengan distribusi medan listrik dan magnet yang dapat diprediksi agar sensor sensitif tidak terganggu.",
        "engineeringContext": "Merancang konfigurasi pelindung medan listrik dan magnet berdasarkan distribusi muatan, simetri permukaan Gauss, geometri konduktor, dan konfigurasi arus.",
        "criteria": [
          "Medan di wilayah ukur memenuhi toleransi.",
          "Pendekatan model sesuai simetri dan geometri.",
          "Keterbatasan rancangan diidentifikasi."
        ],
        "alternatives": [
          "Geometri pelindung sederhana",
          "Selubung dengan simetri lebih sesuai",
          "Konfigurasi arus atau sumber medan alternatif"
        ]
      },
      "pt": {
        "problem": "Laboratorium pengukuran membutuhkan ruang dengan distribusi medan listrik dan magnet yang dapat diprediksi agar sensor sensitif tidak terganggu.",
        "engineeringContext": "Merancang konfigurasi pelindung medan listrik dan magnet berdasarkan distribusi muatan, simetri permukaan Gauss, geometri konduktor, dan konfigurasi arus.",
        "criteria": [
          "Medan di wilayah ukur memenuhi toleransi.",
          "Pendekatan model sesuai simetri dan geometri.",
          "Keterbatasan rancangan diidentifikasi."
        ],
        "alternatives": [
          "Geometri pelindung sederhana",
          "Selubung dengan simetri lebih sesuai",
          "Konfigurasi arus atau sumber medan alternatif"
        ]
      }
    }
  },
  {
    "title": "Kemagnetan",
    "authenticProblem": {
      "smp": {
        "problem": "Pintu lemari penyimpanan alat laboratorium sering terbuka sendiri sehingga alat mudah jatuh.",
        "engineeringContext": "Merancang pengunci magnetik sederhana dengan variasi jenis magnet, jarak, dan posisi pemasangan.",
        "criteria": [
          "Pintu tertutup kuat saat tidak digunakan.",
          "Mudah dibuka oleh pengguna.",
          "Tidak mengganggu perangkat di sekitarnya."
        ],
        "alternatives": [
          "Magnet kecil pada jarak lebih jauh",
          "Magnet lebih kuat pada posisi dekat",
          "Dua magnet dengan orientasi berbeda"
        ]
      },
      "sma": {
        "problem": "Pemisahan limbah industri membutuhkan metode untuk memisahkan material logam dari campuran limbah secara efisien.",
        "engineeringContext": "Merancang pemisah magnetik atau elektromagnetik dengan mengatur kuat medan, arus, jarak, dan lintasan material.",
        "criteria": [
          "Pemisahan material berlangsung efektif.",
          "Konsumsi daya terkendali.",
          "Sistem aman dan dapat dioperasikan kontinu."
        ],
        "alternatives": [
          "Magnet permanen",
          "Elektromagnet dengan arus rendah",
          "Elektromagnet dengan variasi arus dan jarak"
        ]
      },
      "pt": {
        "problem": "Pemisahan limbah industri membutuhkan metode untuk memisahkan material logam dari campuran limbah secara efisien.",
        "engineeringContext": "Merancang pemisah magnetik atau elektromagnetik dengan mengatur kuat medan, arus, jarak, dan lintasan material.",
        "criteria": [
          "Pemisahan material berlangsung efektif.",
          "Konsumsi daya terkendali.",
          "Sistem aman dan dapat dioperasikan kontinu."
        ],
        "alternatives": [
          "Magnet permanen",
          "Elektromagnet dengan arus rendah",
          "Elektromagnet dengan variasi arus dan jarak"
        ]
      }
    }
  },
  {
    "title": "Hukum Ampere, Faraday, dan Persamaan Maxwell",
    "authenticProblem": {
      "smp": {
        "problem": "Sepeda yang digunakan malam hari membutuhkan lampu yang menyala tanpa harus sering mengganti baterai.",
        "engineeringContext": "Merancang dinamo sepeda sederhana dengan variasi jumlah lilitan, kecepatan putaran, dan kekuatan magnet.",
        "criteria": [
          "Lampu menghasilkan cahaya cukup.",
          "Energi dihasilkan saat roda berputar.",
          "Sistem mudah dipasang dan aman."
        ],
        "alternatives": [
          "Lilitan sedikit dan putaran lambat",
          "Lilitan lebih banyak",
          "Kecepatan putaran atau kekuatan magnet ditingkatkan"
        ]
      },
      "sma": {
        "problem": "Pengisian daya nirkabel membutuhkan transfer energi efisien meskipun posisi perangkat dan kumparan penerima berubah.",
        "engineeringContext": "Merancang sistem induksi elektromagnetik dengan mengoptimalkan jumlah lilitan, luas kumparan, orientasi, frekuensi, dan perubahan fluks.",
        "criteria": [
          "GGL induksi dan daya keluaran memenuhi kebutuhan.",
          "Rugi energi dibatasi.",
          "Transfer energi stabil pada variasi posisi."
        ],
        "alternatives": [
          "Kumparan sejajar dan berdekatan",
          "Kumparan dengan jarak lebih besar",
          "Orientasi atau jumlah lilitan diubah"
        ]
      },
      "pt": {
        "problem": "Pengisian daya nirkabel membutuhkan transfer energi efisien meskipun posisi perangkat dan kumparan penerima berubah.",
        "engineeringContext": "Merancang sistem induksi elektromagnetik dengan mengoptimalkan jumlah lilitan, luas kumparan, orientasi, frekuensi, dan perubahan fluks.",
        "criteria": [
          "GGL induksi dan daya keluaran memenuhi kebutuhan.",
          "Rugi energi dibatasi.",
          "Transfer energi stabil pada variasi posisi."
        ],
        "alternatives": [
          "Kumparan sejajar dan berdekatan",
          "Kumparan dengan jarak lebih besar",
          "Orientasi atau jumlah lilitan diubah"
        ]
      }
    }
  },
  {
    "title": "Gelombang Elektromagnetik",
    "authenticProblem": {
      "smp": {
        "problem": "Beberapa ruang di sekolah memiliki sinyal komunikasi nirkabel lemah sehingga pembelajaran digital terganggu.",
        "engineeringContext": "Merancang penempatan pemancar dan penerima pada model bangunan dengan mempertimbangkan jarak, penghalang, dan karakteristik gelombang elektromagnetik.",
        "criteria": [
          "Jangkauan komunikasi meningkat.",
          "Penempatan perangkat efisien.",
          "Gangguan sinyal berkurang."
        ],
        "alternatives": [
          "Pemancar di ruang tertutup",
          "Pemancar di lokasi lebih terbuka",
          "Variasi jarak dan penghalang"
        ]
      },
      "sma": {
        "problem": "Komunikasi darurat di daerah rawan bencana harus tetap berfungsi pada kondisi geografis dan lingkungan beragam.",
        "engineeringContext": "Memilih frekuensi dan karakteristik gelombang elektromagnetik berdasarkan panjang gelombang, energi, propagasi, dan karakteristik medium.",
        "criteria": [
          "Jangkauan dan kualitas komunikasi memenuhi kebutuhan.",
          "Frekuensi sesuai regulasi.",
          "Konsumsi energi dan gangguan terkendali."
        ],
        "alternatives": [
          "Pilihan frekuensi lebih rendah",
          "Pilihan frekuensi lebih tinggi",
          "Konfigurasi pemancar dan lokasi berbeda"
        ]
      },
      "pt": {
        "problem": "Komunikasi darurat di daerah rawan bencana harus tetap berfungsi pada kondisi geografis dan lingkungan beragam.",
        "engineeringContext": "Memilih frekuensi dan karakteristik gelombang elektromagnetik berdasarkan panjang gelombang, energi, propagasi, dan karakteristik medium.",
        "criteria": [
          "Jangkauan dan kualitas komunikasi memenuhi kebutuhan.",
          "Frekuensi sesuai regulasi.",
          "Konsumsi energi dan gangguan terkendali."
        ],
        "alternatives": [
          "Pilihan frekuensi lebih rendah",
          "Pilihan frekuensi lebih tinggi",
          "Konfigurasi pemancar dan lokasi berbeda"
        ]
      }
    }
  },
  {
    "title": "Relativitas",
    "authenticProblem": {
      "smp": {
        "problem": "Sistem navigasi kendaraan menggunakan satelit. Siswa ingin memahami mengapa ketelitian waktu penting untuk menentukan posisi kendaraan.",
        "engineeringContext": "Membuat model sederhana navigasi satelit dengan membandingkan pengukuran waktu pada dua kerangka acuan; gunakan sebagai pengantar kebutuhan koreksi waktu.",
        "criteria": [
          "Model menunjukkan perbedaan pengukuran waktu secara kualitatif.",
          "Pentingnya ketelitian waktu dapat dijelaskan.",
          "Tidak menyamakan semua koreksi navigasi dengan satu efek relativistik."
        ],
        "alternatives": [
          "Jam pengamat dan satelit dianggap sama",
          "Model dengan kecepatan relatif",
          "Model dengan perbedaan kondisi gravitasi sebagai pengayaan"
        ]
      },
      "sma": {
        "problem": "Navigasi satelit harus memperhitungkan perbedaan laju jam satelit dan jam di permukaan Bumi agar kesalahan posisi tidak terakumulasi.",
        "engineeringContext": "Mengembangkan model koreksi waktu relativistik akibat kecepatan relatif dan perbedaan potensial gravitasi; PT dapat memperluasnya dengan transformasi Lorentz dan relativitas umum.",
        "criteria": [
          "Koreksi waktu konsisten dengan kerangka acuan.",
          "Ketelitian posisi memenuhi kebutuhan.",
          "Asumsi dan kontribusi efek relativistik dinyatakan eksplisit."
        ],
        "alternatives": [
          "Model tanpa koreksi relativistik",
          "Model koreksi dilatasi waktu akibat gerak",
          "Model yang menggabungkan koreksi gerak dan gravitasi"
        ]
      },
      "pt": {
        "problem": "Navigasi satelit harus memperhitungkan perbedaan laju jam satelit dan jam di permukaan Bumi agar kesalahan posisi tidak terakumulasi.",
        "engineeringContext": "Mengembangkan model koreksi waktu relativistik akibat kecepatan relatif dan perbedaan potensial gravitasi; PT dapat memperluasnya dengan transformasi Lorentz dan relativitas umum.",
        "criteria": [
          "Koreksi waktu konsisten dengan kerangka acuan.",
          "Ketelitian posisi memenuhi kebutuhan.",
          "Asumsi dan kontribusi efek relativistik dinyatakan eksplisit."
        ],
        "alternatives": [
          "Model tanpa koreksi relativistik",
          "Model koreksi dilatasi waktu akibat gerak",
          "Model yang menggabungkan koreksi gerak dan gravitasi"
        ]
      }
    }
  },
  {
    "title": "Bilangan Imajiner dalam Fisika",
    "authenticProblem": {
      "smp": {
        "problem": "Animasi gerak melingkar pada media pembelajaran sulit menggambarkan perubahan posisi benda secara halus jika hanya menggunakan gerak maju-mundur pada garis lurus.",
        "engineeringContext": "Merancang model animasi roda berputar menggunakan koordinat dua dimensi; hubungkan posisi benda dengan sudut dan perubahan koordinat.",
        "criteria": [
          "Animasi menunjukkan hubungan sudut dan posisi.",
          "Perubahan fase dapat diamati.",
          "Representasi mudah dipahami."
        ],
        "alternatives": [
          "Gerak satu dimensi",
          "Gerak melingkar dengan sudut berubah",
          "Gerak melingkar dengan kecepatan sudut berbeda"
        ]
      },
      "sma": {
        "problem": "Pengolahan sinyal audio dan komunikasi membutuhkan representasi efisien untuk menganalisis amplitudo, fase, dan frekuensi.",
        "engineeringContext": "Merancang model analisis sinyal berbasis bilangan kompleks dan rumus Euler untuk merepresentasikan gelombang, rotasi fase, dan superposisi.",
        "criteria": [
          "Representasi kompleks terhubung dengan besaran terukur.",
          "Amplitudo dan fase dapat diekstraksi.",
          "Model konsisten dengan sinyal yang dianalisis."
        ],
        "alternatives": [
          "Sinyal sinusoidal tunggal",
          "Sinyal dengan pergeseran fase",
          "Superposisi dua sinyal berbeda frekuensi"
        ]
      },
      "pt": {
        "problem": "Pengolahan sinyal audio dan komunikasi membutuhkan representasi efisien untuk menganalisis amplitudo, fase, dan frekuensi.",
        "engineeringContext": "Merancang model analisis sinyal berbasis bilangan kompleks dan rumus Euler untuk merepresentasikan gelombang, rotasi fase, dan superposisi.",
        "criteria": [
          "Representasi kompleks terhubung dengan besaran terukur.",
          "Amplitudo dan fase dapat diekstraksi.",
          "Model konsisten dengan sinyal yang dianalisis."
        ],
        "alternatives": [
          "Sinyal sinusoidal tunggal",
          "Sinyal dengan pergeseran fase",
          "Superposisi dua sinyal berbeda frekuensi"
        ]
      }
    }
  },
  {
    "title": "Fenomena Kuantum",
    "authenticProblem": {
      "smp": {
        "problem": "Sensor cahaya pada lampu otomatis perlu mendeteksi intensitas cahaya agar lampu menyala ketika lingkungan gelap.",
        "engineeringContext": "Merancang model sensor cahaya dengan membandingkan respons terhadap warna dan intensitas; kenalkan hubungan energi foton dan frekuensi secara kualitatif.",
        "criteria": [
          "Sensor membedakan kondisi terang dan gelap.",
          "Respons sesuai kebutuhan.",
          "Interaksi cahaya dengan materi dijelaskan secara mikroskopis sederhana."
        ],
        "alternatives": [
          "Cahaya berintensitas rendah",
          "Cahaya berintensitas tinggi",
          "Warna atau frekuensi cahaya berbeda"
        ]
      },
      "sma": {
        "problem": "Sensor dan perangkat elektronik berukuran sangat kecil memerlukan pemahaman perilaku kuantum, termasuk probabilitas transmisi melalui penghalang energi.",
        "engineeringContext": "Mengembangkan model konseptual atau simulasi quantum tunneling dengan memvariasikan tinggi dan lebar penghalang serta energi partikel.",
        "criteria": [
          "Model memprediksi perubahan probabilitas transmisi.",
          "Interpretasi fungsi gelombang dan pengukuran tepat.",
          "Batas penerapan model kuantum dijelaskan."
        ],
        "alternatives": [
          "Penghalang rendah dan sempit",
          "Penghalang lebih tinggi",
          "Penghalang lebih lebar atau energi partikel berbeda"
        ]
      },
      "pt": {
        "problem": "Sensor dan perangkat elektronik berukuran sangat kecil memerlukan pemahaman perilaku kuantum, termasuk probabilitas transmisi melalui penghalang energi.",
        "engineeringContext": "Mengembangkan model konseptual atau simulasi quantum tunneling dengan memvariasikan tinggi dan lebar penghalang serta energi partikel.",
        "criteria": [
          "Model memprediksi perubahan probabilitas transmisi.",
          "Interpretasi fungsi gelombang dan pengukuran tepat.",
          "Batas penerapan model kuantum dijelaskan."
        ],
        "alternatives": [
          "Penghalang rendah dan sempit",
          "Penghalang lebih tinggi",
          "Penghalang lebih lebar atau energi partikel berbeda"
        ]
      }
    }
  },
  {
    "title": "Genetika Dasar",
    "authenticProblem": {
      "smp": {
        "problem": "Petani ingin memperoleh tanaman cabai dengan karakter buah tertentu, misalnya warna dan ukuran yang sesuai kebutuhan pasar.",
        "engineeringContext": "Merancang persilangan sederhana menggunakan model alel dominan-resesif; susun kemungkinan keturunan dengan diagram persilangan.",
        "criteria": [
          "Kombinasi persilangan memberi peluang sifat sasaran.",
          "Genotipe dan fenotipe dibedakan.",
          "Peluang tidak diperlakukan sebagai kepastian hasil individu."
        ],
        "alternatives": [
          "Persilangan monohibrid satu sifat",
          "Persilangan dengan induk heterozigot",
          "Persilangan dihibrid dua sifat"
        ]
      },
      "sma": {
        "problem": "Pemulia tanaman membutuhkan strategi persilangan untuk memperoleh kombinasi sifat unggul, seperti hasil tinggi dan ketahanan penyakit.",
        "engineeringContext": "Merancang strategi persilangan mono/dihibrid dan analisis peluang genotipe-fenotipe serta seleksi keturunan.",
        "criteria": [
          "Strategi memiliki dasar genetik jelas.",
          "Peluang sifat unggul diperkirakan.",
          "Keterbatasan seleksi probabilistik dijelaskan."
        ],
        "alternatives": [
          "Seleksi berdasarkan satu sifat",
          "Persilangan dua sifat",
          "Seleksi keturunan berdasarkan kombinasi sifat"
        ]
      },
      "pt": {
        "problem": "Pemulia tanaman membutuhkan strategi persilangan untuk memperoleh kombinasi sifat unggul, seperti hasil tinggi dan ketahanan penyakit.",
        "engineeringContext": "Merancang strategi persilangan mono/dihibrid dan analisis peluang genotipe-fenotipe serta seleksi keturunan.",
        "criteria": [
          "Strategi memiliki dasar genetik jelas.",
          "Peluang sifat unggul diperkirakan.",
          "Keterbatasan seleksi probabilistik dijelaskan."
        ],
        "alternatives": [
          "Seleksi berdasarkan satu sifat",
          "Persilangan dua sifat",
          "Seleksi keturunan berdasarkan kombinasi sifat"
        ]
      }
    }
  },
  {
    "title": "Genetika Lanjut",
    "authenticProblem": {
      "smp": {
        "problem": "Tanaman di kebun sekolah menunjukkan variasi warna dan bentuk daun meskipun tumbuh pada lingkungan relatif sama.",
        "engineeringContext": "Membuat model pewarisan sifat dengan kartu gen atau simulasi kombinasi alel; amati bagaimana kombinasi gen menghasilkan variasi karakter.",
        "criteria": [
          "Model menunjukkan variasi keturunan.",
          "Pengaruh pewarisan dan lingkungan dibedakan.",
          "Contoh tidak digeneralisasi untuk semua sifat."
        ],
        "alternatives": [
          "Kombinasi alel sederhana",
          "Kombinasi alel berbeda",
          "Kondisi lingkungan berbeda dengan genotipe sama"
        ]
      },
      "sma": {
        "problem": "Program pemuliaan menghadapi variasi sifat yang tidak selalu dapat diprediksi melalui persilangan sederhana.",
        "engineeringContext": "Merancang model prediksi variasi genetik dengan ekspresi gen, mutasi, pindah silang, dan perubahan frekuensi alel populasi.",
        "criteria": [
          "Sumber variasi genetik dijelaskan.",
          "Prediksi didukung mekanisme molekuler atau populasi.",
          "Asumsi dan keterbatasan model dinyatakan."
        ],
        "alternatives": [
          "Model ekspresi gen",
          "Model pindah silang atau mutasi",
          "Model perubahan frekuensi alel populasi"
        ]
      },
      "pt": {
        "problem": "Program pemuliaan menghadapi variasi sifat yang tidak selalu dapat diprediksi melalui persilangan sederhana.",
        "engineeringContext": "Merancang model prediksi variasi genetik dengan ekspresi gen, mutasi, pindah silang, dan perubahan frekuensi alel populasi.",
        "criteria": [
          "Sumber variasi genetik dijelaskan.",
          "Prediksi didukung mekanisme molekuler atau populasi.",
          "Asumsi dan keterbatasan model dinyatakan."
        ],
        "alternatives": [
          "Model ekspresi gen",
          "Model pindah silang atau mutasi",
          "Model perubahan frekuensi alel populasi"
        ]
      }
    }
  },
  {
    "title": "Virus",
    "authenticProblem": {
      "smp": {
        "problem": "Sekolah mengalami peningkatan penyakit menular yang menyebabkan banyak siswa tidak masuk. Siswa perlu memahami penularan dan upaya mengurangi risikonya.",
        "engineeringContext": "Merancang media edukasi pencegahan penularan dengan memvisualisasikan penempelan virus pada sel inang dan siklus reproduksinya.",
        "criteria": [
          "Tahapan infeksi digambarkan benar.",
          "Pesan pencegahan mudah dipahami.",
          "Tidak menggeneralisasi cara penularan semua virus."
        ],
        "alternatives": [
          "Model penempelan virus pada reseptor",
          "Model siklus litik",
          "Model siklus lisogenik"
        ]
      },
      "sma": {
        "problem": "Laboratorium kesehatan memerlukan pemahaman mekanisme infeksi untuk menentukan titik intervensi yang dapat menghambat replikasi virus.",
        "engineeringContext": "Mengembangkan model siklus litik/lisogenik dengan variasi reseptor sel inang, materi genetik, dan kondisi infeksi untuk mengidentifikasi tahap target penghambatan.",
        "criteria": [
          "Tahapan infeksi tepat.",
          "Titik intervensi dapat diidentifikasi.",
          "Perbedaan strategi replikasi dijelaskan."
        ],
        "alternatives": [
          "Interaksi reseptor dan virus",
          "Tahap replikasi dan perakitan",
          "Perbandingan siklus litik dan lisogenik"
        ]
      },
      "pt": {
        "problem": "Laboratorium kesehatan memerlukan pemahaman mekanisme infeksi untuk menentukan titik intervensi yang dapat menghambat replikasi virus.",
        "engineeringContext": "Mengembangkan model siklus litik/lisogenik dengan variasi reseptor sel inang, materi genetik, dan kondisi infeksi untuk mengidentifikasi tahap target penghambatan.",
        "criteria": [
          "Tahapan infeksi tepat.",
          "Titik intervensi dapat diidentifikasi.",
          "Perbedaan strategi replikasi dijelaskan."
        ],
        "alternatives": [
          "Interaksi reseptor dan virus",
          "Tahap replikasi dan perakitan",
          "Perbandingan siklus litik dan lisogenik"
        ]
      }
    }
  },
  {
    "title": "Sel Makhluk Hidup (2D & 3D)",
    "authenticProblem": {
      "smp": {
        "problem": "Siswa kesulitan memahami mengapa sel tumbuhan dan hewan memiliki bentuk serta fungsi berbeda meskipun keduanya penyusun makhluk hidup.",
        "engineeringContext": "Merancang model sel 3D interaktif dengan organel yang dapat dipilih dan diberi label sesuai fungsi.",
        "criteria": [
          "Struktur utama sel ditampilkan.",
          "Perbedaan sel tumbuhan dan hewan terlihat.",
          "Fungsi organel tepat."
        ],
        "alternatives": [
          "Model sel hewan",
          "Model sel tumbuhan",
          "Perbandingan sel prokariotik dan eukariotik"
        ]
      },
      "sma": {
        "problem": "Pengembangan jaringan buatan untuk biomedis memerlukan pemahaman hubungan struktur sel, membran, organel, dan transport materi.",
        "engineeringContext": "Merancang model sel/jaringan sederhana yang menunjukkan kompartementalisasi, transport membran, serta aliran materi dan energi antarorganel.",
        "criteria": [
          "Hubungan struktur-fungsi tergambar.",
          "Mekanisme transport dan kompartementalisasi konsisten.",
          "Keterbatasan model sel disampaikan."
        ],
        "alternatives": [
          "Model transport membran",
          "Model kompartementalisasi organel",
          "Model hubungan sel dengan lingkungan jaringan"
        ]
      },
      "pt": {
        "problem": "Pengembangan jaringan buatan untuk biomedis memerlukan pemahaman hubungan struktur sel, membran, organel, dan transport materi.",
        "engineeringContext": "Merancang model sel/jaringan sederhana yang menunjukkan kompartementalisasi, transport membran, serta aliran materi dan energi antarorganel.",
        "criteria": [
          "Hubungan struktur-fungsi tergambar.",
          "Mekanisme transport dan kompartementalisasi konsisten.",
          "Keterbatasan model sel disampaikan."
        ],
        "alternatives": [
          "Model transport membran",
          "Model kompartementalisasi organel",
          "Model hubungan sel dengan lingkungan jaringan"
        ]
      }
    }
  },
  {
    "title": "Protista",
    "authenticProblem": {
      "smp": {
        "problem": "Air kolam sekolah terkadang berubah warna dan keruh. Siswa ingin mengetahui organisme mikroskopis yang hidup di dalamnya dan cara bergeraknya.",
        "engineeringContext": "Merancang panduan identifikasi Protista berbasis gambar/simulasi dengan membandingkan bentuk, alat gerak, dan cara memperoleh makanan.",
        "criteria": [
          "Panduan membedakan kelompok Protista.",
          "Ciri identifikasi dapat diamati.",
          "Identifikasi tidak hanya berdasarkan warna atau bentuk luar."
        ],
        "alternatives": [
          "Protista dengan silia",
          "Protista dengan flagela",
          "Protista dengan pseudopodia"
        ]
      },
      "sma": {
        "problem": "Pemanfaatan mikroalga sebagai biomassa dan bahan baku bioproduk memerlukan seleksi organisme berdasarkan karakter sel, metabolisme, dan adaptasi lingkungan.",
        "engineeringContext": "Merancang sistem seleksi mikroalga/Protista berdasarkan nutrisi, alat gerak, toleransi lingkungan, dan potensi pemanfaatan.",
        "criteria": [
          "Organisme dipilih berdasarkan bukti biologis.",
          "Fisiologi dan struktur sel diperhitungkan.",
          "Manfaat dan risiko ekologis dinilai."
        ],
        "alternatives": [
          "Seleksi berdasarkan laju pertumbuhan",
          "Seleksi berdasarkan toleransi lingkungan",
          "Seleksi berdasarkan karakter metabolisme/produk"
        ]
      },
      "pt": {
        "problem": "Pemanfaatan mikroalga sebagai biomassa dan bahan baku bioproduk memerlukan seleksi organisme berdasarkan karakter sel, metabolisme, dan adaptasi lingkungan.",
        "engineeringContext": "Merancang sistem seleksi mikroalga/Protista berdasarkan nutrisi, alat gerak, toleransi lingkungan, dan potensi pemanfaatan.",
        "criteria": [
          "Organisme dipilih berdasarkan bukti biologis.",
          "Fisiologi dan struktur sel diperhitungkan.",
          "Manfaat dan risiko ekologis dinilai."
        ],
        "alternatives": [
          "Seleksi berdasarkan laju pertumbuhan",
          "Seleksi berdasarkan toleransi lingkungan",
          "Seleksi berdasarkan karakter metabolisme/produk"
        ]
      }
    }
  },
  {
    "title": "Kingdom Animalia",
    "authenticProblem": {
      "smp": {
        "problem": "Taman edukasi ingin membantu pengunjung mengenali kelompok hewan berdasarkan ciri tubuh, bukan hanya habitat.",
        "engineeringContext": "Merancang kunci identifikasi interaktif berdasarkan simetri tubuh, keberadaan tulang belakang, dan ciri anatomi sederhana.",
        "criteria": [
          "Kunci mudah digunakan.",
          "Ciri pembeda tepat.",
          "Pengelompokan konsisten."
        ],
        "alternatives": [
          "Identifikasi berdasarkan simetri",
          "Identifikasi berdasarkan tulang belakang",
          "Identifikasi berdasarkan ciri anatomi tambahan"
        ]
      },
      "sma": {
        "problem": "Konservasi keanekaragaman hewan membutuhkan informasi kekerabatan evolusioner agar perlindungan spesies tidak hanya berdasarkan kemiripan bentuk luar.",
        "engineeringContext": "Merancang pohon filogenetik berdasarkan karakter anatomi, simetri, rongga tubuh, dan perkembangan embrio.",
        "criteria": [
          "Pengelompokan didasarkan pada karakter turunan bersama.",
          "Homologi dibedakan dari analogi.",
          "Interpretasi pohon filogenetik konsisten dengan data."
        ],
        "alternatives": [
          "Pohon berdasarkan karakter anatomi",
          "Pohon dengan karakter embrional",
          "Perbandingan pohon dari kombinasi karakter"
        ]
      },
      "pt": {
        "problem": "Konservasi keanekaragaman hewan membutuhkan informasi kekerabatan evolusioner agar perlindungan spesies tidak hanya berdasarkan kemiripan bentuk luar.",
        "engineeringContext": "Merancang pohon filogenetik berdasarkan karakter anatomi, simetri, rongga tubuh, dan perkembangan embrio.",
        "criteria": [
          "Pengelompokan didasarkan pada karakter turunan bersama.",
          "Homologi dibedakan dari analogi.",
          "Interpretasi pohon filogenetik konsisten dengan data."
        ],
        "alternatives": [
          "Pohon berdasarkan karakter anatomi",
          "Pohon dengan karakter embrional",
          "Perbandingan pohon dari kombinasi karakter"
        ]
      }
    }
  },
  {
    "title": "Sistem Gerak (2D & 3D)",
    "authenticProblem": {
      "smp": {
        "problem": "Siswa yang membawa tas terlalu berat sering merasa tidak nyaman pada bahu atau punggung.",
        "engineeringContext": "Merancang tas sekolah ergonomis dengan membandingkan posisi tali, distribusi beban, dan bentuk penyangga; gunakan model rangka dan gerak 3D.",
        "criteria": [
          "Beban terdistribusi lebih merata.",
          "Gerak tubuh tetap leluasa.",
          "Desain nyaman dan aman."
        ],
        "alternatives": [
          "Tali sempit dan beban terpusat",
          "Tali lebih lebar",
          "Dua tali dengan distribusi beban disesuaikan"
        ]
      },
      "sma": {
        "problem": "Rehabilitasi pasien dengan gangguan gerak memerlukan alat bantu yang mendukung gerakan sendi dan kerja otot secara terukur.",
        "engineeringContext": "Merancang model alat bantu gerak/eksoskeleton sederhana dengan struktur rangka, torsi sendi, gaya otot, dan mekanisme aktin-miosin.",
        "criteria": [
          "Gerak sesuai rentang sendi.",
          "Beban mekanik tidak berlebihan.",
          "Model menghubungkan skala molekuler, otot, dan rangka."
        ],
        "alternatives": [
          "Model bantuan satu sendi",
          "Model dengan pengaturan titik tumpu",
          "Model dengan variasi gaya bantu dan rentang gerak"
        ]
      },
      "pt": {
        "problem": "Rehabilitasi pasien dengan gangguan gerak memerlukan alat bantu yang mendukung gerakan sendi dan kerja otot secara terukur.",
        "engineeringContext": "Merancang model alat bantu gerak/eksoskeleton sederhana dengan struktur rangka, torsi sendi, gaya otot, dan mekanisme aktin-miosin.",
        "criteria": [
          "Gerak sesuai rentang sendi.",
          "Beban mekanik tidak berlebihan.",
          "Model menghubungkan skala molekuler, otot, dan rangka."
        ],
        "alternatives": [
          "Model bantuan satu sendi",
          "Model dengan pengaturan titik tumpu",
          "Model dengan variasi gaya bantu dan rentang gerak"
        ]
      }
    }
  },
  {
    "title": "Sistem Pencernaan dan Nutrisi",
    "authenticProblem": {
      "smp": {
        "problem": "Banyak siswa memilih makanan berdasarkan rasa dan harga tanpa memperhatikan kandungan nutrisi. Sekolah ingin membantu siswa memilih makanan sehat.",
        "engineeringContext": "Merancang alat bantu penyusunan menu berdasarkan karbohidrat, protein, lemak, dan serat, disertai visualisasi proses pencernaan.",
        "criteria": [
          "Menu memenuhi kebutuhan gizi dasar.",
          "Proses pencernaan dijelaskan.",
          "Pilihan mempertimbangkan variasi dan keseimbangan nutrisi."
        ],
        "alternatives": [
          "Menu dengan dominasi karbohidrat",
          "Menu dengan sumber protein dan serat",
          "Menu seimbang dengan variasi pangan"
        ]
      },
      "sma": {
        "problem": "Industri pangan fungsional ingin mengembangkan produk yang nutrisinya mudah dicerna dan diserap tubuh.",
        "engineeringContext": "Merancang model formulasi/pengolahan pangan berdasarkan kerja enzim, pH, pemecahan makromolekul, dan luas permukaan penyerapan.",
        "criteria": [
          "Nutrien dapat dicerna secara efektif.",
          "Kondisi kerja enzim diperhitungkan.",
          "Klaim manfaat didukung mekanisme biologis."
        ],
        "alternatives": [
          "Pengolahan dengan ukuran partikel besar",
          "Pengolahan yang memperbesar luas permukaan",
          "Variasi pH/aktivitas enzim dalam model"
        ]
      },
      "pt": {
        "problem": "Industri pangan fungsional ingin mengembangkan produk yang nutrisinya mudah dicerna dan diserap tubuh.",
        "engineeringContext": "Merancang model formulasi/pengolahan pangan berdasarkan kerja enzim, pH, pemecahan makromolekul, dan luas permukaan penyerapan.",
        "criteria": [
          "Nutrien dapat dicerna secara efektif.",
          "Kondisi kerja enzim diperhitungkan.",
          "Klaim manfaat didukung mekanisme biologis."
        ],
        "alternatives": [
          "Pengolahan dengan ukuran partikel besar",
          "Pengolahan yang memperbesar luas permukaan",
          "Variasi pH/aktivitas enzim dalam model"
        ]
      }
    }
  },
  {
    "title": "Sistem Pertukaran Gas (2D & 3D)",
    "authenticProblem": {
      "smp": {
        "problem": "Kualitas udara di kelas padat dapat menurun ketika ventilasi tidak memadai. Siswa perlu memahami masuknya udara segar dan kebutuhan oksigen tubuh.",
        "engineeringContext": "Merancang model ventilasi kelas dan model paru-paru sederhana untuk menjelaskan inspirasi, ekspirasi, serta pertukaran gas.",
        "criteria": [
          "Sirkulasi udara kelas membaik.",
          "Rancangan tidak menghambat aktivitas.",
          "Hubungan ventilasi dan kebutuhan oksigen dijelaskan."
        ],
        "alternatives": [
          "Ventilasi dengan bukaan kecil",
          "Ventilasi silang",
          "Perubahan posisi atau luas bukaan"
        ]
      },
      "sma": {
        "problem": "Perangkat bantuan pernapasan perlu mendukung pasien dengan gangguan pertukaran gas di alveolus.",
        "engineeringContext": "Merancang model pertukaran gas berdasarkan luas permukaan, ketebalan membran, gradien tekanan parsial, ventilasi, dan difusi O2/CO2.",
        "criteria": [
          "Perubahan laju difusi dapat dijelaskan.",
          "Parameter fisiologis diperhitungkan.",
          "Ventilasi dibedakan dari pertukaran gas."
        ],
        "alternatives": [
          "Model luas permukaan alveolus berbeda",
          "Model ketebalan membran berbeda",
          "Model gradien tekanan parsial berbeda"
        ]
      },
      "pt": {
        "problem": "Perangkat bantuan pernapasan perlu mendukung pasien dengan gangguan pertukaran gas di alveolus.",
        "engineeringContext": "Merancang model pertukaran gas berdasarkan luas permukaan, ketebalan membran, gradien tekanan parsial, ventilasi, dan difusi O2/CO2.",
        "criteria": [
          "Perubahan laju difusi dapat dijelaskan.",
          "Parameter fisiologis diperhitungkan.",
          "Ventilasi dibedakan dari pertukaran gas."
        ],
        "alternatives": [
          "Model luas permukaan alveolus berbeda",
          "Model ketebalan membran berbeda",
          "Model gradien tekanan parsial berbeda"
        ]
      }
    }
  },
  {
    "title": "Sistem Sirkulasi",
    "authenticProblem": {
      "smp": {
        "problem": "Siswa sering merasakan denyut jantung meningkat setelah berlari, tetapi belum memahami hubungan aktivitas dan perubahan denyut jantung.",
        "engineeringContext": "Merancang alat peraga/model interaktif sirkulasi yang menunjukkan hubungan aktivitas fisik, denyut jantung, dan aliran darah.",
        "criteria": [
          "Alur peredaran darah terlihat.",
          "Perubahan denyut dapat dibandingkan.",
          "Hubungan aktivitas dan kebutuhan oksigen dijelaskan."
        ],
        "alternatives": [
          "Kondisi istirahat",
          "Aktivitas ringan",
          "Aktivitas lebih berat"
        ]
      },
      "sma": {
        "problem": "Pemantauan kesehatan perlu membantu tenaga medis memahami perubahan fungsi jantung dan distribusi darah pada berbagai aktivitas.",
        "engineeringContext": "Mengembangkan model sirkulasi yang menghubungkan frekuensi jantung, volume sekuncup, curah jantung, resistansi pembuluh, dan tekanan darah.",
        "criteria": [
          "Perubahan aliran dan tekanan tergambar.",
          "Asumsi fisiologis dinyatakan.",
          "Kondisi normal dan perubahan patologis dijelaskan secara konseptual."
        ],
        "alternatives": [
          "Variasi frekuensi jantung",
          "Variasi volume sekuncup",
          "Variasi resistansi pembuluh"
        ]
      },
      "pt": {
        "problem": "Pemantauan kesehatan perlu membantu tenaga medis memahami perubahan fungsi jantung dan distribusi darah pada berbagai aktivitas.",
        "engineeringContext": "Mengembangkan model sirkulasi yang menghubungkan frekuensi jantung, volume sekuncup, curah jantung, resistansi pembuluh, dan tekanan darah.",
        "criteria": [
          "Perubahan aliran dan tekanan tergambar.",
          "Asumsi fisiologis dinyatakan.",
          "Kondisi normal dan perubahan patologis dijelaskan secara konseptual."
        ],
        "alternatives": [
          "Variasi frekuensi jantung",
          "Variasi volume sekuncup",
          "Variasi resistansi pembuluh"
        ]
      }
    }
  },
  {
    "title": "Osmoregulasi dan Ekskresi",
    "authenticProblem": {
      "smp": {
        "problem": "Olahraga saat cuaca panas meningkatkan kehilangan cairan tubuh. Siswa perlu memahami pentingnya keseimbangan air dan garam.",
        "engineeringContext": "Merancang media edukasi/model pengaturan cairan tubuh yang menunjukkan hubungan asupan air, kehilangan cairan, dan pembentukan urin.",
        "criteria": [
          "Pentingnya keseimbangan air terlihat.",
          "Perubahan kondisi tubuh dijelaskan.",
          "Informasi hidrasi tidak menyesatkan."
        ],
        "alternatives": [
          "Asupan air cukup",
          "Asupan air rendah",
          "Kehilangan cairan meningkat setelah aktivitas"
        ]
      },
      "sma": {
        "problem": "Pasien dengan gangguan fungsi ginjal membutuhkan pemantauan keseimbangan cairan dan elektrolit agar kondisi internal stabil.",
        "engineeringContext": "Mengembangkan model nefron dan regulasi cairan dengan variasi tekanan filtrasi, permeabilitas tubulus, reabsorpsi, sekresi, dan pengaruh hormon.",
        "criteria": [
          "Perubahan volume dan komposisi urin dijelaskan.",
          "Neraca air dan ion konsisten.",
          "Umpan balik hormonal diperhitungkan."
        ],
        "alternatives": [
          "Variasi tekanan filtrasi",
          "Variasi reabsorpsi air dan ion",
          "Variasi regulasi hormonal"
        ]
      },
      "pt": {
        "problem": "Pasien dengan gangguan fungsi ginjal membutuhkan pemantauan keseimbangan cairan dan elektrolit agar kondisi internal stabil.",
        "engineeringContext": "Mengembangkan model nefron dan regulasi cairan dengan variasi tekanan filtrasi, permeabilitas tubulus, reabsorpsi, sekresi, dan pengaruh hormon.",
        "criteria": [
          "Perubahan volume dan komposisi urin dijelaskan.",
          "Neraca air dan ion konsisten.",
          "Umpan balik hormonal diperhitungkan."
        ],
        "alternatives": [
          "Variasi tekanan filtrasi",
          "Variasi reabsorpsi air dan ion",
          "Variasi regulasi hormonal"
        ]
      }
    }
  },
  {
    "title": "Sistem Reproduksi",
    "authenticProblem": {
      "smp": {
        "problem": "Siswa membutuhkan informasi ilmiah yang tepat mengenai perubahan tubuh selama pubertas agar tidak memperoleh pemahaman keliru dari sumber yang tidak dapat dipertanggungjawabkan.",
        "engineeringContext": "Merancang media edukasi interaktif tentang organ reproduksi, pubertas, kesehatan reproduksi, dan pembentukan gamet dengan bahasa sesuai usia.",
        "criteria": [
          "Informasi ilmiah benar.",
          "Representasi anatomi sesuai kebutuhan pembelajaran.",
          "Bahasa edukatif, tidak menghakimi, dan sensitif."
        ],
        "alternatives": [
          "Media anatomi dan fungsi organ",
          "Media perubahan pubertas",
          "Media pembentukan gamet"
        ]
      },
      "sma": {
        "problem": "Layanan kesehatan reproduksi membutuhkan media dan model yang menjelaskan gametogenesis, regulasi hormon, siklus menstruasi, fertilisasi, dan perkembangan embrio.",
        "engineeringContext": "Merancang model regulasi reproduksi berbasis umpan balik hormonal dan tahapan embrio; PT dapat mengintegrasikan hipotalamus, hipofisis, ovarium, dan uterus.",
        "criteria": [
          "Urutan proses biologis tepat.",
          "Hubungan hormon dan perubahan organ dijelaskan.",
          "Kompleksitas proses tidak disederhanakan secara menyesatkan."
        ],
        "alternatives": [
          "Model gametogenesis",
          "Model umpan balik hormonal siklus",
          "Model fertilisasi dan perkembangan embrio"
        ]
      },
      "pt": {
        "problem": "Layanan kesehatan reproduksi membutuhkan media dan model yang menjelaskan gametogenesis, regulasi hormon, siklus menstruasi, fertilisasi, dan perkembangan embrio.",
        "engineeringContext": "Merancang model regulasi reproduksi berbasis umpan balik hormonal dan tahapan embrio; PT dapat mengintegrasikan hipotalamus, hipofisis, ovarium, dan uterus.",
        "criteria": [
          "Urutan proses biologis tepat.",
          "Hubungan hormon dan perubahan organ dijelaskan.",
          "Kompleksitas proses tidak disederhanakan secara menyesatkan."
        ],
        "alternatives": [
          "Model gametogenesis",
          "Model umpan balik hormonal siklus",
          "Model fertilisasi dan perkembangan embrio"
        ]
      }
    }
  },
  {
    "title": "Sistem Sensori",
    "authenticProblem": {
      "smp": {
        "problem": "Siswa dengan gangguan penglihatan atau pendengaran membutuhkan media pembelajaran yang menyampaikan informasi melalui lebih dari satu jenis rangsangan.",
        "engineeringContext": "Merancang sistem peringatan sederhana yang mengubah suara menjadi cahaya atau getaran dan sebaliknya; pelajari penerimaan rangsang oleh indera.",
        "criteria": [
          "Informasi dapat diterima melalui saluran sensori alternatif.",
          "Sinyal mudah dikenali.",
          "Rancangan memperhatikan kebutuhan pengguna."
        ],
        "alternatives": [
          "Peringatan suara menjadi cahaya",
          "Peringatan suara menjadi getaran",
          "Kombinasi cahaya dan getaran"
        ]
      },
      "sma": {
        "problem": "Perangkat bantu bagi individu dengan gangguan sensori memerlukan pemahaman transduksi rangsangan menjadi sinyal saraf.",
        "engineeringContext": "Merancang model antarmuka sensori yang mengubah rangsangan menjadi sinyal alternatif dengan mempertimbangkan reseptor, intensitas, ambang respons, dan adaptasi.",
        "criteria": [
          "Jenis rangsangan dan reseptor dipetakan tepat.",
          "Keluaran dapat dibedakan.",
          "Keterbatasan sistem biologis dan perangkat dijelaskan."
        ],
        "alternatives": [
          "Model respons terhadap intensitas stimulus",
          "Model perbedaan jenis reseptor",
          "Model adaptasi reseptor"
        ]
      },
      "pt": {
        "problem": "Perangkat bantu bagi individu dengan gangguan sensori memerlukan pemahaman transduksi rangsangan menjadi sinyal saraf.",
        "engineeringContext": "Merancang model antarmuka sensori yang mengubah rangsangan menjadi sinyal alternatif dengan mempertimbangkan reseptor, intensitas, ambang respons, dan adaptasi.",
        "criteria": [
          "Jenis rangsangan dan reseptor dipetakan tepat.",
          "Keluaran dapat dibedakan.",
          "Keterbatasan sistem biologis dan perangkat dijelaskan."
        ],
        "alternatives": [
          "Model respons terhadap intensitas stimulus",
          "Model perbedaan jenis reseptor",
          "Model adaptasi reseptor"
        ]
      }
    }
  },
  {
    "title": "Fisiologi Tumbuhan",
    "authenticProblem": {
      "smp": {
        "problem": "Tanaman kebun sekolah layu pada siang hari meskipun disiram pagi hari. Siswa ingin mengetahui bagaimana air bergerak dari akar ke daun dan mengapa tanaman kehilangan air.",
        "engineeringContext": "Merancang sistem penyiraman dan pengamatan transpirasi dengan variasi cahaya, kelembapan, dan ketersediaan air.",
        "criteria": [
          "Kebutuhan air tanaman terpenuhi.",
          "Kehilangan air dapat diamati.",
          "Kondisi lingkungan dihubungkan dengan respons tumbuhan."
        ],
        "alternatives": [
          "Kondisi cahaya rendah",
          "Kondisi cahaya tinggi",
          "Kelembapan atau ketersediaan air berbeda"
        ]
      },
      "sma": {
        "problem": "Rumah kaca sayuran membutuhkan pengaturan air dan lingkungan agar tanaman tumbuh optimal tanpa pemborosan air.",
        "engineeringContext": "Merancang sistem pengelolaan air dengan mengintegrasikan xilem, floem, stomata, transpirasi, dan regulasi hormon.",
        "criteria": [
          "Ketersediaan air dan pertukaran gas seimbang.",
          "Laju kehilangan air dapat dikendalikan.",
          "Hubungan proses fisik, osmotik, dan hormonal dijelaskan."
        ],
        "alternatives": [
          "Pengaturan penyiraman berdasarkan kondisi tanah",
          "Pengaturan kelembapan dan cahaya",
          "Pengaturan bukaan stomata/lingkungan dalam model"
        ]
      },
      "pt": {
        "problem": "Rumah kaca sayuran membutuhkan pengaturan air dan lingkungan agar tanaman tumbuh optimal tanpa pemborosan air.",
        "engineeringContext": "Merancang sistem pengelolaan air dengan mengintegrasikan xilem, floem, stomata, transpirasi, dan regulasi hormon.",
        "criteria": [
          "Ketersediaan air dan pertukaran gas seimbang.",
          "Laju kehilangan air dapat dikendalikan.",
          "Hubungan proses fisik, osmotik, dan hormonal dijelaskan."
        ],
        "alternatives": [
          "Pengaturan penyiraman berdasarkan kondisi tanah",
          "Pengaturan kelembapan dan cahaya",
          "Pengaturan bukaan stomata/lingkungan dalam model"
        ]
      }
    }
  },
  {
    "title": "Tumbuhan Berbiji & Tak Berbiji",
    "authenticProblem": {
      "smp": {
        "problem": "Taman sekolah memiliki berbagai tumbuhan, tetapi siswa kesulitan membedakan lumut, paku, dan tumbuhan berbiji.",
        "engineeringContext": "Merancang kunci identifikasi berbasis ciri morfologi dan cara reproduksi tumbuhan.",
        "criteria": [
          "Pengguna dapat membedakan kelompok tumbuhan.",
          "Ciri identifikasi mudah diamati.",
          "Informasi siklus hidup benar."
        ],
        "alternatives": [
          "Identifikasi lumut",
          "Identifikasi paku",
          "Identifikasi tumbuhan berbiji terbuka dan tertutup"
        ]
      },
      "sma": {
        "problem": "Penghijauan lahan kritis membutuhkan pemilihan tumbuhan sesuai habitat dan strategi reproduksinya.",
        "engineeringContext": "Merancang sistem pemilihan spesies berdasarkan strategi reproduksi, dominansi gametofit/sporofit, keberadaan biji, dan adaptasi lingkungan.",
        "criteria": [
          "Spesies dipilih berdasarkan karakter biologis dan habitat.",
          "Strategi reproduksi dipertimbangkan.",
          "Potensi keberhasilan pemulihan ekosistem dievaluasi."
        ],
        "alternatives": [
          "Pemilihan lumut atau paku untuk kondisi lembap",
          "Pemilihan tumbuhan berbiji terbuka",
          "Pemilihan tumbuhan berbunga dengan kondisi habitat sesuai"
        ]
      },
      "pt": {
        "problem": "Penghijauan lahan kritis membutuhkan pemilihan tumbuhan sesuai habitat dan strategi reproduksinya.",
        "engineeringContext": "Merancang sistem pemilihan spesies berdasarkan strategi reproduksi, dominansi gametofit/sporofit, keberadaan biji, dan adaptasi lingkungan.",
        "criteria": [
          "Spesies dipilih berdasarkan karakter biologis dan habitat.",
          "Strategi reproduksi dipertimbangkan.",
          "Potensi keberhasilan pemulihan ekosistem dievaluasi."
        ],
        "alternatives": [
          "Pemilihan lumut atau paku untuk kondisi lembap",
          "Pemilihan tumbuhan berbiji terbuka",
          "Pemilihan tumbuhan berbunga dengan kondisi habitat sesuai"
        ]
      }
    }
  },
  {
    "title": "Ekologi Komunitas",
    "authenticProblem": {
      "smp": {
        "problem": "Populasi serangga di kebun sekolah meningkat dan merusak tanaman. Siswa ingin memahami hubungan serangga, tanaman, dan organisme lain.",
        "engineeringContext": "Merancang kebun sekolah yang mendukung pengendalian hama alami dengan mempertahankan predator dan organisme bermanfaat.",
        "criteria": [
          "Interaksi antarorganisme tetap seimbang.",
          "Penggunaan pestisida dapat dikurangi.",
          "Keanekaragaman organisme diperhatikan."
        ],
        "alternatives": [
          "Kebun tanpa predator alami",
          "Kebun dengan tanaman refugia",
          "Kebun dengan habitat predator dan penyerbuk"
        ]
      },
      "sma": {
        "problem": "Pemulihan sungai tercemar membutuhkan strategi pengelolaan komunitas agar fungsi ekologis kembali berjalan.",
        "engineeringContext": "Merancang strategi restorasi berdasarkan jaring-jaring makanan, kompetisi, predasi, simbiosis, dinamika populasi, dan suksesi.",
        "criteria": [
          "Interaksi trofik dan perubahan populasi diperhitungkan.",
          "Strategi tidak hanya berfokus pada satu spesies.",
          "Dampak jangka panjang dan ketidakpastian dievaluasi."
        ],
        "alternatives": [
          "Pemulihan kualitas habitat",
          "Restorasi vegetasi tepi sungai",
          "Pengelolaan spesies kunci dan pemantauan komunitas"
        ]
      },
      "pt": {
        "problem": "Pemulihan sungai tercemar membutuhkan strategi pengelolaan komunitas agar fungsi ekologis kembali berjalan.",
        "engineeringContext": "Merancang strategi restorasi berdasarkan jaring-jaring makanan, kompetisi, predasi, simbiosis, dinamika populasi, dan suksesi.",
        "criteria": [
          "Interaksi trofik dan perubahan populasi diperhitungkan.",
          "Strategi tidak hanya berfokus pada satu spesies.",
          "Dampak jangka panjang dan ketidakpastian dievaluasi."
        ],
        "alternatives": [
          "Pemulihan kualitas habitat",
          "Restorasi vegetasi tepi sungai",
          "Pengelolaan spesies kunci dan pemantauan komunitas"
        ]
      }
    }
  }
];

  const LEVEL_PEDAGOGY_PROFILE = {
    smp: {
      label: "SMP / MTs",
      focus: "Mengamati pola yang tampak, membandingkan dua atau tiga kondisi, dan menghubungkan hasil dengan pengalaman sehari-hari. Istilah teknis diperkenalkan setelah fenomena dipahami.",
      scaffold: "Guru menyediakan pertanyaan penuntun, pilihan parameter terbatas, tabel sebagian terstruktur, contoh membaca keluaran, serta bantuan gambar atau diagram.",
      evidence: "Tabel pengamatan sederhana, gambar/diagram berlabel, penjelasan sebab-akibat satu atau dua langkah, dan simpulan yang menunjuk bukti langsung.",
      inquiry: "Murid menguji dua atau tiga kondisi yang disediakan, menjaga satu kondisi tetap, mencatat perubahan, lalu menyatakan pola dengan bahasanya sendiri.",
      poe: "Prediksi kualitatif disertai alasan awal; observasi diarahkan pada perbedaan yang terlihat; penjelasan menggunakan bukti visual dan istilah inti.",
      conflict: "Konsepsi awal diungkap melalui pertanyaan konkret. Guru membantu membandingkan klaim dengan bukti pembeda dan membangun penjelasan sederhana."
    },
    sma: {
      label: "SMA / MA / SMK",
      focus: "Menganalisis hubungan antarvariabel secara kualitatif-kuantitatif, menggunakan grafik/tabel, dan menjelaskan mekanisme atau model yang relevan.",
      scaffold: "Guru memberi masalah, batas kondisi, dan petunjuk awal. Siswa menentukan variabel operasional, merancang beberapa uji, mengolah data, dan memilih representasi yang tepat.",
      evidence: "Hipotesis terukur, data terstruktur, grafik/perhitungan proporsional, argumentasi klaim-bukti-penalaran, dan penerapan pada kondisi baru.",
      inquiry: "Siswa merumuskan hipotesis operasional, menentukan variabel bebas-terikat-kontrol, merancang beberapa uji, mengolah data, dan mengevaluasi hipotesis.",
      poe: "Prediksi arah atau besar perubahan disertai model; observasi mencatat data dan kondisi; penjelasan membahas kecocokan, penyimpangan, dan mekanisme.",
      conflict: "Siswa menyatakan klaim dan alasan eksplisit, memilih bukti yang membedakan model alternatif, lalu menguji model hasil rekonstruksi pada konteks baru."
    },
    pt: {
      label: "Perguruan Tinggi",
      focus: "Menguji konsistensi model terhadap prinsip teoretis, asumsi, kondisi batas, ketidakpastian, dan keterbatasan representasi atau simulasi.",
      scaffold: "Dosen menetapkan masalah dan batas epistemik, sedangkan mahasiswa lebih mandiri memilih strategi, menyusun model, mengevaluasi data, dan mempertanggungjawabkan keputusan.",
      evidence: "Model/derivasi atau argumentasi mekanistik, analisis parameter dan kondisi batas, evaluasi asumsi/validitas, keterbatasan simulasi, dan transfer lintas konteks.",
      inquiry: "Mahasiswa merumuskan pertanyaan uji, membangun model/prediksi, merancang eksplorasi parameter dan kontrol, menguji sensitivitas, serta mengevaluasi validitas model.",
      poe: "Prediksi diturunkan dari model dan asumsi eksplisit; hasil dibandingkan dengan prediksi termasuk deviasi; penjelasan mengevaluasi model, kondisi batas, dan sumber deviasi.",
      conflict: "Konsepsi awal diperlakukan sebagai model penjelas. Mahasiswa membandingkan daya jelas, konsistensi, bukti, dan batas validitas model awal dengan model revisi."
    }
  };

  function normalizeModuleTitle(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/&/g, " dan ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function findModuleProfilingData(mod) {
    const title = normalizeModuleTitle(mod && mod.judul);
    if (!title) return null;
    let best = null;
    let bestScore = 0;
    for (const item of MODULE_PROFILING_DATA) {
      const key = normalizeModuleTitle(item.title);
      if (title === key || title.includes(key) || key.includes(title)) return item;
      const tokens = key.split(" ").filter((w) => w.length > 3);
      const score = tokens.filter((w) => title.includes(w)).length / Math.max(tokens.length, 1);
      if (score > bestScore) { best = item; bestScore = score; }
    }
    // Ambang konservatif mencegah profil modul yang keliru akibat kemiripan nama.
    return bestScore >= 0.62 ? best : null;
  }

  function findAuthenticEngineeringProfile(item, jenjang) {
    if (!item) return null;
    const profile = AUTHENTIC_ENGINEERING_PROFILES.find((entry) => entry.title === item.title);
    if (!profile) return null;
    return profile.authenticProblem[jenjang] || profile.authenticProblem.sma || null;
  }

  function buildIntegratedModuleProfile(mod, jenjang) {
    const item = findModuleProfilingData(mod);
    if (!item) return null;
    const level = LEVEL_PEDAGOGY_PROFILE[jenjang] || LEVEL_PEDAGOGY_PROFILE.sma;
    const title = mod.judul || item.title;
    const kategori = mod.kategori || (/^(Kinematika|Hukum|Energi|Momentum|Rotasi|Kesetimbangan|Mekanika|Molekul|Principle|Gelombang|Bilangan|Fenomena|Relativitas)/i.test(item.title) ? "Fisika" : "Biologi");
    const parameters = item.parameters;
    const outputs = item.outputs;
    const misconception = item.conception;
    const transfer = item.transfer;
    const bridge = mod.bridgeJudul || "konsep terkait dalam " + kategori.toLowerCase();
    const mission = mod.deskripsi || mod.misi || item.scope;
    const authenticEngineering = findAuthenticEngineeringProfile(item, jenjang);

    const inquiryQuestion = `Bagaimana ${parameters} memengaruhi ${outputs} pada ${title}, ketika kondisi lain yang relevan dikendalikan?`;
    const poeSituation = `Pada ${title}, ${item.scope.toLowerCase()}. Bandingkan kondisi awal dengan kondisi ketika salah satu parameter berikut diubah: ${parameters}.`;
    const poeQuestion = jenjang === "smp"
      ? `Apa yang kamu perkirakan akan berubah pada ${outputs} ketika ${parameters} diubah? Jelaskan alasanmu sebelum menjalankan simulasi.`
      : jenjang === "sma"
        ? `Prediksikan arah dan, jika memungkinkan, besar perubahan ${outputs} ketika ${parameters} diubah. Konsep atau hubungan apa yang mendasari prediksimu?`
        : `Turunkan prediksi berbasis model untuk perubahan ${outputs} akibat variasi ${parameters}. Nyatakan asumsi dan kondisi batas yang digunakan.`;

    const inquiryRows = jenjang === "smp"
      ? [["1", "Kondisi awal", "", "Parameter lain tetap", ""], ["2", "Kondisi pembanding 1", "", "Parameter lain tetap", ""], ["3", "Kondisi pembanding 2", "", "Parameter lain tetap", ""]]
      : [["1", "Nilai/kondisi rendah", "", "Parameter kontrol", ""], ["2", "Nilai/kondisi sedang", "", "Parameter kontrol", ""], ["3", "Nilai/kondisi tinggi", "", "Parameter kontrol", ""], ["4", "Kondisi batas/pembanding", "", "Parameter kontrol", ""]];
    const poeRows = [["Kondisi awal", "", "", ""], ["Kondisi parameter diubah", "", "", ""], ["Kondisi pembanding/baru", "", "", ""]];
    const conflictRows = [["Kondisi yang menguji klaim awal", "", "", ""], ["Kondisi pembanding", "", "", ""], ["Situasi baru", "", "", ""]];

    const levelTask = {
      smp: `Gunakan pengamatan visual dan bandingkan sedikitnya dua kondisi. Pilih dari parameter yang disediakan: ${parameters}.`,
      sma: `Operasionalkan variabel, tentukan kontrol yang relevan, uji sedikitnya tiga kondisi, lalu sajikan pola data dalam tabel atau grafik. Parameter kajian: ${parameters}.`,
      pt: `Rancang pengujian parameter ${parameters}; nyatakan asumsi, rentang valid, kondisi batas, dan sensitivitas hasil ${outputs}. Evaluasi keterbatasan model simulasi.`
    }[jenjang];

    const profile = {
      varBebas: parameters,
      varTerikat: outputs,
      varKontrol: jenjang === "smp" ? "Kondisi lain yang tidak sedang diuji (dibantu ditentukan guru)" : jenjang === "sma" ? "Variabel pengganggu dan kondisi awal yang harus dijaga tetap" : "Kondisi batas, asumsi idealisasi, dan parameter pengganggu yang relevan",
      lintasIlmu: `Hubungkan ${title} dengan ${bridge}. Gunakan konsep berikut sebagai jembatan: ${item.scope}.`,
      profiling: {
        title: item.title,
        scope: item.scope,
        parameters,
        outputs,
        conception: misconception,
        transfer,
        level: level.label,
        focus: level.focus,
        scaffold: level.scaffold,
        evidence: level.evidence,
        task: levelTask,
        authenticProblem: authenticEngineering
      },
      tujuan: {
        inkuiri: [
          `Menyelidiki hubungan antara ${parameters} dan ${outputs} pada modul ${title}.`,
          jenjang === "pt" ? `Mengevaluasi kesesuaian hasil eksplorasi dengan model/teori, asumsi, dan kondisi batas yang digunakan.` : jenjang === "sma" ? `Menganalisis pola data dan menjelaskan mekanisme ilmiah yang mendasari hubungan antarvariabel.` : `Menjelaskan pola perubahan yang tampak dan menghubungkannya dengan konsep inti ${title}.`
        ],
        poe: [
          `Memprediksi perubahan fenomena ${title} beserta alasan sebelum menjalankan simulasi.`,
          `Membandingkan prediksi dengan hasil pengamatan dan menyusun penjelasan berdasarkan bukti.`
        ],
        miskonsepsi: [
          `Mengungkap konsepsi awal tentang ${title} melalui klaim dan alasan yang dapat diuji.`,
          `Mengevaluasi konsepsi awal dengan bukti simulasi dan merekonstruksi penjelasan ilmiah yang lebih memadai.`
        ],
        stem: [
          `Menganalisis masalah autentik yang terkait dengan ${title}.`,
          `Mengevaluasi alternatif rancangan berdasarkan kriteria dan bukti kinerja simulasi.`
        ]
      },
      inkuiri: {
        pertanyaanApa: inquiryQuestion,
        langkah: [
          `Buka simulasi ${title} melalui tautan/QR yang tersedia. Cermati fenomena awal dan tujuan penyelidikan.`,
          `[Selaras tujuan] ${levelTask}`,
          jenjang === "pt" ? `Dokumentasikan data, uji sensitivitas atau kondisi batas, lalu bandingkan hasil dengan prediksi teoretis.` : `Catat hasil setiap kondisi pada tabel. Gunakan data untuk menguji hipotesis dan menjelaskan pola yang ditemukan.`
        ],
        tabelHeader: ["Percobaan", "Kondisi/Variabel yang Diubah", "Keluaran yang Diamati", "Variabel/Kondisi Kontrol", "Data/Bukti"],
        tabelRows: inquiryRows,
        analisis: [
          `Berdasarkan data, pola apa yang tampak pada hubungan ${parameters} dengan ${outputs}? Tunjukkan bukti spesifik dari tabel/grafik.`,
          jenjang === "pt" ? `Sejauh mana hasil simulasi konsisten dengan model teoretis? Evaluasi asumsi, kondisi batas, dan keterbatasan representasinya.` : jenjang === "sma" ? `Jelaskan mekanisme ilmiah yang dapat menerangkan pola data. Apakah bukti mendukung hipotesis?` : `Jelaskan dengan bahasamu sendiri mengapa hasil pengamatan menunjukkan pola tersebut.`
        ],
        transfer: transfer
      },
      poe: {
        situasiAwal: poeSituation,
        pertanyaanPrediksi: poeQuestion,
        langkah: [
          `PREDICT — Tuliskan prediksi, alasan, dan tingkat keyakinan sebelum membuka/menjalankan simulasi. Jangan mengubah prediksi setelah melihat hasil.`,
          `OBSERVE — Jalankan kondisi pembanding yang relevan. Catat ${outputs} dan kondisi yang digunakan pada tabel.`,
          `EXPLAIN — Bandingkan prediksi dengan hasil. Jelaskan kesesuaian atau perbedaan menggunakan bukti dan konsep ${title}.`
        ],
        tabelHeader: ["Kondisi Eksperimen", "Prediksi & Alasan Awal", "Hasil Pengamatan", "Kesesuaian/Perbedaan dan Bukti"],
        tabelRows: poeRows,
        analisis: [
          `Bagian mana dari prediksimu yang sesuai atau berbeda dengan hasil pengamatan? Tunjuk data yang menjadi dasar perbandingan.`,
          jenjang === "pt" ? `Evaluasi apakah deviasi prediksi-observasi menunjukkan keterbatasan model, asumsi, parameter, atau cara pengukuran simulasi.` : jenjang === "sma" ? `Gunakan konsep dan hubungan antarvariabel untuk menjelaskan mengapa hasil tersebut terjadi.` : `Jelaskan hasil pengamatan dengan mengacu pada bukti yang kamu lihat, bukan hanya mengulang prediksi.`
        ],
        miniPoe: `Fenomena baru: ${transfer} Sebelum menguji, tuliskan prediksi dan alasanmu; kemudian jelaskan apakah model penjelasanmu tetap konsisten.`
      },
      miskonsepsi: {
        fenomena: `Konsepsi/dugaan intuitif yang perlu diperiksa pada topik ${title}: “${misconception}” Pernyataan ini merupakan pemicu diagnosis, bukan label bahwa semua peserta didik memiliki miskonsepsi tersebut.`,
        pertanyaanDiagnostik: `Apakah kamu setuju dengan klaim tersebut? Tuliskan klaim awal, alasan yang mendasarinya, dan bukti apa yang menurutmu dapat menguji klaim itu.`,
        langkah: [
          `UNGKAP — Tuliskan konsepsi awal beserta alasan sebelum menjalankan simulasi. Pada PT, nyatakan konsepsi tersebut sebagai model awal dan prediksi yang dapat diuji.`,
          `HADAPI BUKTI — Uji kondisi yang dapat membedakan konsepsi awal dari penjelasan alternatif. Catat hasil yang mendukung maupun menentang klaim awal.`,
          `REKONSTRUKSI — Jelaskan bagian konsepsi awal yang perlu dipertahankan, direvisi, atau ditinggalkan. Bangun model penjelasan yang sesuai dengan bukti.`,
          `UJI TRANSFER — Terapkan model baru pada situasi berbeda dan periksa apakah penjelasan tetap konsisten.`
        ],
        tabelHeader: ["Kondisi Pengujian", "Klaim/Konsepsi Awal", "Hasil dan Bukti Simulasi", "Evaluasi Kesesuaian/Konflik"],
        tabelRows: conflictRows,
        analisis: [
          `Bukti mana yang paling kuat mendukung atau menantang konsepsi awal? Mengapa bukti tersebut relevan?`,
          jenjang === "pt" ? `Bandingkan daya jelas, konsistensi, dan batas validitas model awal dengan model hasil rekonstruksi.` : jenjang === "sma" ? `Jelaskan mengapa konsepsi awal tidak cukup menjelaskan bukti, lalu rumuskan model pengganti dengan konsep ilmiah.` : `Tuliskan penjelasan baru yang sesuai dengan bukti dan jelaskan bagian gagasan awal yang berubah.`
        ],
        twoTierSkenario: `Situasi transfer untuk menguji model baru: ${transfer}`
      },
      stem: {
        masalahAutentik: authenticEngineering ? authenticEngineering.problem : `Masalah autentik terkait ${title}: ${mission}`,
        konteksRekayasa: authenticEngineering ? authenticEngineering.engineeringContext : `Mengembangkan atau mengoptimalkan solusi dengan mengubah parameter yang tersedia dan mengevaluasi kinerja hasil simulasi.`,
        alternatifDesain: authenticEngineering ? authenticEngineering.alternatives : ["Alternatif 1", "Alternatif 2", "Alternatif 3"],
        kriteriaDesain: authenticEngineering ? authenticEngineering.criteria : ["Solusi didukung bukti dan memenuhi target kinerja."],
        sains: item.scope,
        teknologi: `Simulasi interaktif ${title} sebagai media eksplorasi dan pengujian model.`,
        rekayasa: authenticEngineering ? authenticEngineering.engineeringContext : `Mengembangkan atau mengoptimalkan solusi dengan mengubah parameter yang tersedia dan mengevaluasi kinerja hasil simulasi.`,
        matematika: `Menggunakan pengukuran, perbandingan, grafik, atau hubungan kuantitatif yang relevan dengan ${outputs}.`,
        kriteriaBatasan: `Kriteria desain: ${(authenticEngineering ? authenticEngineering.criteria : ["solusi didukung bukti dan memenuhi target kinerja"]).join("; ")} Batasan: hanya gunakan parameter dan keluaran yang benar-benar tersedia pada simulasi.`,
        langkah: [
          `Define — Identifikasi kebutuhan, pengguna/konteks, kriteria keberhasilan, dan batasan masalah.`,
          `Imagine/Plan — Usulkan alternatif solusi dan tentukan parameter yang akan diuji.`,
          `Create/Test — Uji alternatif pada simulasi dan catat ${outputs}.`,
          `Analyze/Improve — Bandingkan trade-off, pilih solusi, dan usulkan perbaikan berdasarkan bukti.`
        ],
        tabelHeader: ["Alternatif Desain", "Parameter/konfigurasi yang diuji", "Parameter yang dikendalikan", "Kinerja/Bukti", "Evaluasi Kriteria"],
        tabelRows: (authenticEngineering ? authenticEngineering.alternatives : ["Alternatif 1", "Alternatif 2", "Alternatif 3"]).map((alternative, index) => [String(index + 1), alternative, "Kondisi lain dikendalikan", "", ""]),
        analisis: [`Alternatif mana yang paling memenuhi kriteria? Gunakan bukti dari tabel dan jelaskan trade-off-nya.`, `Apa keterbatasan solusi yang dipilih dan bagaimana rancangan dapat diperbaiki?`],
        improvePrompt: `Usulkan satu perbaikan yang dapat diuji dan jelaskan bukti apa yang diperlukan untuk menilai keberhasilannya.`
      }
    };
    return profile;
  }

  // Pembungkus: profil spesifik baru diprioritaskan; profil lama tetap menjadi fallback.
  const getLegacyModuleProfile = getModuleProfile;
  getModuleProfile = function (mod, jenjang) {
    // Jangan menimpa dua profil mendalam yang sudah ada pada add-on (Fotosintesis dan Sistem Saraf).
    const legacySpecific = SPECIFIC_PROFILES[mod && mod.judul] && SPECIFIC_PROFILES[mod.judul][jenjang];
    if (legacySpecific) {
      const descriptor = findModuleProfilingData(mod);
      const level = LEVEL_PEDAGOGY_PROFILE[jenjang] || LEVEL_PEDAGOGY_PROFILE.sma;
      if (descriptor) {
        legacySpecific.profiling = {
          title: descriptor.title, scope: descriptor.scope, parameters: descriptor.parameters,
          outputs: descriptor.outputs, conception: descriptor.conception, transfer: descriptor.transfer,
          level: level.label, focus: level.focus, scaffold: level.scaffold, evidence: level.evidence,
          task: jenjang === "pt" ? level.inquiry : jenjang === "sma" ? level.inquiry : level.inquiry
        };
      }
      return legacySpecific;
    }
    return buildIntegratedModuleProfile(mod, jenjang) || getLegacyModuleProfile(mod, jenjang);
  };

  // =========================================================================
  // 3. KONFIGURASI 4 IDENTITAS PEDAGOGIS (DINAMIS SESUAI JENJANG)
  // =========================================================================
  function getPedagogyConfig(pedKey, jenjang) {
    const t = getTerm(jenjang);
    const configs = {
      inkuiri: {
        key: "inkuiri",
        name: "Inkuiri Terbimbing (Guided Inquiry)",
        identityBadge: "MENYELIDIKI (INVESTIGATE)",
        calloutTitle: "Mode Inkuiri Terbimbing Aktif",
        calloutDesc: `Bagian A menampilkan <strong>rumusan masalah berbasis "Apa..."</strong>, identifikasi variabel, dan <strong>kolom Hipotesis</strong>. Bagian B menggunakan <strong>Tabel Penyelidikan</strong> sistematis, dan Bagian C–E memfokuskan pada analisis pola data serta pengujian hipotesis.`,
        secA: "BAGIAN A — RUMUSAN MASALAH ('APA') & PERUMUSAN HIPOTESIS",
        secB: "BAGIAN B — PENYELIDIKAN VARIABEL & PENGUMPULAN DATA",
        secC: "BAGIAN C — ANALISIS DATA & PENGUJIAN HIPOTESIS",
        secD: "BAGIAN D — UJI KEBERLAKUAN KONSEP & JEMBATAN LINTAS ILMU",
        secE: "BAGIAN E — SIMPULAN PENYELIDIKAN BERDASARKAN BUKTI",
        explicitGuide: {
          title: "PETUNJUK EKSPLISIT INKUIRI TERBIMBING (MENYELIDIKI)",
          steps: [
            `Tahap 1 — Orientasi & Rumusan Masalah ('Apa'): ${t.PengajarCap} memandu ${t.subjek} mencermati fenomena dan rumusan masalah penyelidikan berbasis 'Apa...' pada Bagian A.`,
            `Tahap 2 — Identifikasi Variabel & Hipotesis: ${t.SubjekCap} menetapkan variabel bebas, terikat, dan kontrol lalu menuliskan dugaan sementara (Hipotesis) beserta alasan ilmiahnya sebelum menjalankan simulasi.`,
            `Tahap 3 — Penyelidikan & Pengumpulan Data (Bagian B): ${t.SubjekCap} melakukan variasi variabel bebas secara sistematis, menjaga variabel kontrol tetap, dan mencatat data empiris pada Tabel Penyelidikan.`,
            `Tahap 4 — Analisis, Uji Hipotesis & Transfer (Bagian C–E): ${t.SubjekCap} menganalisis pola data untuk membuktikan apakah hipotesis awal DITERIMA atau DITOLAK, menguji batas keberlakuan konsep, dan menyusun simpulan berbasis bukti.`
          ]
        }
      },
      poe: {
        key: "poe",
        name: "POE (Predict – Observe – Explain)",
        identityBadge: "MEMPREDIKSI DAN MENJELASKAN",
        calloutTitle: "Mode POE (Predict – Observe – Explain) Aktif",
        calloutDesc: `Bagian A mewajibkan ${t.subjek} menuliskan <strong>prediksi awal, alasan ilmiah, dan 4 skala tingkat keyakinan</strong> SEBELUM melihat simulasi. Bagian B menyajikan <strong>Tabel Prediksi–Observasi</strong>, Bagian C membandingkan P–O untuk membangun penjelasan, dan Bagian D memuat <strong>Mini-POE</strong> fenomena baru.`,
        secA: "BAGIAN A — PREDIKSI AWAL & TINGKAT KEYAKINAN (PREDICT)",
        secB: "BAGIAN B — PENGAMATAN EKSPERIMEN VIRTUAL (OBSERVE)",
        secC: "BAGIAN C — PERBANDINGAN PREDIKSI–OBSERVASI & PENJELASAN (EXPLAIN)",
        secD: "BAGIAN D — MINI-POE: UJI KONSISTENSI PENJELASAN PADA FENOMENA BARU",
        secE: "BAGIAN E — PENJELASAN AKHIR BERDASARKAN SIKLUS P–O–E",
        explicitGuide: {
          title: "PETUNJUK EKSPLISIT PREDICT – OBSERVE – EXPLAIN (POE)",
          steps: [
            `Tahap 1 — Predict (Sebelum Simulasi): ${t.SubjekCap} mencermati situasi awal pada Bagian A, lalu menuliskan prediksi perubahan, alasan ilmiah, serta tingkat keyakinannya SEBELUM menjalankan simulasi.`,
            `Tahap 2 — Observe (Saat Simulasi): ${t.SubjekCap} menjalankan setiap kondisi eksperimen virtual dan mencatat hasil pengamatan nyata berdampingan dengan prediksi awal pada Tabel Prediksi–Observasi (Bagian B).`,
            `Tahap 3 — Explain (Setelah Simulasi): ${t.SubjekCap} membandingkan prediksi dengan hasil observasi dan membangun penjelasan ilmiah atas kesesuaian maupun perbedaan yang terjadi (Bagian C).`,
            `Tahap 4 — Uji Konsistensi & Sintesis (Bagian D–E): ${t.SubjekCap} menerapkan penjelasannya pada fenomena baru (Mini-POE) dan merumuskan penjelasan akhir yang mengikat P–O–E.`
          ]
        }
      },
      miskonsepsi: {
        key: "miskonsepsi",
        name: "Konflik Kognitif (Cognitive Conflict)",
        identityBadge: "MENGEVALUASI DAN MEREKONSTRUKSI",
        calloutTitle: "Mode Konflik Kognitif Aktif",
        calloutDesc: `Bagian A mengungkap <strong>klaim & alasan konsepsi awal</strong> ${t.subjek}. Bagian B menyajikan <strong>Tabel Konsepsi–Bukti</strong> untuk melacak ketidaksesuaian dengan bukti simulasi, Bagian C memandu rekonstruksi konsep baru, dan Bagian D memuat <strong>Uji Two-Tier Terbuka</strong>.`,
        secA: "BAGIAN A — PENGUNGKAPAN KONSEPSI AWAL & PEMICU KONFLIK",
        secB: "BAGIAN B — PEMBUKTIAN VISUAL & PELACAKAN KONFLIK MELALUI SIMULASI",
        secC: "BAGIAN C — EVALUASI KETIDAKSESUAIAN & REKONSTRUKSI KONSEPSI",
        secD: "BAGIAN D — UJI ANTI-MISKONSEPSI (TWO-TIER TERBUKA) & LINTAS ILMU",
        secE: "BAGIAN E — PERUBAHAN KONSEPSI & BUKTI PENDUKUNG",
        explicitGuide: {
          title: "PETUNJUK EKSPLISIT KONFLIK KOGNITIF (EVALUASI & REKONSTRUKSI)",
          steps: [
            `Tahap 1 — Ungkap Konsepsi Awal: ${t.SubjekCap} menjawab pertanyaan diagnostik pada Bagian A dengan menuliskan klaim awal beserta alasan yang mendasarinya secara jujur sebelum melihat simulasi.`,
            `Tahap 2 — Hadapi Bukti Simulasi (Bagian B): ${t.SubjekCap} menguji kondisi pemicu konflik pada simulasi dan mencatat letak kesesuaian maupun ketidaksesuaian pada Tabel Konsepsi–Bukti.`,
            `Tahap 3 — Evaluasi & Rekonstruksi Konsep (Bagian C): ${t.SubjekCap} mengevaluasi mengapa konsepsi awal tidak mampu menjelaskan bukti simulasi, lalu merumuskan konsepsi baru yang valid.`,
            `Tahap 4 — Uji Two-Tier & Refleksi Perubahan (Bagian D–E): ${t.SubjekCap} menguji ketahanan konsepsi baru pada situasi baru melalui soal dua tingkat (Two-Tier terbuka) dan membandingkan pemahaman awal vs akhir.`
          ]
        }
      },
      stem: {
        key: "stem",
        name: "STEM (Science, Technology, Engineering, Mathematics)",
        identityBadge: "MERANCANG DAN MENGOPTIMALKAN (EDP)",
        calloutTitle: "Mode STEM (Engineering Design Process) Aktif",
        calloutDesc: `Bagian A menyajikan <strong>masalah autentik lintas bidang, keterkaitan fungsional S-T-E-M, serta kriteria & batasan desain</strong>. Bagian B menggunakan <strong>Tabel Parameter–Kinerja</strong> untuk menguji alternatif rancangan, dan Bagian C–E memandu analisis <em>trade-off</em>, keputusan desain, serta perbaikan (<em>Improve</em>).`,
        secA: "BAGIAN A — IDENTIFIKASI MASALAH AUTENTIK & KRITERIA DESAIN (DEFINE & IMAGINE)",
        secB: "BAGIAN B — EKSPLORASI ALTERNATIF PARAMETER & UJI KINERJA (PLAN, CREATE & TEST)",
        secC: "BAGIAN C — ANALISIS KINERJA, TRADE-OFF & KEPUTUSAN DESAIN",
        secD: "BAGIAN D — INTEGRASI LINTAS ILMU & EVALUASI KELAYAKAN SOLUSI",
        secE: "BAGIAN E — SINTESIS SOLUSI STEM & RENCANA PERBAIKAN (IMPROVE)",
        explicitGuide: {
          title: "PETUNJUK EKSPLISIT STEM — ENGINEERING DESIGN PROCESS (EDP)",
          steps: [
            `Tahap 1 — Define & Imagine (Bagian A): ${t.SubjekCap} menganalisis masalah autentik, keterkaitan fungsional Sains–Teknologi–Rekayasa–Matematika, serta kriteria keberhasilan dan batasan solusi.`,
            `Tahap 2 — Plan, Create & Test (Bagian B): ${t.SubjekCap} menguji beberapa alternatif kombinasi parameter pada simulasi sebagai purwarupa virtual dan mencatat kinerjanya pada Tabel Parameter–Kinerja.`,
            `Tahap 3 — Analyze & Decide (Bagian C): ${t.SubjekCap} mengevaluasi kinerja alternatif, mempertimbangkan trade-off antarparameter, dan menetapkan keputusan rancangan terbaik.`,
            `Tahap 4 — Integrate & Improve (Bagian D–E): ${t.SubjekCap} meninjau kelayakan lintas disiplin ilmu dan merumuskan perbaikan rancangan (Improve) berdasarkan temuan pengujian.`
          ]
        }
      }
    };
    return configs[pedKey] || configs.inkuiri;
  }

  // =========================================================================
  // 4. STYLE KHUSUS CETAK A4 & MODAL
  // =========================================================================
  function injectStyles() {
    if (document.getElementById("lkpd-addon-styles")) return;
    const style = document.createElement("style");
    style.id = "lkpd-addon-styles";
    style.textContent = `
      .lkpd-answer-box {
        border: 1.2px solid #a8a29e;
        border-radius: 6px;
        min-height: 62px;
        background-image: repeating-linear-gradient(to bottom, transparent, transparent 20px, #e7e5e4 21px);
        padding: 6px 10px;
      }
      .lkpd-answer-box-sm {
        border: 1.2px solid #a8a29e;
        border-radius: 6px;
        min-height: 44px;
        background-image: repeating-linear-gradient(to bottom, transparent, transparent 20px, #e7e5e4 21px);
        padding: 5px 10px;
      }
      @media print {
        body > *:not(#lkpd-print-root) {
          display: none !important;
        }
        #lkpd-print-root {
          display: block !important;
          position: static !important;
          width: 100% !important;
          background: #ffffff !important;
          color: #1c1917 !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        .lkpd-no-print {
          display: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // =========================================================================
  // 5. TOMBOL TOOLBAR DI SAMPING GLOSARIUM
  // =========================================================================
  function injectToolbarButton() {
    if (document.getElementById("btn-open-lkpd-generator")) return;

    const buttons = Array.from(document.querySelectorAll("button"));
    const glosariumBtn = buttons.find(
      (b) => b.textContent && b.textContent.toLowerCase().includes("glosarium")
    );

    if (!glosariumBtn) return;

    const btn = document.createElement("button");
    btn.id = "btn-open-lkpd-generator";
    btn.type = "button";
    btn.className =
      glosariumBtn.className
        .replace(
          /bg-rose-\S+|bg-red-\S+|bg-pink-\S+|text-rose-\S+|text-red-\S+|border-rose-\S+|border-red-\S+/g,
          ""
        )
        .trim() +
      " bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-all";
    btn.innerHTML = `<span aria-hidden="true">📄</span> <span>Contoh Lembar Kerja</span>`;
    btn.title = "Generator Lembar Kerja Murid / Mahasiswa (SMP, SMA, Perguruan Tinggi)";

    btn.addEventListener("click", () => openLkpdModal());
    glosariumBtn.insertAdjacentElement("afterend", btn);
  }

  // =========================================================================
  // 6. STATE & MODAL GENERATOR LEMBAR KERJA
  // =========================================================================
  let state = {
    selectedIndex: 0,
    jenjang: "sma",
    pedagogi: "inkuiri",
    instansi: "",
    mapel: "",
    pengampu: "",
    customNote: "",
    customTujuanText: "",
    customAnalisisText: "",
    userTouchedVars: false,
    extraBlocks: {
      inkuiriVars: true,
      tokohKonteks: true,
      grafikModel: false,
      refleksiMetakognitif: true
    }
  };

  function ensureModal() {
    if (document.getElementById("lkpd-generator-modal")) return;

    const modules = typeof DATA_SIMULASI !== "undefined" ? DATA_SIMULASI : [];
    const fisikaOpts = modules
      .map((m, idx) => ({ m, idx }))
      .filter((x) => x.m.kategori === "Fisika")
      .map((x) => `<option value="${x.idx}">⚡ ${x.m.judul}</option>`)
      .join("");
    const biologiOpts = modules
      .map((m, idx) => ({ m, idx }))
      .filter((x) => x.m.kategori === "Biologi")
      .map((x) => `<option value="${x.idx}">🧬 ${x.m.judul}</option>`)
      .join("");

    const modal = document.createElement("div");
    modal.id = "lkpd-generator-modal";
    modal.className =
      "lkpd-no-print fixed inset-0 z-[9999] hidden bg-stone-950/75 backdrop-blur-sm overflow-y-auto p-3 sm:p-5";
    modal.innerHTML = `
      <div class="max-w-7xl mx-auto bg-[#FAF6F0] text-stone-900 rounded-2xl shadow-2xl border border-stone-300 overflow-hidden my-2">
        <!-- Header Modal -->
        <div class="bg-[#1E1B4B] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="bg-amber-400 text-stone-950 font-extrabold text-xs px-2.5 py-1 rounded-lg">PORTASIMUSA</span>
            <div>
              <h2 class="font-bold text-base sm:text-lg leading-tight">Generator Lembar Kerja</h2>
              <p class="text-xs text-indigo-200">Profil Spesifik 38 Modul • Diferensiasi SMP, SMA, PT • Inkuiri, POE, Konflik Kognitif, dan STEM</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="lkpd-btn-print" class="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-xl shadow transition">
              🖨️ Cetak / Simpan PDF (A4)
            </button>
            <button type="button" id="lkpd-btn-docx" class="bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs sm:text-sm px-3.5 py-2 rounded-xl shadow transition">
              📥 Unduh .DOCX
            </button>
            <button type="button" id="lkpd-btn-close" class="bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-3 py-2 rounded-xl transition" title="Tutup">
              ✕
            </button>
          </div>
        </div>

        <!-- Body 2 Kolom -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 p-4 sm:p-6 items-start">
          <!-- Panel Pengaturan Kiri -->
          <div class="lg:col-span-4 space-y-4 bg-white p-4 rounded-2xl border border-stone-300 shadow-sm">
            <div>
              <label class="block text-xs font-bold text-stone-700 mb-1">1. Pilih Modul Simulasi</label>
              <select id="lkpd-select-modul" class="w-full rounded-xl border border-stone-300 bg-[#FAF6F0] px-3 py-2 text-xs sm:text-sm font-semibold">
                <optgroup label="Kelompok Fisika">${fisikaOpts}</optgroup>
                <optgroup label="Kelompok Biologi">${biologiOpts}</optgroup>
              </select>
            </div>

            <div>
              <label class="block text-xs font-bold text-stone-700 mb-1">2. Jenjang Pendidikan</label>
              <select id="lkpd-select-jenjang" class="w-full rounded-xl border border-stone-300 bg-[#FAF6F0] px-3 py-2 text-xs sm:text-sm font-semibold">
                <option value="smp">SMP / MTs (Fase D • IPA Terpadu)</option>
                <option value="sma">SMA / MA / SMK (Fase E–F)</option>
                <option value="pt">Perguruan Tinggi</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-bold text-stone-700 mb-1">3. Pendekatan Pedagogis</label>
              <select id="lkpd-select-pedagogi" class="w-full rounded-xl border border-stone-300 bg-[#FAF6F0] px-3 py-2 text-xs sm:text-sm font-semibold">
                <option value="inkuiri">Inkuiri Terbimbing (Guided Inquiry)</option>
                <option value="poe">POE (Predict – Observe – Explain)</option>
                <option value="miskonsepsi">Konflik Kognitif (Cognitive Conflict)</option>
                <option value="stem">STEM (Science, Technology, Engineering, Math)</option>
              </select>
            </div>

            <!-- Kotak Petunjuk Dinamis per Pendekatan Pedagogis -->
            <div id="lkpd-pedagogy-callout" class="rounded-xl border-2 border-indigo-400 bg-indigo-50 p-3 text-xs text-indigo-950 space-y-1.5">
              <div class="font-extrabold flex items-center gap-1.5 text-indigo-900">
                <span>🧭</span> <span id="lkpd-callout-title">Mode Inkuiri Terbimbing Aktif</span>
              </div>
              <p id="lkpd-callout-desc" class="leading-relaxed"></p>
              <p class="mt-2 pt-2 border-t border-indigo-200 text-[10px] leading-relaxed text-indigo-900"><strong>Catatan validasi:</strong> pastikan parameter dan keluaran yang diminta benar-benar tersedia pada simulasi terpilih. Jika tidak, sesuaikan kondisi uji atau gunakan data pendamping.</p>
            </div>

            <!-- Kustomisasi Pengajar: Tambah Tujuan & Pertanyaan Analisis Bagian C -->
            <div class="border-t border-stone-200 pt-3 space-y-2.5">
              <div class="flex items-center justify-between">
                <span id="lkpd-custom-heading" class="text-xs font-bold text-indigo-950">4. Tambahan Tujuan &amp; Pertanyaan Analisis</span>
                <span class="text-[10px] font-semibold text-stone-500">1 baris = 1 butir</span>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-stone-700 mb-1">Tambah Tujuan Eksplorasi Pembelajaran:</label>
                <textarea id="lkpd-in-custom-tujuan" rows="2" placeholder="Contoh: Menentukan hubungan antara intensitas cahaya dengan laju pembentukan oksigen..." class="w-full rounded-lg border border-stone-300 bg-[#FAF6F0] px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-stone-700 mb-1">Tambah Pertanyaan Analisis (Bagian C):</label>
                <textarea id="lkpd-in-custom-analisis" rows="2" placeholder="Contoh: Mengapa perubahan parameter X menyebabkan nilai Y meningkat secara signifikan?" class="w-full rounded-lg border border-stone-300 bg-[#FAF6F0] px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
              </div>
            </div>

            <!-- Struktur Fleksibel Opsional -->
            <div class="border-t border-stone-200 pt-3">
              <div class="text-xs font-bold text-stone-800 mb-2">5. Blok Struktur Fleksibel (Opsional)</div>
              <div class="space-y-1.5 text-xs text-stone-700">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" id="lkpd-chk-vars" checked class="rounded text-indigo-600" />
                  <span>Kotak Identifikasi Variabel Eksperimen (Bebas/Kontrol/Terikat)</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" id="lkpd-chk-tokoh" checked class="rounded text-indigo-600" />
                  <span>Konteks Literasi Sejarah Sains (Profil Tokoh)</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" id="lkpd-chk-grafik" class="rounded text-indigo-600" />
                  <span>Area Sketsa Grafik / Pemodelan Hubungan Variabel</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" id="lkpd-chk-refleksi" checked class="rounded text-indigo-600" />
                  <span>Blok Refleksi Pemahaman Akhir (Setelah Simpulan)</span>
                </label>
              </div>
            </div>

            <!-- Identitas & Catatan Khusus Pendidik -->
            <div class="border-t border-stone-200 pt-3 space-y-2">
              <div class="text-xs font-bold text-stone-800">6. Identitas &amp; Instruksi Tambahan (Opsional)</div>
              <input id="lkpd-in-instansi" type="text" placeholder="Nama Sekolah / Perguruan Tinggi" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <input id="lkpd-in-mapel" type="text" placeholder="Mata Pelajaran / Mata Kuliah" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <input id="lkpd-in-pengampu" type="text" placeholder="Nama Guru Pengampu" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <textarea id="lkpd-in-note" rows="2" placeholder="Instruksi khusus guru (opsional, misal: waktu pengerjaan 45 menit)..." class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"></textarea>
            </div>
          </div>

          <!-- Panel Pratinjau Kertas A4 Kanan -->
          <div class="lg:col-span-8 flex justify-center">
            <div id="lkpd-a4-preview" class="bg-white w-full max-w-[210mm] min-h-[297mm] p-6 sm:p-10 rounded-xl shadow-lg border border-stone-300 text-stone-900">
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const printRoot = document.createElement("div");
    printRoot.id = "lkpd-print-root";
    printRoot.className = "hidden";
    document.body.appendChild(printRoot);

    document.getElementById("lkpd-btn-close").addEventListener("click", closeLkpdModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLkpdModal();
    });

    document.getElementById("lkpd-chk-vars").addEventListener("change", () => {
      state.userTouchedVars = true;
    });

    const syncAndRender = () => {
      const prevPed = state.pedagogi;
      state.selectedIndex = parseInt(document.getElementById("lkpd-select-modul").value, 10) || 0;
      state.jenjang = document.getElementById("lkpd-select-jenjang").value;
      state.pedagogi = document.getElementById("lkpd-select-pedagogi").value;

      // Kalibrasi otomatis kotak variabel agar khas Inkuiri Terbimbing kecuali diubah manual oleh pendidik
      if (prevPed !== state.pedagogi && !state.userTouchedVars) {
        const autoVars = state.pedagogi === "inkuiri";
        document.getElementById("lkpd-chk-vars").checked = autoVars;
      }

      state.instansi = document.getElementById("lkpd-in-instansi").value.trim();
      state.mapel = document.getElementById("lkpd-in-mapel").value.trim();
      state.pengampu = document.getElementById("lkpd-in-pengampu").value.trim();
      state.customNote = document.getElementById("lkpd-in-note").value.trim();
      state.customTujuanText = document.getElementById("lkpd-in-custom-tujuan").value;
      state.customAnalisisText = document.getElementById("lkpd-in-custom-analisis").value;
      state.extraBlocks.inkuiriVars = document.getElementById("lkpd-chk-vars").checked;
      state.extraBlocks.tokohKonteks = document.getElementById("lkpd-chk-tokoh").checked;
      state.extraBlocks.grafikModel = document.getElementById("lkpd-chk-grafik").checked;
      state.extraBlocks.refleksiMetakognitif = document.getElementById("lkpd-chk-refleksi").checked;

      // Sesuaikan label panel kiri dengan jenjang (Murid/Guru vs Mahasiswa/Dosen)
      const t = getTerm(state.jenjang);
      document.getElementById("lkpd-in-pengampu").placeholder = `Nama ${t.PengajarCap} Pengampu`;
      document.getElementById("lkpd-in-note").placeholder = `Instruksi khusus ${t.pengajar} (opsional, misal: waktu pengerjaan 45 menit)...`;

      const ped = getPedagogyConfig(state.pedagogi, state.jenjang);
      document.getElementById("lkpd-callout-title").textContent = ped.calloutTitle;
      document.getElementById("lkpd-callout-desc").innerHTML = ped.calloutDesc;

      renderPreview();
    };

    [
      "lkpd-select-modul",
      "lkpd-select-jenjang",
      "lkpd-select-pedagogi",
      "lkpd-chk-vars",
      "lkpd-chk-tokoh",
      "lkpd-chk-grafik",
      "lkpd-chk-refleksi"
    ].forEach((id) => document.getElementById(id).addEventListener("change", syncAndRender));

    [
      "lkpd-in-instansi",
      "lkpd-in-mapel",
      "lkpd-in-pengampu",
      "lkpd-in-note",
      "lkpd-in-custom-tujuan",
      "lkpd-in-custom-analisis"
    ].forEach((id) => document.getElementById(id).addEventListener("input", syncAndRender));

    document.getElementById("lkpd-btn-print").addEventListener("click", () => {
      const printArea = document.getElementById("lkpd-print-root");
      printArea.innerHTML = document.getElementById("lkpd-a4-preview").innerHTML;
      window.print();
    });

    document.getElementById("lkpd-btn-docx").addEventListener("click", exportCurrentToDocx);
  }

  function openLkpdModal(moduleIndex) {
    ensureModal();
    if (typeof moduleIndex === "number" && !isNaN(moduleIndex)) {
      state.selectedIndex = moduleIndex;
      document.getElementById("lkpd-select-modul").value = String(moduleIndex);
    } else if (typeof DATA_SIMULASI !== "undefined") {
      const fotoIdx = DATA_SIMULASI.findIndex((m) => m.judul.toLowerCase().includes("fotosintesis"));
      if (fotoIdx >= 0 && state.selectedIndex === 0) {
        state.selectedIndex = fotoIdx;
        document.getElementById("lkpd-select-modul").value = String(fotoIdx);
      }
    }
    const ped = getPedagogyConfig(state.pedagogi, state.jenjang);
    document.getElementById("lkpd-callout-title").textContent = ped.calloutTitle;
    document.getElementById("lkpd-callout-desc").innerHTML = ped.calloutDesc;

    document.getElementById("lkpd-generator-modal").classList.remove("hidden");
    renderPreview();
  }

  function closeLkpdModal() {
    const modal = document.getElementById("lkpd-generator-modal");
    if (modal) modal.classList.add("hidden");
  }

  // =========================================================================
  // 7. MENGGABUNGKAN PROFIL PENDEKATAN + TAMBAHAN PENGAJAR SECARA KOHEREN
  // =========================================================================
  function getActiveData() {
    const modules = typeof DATA_SIMULASI !== "undefined" ? DATA_SIMULASI : [];
    const mod = modules[state.selectedIndex] || {
      judul: "Simulasi Sains PortaSimuSa",
      kategori: "Fisika",
      misi: "Amati perubahan fenomena ketika parameter simulasi diubah.",
      tokoh: "para ilmuwan sains",
      bridgeJudul: "Konsep Terkait",
      links: [{ url: "https://eikos-u.github.io/" }]
    };
    const simUrl = (mod.links && mod.links[0] && mod.links[0].url) || "https://eikos-u.github.io/";
    const baseProfile = getModuleProfile(mod, state.jenjang);
    const ped = getPedagogyConfig(state.pedagogi, state.jenjang);
    const term = getTerm(state.jenjang);
    const modeData = baseProfile[state.pedagogi];
    const levelProfile = baseProfile.profiling || null;
    if (levelProfile && ped.explicitGuide) {
      const levelMethod = state.pedagogi === "inkuiri" ? (LEVEL_PEDAGOGY_PROFILE[state.jenjang] || LEVEL_PEDAGOGY_PROFILE.sma).inquiry
        : state.pedagogi === "poe" ? (LEVEL_PEDAGOGY_PROFILE[state.jenjang] || LEVEL_PEDAGOGY_PROFILE.sma).poe
        : state.pedagogi === "miskonsepsi" ? (LEVEL_PEDAGOGY_PROFILE[state.jenjang] || LEVEL_PEDAGOGY_PROFILE.sma).conflict
        : "Gunakan siklus desain secara bertahap dan sesuaikan kemandirian dengan jenjang.";
      ped.explicitGuide.steps.push(`Diferensiasi ${levelProfile.level}: ${levelMethod}`);
      ped.explicitGuide.steps.push(`Scaffolding dan bukti belajar: ${levelProfile.scaffold} Bukti yang diharapkan: ${levelProfile.evidence}`);
      ped.calloutDesc += ` <strong>Profil ${levelProfile.level}:</strong> ${levelProfile.focus}`;
    }

    const extraTujuan = parseLines(state.customTujuanText);
    const extraAnalisis = parseLines(state.customAnalisisText);

    const baseTujuan = baseProfile.tujuan[state.pedagogi] || [];
    const combinedTujuan = [...baseTujuan, ...extraTujuan];
    const combinedLangkah = [...modeData.langkah];

    if (extraTujuan.length > 0) {
      combinedLangkah.push(
        `[Selaras Tujuan Tambahan ${term.PengajarCap}] Lakukan pengamatan terfokus pada simulasi untuk menjawab tujuan tambahan ke-${baseTujuan.length + 1}${extraTujuan.length > 1 ? ` s.d. ke-${combinedTujuan.length}` : ""}.`
      );
    }

    const combinedAnalisis = [
      ...modeData.analisis,
      ...extraAnalisis.map((q, idx) => `[Pertanyaan Tambahan ${term.PengajarCap} #${idx + 1}] ${q}`)
    ];

    const jenjangLabels = {
      smp: { title: "SMP / MTs (Fase D • IPA Terpadu)", mapel: "Ilmu Pengetahuan Alam (IPA)" },
      sma: { title: "SMA / MA / SMK (Fase E–F)", mapel: mod.kategori },
      pt: { title: "Perguruan Tinggi (S1 Sains / Kependidikan)", mapel: `${mod.kategori} Dasar / Lanjut` }
    };
    const jMeta = {
      ...jenjangLabels[state.jenjang],
      doc: term.doc,
      idField: term.idField,
      pesertaLabel: term.pesertaLabel,
      pengampuLabel: term.pengampuLabel
    };

    return {
      mod,
      simUrl,
      baseProfile,
      modeData,
      combinedTujuan,
      combinedLangkah,
      combinedAnalisis,
      ped,
      jMeta,
      term
    };
  }

  // =========================================================================
  // 8. RENDER PRATINJAU A4 (BERBEDA SECARA AUTENTIK UNTUK 4 PENDEKATAN)
  // =========================================================================
  function renderPreview() {
    const {
      mod,
      simUrl,
      baseProfile,
      modeData,
      combinedTujuan,
      combinedLangkah,
      combinedAnalisis,
      ped,
      jMeta,
      term
    } = getActiveData();
    const preview = document.getElementById("lkpd-a4-preview");

    const instansiText = state.instansi || "PORTASIMUSA — PORTAL SIMULASI SAINS";
    const mapelText = state.mapel || jMeta.mapel;
    const pengampuText = state.pengampu || "........................................";
    const namaTokohText = formatTokoh(mod.tokoh, true);

    // Panduan Eksplisit Tahapan Pedagogis
    const explicitGuideHtml = ped.explicitGuide
      ? `
      <div class="mt-3.5 border-2 border-indigo-700 bg-indigo-50/70 rounded-lg p-3">
        <div class="text-xs font-extrabold text-indigo-950 uppercase tracking-wide">
          🧭 ${ped.explicitGuide.title}
        </div>
        <ul class="mt-1.5 space-y-1 text-[11px] text-stone-800 leading-relaxed list-disc list-inside">
          ${ped.explicitGuide.steps.map((s) => `<li>${s}</li>`).join("")}
        </ul>
      </div>`
      : "";

    // Ringkasan profil konten dan diferensiasi jenjang (khusus 38 modul terpetakan)
    const profileSummaryHtml = baseProfile.profiling ? `
      <div class="mt-3 border border-sky-300 bg-sky-50/70 rounded-lg p-3 text-[11px] text-slate-800">
        <div class="font-extrabold text-sky-950 uppercase tracking-wide">Profil Materi & Diferensiasi ${baseProfile.profiling.level}</div>
        <p class="mt-1"><strong>Cakupan konsep:</strong> ${baseProfile.profiling.scope}</p>
        <p class="mt-1"><strong>Fokus belajar:</strong> ${baseProfile.profiling.focus}</p>
        <p class="mt-1"><strong>Parameter kajian:</strong> ${baseProfile.profiling.parameters}</p>
        <p class="mt-1"><strong>Bukti yang diamati:</strong> ${baseProfile.profiling.outputs}</p>
        <p class="mt-1"><strong>Konsepsi awal untuk didiagnosis:</strong> ${baseProfile.profiling.conception}</p>
        <p class="mt-1"><strong>Scaffolding:</strong> ${baseProfile.profiling.scaffold}</p>
        <p class="mt-1"><strong>Bukti belajar:</strong> ${baseProfile.profiling.evidence}</p>
      </div>` : "";

    // Blok Konteks Tokoh Sains
    const tokohBlockHtml = state.extraBlocks.tokohKonteks
      ? `
      <div class="mt-3 border border-amber-300 bg-amber-50/60 rounded-lg px-3 py-2 text-[11px] text-stone-800">
        <strong>🧑‍🔬 Konteks Sejarah Sains:</strong> Kajian pada modul ini berkaitan dengan kontribusi ilmiah <strong>${namaTokohText}</strong>. Amati bagaimana konsep tersebut divisualisasikan secara interaktif di layar simulasi.
      </div>`
      : "";

    // --- BAGIAN A (4 STRUKTUR AKTIVITAS BERBEDA) ---
    let sectionAHtml = "";
    if (state.pedagogi === "inkuiri") {
      sectionAHtml = `
        <p class="text-[11px] italic text-stone-600 mt-1">Cermati fenomena dan rumusan masalah penyelidikan ('Apa...') berikut, identifikasi variabelnya, lalu rumuskan Hipotesis SEBELUM menjalankan simulasi:</p>
        <div class="mt-1.5 p-2.5 rounded-lg bg-amber-50/70 border border-amber-300">
          <div class="text-[11px] font-extrabold text-amber-950 uppercase">Rumusan Masalah Penyelidikan ('Apa'):</div>
          <p class="text-xs font-semibold text-stone-900 mt-0.5 leading-relaxed">“${modeData.pertanyaanApa}”</p>
        </div>
        <div class="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
          <div class="border border-stone-300 rounded-lg p-2 bg-stone-50">
            <span class="font-bold text-stone-900 block">Variabel Bebas (X):</span>
            <span class="text-stone-700">${baseProfile.varBebas}</span>
          </div>
          <div class="border border-stone-300 rounded-lg p-2 bg-stone-50">
            <span class="font-bold text-stone-900 block">Variabel Terikat (Y):</span>
            <span class="text-stone-700">${baseProfile.varTerikat}</span>
          </div>
          <div class="border border-stone-300 rounded-lg p-2 bg-stone-50">
            <span class="font-bold text-stone-900 block">Variabel Kontrol:</span>
            <span class="text-stone-700">${baseProfile.varKontrol}</span>
          </div>
        </div>
        <div class="mt-2">
          <div class="text-xs font-extrabold text-indigo-950">Hipotesis (Dugaan Sementara &amp; Alasan Ilmiah):</div>
          <p class="text-[10px] text-stone-500 mb-1">Tuliskan dugaan sementara atas rumusan masalah "Apa" di atas beserta alasan ilmiahnya (Jika ..., maka ..., karena ...):</p>
          <div class="lkpd-answer-box"></div>
        </div>`;
    } else if (state.pedagogi === "poe") {
      sectionAHtml = `
        <p class="text-[11px] font-bold text-amber-900 mt-1">⚠️ Wajib diisi SEBELUM membuka atau menjalankan simulasi!</p>
        <div class="mt-1.5 p-2.5 rounded-lg bg-amber-50/70 border border-amber-300 space-y-1">
          <div class="text-[11px] font-extrabold text-amber-950 uppercase">Situasi Awal Eksperimen:</div>
          <p class="text-xs text-stone-800 leading-relaxed">${modeData.situasiAwal}</p>
          <div class="text-[11px] font-extrabold text-indigo-950 pt-1">Pertanyaan Prediksi:</div>
          <p class="text-xs font-semibold text-stone-900 leading-relaxed">“${modeData.pertanyaanPrediksi}”</p>
        </div>
        <div class="mt-2">
          <div class="text-xs font-extrabold text-stone-900">Prediksi Awal &amp; Alasan Ilmiah (Justifikasi):</div>
          <p class="text-[10px] text-stone-500 mb-1">Tuliskan perkiraan perubahan yang akan terjadi beserta alasan ilmiah yang mendasarinya:</p>
          <div class="lkpd-answer-box"></div>
        </div>
        <div class="mt-2 flex flex-wrap items-center gap-3 text-[11px] bg-stone-50 border border-stone-300 rounded-lg px-3 py-2">
          <span class="font-bold text-stone-900">Tingkat Keyakinan Prediksi:</span>
          <span>☐ Sangat Yakin</span>
          <span>☐ Yakin</span>
          <span>☐ Ragu-ragu</span>
          <span>☐ Tidak Yakin</span>
        </div>`;
    } else if (state.pedagogi === "miskonsepsi") {
      sectionAHtml = `
        <p class="text-[11px] italic text-stone-600 mt-1">Ungkapkan pemahaman awalmu secara jujur sebelum mengujinya melalui simulasi:</p>
        <div class="mt-1.5 p-2.5 rounded-lg bg-rose-50/70 border border-rose-300 space-y-1">
          <div class="text-[11px] font-extrabold text-rose-950 uppercase">Fenomena &amp; Klaim Intuitif Awal:</div>
          <p class="text-xs text-stone-800 leading-relaxed">${modeData.fenomena}</p>
          <div class="text-[11px] font-extrabold text-indigo-950 pt-1">Pertanyaan Diagnostik &amp; Pemicu Konflik:</div>
          <p class="text-xs font-semibold text-stone-900 leading-relaxed">“${modeData.pertanyaanDiagnostik}”</p>
        </div>
        <div class="mt-2">
          <div class="text-xs font-extrabold text-stone-900">Klaim Konsepsi Awal &amp; Alasan yang Mendasarinya:</div>
          <p class="text-[10px] text-stone-500 mb-1">Tuliskan jawaban/klaim awalmu, alasan ilmiah atau gambaran yang mendasarinya, serta ekspektasimu saat diuji di simulasi:</p>
          <div class="lkpd-answer-box"></div>
        </div>`;
    } else {
      // STEM
      sectionAHtml = `
        <p class="text-[11px] italic text-stone-600 mt-1">Analisis masalah autentik lintas bidang berikut dan tetapkan kebutuhan serta kriteria desain sebelum menguji alternatif parameter:</p>
        <div class="mt-1.5 p-2.5 rounded-lg bg-amber-50/70 border border-amber-300 space-y-1.5">
          <div class="text-[11px] font-extrabold text-amber-950 uppercase">Masalah Autentik &amp; Konteks Rekayasa:</div>
          <p class="text-xs font-semibold text-stone-900 leading-relaxed">${modeData.masalahAutentik}</p>
          <p class="text-[11px] text-stone-800 leading-relaxed"><strong>Konteks Rekayasa:</strong> ${modeData.konteksRekayasa || modeData.rekayasa}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10.5px] pt-1">
            <div class="bg-white/90 border border-stone-300 rounded p-1.5"><strong>🔬 Science:</strong> ${modeData.sains}</div>
            <div class="bg-white/90 border border-stone-300 rounded p-1.5"><strong>💻 Technology:</strong> ${modeData.teknologi}</div>
            <div class="bg-white/90 border border-stone-300 rounded p-1.5"><strong>⚙️ Engineering:</strong> ${modeData.rekayasa}</div>
            <div class="bg-white/90 border border-stone-300 rounded p-1.5"><strong>📐 Mathematics:</strong> ${modeData.matematika}</div>
          </div>
          <div class="text-[11px] text-indigo-950 bg-indigo-50 border border-indigo-200 rounded px-2 py-1">
            <strong>Kriteria &amp; Batasan Desain:</strong> ${modeData.kriteriaBatasan}
          </div>
          <div class="text-[10.5px] text-stone-800 bg-white/90 border border-amber-200 rounded px-2 py-1">
            <strong>Alternatif yang dibandingkan:</strong>
            <ol class="list-decimal list-inside mt-1">${(modeData.alternatifDesain || []).map((a) => `<li>${a}</li>`).join("")}</ol>
          </div>
        </div>
        <div class="mt-2">
          <div class="text-xs font-extrabold text-stone-900">Identifikasi Masalah Utama, Kebutuhan Solusi &amp; Target Parameter:</div>
          <div class="lkpd-answer-box mt-1"></div>
        </div>`;
    }

    // Kotak Variabel Opsional (Bagian B)
    const varsBlockHtml = state.extraBlocks.inkuiriVars
      ? `
      <div class="mt-3 grid grid-cols-3 gap-2 text-[11px]">
        <div class="border border-stone-400 rounded p-2 bg-stone-50">
          <div class="font-bold text-stone-900">Variabel Bebas (Manipulasi):</div>
          <div class="mt-3 border-b border-dotted border-stone-400"></div>
        </div>
        <div class="border border-stone-400 rounded p-2 bg-stone-50">
          <div class="font-bold text-stone-900">Variabel Kontrol (Tetap):</div>
          <div class="mt-3 border-b border-dotted border-stone-400"></div>
        </div>
        <div class="border border-stone-400 rounded p-2 bg-stone-50">
          <div class="font-bold text-stone-900">Variabel Terikat (Respons):</div>
          <div class="mt-3 border-b border-dotted border-stone-400"></div>
        </div>
      </div>`
      : "";

    // Blok Grafik Opsional
    const grafikBlockHtml = state.extraBlocks.grafikModel
      ? `
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-stone-900 bg-stone-100 border-l-4 border-stone-700 px-2.5 py-1">
          BLOK TAMBAHAN — SKETSA GRAFIK / PEMODELAN HUBUNGAN VARIABEL
        </div>
        <p class="text-[11px] text-stone-600 mt-1">Gambarkan sketsa grafik atau model hubungan antarparameter yang teramati pada simulasi:</p>
        <div class="mt-1.5 border border-stone-400 rounded-lg h-32 bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [background-size:14px_14px]"></div>
      </div>`
      : "";

    // --- BAGIAN D (4 STRUKTUR TRANSFER / MINI-POE / TWO-TIER / INTEGRASI STEM) ---
    let sectionDHtml = "";
    if (state.pedagogi === "inkuiri") {
      sectionDHtml = `
        <div class="mt-3.5 border border-rose-300 bg-rose-50/50 rounded-lg p-3">
          <div class="text-xs font-extrabold uppercase tracking-wide text-rose-950">
            ${ped.secD}
          </div>
          <p class="text-xs font-bold text-stone-900 mt-1">1. Uji Keberlakuan Kesimpulan pada Kondisi Baru:</p>
          <p class="text-xs text-stone-800 mt-0.5 leading-relaxed">${modeData.transfer}</p>
          <div class="lkpd-answer-box mt-1 bg-white"></div>

          <p class="text-xs text-stone-900 mt-2"><strong>2. ${baseProfile.lintasIlmu}</strong></p>
          <div class="lkpd-answer-box mt-1 bg-white"></div>
        </div>`;
    } else if (state.pedagogi === "poe") {
      sectionDHtml = `
        <div class="mt-3.5 border border-rose-300 bg-rose-50/50 rounded-lg p-3">
          <div class="text-xs font-extrabold uppercase tracking-wide text-rose-950">
            ${ped.secD}
          </div>
          <p class="text-xs font-bold text-stone-900 mt-1">1. ${modeData.miniPoe}</p>
          <div class="lkpd-answer-box mt-1 bg-white"></div>

          <p class="text-xs text-stone-900 mt-2"><strong>2. Uji Konsistensi Lintas Ilmu — ${baseProfile.lintasIlmu}</strong></p>
          <div class="lkpd-answer-box mt-1 bg-white"></div>
        </div>`;
    } else if (state.pedagogi === "miskonsepsi") {
      sectionDHtml = `
        <div class="mt-3.5 border border-rose-300 bg-rose-50/50 rounded-lg p-3 space-y-2">
          <div class="text-xs font-extrabold uppercase tracking-wide text-rose-950">
            ${ped.secD}
          </div>
          <p class="text-xs font-bold text-stone-900">1. Uji Diagnostik Dua Tingkat (Two-Tier Terstruktur) pada Situasi Baru:</p>
          <p class="text-xs text-stone-800 bg-white border border-rose-200 rounded p-2 leading-relaxed">${modeData.twoTierSkenario}</p>
          <div>
            <div class="text-[11px] font-extrabold text-indigo-950">Tier 1 — Klaim / Prediksi pada Kondisi Baru:</div>
            <p class="text-[10.5px] text-stone-600 mb-1">Apa yang terjadi pada situasi baru tersebut? Tuliskan klaim/prediksimu:</p>
            <div class="lkpd-answer-box-sm bg-white"></div>
          </div>
          <div>
            <div class="text-[11px] font-extrabold text-indigo-950">Tier 2 — Alasan Ilmiah &amp; Perbandingan dengan Konsepsi Awal (Bagian A):</div>
            <p class="text-[10.5px] text-stone-600 mb-1">Mengapa demikian? Jelaskan alasan ilmiahmu dan bandingkan dengan konsepsi awalmu di Bagian A (bagian mana yang telah berubah dan mengapa konsepsi awal tidak lagi digunakan):</p>
            <div class="lkpd-answer-box bg-white"></div>
          </div>
          <div>
            <p class="text-xs text-stone-900"><strong>2. Aplikasi Konsepsi Baru Lintas Ilmu — ${baseProfile.lintasIlmu}</strong></p>
            <div class="lkpd-answer-box-sm mt-1 bg-white"></div>
          </div>
        </div>`;
    } else {
      // STEM
      sectionDHtml = `
        <div class="mt-3.5 border border-rose-300 bg-rose-50/50 rounded-lg p-3">
          <div class="text-xs font-extrabold uppercase tracking-wide text-rose-950">
            ${ped.secD}
          </div>
          <p class="text-xs text-stone-900 mt-1"><strong>1. Integrasi Lintas Disiplin — ${baseProfile.lintasIlmu}</strong></p>
          <div class="lkpd-answer-box mt-1 bg-white"></div>

          <p class="text-xs font-bold text-stone-900 mt-2">2. Evaluasi Kelemahan Rancangan &amp; Strategi Perbaikan (EDP: Improve):</p>
          <p class="text-xs text-stone-800 mt-0.5 leading-relaxed">${modeData.improvePrompt}</p>
          <div class="lkpd-answer-box mt-1 bg-white"></div>
        </div>`;
    }

    // --- BAGIAN E (SIMPULAN KHAS PER PENDEKATAN) ---
    const simpulanPrompts = {
      inkuiri: `Berdasarkan data penyelidikan (Bagian B) dan analisis (Bagian C), tuliskan jawaban rumusan masalah, hubungan antarvariabel, serta nyatakan apakah <strong>Hipotesis</strong> awalmu <em>DITERIMA</em> atau <em>DITOLAK</em> beserta bukti pendukungnya:`,
      poe: `Susun penjelasan akhir yang menghubungkan secara utuh <strong>Prediksi Awal (Bagian A)</strong>, <strong>Hasil Pengamatan Simulasi (Bagian B)</strong>, dan <strong>Penjelasan Ilmiah (Bagian C)</strong> untuk menjawab seluruh Tujuan Eksplorasi:`,
      miskonsepsi: `Bandingkan secara eksplisit <strong>Konsepsi Awalmu (Bagian A)</strong> dengan <strong>Konsepsi Akhir Hasil Rekonstruksi (Bagian C–D)</strong>, serta rangkum bukti simulasi yang mendasari perubahan pemahamanmu:`,
      stem: `Rumuskan rekomendasi <strong>Solusi Rancangan Terbaik</strong> berdasarkan eksplorasi parameter (Bagian B–C), jelaskan integrasi prinsip <strong>STEM</strong> yang mendasarinya, serta ringkas rencana perbaikan (<em>Improve</em>):`
    };

    const simpulanBlockHtml = `
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-sky-950 bg-sky-50 border-l-4 border-sky-700 px-2.5 py-1">
          ${ped.secE}
        </div>
        <p class="text-[11px] text-stone-800 mt-1 leading-relaxed">${simpulanPrompts[state.pedagogi]}</p>
        <div class="lkpd-answer-box mt-1.5"></div>
      </div>
    `;

    // Blok Refleksi Metakognitif (Setelah Simpulan)
    const refleksiBlockHtml = state.extraBlocks.refleksiMetakognitif
      ? `
      <div class="mt-3.5 border border-emerald-300 bg-emerald-50/50 rounded-lg p-2.5">
        <div class="text-[11px] font-extrabold uppercase text-emerald-950">Refleksi Pemahaman Akhir</div>
        <p class="text-[11px] text-stone-800 mt-0.5">Tuliskan satu konsep terpenting yang baru kamu pahami setelah menggunakan simulasi ini dan satu pertanyaan lanjutan yang ingin kamu selidiki:</p>
        <div class="lkpd-answer-box-sm mt-1 bg-white"></div>
      </div>`
      : "";

    // Catatan Khusus Pengampu
    const customNoteHtml = state.customNote
      ? `<div class="mt-2.5 text-[11px] bg-yellow-50 border border-yellow-300 text-stone-900 rounded px-2.5 py-1.5"><strong>📌 Catatan ${term.PengajarCap}:</strong> ${state.customNote}</div>`
      : "";

    preview.innerHTML = `
      <!-- 1. Kepala Lembar Kerja & QR Code -->
      <div class="flex items-start justify-between gap-4 border-b-2 border-stone-900 pb-3">
        <div class="flex-1">
          <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-800">${instansiText}</div>
          <h1 class="text-lg font-extrabold text-stone-950 mt-0.5">${jMeta.doc}</h1>
          <div class="text-xs font-semibold text-stone-700">Topik: ${mod.judul} • ${jMeta.title}</div>
          <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span class="inline-block text-[11px] font-semibold bg-stone-100 border border-stone-300 px-2.5 py-0.5 rounded">
              Pendekatan: ${ped.name}
            </span>
            <span class="inline-block text-[10px] font-extrabold bg-indigo-900 text-white px-2 py-0.5 rounded uppercase tracking-wide">
              ${ped.identityBadge}
            </span>
          </div>
        </div>
        <div class="flex flex-col items-center shrink-0 border border-stone-300 rounded-lg p-1.5 bg-white">
          <div id="lkpd-qr-box"></div>
          <span class="text-[9px] font-bold text-stone-700 mt-1">Pindai Simulasi</span>
        </div>
      </div>

      <!-- Identitas -->
      <div class="grid grid-cols-2 gap-x-6 gap-y-1 text-xs bg-stone-50 border border-stone-300 rounded-lg p-2.5 mt-3">
        <div><strong>Mata Pelajaran/Kuliah:</strong> ${mapelText}</div>
        <div><strong>${jMeta.pengampuLabel}:</strong> ${pengampuText}</div>
        <div><strong>${jMeta.pesertaLabel}:</strong> ................................................</div>
        <div><strong>${jMeta.idField}:</strong> ................................................</div>
      </div>

      ${customNoteHtml}
      ${explicitGuideHtml}
      ${profileSummaryHtml}
      ${tokohBlockHtml}

      <!-- 2. Tujuan Eksplorasi Pembelajaran -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-950 bg-indigo-50 border-l-4 border-indigo-800 px-2.5 py-1">
          Tujuan Eksplorasi Pembelajaran
        </div>
        <ol class="list-decimal list-inside text-xs text-stone-800 space-y-1 mt-1.5 pl-1 leading-relaxed">
          ${combinedTujuan.map((t) => `<li>${t}</li>`).join("")}
        </ol>
      </div>

      <!-- 3. Bagian A -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-amber-950 bg-amber-50 border-l-4 border-amber-600 px-2.5 py-1">
          ${ped.secA}
        </div>
        ${sectionAHtml}
      </div>

      <!-- 4. Bagian B: Eksplorasi & Tabel Khas Pendekatan -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-emerald-950 bg-emerald-50 border-l-4 border-emerald-700 px-2.5 py-1">
          ${ped.secB}
        </div>
        <ol class="list-decimal list-inside text-xs text-stone-800 space-y-1 mt-1.5 pl-1 leading-relaxed">
          ${combinedLangkah.map((l) => `<li>${l}</li>`).join("")}
        </ol>

        ${varsBlockHtml}

        <table class="w-full border-collapse border border-stone-400 text-[11px] mt-2.5">
          <thead>
            <tr class="bg-stone-800 text-white">
              ${modeData.tabelHeader.map((h) => `<th class="border border-stone-400 px-2 py-1.5 text-left font-bold">${h}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${modeData.tabelRows
              .map(
                (r, idx) => `
              <tr class="${idx % 2 === 1 ? "bg-stone-50" : "bg-white"}">
                ${r
                  .map(
                    (cell, cIdx) =>
                      `<td class="border border-stone-400 px-2 py-3 align-top ${cIdx <= 1 && cell ? "font-semibold text-stone-800" : ""}">${cell}</td>`
                  )
                  .join("")}
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      ${grafikBlockHtml}

      <!-- 5. Bagian C: Analisis Berbasis Penalaran Pendekatan -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-950 bg-indigo-50 border-l-4 border-indigo-800 px-2.5 py-1">
          ${ped.secC}
        </div>
        <div class="space-y-2 mt-1.5">
          ${combinedAnalisis
            .map(
              (q, i) => `
            <div>
              <p class="text-xs font-semibold text-stone-900">${i + 1}. ${q}</p>
              <div class="lkpd-answer-box mt-1"></div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <!-- 6. Bagian D: Transfer / Mini-POE / Two-Tier / Integrasi STEM -->
      ${sectionDHtml}

      <!-- 7. Bagian E: Simpulan -->
      ${simpulanBlockHtml}

      <!-- 8. Refleksi Pemahaman Akhir -->
      ${refleksiBlockHtml}

      <!-- Footer -->
      <div class="mt-3 pt-2 border-t border-stone-300 flex items-center justify-between text-[10px] text-stone-500">
        <span>PortaSimuSa • Kategori: ${mod.kategori} • Lintas Ilmu: ${mod.bridgeJudul}</span>
        <span>${simUrl}</span>
      </div>
    `;

    const qrBox = document.getElementById("lkpd-qr-box");
    if (qrBox && typeof QRCode !== "undefined") {
      qrBox.innerHTML = "";
      new QRCode(qrBox, {
        text: simUrl,
        width: 64,
        height: 64,
        colorDark: "#1c1917",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.M
      });
    }
  }

  // =========================================================================
  // 9. EKSPOR KE FILE WORD (.DOCX) — SINKRON 100% DENGAN PRATINJAU A4
  // =========================================================================
  async function loadDocxLib() {
    if (window.docx) return window.docx;
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://unpkg.com/docx@8.5.0/build/index.umd.js";
      s.onload = () => resolve(window.docx);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function exportCurrentToDocx() {
    try {
      notifyUser("Menyiapkan dokumen .DOCX...");
      const docxLib = await loadDocxLib();
      const {
        Document,
        Packer,
        Paragraph,
        TextRun,
        Table,
        TableRow,
        TableCell,
        WidthType,
        BorderStyle,
        ShadingType
      } = docxLib;
      const {
        mod,
        simUrl,
        baseProfile,
        modeData,
        combinedTujuan,
        combinedLangkah,
        combinedAnalisis,
        ped,
        jMeta,
        term
      } = getActiveData();

      const instansiText = state.instansi || "PORTASIMUSA — PORTAL SIMULASI SAINS";
      const mapelText = state.mapel || jMeta.mapel;
      const pengampuText = state.pengampu || "........................................";
      const namaTokohText = formatTokoh(mod.tokoh, true);

      const heading = (txt, fill) =>
        new Paragraph({
          spacing: { before: 160, after: 60 },
          shading: { type: ShadingType.CLEAR, color: "auto", fill },
          children: [
            new TextRun({ text: "  " + txt, bold: true, size: 20, font: "Segoe UI", color: "1E1B4B" })
          ]
        });

      const answerBox = (pad = 260) =>
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  margins: { top: pad, bottom: pad, left: 120, right: 120 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 4, color: "A8A29E" },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: "A8A29E" },
                    left: { style: BorderStyle.SINGLE, size: 4, color: "A8A29E" },
                    right: { style: BorderStyle.SINGLE, size: 4, color: "A8A29E" }
                  },
                  children: [new Paragraph({ children: [new TextRun({ text: " ", size: 20 })] })]
                })
              ]
            })
          ]
        });

      const children = [
        new Paragraph({
          children: [
            new TextRun({
              text: instansiText.toUpperCase(),
              bold: true,
              size: 18,
              color: "065F46",
              font: "Segoe UI"
            })
          ]
        }),
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: jMeta.doc,
              bold: true,
              size: 28,
              color: "1E1B4B",
              font: "Segoe UI"
            })
          ]
        }),
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: `Topik: ${mod.judul} | ${jMeta.title} | Pendekatan: ${ped.name} (${ped.identityBadge})`,
              size: 19,
              color: "57534E",
              font: "Segoe UI"
            })
          ]
        }),
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: `Mata Pelajaran/Kuliah: ${mapelText}    |    ${jMeta.pengampuLabel}: ${pengampuText}`,
              size: 19,
              font: "Segoe UI"
            })
          ]
        }),
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: `${jMeta.pesertaLabel}: ....................................................    |    ${jMeta.idField}: ........................................`,
              size: 19,
              font: "Segoe UI"
            })
          ]
        })
      ];

      if (state.customNote) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: `Catatan ${term.PengajarCap}: ${state.customNote}`,
                bold: true,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
      }

      if (baseProfile.profiling) {
        children.push(heading(`PROFIL MATERI & DIFERENSIASI ${baseProfile.profiling.level}`, "E0F2FE"));
        [
          `Cakupan konsep: ${baseProfile.profiling.scope}`,
          `Fokus belajar: ${baseProfile.profiling.focus}`,
          `Parameter kajian: ${baseProfile.profiling.parameters}`,
          `Bukti/keluaran yang diamati: ${baseProfile.profiling.outputs}`,
          `Konsepsi awal untuk didiagnosis: ${baseProfile.profiling.conception}`,
          `Scaffolding: ${baseProfile.profiling.scaffold}`,
          `Bukti belajar: ${baseProfile.profiling.evidence}`
        ].forEach((line) => children.push(new Paragraph({
          spacing: { after: 40 }, children: [new TextRun({ text: line, size: 18, font: "Segoe UI" })]
        })));
      }

      if (ped.explicitGuide) {
        children.push(heading(ped.explicitGuide.title, "E0E7FF"));
        ped.explicitGuide.steps.forEach((st) => {
          children.push(
            new Paragraph({
              spacing: { after: 40 },
              children: [new TextRun({ text: "• " + st, size: 19, font: "Segoe UI" })]
            })
          );
        });
      }

      if (state.extraBlocks.tokohKonteks) {
        children.push(
          new Paragraph({
            spacing: { before: 60, after: 80 },
            children: [
              new TextRun({
                text: `Konteks Sejarah Sains: Tokoh ilmiah terkait topik ini adalah ${namaTokohText}.`,
                italics: true,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
      }

      // Tujuan
      children.push(heading("TUJUAN EKSPLORASI PEMBELAJARAN", "EEF2FF"));
      combinedTujuan.forEach((t, i) => {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [new TextRun({ text: `${i + 1}. ${t}`, size: 20, font: "Segoe UI" })]
          })
        );
      });

      // Bagian A sesuai pendekatan
      children.push(heading(ped.secA, "FEF3C7"));
      if (state.pedagogi === "inkuiri") {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Rumusan Masalah Penyelidikan ('Apa'): “${modeData.pertanyaanApa}”`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Variabel Bebas: ${baseProfile.varBebas} | Variabel Terikat: ${baseProfile.varTerikat} | Variabel Kontrol: ${baseProfile.varKontrol}`,
                size: 18,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { before: 40, after: 40 },
            children: [
              new TextRun({
                text: "Hipotesis (Dugaan Sementara & Alasan Ilmiah):",
                bold: true,
                size: 20,
                color: "1E1B4B",
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox());
      } else if (state.pedagogi === "poe") {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Situasi Awal: ${modeData.situasiAwal}`,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Pertanyaan Prediksi: “${modeData.pertanyaanPrediksi}”`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: "Prediksi Awal & Alasan Ilmiah (Diisi SEBELUM menjalankan simulasi):",
                bold: true,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox());
        children.push(
          new Paragraph({
            spacing: { before: 60, after: 40 },
            children: [
              new TextRun({
                text: "Tingkat Keyakinan Prediksi:   [  ] Sangat Yakin    [  ] Yakin    [  ] Ragu-ragu    [  ] Tidak Yakin",
                bold: true,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
      } else if (state.pedagogi === "miskonsepsi") {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Fenomena & Klaim Intuitif Awal: ${modeData.fenomena}`,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Pertanyaan Diagnostik & Pemicu Konflik: “${modeData.pertanyaanDiagnostik}”`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: "Klaim Konsepsi Awal & Alasan yang Mendasarinya:",
                bold: true,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox());
      } else {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Masalah Autentik: ${modeData.masalahAutentik}`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Konteks Rekayasa: ${modeData.konteksRekayasa || modeData.rekayasa}`,
                size: 18,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Keterkaitan STEM — Science: ${modeData.sains} | Technology: ${modeData.teknologi} | Engineering: ${modeData.rekayasa} | Mathematics: ${modeData.matematika}`,
                size: 18,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `Kriteria & Batasan Desain: ${modeData.kriteriaBatasan}`,
                bold: true,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
        (modeData.alternatifDesain || []).forEach((alternative, index) => {
          children.push(new Paragraph({ spacing: { after: 25 }, children: [new TextRun({ text: `Alternatif ${index + 1}: ${alternative}`, size: 18, font: "Segoe UI" })] }));
        });
        children.push(answerBox());
      }

      // Bagian B
      children.push(heading(ped.secB, "ECFDF5"));
      combinedLangkah.forEach((l, i) => {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [new TextRun({ text: `${i + 1}. ${l}`, size: 20, font: "Segoe UI" })]
          })
        );
      });

      if (state.extraBlocks.inkuiriVars) {
        children.push(
          new Paragraph({
            spacing: { before: 60, after: 60 },
            children: [
              new TextRun({
                text: "Variabel Bebas: ..........................  |  Variabel Kontrol: ..........................  |  Variabel Terikat: ..........................",
                bold: true,
                size: 18,
                font: "Segoe UI"
              })
            ]
          })
        );
      }

      const obsTable = new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: modeData.tabelHeader.map(
              (h) =>
                new TableCell({
                  shading: { type: ShadingType.CLEAR, color: "auto", fill: "292524" },
                  margins: { top: 80, bottom: 80, left: 80, right: 80 },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: h, bold: true, color: "FFFFFF", size: 18, font: "Segoe UI" })
                      ]
                    })
                  ]
                })
            )
          }),
          ...modeData.tabelRows.map(
            (row) =>
              new TableRow({
                children: row.map(
                  (cell, idx) =>
                    new TableCell({
                      margins: { top: 130, bottom: 130, left: 80, right: 80 },
                      children: [
                        new Paragraph({
                          children: [
                            new TextRun({
                              text: cell || " ",
                              bold: idx <= 1 && Boolean(cell),
                              size: 18,
                              font: "Segoe UI"
                            })
                          ]
                        })
                      ]
                    })
                )
              })
          )
        ]
      });
      children.push(obsTable);

      if (state.extraBlocks.grafikModel) {
        children.push(
          heading("BLOK TAMBAHAN — SKETSA GRAFIK / PEMODELAN HUBUNGAN VARIABEL", "F5F5F4")
        );
        children.push(answerBox(380));
      }

      // Bagian C
      children.push(heading(ped.secC, "EEF2FF"));
      combinedAnalisis.forEach((q, i) => {
        children.push(
          new Paragraph({
            spacing: { before: 70, after: 40 },
            children: [new TextRun({ text: `${i + 1}. ${q}`, bold: true, size: 20, font: "Segoe UI" })]
          })
        );
        children.push(answerBox());
      });

      // Bagian D sesuai pendekatan
      children.push(heading(ped.secD, "FFE4E6"));
      if (state.pedagogi === "inkuiri") {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `1. Uji Keberlakuan Kesimpulan pada Kondisi Baru: ${modeData.transfer}`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox());
        children.push(
          new Paragraph({
            spacing: { before: 70, after: 40 },
            children: [
              new TextRun({ text: `2. ${baseProfile.lintasIlmu}`, bold: true, size: 20, font: "Segoe UI" })
            ]
          })
        );
        children.push(answerBox());
      } else if (state.pedagogi === "poe") {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({ text: `1. ${modeData.miniPoe}`, bold: true, size: 20, font: "Segoe UI" })
            ]
          })
        );
        children.push(answerBox());
        children.push(
          new Paragraph({
            spacing: { before: 70, after: 40 },
            children: [
              new TextRun({
                text: `2. Uji Konsistensi Lintas Ilmu — ${baseProfile.lintasIlmu}`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox());
      } else if (state.pedagogi === "miskonsepsi") {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `1. Uji Diagnostik Dua Tingkat (Two-Tier Terstruktur) — ${modeData.twoTierSkenario}`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(
          new Paragraph({
            spacing: { after: 30 },
            children: [
              new TextRun({
                text: "Tier 1 — Klaim / Prediksi pada Kondisi Baru:",
                bold: true,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox(200));
        children.push(
          new Paragraph({
            spacing: { before: 50, after: 30 },
            children: [
              new TextRun({
                text: "Tier 2 — Alasan Ilmiah & Perbandingan dengan Konsepsi Awal (Bagian A):",
                bold: true,
                size: 19,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox());
        children.push(
          new Paragraph({
            spacing: { before: 70, after: 40 },
            children: [
              new TextRun({
                text: `2. Aplikasi Konsepsi Baru Lintas Ilmu — ${baseProfile.lintasIlmu}`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox(200));
      } else {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `1. Integrasi Lintas Disiplin — ${baseProfile.lintasIlmu}`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox());
        children.push(
          new Paragraph({
            spacing: { before: 70, after: 40 },
            children: [
              new TextRun({
                text: `2. Evaluasi Kelemahan Rancangan & Strategi Perbaikan (Improve): ${modeData.improvePrompt}`,
                bold: true,
                size: 20,
                font: "Segoe UI"
              })
            ]
          })
        );
        children.push(answerBox());
      }

      // Bagian E: Simpulan sesuai pendekatan
      const simpulanDocxPrompts = {
        inkuiri:
          "Berdasarkan data penyelidikan (Bagian B) dan analisis (Bagian C), tuliskan jawaban rumusan masalah, hubungan antarvariabel, serta nyatakan apakah Hipotesis awalmu DITERIMA atau DITOLAK beserta bukti pendukungnya:",
        poe: "Susun penjelasan akhir yang menghubungkan Prediksi Awal (Bagian A), Hasil Pengamatan Simulasi (Bagian B), dan Penjelasan Ilmiah (Bagian C):",
        miskonsepsi:
          "Bandingkan Konsepsi Awalmu (Bagian A) dengan Konsepsi Akhir Hasil Rekonstruksi (Bagian C–D), serta rangkum bukti simulasi yang mendasari perubahan pemahamanmu:",
        stem: "Rumuskan rekomendasi Solusi Rancangan Terbaik berdasarkan eksplorasi parameter, jelaskan integrasi prinsip STEM, serta ringkas rencana perbaikan (Improve):"
      };

      children.push(heading(ped.secE, "E0F2FE"));
      children.push(
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({ text: simpulanDocxPrompts[state.pedagogi], size: 19, font: "Segoe UI" })
          ]
        })
      );
      children.push(answerBox());

      if (state.extraBlocks.refleksiMetakognitif) {
        children.push(heading("REFLEKSI PEMAHAMAN AKHIR", "ECFDF5"));
        children.push(answerBox(200));
      }

      children.push(
        new Paragraph({
          spacing: { before: 120 },
          children: [
            new TextRun({
              text: `Tautan Simulasi: ${simUrl} • Dihasilkan melalui PortaSimuSa`,
              italics: true,
              size: 17,
              color: "78716C",
              font: "Segoe UI"
            })
          ]
        })
      );

      const doc = new Document({
        sections: [
          {
            properties: { page: { margin: { top: 850, bottom: 850, left: 950, right: 950 } } },
            children
          }
        ]
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safeName = mod.judul.replace(/[^a-zA-Z0-9]+/g, "_");
      a.download = `LKPD_${safeName}_${state.pedagogi.toUpperCase()}_${state.jenjang.toUpperCase()}.docx`;
      a.click();
      URL.revokeObjectURL(url);
      notifyUser("File .DOCX berhasil diunduh!");
    } catch (err) {
      notifyUser(
        "Gagal mengunduh .DOCX. Pastikan koneksi internet aktif atau gunakan Cetak / Simpan PDF.",
        true
      );
    }
  }

  // Jalankan saat DOM siap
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
