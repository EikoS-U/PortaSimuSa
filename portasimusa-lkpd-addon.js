/**
 * PortaSimuSa — Add-on Generator Lembar Kerja (LKPD / LKM) Mandiri
 * Cara pasang tanpa mengubah kode/tampilan lama:
 * Cukup tambahkan <script src="portasimusa-lkpd-addon.js?v=2"></script> tepat sebelum </body> di index.html Anda.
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

  // 1. Profil Spesifik per Topik (memperkaya data otomatis dari DATA_SIMULASI)
  const SPECIFIC_PROFILES = {
    "Fotosintesis & Reproduksi Tumbuhan": {
      smp: {
        tujuan: [
          "Mengamati pengaruh warna cahaya terhadap tingkat penyerapan klorofil dan produksi gelembung oksigen (O₂).",
          "Mengidentifikasi bahan masuk (H₂O, CO₂) dan hasil utama (glukosa, O₂) pada proses fotosintesis.",
          "Menjelaskan peran bagian bunga dalam penyerbukan dan pembuahan tumbuhan."
        ],
        langkah: [
          "Buka simulasi Fotosintesis & Reproduksi Tumbuhan melalui QR Code di pojok kanan atas.",
          "Amati grafik spektrum cahaya untuk warna ungu-biru, hijau, dan merah pada pigmen klorofil.",
          "Ubah variasi warna cahaya pada kontrol simulasi dan bandingkan banyak gelembung oksigen yang terbentuk.",
          "Buka bagian Reaksi Fotosintesis dan Reproduksi Tumbuhan untuk mengamati jalur bahan dan hasil."
        ],
        tabelHeader: ["No", "Warna Cahaya", "Penyerapan Klorofil (Rendah/Tinggi)", "Jumlah Gelembung O₂", "Keterangan"],
        tabelRows: [
          ["1", "Ungu – Biru (± 440 nm)", "", "", ""],
          ["2", "Hijau (± 540 nm)", "", "", ""],
          ["3", "Merah (± 660 nm)", "", "", ""]
        ],
        analisis: [
          "Warna cahaya manakah yang menghasilkan gelembung oksigen paling banyak? Mengapa cahaya hijau justru paling sedikit?",
          "Tuliskan persamaan reaksi sederhana fotosintesis beserta organel tempat berlangsungnya!"
        ],
        miskonsepsi: "Tumbuhan memperoleh makanan utamanya dari dalam tanah melalui akar, sedangkan daun hanya berfungsi untuk bernapas.",
        lintasIlmu: "Cahaya matahari terdiri atas berbagai panjang gelombang warna. Jelaskan mengapa daun tampak berwarna hijau saat terkena cahaya putih!"
      },
      sma: {
        tujuan: [
          "Menganalisis kurva spektrum absorpsi klorofil a, klorofil b, dan karotenoid terhadap efektivitas fotosintesis.",
          "Membandingkan tempat berlangsung, input, output, dan peran pembawa energi antara Reaksi Terang dan Siklus Calvin.",
          "Menganalisis keterkaitan timbal balik fotosintesis dengan respirasi aerob serta mekanisme pembuahan ganda."
        ],
        langkah: [
          "Buka simulasi Fotosintesis & Reproduksi Tumbuhan menggunakan QR Code.",
          "Bandingkan puncak serapan klorofil a, klorofil b, dan karotenoid pada grafik spektrum absorpsi.",
          "Variasikan intensitas cahaya dan konsentrasi CO₂ pada simulasi Reaksi Terang dan Siklus Calvin.",
          "Amati perbandingan Fotosintesis vs Respirasi Aerob serta tahap pembuahan ganda pada bakal biji."
        ],
        tabelHeader: ["Tahapan Proses", "Lokasi di Sel", "Input Utama", "Output Utama", "Peran ATP / NADPH"],
        tabelRows: [
          ["Reaksi Terang", "Membran Tilakoid", "", "", ""],
          ["Siklus Calvin", "Stroma Kloroplas", "", "", ""],
          ["Pembuahan Ganda", "Bakal Biji (Ovulum)", "", "", ""]
        ],
        analisis: [
          "Mengapa gas O₂ yang dilepaskan ke udara berasal dari fotolisis molekul air (H₂O) dan bukan dari pemecahan CO₂?",
          "Bagaimana dampak ketiadaan cahaya dalam waktu lama terhadap keberlangsungan Siklus Calvin?"
        ],
        miskonsepsi: "Pada siang hari tumbuhan hanya berfotosintesis, sedangkan respirasi seluler hanya terjadi pada malam hari.",
        lintasIlmu: "Hubungkan energi foton cahaya biru (λ ≈ 440 nm) dan merah (λ ≈ 660 nm) dengan eksitasi elektron pada fotosistem P680 dan P700."
      },
      pt: {
        tujuan: [
          "Mengevaluasi kesesuaian spektrum aksi dan spektrum absorpsi pigmen antena berdasarkan mekanisme eksitasi foton.",
          "Menganalisis kopling kemiosmotik (gradien proton H⁺ lintas membran tilakoid) dalam sintesis ATP dan reduksi NADP⁺.",
          "Menganalisis stoikiometri fiksasi karbon oleh RuBisCO serta merancang strategi koreksi miskonsepsi bioenergetika tumbuhan."
        ],
        langkah: [
          "Akses simulasi Fotosintesis & Reproduksi Tumbuhan melalui QR Code.",
          "Uji variasi panjang gelombang monokromatik, fluks foton, dan ketersediaan CO₂ terhadap laju evolusi O₂.",
          "Bandingkan arah pemompaan proton H⁺ pada membran tilakoid kloroplas dengan krista mitokondria.",
          "Evaluasi kondisi pemicu fotorespirasi saat rasio konsentrasi O₂/CO₂ di stroma meningkat."
        ],
        tabelHeader: ["Kondisi Perlakuan", "Respons Reaksi Terang", "Respons Siklus Calvin", "Faktor Pembatas", "Interpretasi Bioenergetika"],
        tabelRows: [
          ["Cahaya Tinggi, CO₂ Rendah", "", "", "", ""],
          ["Cahaya Rendah, CO₂ Optimal", "", "", "", ""],
          ["Cahaya Hijau (540 nm), CO₂ Optimal", "", "", "", ""]
        ],
        analisis: [
          "Bandingkan mekanisme pembentukan gaya gerak proton (proton-motive force) antara tilakoid dan mitokondria!",
          "Jelaskan konsekuensi bioenergetika apabila enzim RuBisCO mengikat O₂ alih-alih CO₂."
        ],
        miskonsepsi: "Pertambahan massa kering (biomassa) batang dan daun pohon terutama berasal dari unsur hara dan mineral yang diserap akar dari tanah.",
        lintasIlmu: "Jelaskan bagaimana penangkapan foton berentropi rendah diubah menjadi energi bebas kimia (ΔG) dalam ikatan glukosa."
      }
    },
    "Sistem Koordinasi": {
      smp: {
        tujuan: [
          "Mengidentifikasi bagian-bagian utama sel saraf (dendrit, badan sel, akson, selubung mielin) beserta fungsinya.",
          "Membedakan jalur jalannya impuls pada gerak sadar dan gerak refleks.",
          "Membandingkan cara kerja sistem saraf dan sistem hormon dalam mengatur tubuh."
        ],
        langkah: [
          "Buka simulasi Sistem Koordinasi melalui QR Code.",
          "Klik bagian-bagian neuron dan amati arah rambatan sinyal dari dendrit menuju ujung akson.",
          "Bandingkan kecepatan rambatan impuls pada akson bermielin dan tidak bermielin.",
          "Simulasikan rangsangan pada lengkung refleks dan amati pusat pengolahan impulsnya."
        ],
        tabelHeader: ["No", "Jenis Gerak / Kondisi", "Urutan Jalur Impuls", "Pusat Pengendali", "Kecepatan Respons"],
        tabelRows: [
          ["1", "Gerak Sadar (Menulis)", "", "", ""],
          ["2", "Gerak Refleks (Menarik tangan dari benda panas)", "", "", ""],
          ["3", "Akson Bermielin vs Tanpa Mielin", "", "", ""]
        ],
        analisis: [
          "Mengapa gerak refleks berlangsung jauh lebih cepat dibandingkan gerak yang disadari?",
          "Apa fungsi selubung mielin dan nodus Ranvier terhadap kecepatan penghantaran impuls saraf?"
        ],
        miskonsepsi: "Impuls saraf merambat di dalam tubuh persis seperti aliran elektron pada kabel tembaga.",
        lintasIlmu: "Hubungkan perpindahan ion bermuatan pada membran sel saraf dengan konsep beda potensial listrik."
      },
      sma: {
        tujuan: [
          "Menganalisis perubahan potensial membran saat fase depolarisasi, repolarisasi, dan hiperpolarisasi pada potensial aksi.",
          "Menjelaskan mekanisme konduksi saltatori pada akson bermielin serta transmisi kimiawi di celah sinapsis.",
          "Membandingkan mekanisme regulasi homeostatik antara sistem saraf dan sistem endokrin."
        ],
        langkah: [
          "Buka simulasi Sistem Koordinasi melalui QR Code.",
          "Amati pergerakan kanal ion Na⁺ dan K⁺ selama terbentuknya grafik potensial aksi (dari -70 mV hingga +30 mV).",
          "Uji pengaruh keberadaan selubung mielin dan pelepasan neurotransmiter di celah sinapsis.",
          "Bandingkan kecepatan dan durasi respons antara sinyal saraf dan sinyal hormon."
        ],
        tabelHeader: ["Fase Potensial Aksi", "Status Kanal Ion Na⁺ & K⁺", "Potensial Membran (mV)", "Arah Aliran Ion", "Keterangan Fisiologis"],
        tabelRows: [
          ["Potensial Istirahat", "", "-70 mV", "", ""],
          ["Depolarisasi", "", "", "", ""],
          ["Repolarisasi & Hiperpolarisasi", "", "", "", ""]
        ],
        analisis: [
          "Mengapa potensial aksi bersifat 'all-or-none' (gagal atau tuntas) ketika stimulus mencapai ambang batas?",
          "Jelaskan peran ion Ca²⁺ dan neurotransmiter dalam meneruskan sinyal melintasi celah sinapsis!"
        ],
        miskonsepsi: "Kekuatan rangsangan yang lebih besar menghasilkan lonjakan tegangan potensial aksi (mV) yang jauh lebih tinggi.",
        lintasIlmu: "Bandingkan distribusi muatan listrik di kedua sisi membran akson dengan konsep kapasitor dan medan listrik (Hukum Gauss)."
      },
      pt: {
        tujuan: [
          "Mengevaluasi dinamika permeabilitas membran selektif terhadap ion Na⁺ dan K⁺ menggunakan pendekatan potensial kesetimbangan Nernst.",
          "Menganalisis periode refrakter absolut dan relatif dalam menentukan arah propagasi ortodromik potensial aksi.",
          "Menganalisis integrasi sinaptik (EPSP dan IPSP) serta merancang intervensi miskonsepsi neurofisiologi."
        ],
        langkah: [
          "Akses simulasi Sistem Koordinasi melalui QR Code.",
          "Analisis korelasi antara pembukaan kanal Na⁺ bergerbang tegangan, inaktivasi kanal Na⁺, dan efluks K⁺.",
          "Evaluasi hubungan konstanta panjang dan konstanta waktu membran terhadap konduksi saltatori.",
          "Bandingkan mekanisme umpan balik negatif aksis hipotalamus-hipofisis dengan lengkung refleks somatik."
        ],
        tabelHeader: ["Parameter Biofisika Membran", "Kondisi Normal", "Perubahan yang Diuji", "Dampak pada Konduksi Impuls", "Analisis Mekanistik"],
        tabelRows: [
          ["Densitas Selubung Mielin", "Utuh", "Demyelinasi", "", ""],
          ["Konsentrasi Na⁺ Ekstraseluler", "Normal", "Menurun", "", ""],
          ["Periode Refrakter Kanal Na⁺", "Aktif", "Diperpanjang", "", ""]
        ],
        analisis: [
          "Jelaskan bagaimana periode refrakter mencegah potensial aksi merambat mundur ke arah soma!",
          "Bandingkan encoding intensitas stimulus melalui frekuensi potensial aksi dengan hukum 'all-or-none'."
        ],
        miskonsepsi: "Satu neuron hanya menghasilkan satu jenis efek eksitatori di semua sinapsisnya tanpa dipengaruhi reseptor pascasinapsis.",
        lintasIlmu: "Modelkan membran lipid bilayer sebagai kapasitor paralel yang bocor dan jelaskan persamaan dasar arus kapasitif membran."
      }
    }
  };

  // 2. Helper untuk membangun profil otomatis bagi seluruh modul dari DATA_SIMULASI
  function getModuleProfile(mod, jenjang) {
    if (SPECIFIC_PROFILES[mod.judul] && SPECIFIC_PROFILES[mod.judul][jenjang]) {
      return SPECIFIC_PROFILES[mod.judul][jenjang];
    }
    const isFisika = mod.kategori === "Fisika";
    if (jenjang === "smp") {
      return {
        tujuan: [
          `Mengamati fenomena utama pada topik ${mod.judul} melalui simulasi interaktif.`,
          `Mengidentifikasi faktor-faktor yang memengaruhi perubahan pada sistem ${mod.judul}.`,
          `Menghubungkan hasil pengamatan ${mod.judul} dengan peristiwa dalam kehidupan sehari-hari.`
        ],
        langkah: [
          `Pindai QR Code di pojok kanan atas untuk membuka simulasi ${mod.judul}.`,
          "Amati tampilan awal simulasi dan kenali tombol/penggeser (slider) parameter yang tersedia.",
          "Ubah salah satu pengaturan dari nilai kecil ke nilai besar, lalu catat perubahan yang tampak pada layar.",
          "Bandingkan hasil pengamatanmu dengan jawaban dugaan awal pada Bagian A."
        ],
        tabelHeader: ["Percobaan", "Pengaturan Parameter (Kecil / Sedang / Besar)", "Perubahan yang Teramati pada Simulasi", "Kesimpulan Sementara"],
        tabelRows: [
          ["1", "Kondisi Awal (Nilai Rendah)", "", ""],
          ["2", "Kondisi Menengah (Nilai Sedang)", "", ""],
          ["3", "Kondisi Maksimum (Nilai Tinggi)", "", ""]
        ],
        analisis: [
          `Berdasarkan pengamatanmu pada simulasi ${mod.judul}, perubahan apa yang paling terlihat ketika parameter utama diperbesar?`,
          `Berikan satu contoh penerapan konsep ${mod.judul} yang dapat kamu temui di lingkungan sekitar!`
        ],
        miskonsepsi: `Perubahan pada satu bagian sistem ${mod.judul} tidak memengaruhi bagian lainnya secara langsung.`,
        lintasIlmu: `Keterkaitan Lintas Ilmu (${mod.bridgeJudul}): Jelaskan secara sederhana hubungan antara ${mod.judul} dengan ${mod.bridgeJudul}!`
      };
    }
    if (jenjang === "sma") {
      return {
        tujuan: [
          `Menganalisis hubungan sebab-akibat antarvariabel utama dalam simulasi ${mod.judul}.`,
          `Menginterpretasikan data pengamatan kuantitatif maupun visual pada fenomena ${mod.judul}.`,
          `Menghubungkan konsep ${mod.judul} dengan prinsip lintas bidang pada ${mod.bridgeJudul}.`
        ],
        langkah: [
          `Buka simulasi ${mod.judul} melalui QR Code atau tautan yang tertera.`,
          "Identifikasi variabel manipulasi (bebas), variabel kontrol, dan variabel respons (terikat) pada panel simulasi.",
          "Lakukan minimal tiga variasi nilai parameter secara sistematis sambil menjaga variabel kontrol tetap konstan.",
          "Catat data hasil pengamatan dan amati grafik atau indikator yang ditampilkan simulasi."
        ],
        tabelHeader: ["Uji ke-", "Variabel Manipulasi (Input)", "Variabel Kontrol", "Variabel Respons (Hasil Simulasi)", "Pola Hubungan"],
        tabelRows: [
          ["1", "", "Tetap", "", ""],
          ["2", "", "Tetap", "", ""],
          ["3", "", "Tetap", "", ""]
        ],
        analisis: [
          `Bagaimana pola hubungan (berbanding lurus, berbanding terbalik, atau non-linear) antarvariabel yang kamu uji pada ${mod.judul}?`,
          `Jelaskan mekanisme fisis/biologis yang mendasari hasil pengamatanmu pada simulasi ${mod.judul}!`
        ],
        miskonsepsi: `Hasil pada fenomena ${mod.judul} hanya bergantung pada satu faktor tunggal tanpa dipengaruhi kondisi batas sistem.`,
        lintasIlmu: `Jembatan Lintas Ilmu (${mod.bridgeJudul}): Analisis kesamaan prinsip kerja antara ${mod.judul} dan ${mod.bridgeJudul}!`
      };
    }
    // Perguruan Tinggi
    return {
      tujuan: [
        `Mengevaluasi kesesuaian perilaku model simulasi ${mod.judul} terhadap prinsip/persamaan teoretis.`,
        `Menganalisis sensitivitas sistem ${mod.judul} terhadap variasi parameter dan kondisi ekstrem (boundary conditions).`,
        `Merancang strategi penjelasan konseptual untuk mencegah miskonsepsi pada materi ${mod.judul}.`
      ],
      langkah: [
        `Akses simulasi ${mod.judul} melalui QR Code.`,
        "Eksplorasi seluruh sub-menu simulasi dan identifikasi asumsi model yang digunakan.",
        "Uji kombinasi parameter pada rentang normal hingga kondisi ekstrem untuk mengamati titik kritis atau perubahan rezim sistem.",
        "Bandingkan keluaran simulasi dengan prediksi analitis teoretis."
      ],
      tabelHeader: ["Skenario Parameter", "Prediksi Teoretis", "Keluaran Simulasi", "Deviasi / Kondisi Batas", "Interpretasi Konseptual"],
      tabelRows: [
        ["Rezim Parameter Rendah", "", "", "", ""],
        ["Rezim Parameter Menengah", "", "", "", ""],
        ["Rezim Ekstrem / Batas", "", "", "", ""]
      ],
      analisis: [
        `Buktikan konsistensi hasil simulasi ${mod.judul} dengan hukum atau prinsip fundamental ${isFisika ? "fisika" : "biologi"} yang mendasarinya!`,
        `Apa keterbatasan idealisasi model pada simulasi ini jika dibandingkan dengan sistem nyata di alam?`
      ],
      miskonsepsi: `Model visualisasi sederhana pada ${mod.judul} berlaku tanpa batas asumsi pada semua skala sistem.`,
      lintasIlmu: `Sintesis Lintas Disiplin (${mod.bridgeJudul}): Rumuskan keterkaitan konseptual dan matematis/mekanistik antara ${mod.judul} dan ${mod.bridgeJudul}!`
    };
  }

  // 3. Konfigurasi Pendekatan Pedagogis
  const PEDAGOGY_CONFIG = {
    poe: {
      name: "POE (Predict – Observe – Explain)",
      secA: "BAGIAN A — PREDIKSI AWAL (PREDICT)",
      secAHint: "Tuliskan dugaan awal dan alasanmu berdasarkan pengetahuan awal SEBELUM menjalankan simulasi:",
      secB: "BAGIAN B — PENGAMATAN EKSPERIMEN VIRTUAL (OBSERVE)",
      secC: "BAGIAN C — PENJELASAN & PEMBUKTIAN (EXPLAIN)",
      explicitGuide: null
    },
    inkuiri: {
      name: "Inkuiri Terbimbing (Guided Inquiry)",
      secA: "BAGIAN A — ORIENTASI MASALAH & PERUMUSAN HIPOTESIS",
      secAHint: "Ikuti petunjuk eksplisit di bawah ini untuk merumuskan pertanyaan investigasi dan hipotesis sebelum membuka simulasi:",
      secB: "BAGIAN B — PERANCANGAN VARIABEL & PENGUMPULAN DATA",
      secC: "BAGIAN C — ANALISIS DATA, UJI HIPOTESIS & KESIMPULAN",
      explicitGuide: {
        title: "PETUNJUK EKSPLISIT INKUIRI TERBIMBING (PANDUAN PENDIDIK & PESERTA DIDIK)",
        steps: [
          "Tahap 1 — Orientasi & Rumusan Masalah: Pendidik mengarahkan peserta didik mengamati fenomena pemantik, lalu mengubahnya menjadi pertanyaan penyelidikan berbentuk 'Bagaimana pengaruh [Variabel Bebas] terhadap [Variabel Terikat]?'",
          "Tahap 2 — Merumuskan Hipotesis: Peserta didik menuliskan jawaban sementara yang dapat diuji beserta alasan ilmiahnya sebelum menyentuh kontrol simulasi.",
          "Tahap 3 — Identifikasi Variabel & Pengumpulan Data: Peserta didik menetapkan secara eksplisit (a) Variabel Manipulasi (yang diubah-ubah), (b) Variabel Kontrol (yang dibuat tetap), dan (c) Variabel Respons (yang diamati/diukur) pada tabel.",
          "Tahap 4 — Verifikasi Hipotesis & Kesimpulan: Peserta didik membandingkan pola data tabel dengan hipotesis awal (menyatakan hipotesis diterima atau ditolak berdasarkan bukti simulasi) sebelum menyusun kesimpulan akhir."
        ]
      }
    },
    miskonsepsi: {
      name: "Eksplorasi Konseptual & Anti-Miskonsepsi",
      secA: "BAGIAN A — KONFLIK KOGNITIF & KONSEPSI AWAL",
      secAHint: "Jawablah pertanyaan pemantik berikut secara jujur sesuai pemahamanmu saat ini sebelum mengujinya:",
      secB: "BAGIAN B — PEMBUKTIAN VISUAL MELALUI SIMULASI",
      secC: "BAGIAN C — REKONSTRUKSI & PENGUATAN KONSEP",
      explicitGuide: null
    },
    stem: {
      name: "Studi Kasus Lintas Ilmu (STEM / Biofisika)",
      secA: "BAGIAN A — IDENTIFIKASI FENOMENA LINTAS BIDANG",
      secAHint: "Analisis masalah kontekstual berikut dari sudut pandang keterpaduan Fisika dan Biologi:",
      secB: "BAGIAN B — EKSPLORASI PARAMETER SIMULASI",
      secC: "BAGIAN C — SINTESIS SOLUSI & KETERPADUAN KONSEP",
      explicitGuide: null
    }
  };

  // 4. Inject Style Khusus Cetak A4 & Modal
  function injectStyles() {
    if (document.getElementById("lkpd-addon-styles")) return;
    const style = document.createElement("style");
    style.id = "lkpd-addon-styles";
    style.textContent = `
      .lkpd-answer-box {
        border: 1.2px solid #a8a29e;
        border-radius: 6px;
        min-height: 64px;
        background-image: repeating-linear-gradient(to bottom, transparent, transparent 20px, #e7e5e4 21px);
        padding: 6px 10px;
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

  // 5. Inject Tombol "📄 Lembar Kerja" Tepat di Samping Tombol Glosarium
  function injectToolbarButton() {
    if (document.getElementById("btn-open-lkpd-generator")) return;

    const buttons = Array.from(document.querySelectorAll("button"));
    const glosariumBtn = buttons.find((b) =>
      b.textContent && b.textContent.toLowerCase().includes("glosarium")
    );

    if (!glosariumBtn) return;

    const btn = document.createElement("button");
    btn.id = "btn-open-lkpd-generator";
    btn.type = "button";
    btn.className = glosariumBtn.className
      .replace(/bg-rose-\S+|bg-red-\S+|bg-pink-\S+|text-rose-\S+|text-red-\S+|border-rose-\S+|border-red-\S+/g, "")
      .trim() + " bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-all";
    btn.innerHTML = `<span aria-hidden="true">📄</span> <span>Lembar Kerja</span>`;
    btn.title = "Generator Lembar Kerja Peserta Didik / Mahasiswa (SMP, SMA, Perguruan Tinggi)";

    btn.addEventListener("click", () => openLkpdModal());
    glosariumBtn.insertAdjacentElement("afterend", btn);
  }

  // 6. Bangun Modal Generator Lembar Kerja
  let state = {
    selectedIndex: 0,
    jenjang: "sma",
    pedagogi: "inkuiri",
    instansi: "",
    mapel: "",
    pengampu: "",
    customNote: "",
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
    modal.className = "lkpd-no-print fixed inset-0 z-[9999] hidden bg-stone-950/75 backdrop-blur-sm overflow-y-auto p-3 sm:p-5";
    modal.innerHTML = `
      <div class="max-w-7xl mx-auto bg-[#FAF6F0] text-stone-900 rounded-2xl shadow-2xl border border-stone-300 overflow-hidden my-2">
        <!-- Header Modal -->
        <div class="bg-[#1E1B4B] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="bg-amber-400 text-stone-950 font-extrabold text-xs px-2.5 py-1 rounded-lg">PORTASIMUSA</span>
            <div>
              <h2 class="font-bold text-base sm:text-lg leading-tight">Generator Lembar Kerja Otomatis (LKPD / LKM)</h2>
              <p class="text-xs text-indigo-200">Menyesuaikan Simulasi, Jenjang (SMP / SMA / Perguruan Tinggi), &amp; Pendekatan Pedagogis</p>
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
                <option value="pt">Perguruan Tinggi (S1 Sains / Kependidikan)</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-bold text-stone-700 mb-1">3. Pendekatan Pedagogis</label>
              <select id="lkpd-select-pedagogi" class="w-full rounded-xl border border-stone-300 bg-[#FAF6F0] px-3 py-2 text-xs sm:text-sm font-semibold">
                <option value="inkuiri">Inkuiri Terbimbing (Guided Inquiry + Petunjuk Eksplisit)</option>
                <option value="poe">POE (Predict – Observe – Explain)</option>
                <option value="miskonsepsi">Eksplorasi Konseptual &amp; Anti-Miskonsepsi</option>
                <option value="stem">Studi Kasus Lintas Ilmu (STEM / Biofisika)</option>
              </select>
            </div>

            <!-- Kotak Petunjuk Eksplisit Inkuiri Terbimbing -->
            <div id="lkpd-inkuiri-callout" class="rounded-xl border-2 border-indigo-400 bg-indigo-50 p-3 text-xs text-indigo-950 space-y-1.5">
              <div class="font-extrabold flex items-center gap-1.5 text-indigo-900">
                <span>🧭</span> <span>Mode Inkuiri Terbimbing Aktif</span>
              </div>
              <p class="leading-relaxed">
                Lembar kerja otomatis menyertakan <strong>kotak petunjuk eksplisit 4 tahap inkuiri</strong> serta kolom identifikasi <em>variabel manipulasi, variabel kontrol, dan variabel respons</em>.
              </p>
            </div>

            <!-- Struktur Fleksibel Opsional -->
            <div class="border-t border-stone-200 pt-3">
              <div class="text-xs font-bold text-stone-800 mb-2">4. Blok Struktur Fleksibel (Di Luar Struktur Wajib)</div>
              <div class="space-y-1.5 text-xs text-stone-700">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" id="lkpd-chk-vars" checked class="rounded text-indigo-600" />
                  <span>Kotak Identifikasi Variabel Eksperimen</span>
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
                  <span>Blok Refleksi Metakognitif Akhir</span>
                </label>
              </div>
            </div>

            <!-- Identitas & Catatan Khusus Pendidik -->
            <div class="border-t border-stone-200 pt-3 space-y-2">
              <div class="text-xs font-bold text-stone-800">5. Identitas &amp; Instruksi Tambahan (Opsional)</div>
              <input id="lkpd-in-instansi" type="text" placeholder="Nama Sekolah / Perguruan Tinggi" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <input id="lkpd-in-mapel" type="text" placeholder="Mata Pelajaran / Mata Kuliah" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <input id="lkpd-in-pengampu" type="text" placeholder="Nama Guru / Dosen Pengampu" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <textarea id="lkpd-in-note" rows="2" placeholder="Instruksi khusus guru/dosen (opsional, misal: waktu pengerjaan 45 menit)..." class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"></textarea>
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

    const syncAndRender = () => {
      state.selectedIndex = parseInt(document.getElementById("lkpd-select-modul").value, 10) || 0;
      state.jenjang = document.getElementById("lkpd-select-jenjang").value;
      state.pedagogi = document.getElementById("lkpd-select-pedagogi").value;
      state.instansi = document.getElementById("lkpd-in-instansi").value.trim();
      state.mapel = document.getElementById("lkpd-in-mapel").value.trim();
      state.pengampu = document.getElementById("lkpd-in-pengampu").value.trim();
      state.customNote = document.getElementById("lkpd-in-note").value.trim();
      state.extraBlocks.inkuiriVars = document.getElementById("lkpd-chk-vars").checked;
      state.extraBlocks.tokohKonteks = document.getElementById("lkpd-chk-tokoh").checked;
      state.extraBlocks.grafikModel = document.getElementById("lkpd-chk-grafik").checked;
      state.extraBlocks.refleksiMetakognitif = document.getElementById("lkpd-chk-refleksi").checked;

      document.getElementById("lkpd-inkuiri-callout").style.display =
        state.pedagogi === "inkuiri" ? "block" : "none";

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

    ["lkpd-in-instansi", "lkpd-in-mapel", "lkpd-in-pengampu", "lkpd-in-note"].forEach((id) =>
      document.getElementById(id).addEventListener("input", syncAndRender)
    );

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
    document.getElementById("lkpd-generator-modal").classList.remove("hidden");
    renderPreview();
  }

  function closeLkpdModal() {
    const modal = document.getElementById("lkpd-generator-modal");
    if (modal) modal.classList.add("hidden");
  }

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
    const profile = getModuleProfile(mod, state.jenjang);
    const ped = PEDAGOGY_CONFIG[state.pedagogi];

    const jenjangLabels = {
      smp: { title: "SMP / MTs (Fase D • IPA Terpadu)", doc: "LEMBAR KERJA PESERTA DIDIK (LKPD)", mapel: "Ilmu Pengetahuan Alam (IPA)", idField: "Kelas / Kelompok" },
      sma: { title: "SMA / MA / SMK (Fase E–F)", doc: "LEMBAR KERJA PESERTA DIDIK (LKPD)", mapel: mod.kategori, idField: "Kelas / Kelompok" },
      pt: { title: "Perguruan Tinggi (S1 Sains / Kependidikan)", doc: "LEMBAR KERJA MAHASISWA (LKM)", mapel: `${mod.kategori} Dasar / Lanjut`, idField: "NIM / Kelompok" }
    };
    const jMeta = jenjangLabels[state.jenjang];

    return { mod, simUrl, profile, ped, jMeta };
  }

  function renderPreview() {
    const { mod, simUrl, profile, ped, jMeta } = getActiveData();
    const preview = document.getElementById("lkpd-a4-preview");

    const instansiText = state.instansi || "PORTASIMUSA — PORTAL SIMULASI INTERAKTIF SAINS";
    const mapelText = state.mapel || jMeta.mapel;
    const pengampuText = state.pengampu || "........................................";
    const namaTokohText = formatTokoh(mod.tokoh, true);

    // Blok Petunjuk Eksplisit Inkuiri Terbimbing
    const explicitInkuiriHtml = ped.explicitGuide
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

    // Blok Fleksibel 1: Identifikasi Variabel
    const varsBlockHtml = state.extraBlocks.inkuiriVars
      ? `
      <div class="mt-3 grid grid-cols-3 gap-2 text-[11px]">
        <div class="border border-stone-400 rounded p-2 bg-stone-50">
          <div class="font-bold text-stone-900">Variabel Manipulasi (Bebas):</div>
          <div class="mt-3 border-b border-dotted border-stone-400"></div>
        </div>
        <div class="border border-stone-400 rounded p-2 bg-stone-50">
          <div class="font-bold text-stone-900">Variabel Kontrol (Tetap):</div>
          <div class="mt-3 border-b border-dotted border-stone-400"></div>
        </div>
        <div class="border border-stone-400 rounded p-2 bg-stone-50">
          <div class="font-bold text-stone-900">Variabel Respons (Terikat):</div>
          <div class="mt-3 border-b border-dotted border-stone-400"></div>
        </div>
      </div>`
      : "";

    // Blok Fleksibel 2: Konteks Tokoh Sains (Sudah bebas [object Object])
    const tokohBlockHtml = state.extraBlocks.tokohKonteks
      ? `
      <div class="mt-3 border border-amber-300 bg-amber-50/60 rounded-lg px-3 py-2 text-[11px] text-stone-800">
        <strong>🧑‍🔬 Konteks Sejarah Sains:</strong> Kajian pada modul ini berkaitan dengan kontribusi ilmiah <strong>${namaTokohText}</strong>. Amati bagaimana konsep tersebut divisualisasikan secara interaktif di layar simulasi.
      </div>`
      : "";

    // Blok Fleksibel 3: Sketsa Grafik / Pemodelan
    const grafikBlockHtml = state.extraBlocks.grafikModel
      ? `
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-stone-900 bg-stone-100 border-l-4 border-stone-700 px-2.5 py-1">
          BLOK TAMBAHAN — SKETSA GRAFIK / PEMODELAN HUBUNGAN VARIABEL
        </div>
        <p class="text-[11px] text-stone-600 mt-1">Gambarkan sketsa grafik hubungan antara variabel manipulasi (sumbu-X) dan variabel respons (sumbu-Y) beserta persamaan/tren yang teramati:</p>
        <div class="mt-1.5 border border-stone-400 rounded-lg h-32 bg-[radial-gradient(#d6d3d1_1px,transparent_1px)] [background-size:14px_14px]"></div>
      </div>`
      : "";

    // Blok Fleksibel 4: Refleksi Metakognitif
    const refleksiBlockHtml = state.extraBlocks.refleksiMetakognitif
      ? `
      <div class="mt-3.5 border border-emerald-300 bg-emerald-50/50 rounded-lg p-2.5">
        <div class="text-[11px] font-extrabold uppercase text-emerald-950">Refleksi Pemahaman Akhir</div>
        <p class="text-[11px] text-stone-800 mt-0.5">Tuliskan satu konsep terpenting yang baru kamu pahami setelah menggunakan simulasi ini dan satu pertanyaan lanjutan yang ingin kamu selidiki:</p>
        <div class="lkpd-answer-box mt-1 bg-white"></div>
      </div>`
      : "";

    // Catatan Khusus Guru/Dosen
    const customNoteHtml = state.customNote
      ? `<div class="mt-2.5 text-[11px] bg-yellow-50 border border-yellow-300 text-stone-900 rounded px-2.5 py-1.5"><strong>📌 Catatan Pengampu:</strong> ${state.customNote}</div>`
      : "";

    preview.innerHTML = `
      <!-- 1. Kepala Lembar Kerja & QR Code -->
      <div class="flex items-start justify-between gap-4 border-b-2 border-stone-900 pb-3">
        <div class="flex-1">
          <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-800">${instansiText}</div>
          <h1 class="text-lg font-extrabold text-stone-950 mt-0.5">${jMeta.doc}</h1>
          <div class="text-xs font-semibold text-stone-700">Topik: ${mod.judul} • ${jMeta.title}</div>
          <div class="mt-1.5 inline-block text-[11px] font-semibold bg-stone-100 border border-stone-300 px-2.5 py-0.5 rounded">
            Pendekatan: ${ped.name}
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
        <div><strong>Pengampu:</strong> ${pengampuText}</div>
        <div><strong>Nama Peserta Didik:</strong> ................................................</div>
        <div><strong>${jMeta.idField}:</strong> ................................................</div>
      </div>

      ${customNoteHtml}
      ${explicitInkuiriHtml}
      ${tokohBlockHtml}

      <!-- 2. Tujuan Pembelajaran -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-950 bg-indigo-50 border-l-4 border-indigo-800 px-2.5 py-1">
          Tujuan Eksplorasi Pembelajaran
        </div>
        <ol class="list-decimal list-inside text-xs text-stone-800 space-y-1 mt-1.5 pl-1 leading-relaxed">
          ${profile.tujuan.map((t) => `<li>${t}</li>`).join("")}
        </ol>
      </div>

      <!-- 3. Bagian A: Prediksi / Orientasi Masalah -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-amber-950 bg-amber-50 border-l-4 border-amber-600 px-2.5 py-1">
          ${ped.secA}
        </div>
        <p class="text-[11px] italic text-stone-600 mt-1">${ped.secAHint}</p>
        <p class="text-xs font-semibold text-stone-900 mt-1 leading-relaxed">“${mod.misi}”</p>
        <div class="lkpd-answer-box mt-1.5"></div>
      </div>

      <!-- 4. Bagian B: Eksplorasi & Tabel Pengamatan -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-emerald-950 bg-emerald-50 border-l-4 border-emerald-700 px-2.5 py-1">
          ${ped.secB}
        </div>
        <ol class="list-decimal list-inside text-xs text-stone-800 space-y-1 mt-1.5 pl-1 leading-relaxed">
          ${profile.langkah.map((l) => `<li>${l}</li>`).join("")}
        </ol>

        ${varsBlockHtml}

        <table class="w-full border-collapse border border-stone-400 text-[11px] mt-2.5">
          <thead>
            <tr class="bg-stone-800 text-white">
              ${profile.tabelHeader.map((h) => `<th class="border border-stone-400 px-2 py-1.5 text-left font-bold">${h}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${profile.tabelRows
              .map(
                (r, idx) => `
              <tr class="${idx % 2 === 1 ? "bg-stone-50" : "bg-white"}">
                ${r
                  .map(
                    (cell, cIdx) =>
                      `<td class="border border-stone-400 px-2 py-3 align-top ${cIdx <= 1 ? "font-semibold text-stone-800" : ""}">${cell}</td>`
                  )
                  .join("")}
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      ${grafikBlockHtml}

      <!-- 5. Bagian C: Analisis Konsep -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-indigo-950 bg-indigo-50 border-l-4 border-indigo-800 px-2.5 py-1">
          ${ped.secC}
        </div>
        <div class="space-y-2 mt-1.5">
          ${profile.analisis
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

      <!-- 6. Bagian D: Cek Anti-Miskonsepsi & Jembatan Lintas Ilmu -->
      <div class="mt-3.5 border border-rose-300 bg-rose-50/50 rounded-lg p-3">
        <div class="text-xs font-extrabold uppercase tracking-wide text-rose-950">
          BAGIAN D — UJI ANTI-MISKONSEPSI &amp; JEMBATAN LINTAS ILMU
        </div>
        <p class="text-xs font-bold text-stone-900 mt-1">1. Pernyataan Uji Konsep: “${profile.miskonsepsi}”</p>
        <p class="text-xs text-stone-800 mt-0.5">Apakah pernyataan tersebut BENAR atau SALAH berdasarkan hasil simulasi? Jelaskan alasan ilmiahmu!</p>
        <div class="lkpd-answer-box mt-1 bg-white"></div>

        <p class="text-xs text-stone-900 mt-2"><strong>2. ${profile.lintasIlmu}</strong></p>
        <div class="lkpd-answer-box mt-1 bg-white"></div>
      </div>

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

  // 7. Ekspor ke File Word (.DOCX)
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
      const docxLib = await loadDocxLib();
      const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType } = docxLib;
      const { mod, simUrl, profile, ped, jMeta } = getActiveData();

      const instansiText = state.instansi || "PORTASIMUSA — PORTAL SIMULASI INTERAKTIF SAINS";
      const mapelText = state.mapel || jMeta.mapel;
      const pengampuText = state.pengampu || "........................................";
      const namaTokohText = formatTokoh(mod.tokoh, true);

      const heading = (txt, fill) =>
        new Paragraph({
          spacing: { before: 160, after: 60 },
          shading: { type: ShadingType.CLEAR, color: "auto", fill },
          children: [new TextRun({ text: "  " + txt, bold: true, size: 20, font: "Segoe UI", color: "1E1B4B" })]
        });

      const answerBox = () =>
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  margins: { top: 260, bottom: 260, left: 120, right: 120 },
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
        new Paragraph({ children: [new TextRun({ text: instansiText.toUpperCase(), bold: true, size: 18, color: "065F46", font: "Segoe UI" })] }),
        new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: jMeta.doc, bold: true, size: 28, color: "1E1B4B", font: "Segoe UI" })] }),
        new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: `Topik: ${mod.judul} | ${jMeta.title} | Pendekatan: ${ped.name}`, size: 19, color: "57534E", font: "Segoe UI" })] }),
        new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: `Mata Pelajaran/Kuliah: ${mapelText}    |    Pengampu: ${pengampuText}`, size: 19, font: "Segoe UI" })] }),
        new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: `Nama: ....................................................    |    ${jMeta.idField}: ........................................`, size: 19, font: "Segoe UI" })] })
      ];

      if (state.customNote) {
        children.push(
          new Paragraph({
            spacing: { after: 80 },
            children: [new TextRun({ text: `Catatan Pengampu: ${state.customNote}`, bold: true, size: 19, font: "Segoe UI" })]
          })
        );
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
            children: [new TextRun({ text: `Konteks Sejarah Sains: Tokoh ilmiah terkait topik ini adalah ${namaTokohText}.`, italics: true, size: 19, font: "Segoe UI" })]
          })
        );
      }

      children.push(heading("TUJUAN EKSPLORASI PEMBELAJARAN", "EEF2FF"));
      profile.tujuan.forEach((t, i) => {
        children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: `${i + 1}. ${t}`, size: 20, font: "Segoe UI" })] }));
      });

      children.push(heading(ped.secA, "FEF3C7"));
      children.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: `“${mod.misi}”`, bold: true, size: 20, font: "Segoe UI" })] }));
      children.push(answerBox());

      children.push(heading(ped.secB, "ECFDF5"));
      profile.langkah.forEach((l, i) => {
        children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: `${i + 1}. ${l}`, size: 20, font: "Segoe UI" })] }));
      });

      if (state.extraBlocks.inkuiriVars) {
        children.push(
          new Paragraph({
            spacing: { before: 60, after: 60 },
            children: [
              new TextRun({
                text: "Variabel Manipulasi: ..........................  |  Variabel Kontrol: ..........................  |  Variabel Respons: ..........................",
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
            children: profile.tabelHeader.map(
              (h) =>
                new TableCell({
                  shading: { type: ShadingType.CLEAR, color: "auto", fill: "292524" },
                  margins: { top: 80, bottom: 80, left: 80, right: 80 },
                  children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: "FFFFFF", size: 18, font: "Segoe UI" })] })]
                })
            )
          }),
          ...profile.tabelRows.map(
            (row) =>
              new TableRow({
                children: row.map(
                  (cell, idx) =>
                    new TableCell({
                      margins: { top: 130, bottom: 130, left: 80, right: 80 },
                      children: [new Paragraph({ children: [new TextRun({ text: cell || " ", bold: idx <= 1, size: 18, font: "Segoe UI" })] })]
                    })
                )
              })
          )
        ]
      });
      children.push(obsTable);

      if (state.extraBlocks.grafikModel) {
        children.push(heading("BLOK TAMBAHAN — SKETSA GRAFIK / PEMODELAN HUBUNGAN VARIABEL", "F5F5F4"));
        children.push(answerBox());
      }

      children.push(heading(ped.secC, "EEF2FF"));
      profile.analisis.forEach((q, i) => {
        children.push(new Paragraph({ spacing: { before: 70, after: 40 }, children: [new TextRun({ text: `${i + 1}. ${q}`, bold: true, size: 20, font: "Segoe UI" })] }));
        children.push(answerBox());
      });

      children.push(heading("BAGIAN D — UJI ANTI-MISKONSEPSI & JEMBATAN LINTAS ILMU", "FFE4E6"));
      children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: `1. Pernyataan Uji Konsep: “${profile.miskonsepsi}” (Benar/Salah & Alasan):`, bold: true, size: 20, font: "Segoe UI" })] }));
      children.push(answerBox());
      children.push(new Paragraph({ spacing: { before: 70, after: 40 }, children: [new TextRun({ text: `2. ${profile.lintasIlmu}`, bold: true, size: 20, font: "Segoe UI" })] }));
      children.push(answerBox());

      if (state.extraBlocks.refleksiMetakognitif) {
        children.push(heading("REFLEKSI PEMAHAMAN AKHIR", "ECFDF5"));
        children.push(answerBox());
      }

      children.push(
        new Paragraph({
          spacing: { before: 120 },
          children: [new TextRun({ text: `Tautan Simulasi: ${simUrl} • Dihasilkan melalui PortaSimuSa`, italics: true, size: 17, color: "78716C", font: "Segoe UI" })]
        })
      );

      const doc = new Document({
        sections: [{ properties: { page: { margin: { top: 850, bottom: 850, left: 950, right: 950 } } }, children }]
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safeName = mod.judul.replace(/[^a-zA-Z0-9]+/g, "_");
      a.download = `LKPD_${safeName}_${state.jenjang.toUpperCase()}.docx`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Gagal mengunduh .DOCX. Pastikan koneksi internet aktif untuk memuat pustaka DOCX, atau gunakan tombol Cetak / Simpan PDF.");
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
