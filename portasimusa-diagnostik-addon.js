/**
 * PortaSimuSa — Add-on Diagnostik Miskonsepsi Cepat (Two-Tier Concept Check)
 * Cara pasang tanpa mengubah kode/tampilan lama:
 * Cukup tambahkan <script src="portasimusa-diagnostik-addon.js"></script> tepat sebelum </body> di index.html Anda.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "portasimusa_diagnostik_v1";

  // 1. Bank Soal Two-Tier Terkurasi (Tier 1: Konsep, Tier 2: Alasan Ilmiah)
  // Dirancang dengan panjang opsi seimbang tanpa petunjuk panjang teks (length cues) & tanpa delimiter LaTeX mentah.
  const CURATED_DIAGNOSTICS = {
    "Kinematika Gerak": [
      {
        id: "kin-1",
        konsep: "Hubungan Kecepatan dan Percepatan",
        tier1Prompt: "Sebuah bola dilempar vertikal ke atas hingga mencapai titik tertinggi sesaat sebelum jatuh kembali. Pada titik tertinggi tersebut, bagaimana keadaan kecepatan dan percepatan bola?",
        tier1Options: [
          { key: "A", text: "Kecepatan bola nol dan percepatannya juga nol." },
          { key: "B", text: "Kecepatan bola nol, tetapi percepatannya tetap ke bawah." },
          { key: "C", text: "Kecepatan bola minimum, sedangkan percepatannya nol." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan jawabanmu pada tingkat pertama adalah...",
        tier2Options: [
          { key: "1", text: "Benda yang berhenti sesaat tidak memiliki gaya maupun percepatan yang bekerja padanya." },
          { key: "2", text: "Gravitasi Bumi terus menarik bola ke bawah sehingga kecepatan berubah dari naik menjadi turun." },
          { key: "3", text: "Percepatan benda selalu sebanding lurus dengan besar kecepatan sesaat yang dimilikinya." }
        ],
        tier2Correct: "2",
        miskonsepsiTag: "Menganggap kecepatan nol selalu berarti percepatan juga nol",
        penjelasan: "Pada titik puncak, kecepatan sesaat v = 0 m/s, namun gaya gravitasi tetap bekerja sehingga percepatan gravitasi g ≈ 9,8 m/s² tetap berarah ke bawah untuk mengubah arah gerak bola."
      },
      {
        id: "kin-2",
        konsep: "Interpretasi Grafik Posisi terhadap Waktu (x–t)",
        tier1Prompt: "Dua benda A dan B bergerak lurus pada lintasan sejajar. Pada grafik posisi terhadap waktu (x–t), kurva A dan kurva B berpotongan di detik ke-4. Apa makna fisis perpotongan tersebut?",
        tier1Options: [
          { key: "A", text: "Kedua benda memiliki kecepatan sesaat yang sama pada t = 4 s." },
          { key: "B", text: "Kedua benda berada pada posisi yang sama pada t = 4 s." },
          { key: "C", text: "Kedua benda mengalami percepatan yang sama pada t = 4 s." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang mendasari kesimpulan tersebut adalah...",
        tier2Options: [
          { key: "1", text: "Titik potong dua kurva menunjukkan nilai sumbu vertikal dan horizontal yang identik." },
          { key: "2", text: "Kemiringan garis singgung kurva posisi selalu sama saat dua kurva saling bertemu." },
          { key: "3", text: "Perubahan kecepatan benda ditentukan langsung oleh koordinat titik temu grafik posisi." }
        ],
        tier2Correct: "1",
        miskonsepsiTag: "Menyamakan posisi yang sama dengan kecepatan yang sama pada grafik x–t",
        penjelasan: "Titik potong pada grafik x–t berarti koordinat posisi (x) dan waktu (t) kedua benda sama (berpapasan), sedangkan kecepatannya ditentukan oleh kemiringan (gradien) masing-masing kurva."
      }
    ],
    "Hukum Newton dan Gerak Melingkar": [
      {
        id: "dyn-1",
        konsep: "Gaya dan Gerak Lurus Beraturan (Hukum I Newton)",
        tier1Prompt: "Sebuah balok meluncur di atas permukaan es yang sangat licin (gesekan diabaikan) dengan kecepatan konstan 5 m/s ke kanan. Bagaimana resultan gaya horizontal yang bekerja pada balok?",
        tier1Options: [
          { key: "A", text: "Terdapat gaya dorong konstan ke kanan yang mempertahankan gerak." },
          { key: "B", text: "Resultan gaya horizontal pada balok sama dengan nol." },
          { key: "C", text: "Gaya dorong ke kanan lebih besar daripada gaya hambat ke kiri." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan fenomena gerak tersebut adalah...",
        tier2Options: [
          { key: "1", text: "Setiap benda yang bergerak wajib memiliki gaya searah gerak agar tidak berhenti." },
          { key: "2", text: "Gaya resultan diperlukan untuk mengubah kecepatan, bukan untuk mempertahankan kecepatan tetap." },
          { key: "3", text: "Besar gaya yang bekerja pada benda berbanding lurus dengan kecepatan konstan benda." }
        ],
        tier2Correct: "2",
        miskonsepsiTag: "Miskonsepsi Impetus (mengira gerak konstan membutuhkan gaya searah gerak)",
        penjelasan: "Menurut Hukum I & II Newton (ΣF = m·a), jika kecepatan konstan maka percepatan a = 0, sehingga resultan gaya ΣF = 0."
      },
      {
        id: "dyn-2",
        konsep: "Gaya Sentripetal pada Gerak Melingkar Beraturan",
        tier1Prompt: "Sebuah batu diikat tali dan diputar melingkar horizontal dengan laju konstan. Jika tali tiba-tiba putus saat batu berada di titik teratas lintasan (bergerak ke kanan), ke arah mana batu melesat?",
        tier1Options: [
          { key: "A", text: "Lurus menjauhi pusat lingkaran ke arah luar lintasan." },
          { key: "B", text: "Lurus ke kanan searah garis singgung lintasan saat tali putus." },
          { key: "C", text: "Melengkung ke arah luar sebelum akhirnya bergerak lurus." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang menjelaskan arah lintasan batu setelah tali putus adalah...",
        tier2Options: [
          { key: "1", text: "Gaya sentrifugal mendorong batu keluar tegak lurus menjauhi titik pusat putaran." },
          { key: "2", text: "Tanpa tegangan tali, batu mempertahankan vektor kecepatan tangensial terakhirnya secara lurus." },
          { key: "3", text: "Sisa gaya putar membuat benda tetap bergerak melengkung beberapa saat setelah dilepas." }
        ],
        tier2Correct: "2",
        miskonsepsiTag: "Mengira ada gaya sentrifugal nyata yang melempar benda radial ke luar",
        penjelasan: "Gaya sentripetal adalah gaya yang menarik ke pusat. Saat gaya tersebut hilang, menurut Hukum I Newton benda bergerak lurus beraturan mengikuti arah vektor kecepatan tangensial sesaat."
      }
    ],
    "Energi Mekanik dan Energi Terbarukan": [
      {
        id: "ene-1",
        konsep: "Kekekalan Energi Mekanik pada Lintasan Lengkung",
        tier1Prompt: "Dua bola identik dilepas dari ketinggian yang sama pada dua lintasan licin berbeda: lintasan P curam lalu landai, sedangkan lintasan Q landai lalu curam. Bagaimana laju kedua bola di dasar lintasan?",
        tier1Options: [
          { key: "A", text: "Bola pada lintasan P memiliki laju akhir lebih besar." },
          { key: "B", text: "Bola pada lintasan Q memiliki laju akhir lebih besar." },
          { key: "C", text: "Kedua bola memiliki laju akhir yang sama besar di dasar." }
        ],
        tier1Correct: "C",
        tier2Prompt: "Alasan ilmiah yang menjelaskan perbandingan laju akhir kedua bola adalah...",
        tier2Options: [
          { key: "1", text: "Perubahan energi potensial gravitasi hanya bergantung pada selisih ketinggian vertikal." },
          { key: "2", text: "Lintasan yang lebih curam di awal memberikan percepatan lebih besar hingga dasar." },
          { key: "3", text: "Jarak tempuh lintasan yang lebih panjang mengurangi energi kinetik akhir benda." }
        ],
        tier2Correct: "1",
        miskonsepsiTag: "Mengacaukan waktu tempuh (yang lebih singkat pada lintasan curam) dengan laju akhir",
        penjelasan: "Pada lintasan tanpa gesekan, ΔEk = −ΔEp = m·g·Δh. Karena massa dan selisih ketinggian Δh sama, laju akhir di dasar lintasan identik, meskipun waktu tempuhnya berbeda."
      }
    ],
    "Momentum Linear": [
      {
        id: "mom-1",
        konsep: "Hukum III Newton & Impuls pada Tumbukan",
        tier1Prompt: "Sebuah truk bermassa besar bertabrakan langsung dengan mobil kecil yang bergerak berlawanan arah. Selama tumbukan berlangsung, bagaimana perbandingan besar gaya interaksi keduanya?",
        tier1Options: [
          { key: "A", text: "Truk memberikan gaya jauh lebih besar kepada mobil kecil." },
          { key: "B", text: "Besar gaya yang dialami truk dan mobil sama persis." },
          { key: "C", text: "Benda yang melaju lebih cepat memberikan gaya lebih besar." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan peristiwa tumbukan tersebut adalah...",
        tier2Options: [
          { key: "1", text: "Massa yang lebih besar menghasilkan gaya kontak aksi yang lebih kuat saat bertumbukan." },
          { key: "2", text: "Gaya kontak kedua benda merupakan pasangan aksi-reaksi yang sama besar dan berlawanan arah." },
          { key: "3", text: "Kerusakan mobil yang lebih parah membuktikan gaya yang diterimanya lebih besar." }
        ],
        tier2Correct: "2",
        miskonsepsiTag: "Mengira benda bermassa besar memberikan gaya tumbukan lebih besar (kerancuan gaya vs percepatan)",
        penjelasan: "Sesuai Hukum III Newton, F_truk-pada-mobil = −F_mobil-pada-truk. Mobil mengalami dampak lebih besar karena massanya jauh lebih kecil sehingga percepatannya (a = F/m) jauh lebih besar."
      }
    ],
    "Fotosintesis & Reproduksi Tumbuhan": [
      {
        id: "bio-foto-1",
        konsep: "Sumber Biomassa Tumbuhan & Respirasi Seluler",
        tier1Prompt: "Sebuah pohon mangga tumbuh dari bibit seberat 1 kg menjadi pohon besar seberat 150 kg di dalam pot besar. Dari manakah sebagian besar pertambahan massa kering (biomassa) pohon tersebut berasal?",
        tier1Options: [
          { key: "A", text: "Dari unsur hara, mineral, dan zat organik yang diserap dari tanah." },
          { key: "B", text: "Dari fiksasi gas karbon dioksida (CO₂) di udara melalui fotosintesis." },
          { key: "C", text: "Dari air tanah yang langsung berubah menjadi serat kayu tanpa reaksi kimia." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan asal biomassa tumbuhan adalah...",
        tier2Options: [
          { key: "1", text: "Akar menyerap glukosa dan zat makanan siap pakai yang tersedia di dalam tanah." },
          { key: "2", text: "Atom karbon dari CO₂ udara dirangkai menjadi kerangka molekul glukosa dan selulosa." },
          { key: "3", text: "Tanah di dalam pot berkurang massanya sebanding dengan berat batang pohon yang tumbuh." }
        ],
        tier2Correct: "2",
        miskonsepsiTag: "Mengira tumbuhan memperoleh makanan/biomassa utamanya dari tanah melalui akar",
        penjelasan: "Eksperimen klasik Van Helmont membuktikan massa tanah hampir tidak berkurang; sebagian besar massa kering tumbuhan berasal dari karbon yang difiksasi dari CO₂ atmosfer selama Siklus Calvin."
      },
      {
        id: "bio-foto-2",
        konsep: "Waktu Terjadinya Fotosintesis dan Respirasi pada Tumbuhan",
        tier1Prompt: "Kapan tumbuhan hijau melakukan proses respirasi seluler untuk menghasilkan energi ATP bagi aktivitas hidup selnya?",
        tier1Options: [
          { key: "A", text: "Hanya pada malam hari ketika tidak ada cahaya matahari." },
          { key: "B", text: "Terus-menerus sepanjang siang maupun malam hari." },
          { key: "C", text: "Hanya saat stomata daun tertutup rapat di siang terik." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan hal tersebut adalah...",
        tier2Options: [
          { key: "1", text: "Pada siang hari kloroplas sudah menghasilkan ATP sehingga mitokondria berhenti bekerja." },
          { key: "2", text: "Seluruh sel hidup tumbuhan membutuhkan pasokan ATP konstan dari mitokondria setiap saat." },
          { key: "3", text: "Respirasi dan fotosintesis merupakan dua proses berlawanan yang tidak dapat berjalan bersamaan." }
        ],
        tier2Correct: "2",
        miskonsepsiTag: "Mengira tumbuhan hanya berfotosintesis di siang hari dan hanya berespirasi di malam hari",
        penjelasan: "Respirasi seluler berlangsung 24 jam di mitokondria seluruh sel tumbuhan (termasuk sel akar yang tidak berfotosintesis). Pada siang hari laju fotosintesis melebihi laju respirasi sehingga terjadi pelepasan bersih O₂."
      }
    ],
    "Sistem Koordinasi": [
      {
        id: "bio-saraf-1",
        konsep: "Sifat All-or-None pada Potensial Aksi Neuron",
        tier1Prompt: "Jika sebuah neuron sensorik menerima rangsangan yang jauh melampaui nilai ambang (threshold), bagaimana perubahan sinyal potensial aksi yang merambat sepanjang aksonnya?",
        tier1Options: [
          { key: "A", text: "Amplitudo tegangan puncak potensial aksi melonjak jauh lebih tinggi." },
          { key: "B", text: "Amplitudo tiap potensial aksi tetap sama, tetapi frekuensinya meningkat." },
          { key: "C", text: "Kecepatan rambat tiap impuls melambat akibat kelelahan kanal ion." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan mekanisme tersebut adalah...",
        tier2Options: [
          { key: "1", text: "Besar tegangan listrik saraf selalu berbanding lurus dengan kekuatan stimulus fisik." },
          { key: "2", text: "Potensial aksi mengikuti prinsip gagal-atau-tuntas dengan amplitudo puncak yang konstan." },
          { key: "3", text: "Selubung mielin memperbesar tegangan impuls sesuai intensitas rangsangan luar." }
        ],
        tier2Correct: "2",
        miskonsepsiTag: "Mengira stimulus yang lebih kuat menghasilkan puncak tegangan (mV) potensial aksi yang lebih tinggi",
        penjelasan: "Potensial aksi bersifat all-or-none (puncak sekitar +30 mV). Sistem saraf menyandikan intensitas rangsangan melalui frekuensi (jumlah potensial aksi per detik), bukan melalui besar amplitudonya."
      }
    ]
  };

  // 2. Generator Soal Two-Tier Otomatis bagi Modul Lain di DATA_SIMULASI
  function getDiagnosticItemsForModule(mod) {
    const customBank = loadState().customQuestions[mod.judul] || [];
    if (CURATED_DIAGNOSTICS[mod.judul]) {
      return [...CURATED_DIAGNOSTICS[mod.judul], ...customBank];
    }

    const isFisika = mod.kategori === "Fisika";
    const generated = [
      {
        id: `auto-${mod.judul}-1`,
        konsep: `Hubungan Variabel Utama pada ${mod.judul}`,
        tier1Prompt: `Dalam fenomena ${mod.judul}, apabila salah satu parameter penggerak utama diperbesar dua kali lipat sementara kondisi lain dipertahankan tetap, bagaimana respons sistem yang paling tepat?`,
        tier1Options: [
          { key: "A", text: "Sistem selalu mengalami perubahan yang berbanding lurus secara seragam tanpa batas." },
          { key: "B", text: "Respons sistem mengikuti hubungan fungsional tertentu dan bergantung pada syarat batas." },
          { key: "C", text: "Perubahan satu parameter tidak memengaruhi variabel keadaan sistem lainnya." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk mendukung prediksi tersebut adalah...",
        tier2Options: [
          { key: "1", text: `Dalam model ${isFisika ? "fisis" : "biologis"}, keterkaitan antarvariabel diatur oleh hukum kekekalan atau mekanisme regulasi.` },
          { key: "2", text: "Semua gejala alam selalu memiliki grafik garis lurus yang melewati titik asal koordinat." },
          { key: "3", text: "Setiap besaran dalam suatu sistem bekerja secara terpisah tanpa saling berinteraksi." }
        ],
        tier2Correct: "1",
        miskonsepsiTag: `Generalisasi linear berlebihan atau mengabaikan keterkaitan antarvariabel pada ${mod.judul}`,
        penjelasan: `Pada kajian ${mod.judul} (${mod.misi}), perubahan parameter kontrol memicu respons sistem yang tunduk pada prinsip ${isFisika ? "hukum fisika" : "regulasi sistem biologis"} serta kondisi batasnya.`
      },
      {
        id: `auto-${mod.judul}-2`,
        konsep: `Keterkaitan Lintas Konsep (${mod.judul} ↔ ${mod.bridgeJudul})`,
        tier1Prompt: `Bagaimana hubungan konseptual antara fenomena ${mod.judul} dengan kajian ${mod.bridgeJudul} dalam menjelaskan sistem alam?`,
        tier1Options: [
          { key: "A", text: "Keduanya merupakan konsep terpisah yang tidak memiliki kesamaan prinsip dasar." },
          { key: "B", text: "Keduanya terhubung melalui mekanisme transfer energi, materi, atau informasi yang serupa." },
          { key: "C", text: "Konsep pertama hanya berlaku di laboratorium sedangkan konsep kedua hanya di alam." }
        ],
        tier1Correct: "B",
        tier2Prompt: "Alasan ilmiah yang paling tepat untuk menjelaskan keterpaduan tersebut adalah...",
        tier2Options: [
          { key: "1", text: "Hukum alam bekerja secara konsisten melintasi skala sistem fisika maupun sistem kehidupan." },
          { key: "2", text: "Cabang ilmu fisika dan biologi menggunakan aturan alam yang saling bertentangan." },
          { key: "3", text: "Fenomena mikroskopis dan makroskopis tidak pernah saling memengaruhi satu sama lain." }
        ],
        tier2Correct: "1",
        miskonsepsiTag: "Memandang konsep sains secara terkotak-kotak tanpa keterkaitan lintas konsep",
        penjelasan: `Jembatan konsep antara ${mod.judul} dan ${mod.bridgeJudul} menunjukkan bahwa prinsip fundamental sains berlaku terpadu di berbagai fenomena.`
      }
    ];

    return [...generated, ...customBank];
  }

  // 3. Klasifikasi Profil Konsepsi Two-Tier (Matriks Treagust / Chandrasegaran)
  function classifyTwoTier(t1Right, t2Right) {
    if (t1Right && t2Right) {
      return {
        code: "PK",
        label: "Paham Konsep (Scientific Conception)",
        badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
        desc: "Jawaban konsep dan alasan ilmiah keduanya tepat dan konsisten."
      };
    }
    if (!t1Right && !t2Right) {
      return {
        code: "MK",
        label: "Miskonsepsi (Misconception)",
        badgeClass: "bg-rose-100 text-rose-900 border-rose-300",
        desc: "Jawaban konsep keliru dan didukung oleh penalaran/alasan alternatif yang keliru."
      };
    }
    if (t1Right && !t2Right) {
      return {
        code: "MKT",
        label: "Miskonsepsi Tersembunyi (False Positive)",
        badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
        desc: "Jawaban akhir benar, tetapi alasan ilmiah di baliknya masih mengandung miskonsepsi."
      };
    }
    return {
      code: "KP",
      label: "Kurang Paham / Menebak (Lack of Knowledge)",
      badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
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
    phase: "pre", // "pre" (Sebelum Simulasi) | "post" (Sesudah Simulasi)
    answers: {},  // { [qId]: { t1: "A", t2: "1" } }
    submitted: false,
    activeTab: "tes" // "tes" | "riwayat" | "tambah"
  };

  // 5. Inject Style & Tombol Toolbar di Samping Lembar Kerja / Glosarium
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
    btn.title = "Diagnostik Miskonsepsi Cepat (Two-Tier Concept Check Pre & Post Simulasi)";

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
      .map((x) => `<option value="${x.idx}">⚡ ${x.m.judul}</option>`)
      .join("");
    const biologiOpts = modules
      .map((m, idx) => ({ m, idx }))
      .filter((x) => x.m.kategori === "Biologi")
      .map((x) => `<option value="${x.idx}">🧬 ${x.m.judul}</option>`)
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
              <h2 class="font-bold text-base sm:text-lg leading-tight">Diagnostik Miskonsepsi Cepat (2 Tingkat)</h2>
              <p class="text-xs text-stone-300">Tingkat 1: Jawaban Konsep • Tingkat 2: Alasan Ilmiah (Deteksi Paham Konsep vs Miskonsepsi)</p>
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-tab="tes" class="diag-tab-btn bg-amber-400 text-stone-950 font-bold text-xs px-3 py-1.5 rounded-lg transition">
              📝 Tes Diagnostik
            </button>
            <button type="button" data-tab="riwayat" class="diag-tab-btn bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition">
              📊 Rekap &amp; Pergeseran Konsep
            </button>
            <button type="button" data-tab="tambah" class="diag-tab-btn bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition">
              ➕ Tambah Butir Soal
            </button>
            <button type="button" id="diag-btn-close" class="bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-2.5 py-1.5 rounded-lg ml-1 transition" title="Tutup">
              ✕
            </button>
          </div>
        </div>

        <!-- Bar Identitas & Kontrol Topik -->
        <div class="bg-[#F3ECE1] border-b border-stone-300 px-5 py-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
          <div class="sm:col-span-5">
            <label class="block text-[11px] font-bold text-stone-700 mb-1">Topik Simulasi</label>
            <select id="diag-select-modul" class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold">
              <optgroup label="Kelompok Fisika">${fisikaOpts}</optgroup>
              <optgroup label="Kelompok Biologi">${biologiOpts}</optgroup>
            </select>
          </div>
          <div class="sm:col-span-3">
            <label class="block text-[11px] font-bold text-stone-700 mb-1">Tahap Pengujian</label>
            <select id="diag-select-phase" class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold">
              <option value="pre">🔍 Pre-Test (Sebelum Simulasi)</option>
              <option value="post">🚀 Post-Test (Sesudah Simulasi)</option>
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[11px] font-bold text-stone-700 mb-1">Nama Peserta</label>
            <input id="diag-in-name" type="text" value="${escapeHtml(saved.studentName)}" placeholder="Nama..." class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[11px] font-bold text-stone-700 mb-1">Kelas / NIM</label>
            <input id="diag-in-class" type="text" value="${escapeHtml(saved.studentClass)}" placeholder="Kelas/NIM..." class="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs" />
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
      uiState.answers = {};
      uiState.submitted = false;
      renderBody();
    });

    document.getElementById("diag-select-phase").addEventListener("change", (e) => {
      uiState.phase = e.target.value;
      uiState.answers = {};
      uiState.submitted = false;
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

  function renderBody() {
    const container = document.getElementById("diag-body-container");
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
    const items = getDiagnosticItemsForModule(mod);
    const simUrl = (mod.links && mod.links[0] && mod.links[0].url) || "#";

    let summaryHtml = "";
    if (uiState.submitted) {
      let counts = { PK: 0, MK: 0, MKT: 0, KP: 0 };
      items.forEach((item) => {
        const ans = uiState.answers[item.id] || {};
        const res = classifyTwoTier(ans.t1 === item.tier1Correct, ans.t2 === item.tier2Correct);
        counts[res.code]++;
      });

      const phaseLabel = uiState.phase === "pre" ? "Pre-Test (Sebelum Simulasi)" : "Post-Test (Sesudah Simulasi)";
      summaryHtml = `
        <div class="mb-5 rounded-2xl border-2 border-stone-400 bg-white p-4 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2.5">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">Hasil Profil Konsepsi • ${phaseLabel}</span>
              <h3 class="text-base font-extrabold text-stone-950">${escapeHtml(mod.judul)}</h3>
            </div>
            <div class="flex flex-wrap gap-2">
              ${
                uiState.phase === "pre"
                  ? `<a href="${simUrl}" target="_blank" rel="noopener" class="bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition">🚀 Buka Simulasi untuk Menguji Konsepsi</a>`
                  : `<button type="button" id="diag-btn-print-report" class="bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition">🖨️ Cetak Laporan Diagnostik</button>`
              }
              <button type="button" id="diag-btn-retry" class="bg-stone-200 hover:bg-stone-300 text-stone-900 text-xs font-bold px-3 py-1.5 rounded-xl transition">🔄 Ulangi Tes</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3 text-center">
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
              <div class="text-xl font-black text-rose-900">${counts.MK}</div>
              <div class="text-[11px] font-bold text-rose-950">Miskonsepsi</div>
              <div class="text-[10px] text-rose-800">T1 Salah + T2 Salah</div>
            </div>
          </div>
        </div>
      `;
    }

    const questionsHtml = items
      .map((item, idx) => {
        const ans = uiState.answers[item.id] || {};
        const t1Right = ans.t1 === item.tier1Correct;
        const t2Right = ans.t2 === item.tier2Correct;
        const profile = uiState.submitted ? classifyTwoTier(t1Right, t2Right) : null;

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
            <span class="text-[11px] font-semibold text-stone-500">Two-Tier Item</span>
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
        <p class="text-xs text-stone-600">Pastikan kedua tingkat (Jawaban Konsep &amp; Alasan Ilmiah) telah dipilih pada setiap butir soal.</p>
        <button type="button" id="diag-btn-submit" class="bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow transition">
          ✅ Analisis Profil Konsepsi Saya
        </button>
      </div>`
      : "";

    container.innerHTML = `
      ${summaryHtml}
      <div class="space-y-4">${questionsHtml}</div>
      ${footerActionHtml}
    `;

    // Bind radio inputs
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
        uiState.submitted = true;
        recordDiagnosticSession(mod, items);
        renderBody();
      });
    }

    const retryBtn = document.getElementById("diag-btn-retry");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        uiState.answers = {};
        uiState.submitted = false;
        renderBody();
      });
    }

    const printReportBtn = document.getElementById("diag-btn-print-report");
    if (printReportBtn) {
      printReportBtn.addEventListener("click", printDiagnosticReport);
    }
  }

  function recordDiagnosticSession(mod, items) {
    const st = loadState();
    let counts = { PK: 0, MK: 0, MKT: 0, KP: 0 };
    const details = items.map((item) => {
      const ans = uiState.answers[item.id] || {};
      const res = classifyTwoTier(ans.t1 === item.tier1Correct, ans.t2 === item.tier2Correct);
      counts[res.code]++;
      return {
        konsep: item.konsep,
        t1: ans.t1,
        t2: ans.t2,
        status: res.code,
        label: res.label
      };
    });

    st.history.unshift({
      timestamp: new Date().toLocaleString("id-ID"),
      studentName: st.studentName || "Peserta Anonim",
      studentClass: st.studentClass || "-",
      modul: mod.judul,
      kategori: mod.kategori,
      phase: uiState.phase,
      total: items.length,
      counts,
      details
    });
    if (st.history.length > 100) st.history = st.history.slice(0, 100);
    saveState(st);
  }

  // 7. Tab Rekap & Analisis Pergeseran Konsepsi (Pre vs Post)
  function renderHistoryTab(container) {
    const st = loadState();
    const rows = st.history;

    if (rows.length === 0) {
      container.innerHTML = `
        <div class="bg-white border border-stone-300 rounded-2xl p-8 text-center space-y-2">
          <div class="text-3xl">📊</div>
          <h3 class="font-bold text-sm text-stone-900">Belum Ada Rekaman Diagnostik</h3>
          <p class="text-xs text-stone-600">Kerjakan tes diagnostik Pre-Test atau Post-Test pada tab pertama untuk merekam profil konsepsi.</p>
        </div>
      `;
      return;
    }

    const tableRows = rows
      .map(
        (r) => `
      <tr class="border-b border-stone-200 hover:bg-stone-50">
        <td class="px-3 py-2 text-[11px] text-stone-600">${escapeHtml(r.timestamp)}</td>
        <td class="px-3 py-2 text-xs font-bold text-stone-900">${escapeHtml(r.studentName)} <span class="font-normal text-stone-500">(${escapeHtml(r.studentClass)})</span></td>
        <td class="px-3 py-2 text-xs font-semibold text-stone-800">${escapeHtml(r.modul)}</td>
        <td class="px-3 py-2 text-[11px]">
          <span class="px-2 py-0.5 rounded-full font-bold ${r.phase === "pre" ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-900"}">
            ${r.phase === "pre" ? "Pre-Test" : "Post-Test"}
          </span>
        </td>
        <td class="px-3 py-2 text-xs font-bold text-emerald-800 text-center">${r.counts.PK}</td>
        <td class="px-3 py-2 text-xs font-bold text-amber-800 text-center">${r.counts.MKT}</td>
        <td class="px-3 py-2 text-xs font-bold text-sky-800 text-center">${r.counts.KP}</td>
        <td class="px-3 py-2 text-xs font-bold text-rose-800 text-center">${r.counts.MK}</td>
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
          <div class="flex gap-2">
            <button type="button" id="diag-btn-csv" class="bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition">📥 Unduh Rekap .CSV</button>
            <button type="button" id="diag-btn-clear" class="bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-bold px-3 py-1.5 rounded-xl transition">🗑️ Hapus Riwayat</button>
          </div>
        </div>

        <div class="overflow-x-auto border border-stone-300 rounded-xl">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-stone-800 text-white text-[11px]">
                <th class="px-3 py-2">Waktu</th>
                <th class="px-3 py-2">Peserta</th>
                <th class="px-3 py-2">Topik Simulasi</th>
                <th class="px-3 py-2">Tahap</th>
                <th class="px-3 py-2 text-center">PK</th>
                <th class="px-3 py-2 text-center">MKT</th>
                <th class="px-3 py-2 text-center">KP</th>
                <th class="px-3 py-2 text-center">MK</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </div>
    `;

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
          <p class="text-xs text-stone-600">Butir soal tersimpan otomatis di browser ini dan langsung muncul pada tes topik terpilih.</p>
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
      uiState.answers = {};
      uiState.submitted = false;
      updateTabButtons();
      renderBody();
    });
  }

  function exportHistoryCsv() {
    const st = loadState();
    const header = ["Waktu", "Nama", "Kelas_NIM", "Topik", "Kategori", "Tahap", "Paham_Konsep", "Miskonsepsi_Tersembunyi", "Kurang_Paham", "Miskonsepsi"];
    const lines = [header.join(",")];
    st.history.forEach((r) => {
      const row = [
        `"${r.timestamp}"`,
        `"${r.studentName.replace(/"/g, '""')}"`,
        `"${r.studentClass.replace(/"/g, '""')}"`,
        `"${r.modul.replace(/"/g, '""')}"`,
        `"${r.kategori}"`,
        r.phase === "pre" ? "Pre-Test" : "Post-Test",
        r.counts.PK,
        r.counts.MKT,
        r.counts.KP,
        r.counts.MK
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

  function printDiagnosticReport() {
    const st = loadState();
    const latest = st.history[0];
    if (!latest) return;
    const printRoot = document.getElementById("diagnostik-print-root");
    printRoot.innerHTML = `
      <h2 style="margin:0 0 4px 0;font-size:18px;">LAPORAN DIAGNOSTIK KONSEPSI (TWO-TIER CONCEPT CHECK)</h2>
      <p style="margin:0 0 12px 0;font-size:12px;color:#57534e;">PortaSimuSa • Waktu: ${escapeHtml(latest.timestamp)}</p>
      <p style="font-size:13px;"><strong>Nama:</strong> ${escapeHtml(latest.studentName)} &nbsp;|&nbsp; <strong>Kelas/NIM:</strong> ${escapeHtml(latest.studentClass)} &nbsp;|&nbsp; <strong>Topik:</strong> ${escapeHtml(latest.modul)} (${latest.phase === "pre" ? "Pre-Test" : "Post-Test"})</p>
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:10px;">
        <thead>
          <tr style="background:#292524;color:#fff;">
            <th style="border:1px solid #a8a29e;padding:6px;text-align:left;">Konsep</th>
            <th style="border:1px solid #a8a29e;padding:6px;text-align:center;">Jawaban (T1 / T2)</th>
            <th style="border:1px solid #a8a29e;padding:6px;text-align:left;">Kategori Profil Konsepsi</th>
          </tr>
        </thead>
        <tbody>
          ${latest.details
            .map(
              (d) => `
            <tr>
              <td style="border:1px solid #a8a29e;padding:6px;">${escapeHtml(d.konsep)}</td>
              <td style="border:1px solid #a8a29e;padding:6px;text-align:center;">${escapeHtml(d.t1)} / ${escapeHtml(d.t2)}</td>
              <td style="border:1px solid #a8a29e;padding:6px;">${escapeHtml(d.label)}</td>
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
    uiState.answers = {};
    uiState.submitted = false;
    updateTabButtons();
    document.getElementById("diagnostik-modal").classList.remove("hidden");
    renderBody();
  }

  function closeDiagnostikModal() {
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
