// ... existing code ...
      return SPECIFIC_PROFILES[mod.judul][jenjang];
    }
    const isFisika = mod.kategori === "Fisika";
    if (jenjang === "smp") {
      return {
        tujuan: [
          `Mengamati pengaruh perubahan parameter utama pada fenomena ${mod.judul} melalui simulasi interaktif.`,
          `Mencatat dan membandingkan data perubahan yang muncul pada sistem ${mod.judul} dari pengaturan rendah hingga tinggi.`,
          `Menyimpulkan hubungan antara faktor yang diubah dengan hasil pengamatan pada ${mod.judul} serta penerapannya.`
        ],
        langkah: [
          `Pindai QR Code di pojok kanan atas untuk membuka simulasi ${mod.judul}.`,
          "Kenali parameter utama (slider/tombol) yang dapat diatur pada layar simulasi.",
          "Ubah parameter utama dari kondisi rendah, sedang, hingga tinggi (selaras dengan Tujuan 1 & 2) lalu catat hasilnya pada tabel.",
          "Bandingkan data tabel yang diperoleh dengan prediksi awalmu pada Bagian A."
        ],
        tabelHeader: ["Percobaan", "Pengaturan Parameter (Rendah / Sedang / Tinggi)", "Hasil Pengamatan pada Simulasi", "Perbandingan dengan Prediksi"],
        tabelRows: [
          ["1", "Kondisi Rendah", "", ""],
          ["2", "Kondisi Sedang", "", ""],
          ["3", "Kondisi Tinggi", "", ""]
        ],
        analisis: [
          `[Selaras Tujuan 1 & 2] Berdasarkan tabel pengamatan pada ${mod.judul}, bagaimana perubahan yang terjadi saat parameter diatur dari rendah ke tinggi?`,
          `[Selaras Tujuan 3] Jelaskan mengapa perubahan tersebut dapat terjadi dan berikan satu contoh penerapannya dalam kehidupan sehari-hari!`
        ],
        miskonsepsi: `Perubahan pada satu bagian sistem ${mod.judul} tidak memengaruhi bagian lainnya secara langsung.`,
        lintasIlmu: `Keterkaitan Lintas Ilmu (${mod.bridgeJudul}): Jelaskan secara sederhana hubungan antara ${mod.judul} dengan ${mod.bridgeJudul}!`
      };
    }
    if (jenjang === "sma") {
      return {
        tujuan: [
          `Mengidentifikasi variabel bebas, variabel kontrol, dan variabel terikat dalam sistem simulasi ${mod.judul}.`,
          `Mengumpulkan dan menganalisis data hubungan kuantitatif maupun visual antarvariabel pada fenomena ${mod.judul}.`,
          `Menjelaskan mekanisme ilmiah ${mod.judul} serta keterpaduannya dengan konsep lintas bidang pada ${mod.bridgeJudul}.`
        ],
        langkah: [
          `Buka simulasi ${mod.judul} melalui QR Code atau tautan yang tertera.`,
          "Tetapkan variabel manipulasi (bebas), variabel kontrol (tetap), dan variabel respons (terikat) sesuai Tujuan 1.",
          "Lakukan minimal tiga variasi nilai variabel manipulasi secara sistematis (Tujuan 2) dan catat hasilnya pada tabel.",
          "Amati grafik atau indikator perubahan sistem yang muncul selama simulasi berlangsung."
        ],
        tabelHeader: ["Uji ke-", "Variabel Manipulasi (Input)", "Variabel Kontrol", "Variabel Respons (Hasil Simulasi)", "Pola Hubungan"],
        tabelRows: [
          ["1", "", "Tetap", "", ""],
          ["2", "", "Tetap", "", ""],
          ["3", "", "Tetap", "", ""]
        ],
        analisis: [
          `[Selaras Tujuan 1 & 2] Berdasarkan data tabel percobaan ${mod.judul}, bagaimana pola hubungan (berbanding lurus, berbanding terbalik, atau non-linear) antara variabel manipulasi dan variabel respons?`,
          `[Selaras Tujuan 3] Jelaskan mekanisme ${isFisika ? "fisis" : "biologis"} yang mendasari perubahan hasil pengamatan pada simulasi ${mod.judul}!`
        ],
        miskonsepsi: `Hasil pada fenomena ${mod.judul} hanya bergantung pada satu faktor tunggal tanpa dipengaruhi kondisi batas sistem.`,
        lintasIlmu: `Jembatan Lintas Ilmu (${mod.bridgeJudul}): Analisis kesamaan prinsip kerja antara ${mod.judul} dan ${mod.bridgeJudul}!`
      };
    }
    // Perguruan Tinggi
    return {
      tujuan: [
        `Mengevaluasi kesesuaian perilaku model simulasi ${mod.judul} terhadap persamaan dan prinsip teoretis.`,
        `Menganalisis sensitivitas respons sistem ${mod.judul} pada variasi rezim parameter normal hingga kondisi batas ekstrem.`,
        `Merumuskan penjelasan mekanistik serta batasan idealisasi model pada materi ${mod.judul}.`
      ],
      langkah: [
        `Akses simulasi ${mod.judul} melalui QR Code dan identifikasi parameter serta asumsi modelnya.`,
        "Susun prediksi teoretis terlebih dahulu sebelum menjalankan uji variasi parameter (selaras Tujuan 1).",
        "Uji kombinasi parameter dari rezim rendah, menengah, hingga kondisi ekstrem/batas (selaras Tujuan 2) dan catat keluaran simulasi.",
        "Bandingkan keluaran simulasi dengan prediksi analitis untuk mengevaluasi deviasi atau titik kritis sistem."
      ],
      tabelHeader: ["Skenario Parameter", "Prediksi Teoretis", "Keluaran Simulasi", "Deviasi / Kondisi Batas", "Interpretasi Konseptual"],
      tabelRows: [
        ["Rezim Parameter Rendah", "", "", "", ""],
        ["Rezim Parameter Menengah", "", "", "", ""],
        ["Rezim Ekstrem / Batas", "", "", "", ""]
      ],
      analisis: [
        `[Selaras Tujuan 1 & 2] Evaluasi sejauh mana keluaran simulasi ${mod.judul} pada berbagai rezim parameter konsisten dengan hukum fundamental ${isFisika ? "fisika" : "biologi"} yang mendasarinya!`,
        `[Selaras Tujuan 3] Jelaskan penyebab munculnya perubahan perilaku pada kondisi batas serta keterbatasan idealisasi model simulasi ini dibandingkan sistem nyata!`
      ],
      miskonsepsi: `Model visualisasi sederhana pada ${mod.judul} berlaku tanpa batas asumsi pada semua skala sistem.`,
      lintasIlmu: `Sintesis Lintas Disiplin (${mod.bridgeJudul}): Rumuskan keterkaitan konseptual dan matematis/mekanistik antara ${mod.judul} dan ${mod.bridgeJudul}!`
    };
  }

  // 3. Konfigurasi Pendekatan Pedagogis
// ... existing code ...
    instansi: "",
    mapel: "",
    pengampu: "",
    customNote: "",
    customTujuan: [],
    customAnalisis: [],
    extraBlocks: {
      inkuiriVars: true,
      tokohKonteks: true,
      grafikModel: false,
      refleksiMetakognitif: true
    }
  };
// ... existing code ...
            <!-- Identitas & Catatan Khusus Pendidik -->
            <div class="border-t border-stone-200 pt-3 space-y-2">
              <div class="text-xs font-bold text-stone-800">5. Identitas &amp; Instruksi Tambahan (Opsional)</div>
              <input id="lkpd-in-instansi" type="text" placeholder="Nama Sekolah / Perguruan Tinggi" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <input id="lkpd-in-mapel" type="text" placeholder="Mata Pelajaran / Mata Kuliah" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <input id="lkpd-in-pengampu" type="text" placeholder="Nama Guru / Dosen Pengampu" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs" />
              <textarea id="lkpd-in-note" rows="2" placeholder="Instruksi khusus guru/dosen (opsional, misal: waktu pengerjaan 45 menit)..." class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"></textarea>
            </div>

            <!-- Kustomisasi Tambahan Pengajar (Tujuan & Pertanyaan Analisis) -->
            <div class="border-t border-stone-200 pt-3 space-y-2.5">
              <div class="text-xs font-bold text-indigo-950">6. Tambahan Pengajar (Tujuan &amp; Analisis)</div>
              <div>
                <label class="block text-[11px] font-semibold text-stone-700 mb-1">Tambah Tujuan Eksplorasi Pembelajaran (1 baris = 1 poin):</label>
                <textarea id="lkpd-in-custom-tujuan" rows="2" placeholder="Contoh: Menghitung laju perubahan energi pada dua kondisi berbeda..." class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"></textarea>
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-stone-700 mb-1">Tambah Pertanyaan Analisis Bagian C (1 baris = 1 soal):</label>
                <textarea id="lkpd-in-custom-analisis" rows="2" placeholder="Contoh: Bandingkan hasil percobaan ke-1 dan ke-3 berdasarkan tujuan tambahan!" class="w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs"></textarea>
              </div>
            </div>
          </div>

          <!-- Panel Pratinjau Kertas A4 Kanan -->
// ... existing code ...
    const syncAndRender = () => {
      state.selectedIndex = parseInt(document.getElementById("lkpd-select-modul").value, 10) || 0;
      state.jenjang = document.getElementById("lkpd-select-jenjang").value;
      state.pedagogi = document.getElementById("lkpd-select-pedagogi").value;
      state.instansi = document.getElementById("lkpd-in-instansi").value.trim();
      state.mapel = document.getElementById("lkpd-in-mapel").value.trim();
      state.pengampu = document.getElementById("lkpd-in-pengampu").value.trim();
      state.customNote = document.getElementById("lkpd-in-note").value.trim();
      state.customTujuan = document
        .getElementById("lkpd-in-custom-tujuan")
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      state.customAnalisis = document
        .getElementById("lkpd-in-custom-analisis")
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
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

    [
      "lkpd-in-instansi",
      "lkpd-in-mapel",
      "lkpd-in-pengampu",
      "lkpd-in-note",
      "lkpd-in-custom-tujuan",
      "lkpd-in-custom-analisis"
    ].forEach((id) =>
      document.getElementById(id).addEventListener("input", syncAndRender)
    );
// ... existing code ...
    const simUrl = (mod.links && mod.links[0] && mod.links[0].url) || "https://eikos-u.github.io/";
    const baseProfile = getModuleProfile(mod, state.jenjang);
    const customTujuanList = state.customTujuan || [];
    const customAnalisisList = state.customAnalisis || [];

    // Menjaga koherensi: jika pengajar menambah tujuan baru tanpa menulis pertanyaan analisis khusus,
    // sistem otomatis menyisipkan pertanyaan analisis yang menautkan tujuan tambahan dengan data Bagian B.
    const autoCoherentQuestions =
      customTujuanList.length > 0 && customAnalisisList.length === 0
        ? customTujuanList.map(
            (t, idx) =>
              `[Tindak Lanjut Tujuan Tambahan ${baseProfile.tujuan.length + idx + 1}] Berdasarkan data pengamatan pada Bagian B, analisis ketercapaian tujuan: “${t}”!`
          )
        : [];

    const profile = {
      ...baseProfile,
      tujuan: [...baseProfile.tujuan, ...customTujuanList],
      langkah:
        customTujuanList.length > 0
          ? [
              ...baseProfile.langkah,
              `Lakukan pengamatan dan pencatatan data pendukung yang relevan untuk menjawab tujuan tambahan dari pengampu (${customTujuanList.join("; ")}).`
            ]
          : baseProfile.langkah,
      analisis: [...baseProfile.analisis, ...customAnalisisList, ...autoCoherentQuestions]
    };

    const ped = PEDAGOGY_CONFIG[state.pedagogi];
// ... existing code ...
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

      <!-- 7. Bagian E: Simpulan -->
      <div class="mt-3.5">
        <div class="text-xs font-extrabold uppercase tracking-wide text-teal-950 bg-teal-50 border-l-4 border-teal-700 px-2.5 py-1">
          BAGIAN E — SIMPULAN PEMBELAJARAN
        </div>
        <p class="text-[11px] text-stone-700 mt-1">
          Rumuskan simpulan akhir yang menjawab seluruh <strong>Tujuan Eksplorasi Pembelajaran</strong> berdasarkan bukti data pengamatan (Bagian B) dan hasil analisis (Bagian C):
        </p>
        <div class="lkpd-answer-box mt-1.5 min-h-[84px]"></div>
      </div>

      ${refleksiBlockHtml}

      <!-- Footer -->
// ... existing code ...
      children.push(heading("BAGIAN D — UJI ANTI-MISKONSEPSI & JEMBATAN LINTAS ILMU", "FFE4E6"));
      children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: `1. Pernyataan Uji Konsep: “${profile.miskonsepsi}” (Benar/Salah & Alasan):`, bold: true, size: 20, font: "Segoe UI" })] }));
      children.push(answerBox());
      children.push(new Paragraph({ spacing: { before: 70, after: 40 }, children: [new TextRun({ text: `2. ${profile.lintasIlmu}`, bold: true, size: 20, font: "Segoe UI" })] }));
      children.push(answerBox());

      children.push(heading("BAGIAN E — SIMPULAN PEMBELAJARAN", "CCFBF1"));
      children.push(
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: "Rumuskan simpulan akhir yang menjawab seluruh Tujuan Eksplorasi Pembelajaran berdasarkan bukti data pengamatan (Bagian B) dan analisis (Bagian C):",
              italics: true,
              size: 19,
              font: "Segoe UI"
            })
          ]
        })
      );
      children.push(answerBox());

      if (state.extraBlocks.refleksiMetakognitif) {
        children.push(heading("REFLEKSI PEMAHAMAN AKHIR", "ECFDF5"));
        children.push(answerBox());
      }
// ... existing code ...
