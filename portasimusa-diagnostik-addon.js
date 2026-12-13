/**
 * PortaSimuSa — Add-on Diagnostik Miskonsepsi Cepat / Two-Tier Concept Check
 * Cakupan: 38 Modul Lengkap (20 Fisika + 18 Biologi) | 228 Butir Two-Tier
 * Jenjang: SMP & SMA/Perguruan Tinggi (SMA/PT)
 * Durasi: 2,5 Menit (150 Detik) untuk 3 Butir Soal (Paket 1, 2, dan 3)
 * Fitur: Soal muncul hanya setelah timer berjalan, analisis pola respons two-tier,
 *        riwayat localStorage, dan unduhan langsung laporan PDF (online & offline).
 */
(function () {
  "use strict";

  if (window.__PORTASIMUSA_DIAGNOSTIK_LOADED__) return;
  window.__PORTASIMUSA_DIAGNOSTIK_LOADED__ = true;

  var DURATION_SECONDS = 150; // 2,5 menit = 150 detik
  var STORAGE_STUDENT_KEY = "portasimusa_diag_student_v1";
  var STORAGE_HISTORY_KEY = "portasimusa_diag_history_v1";
  var JSPDF_CDN = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";

  var BANK_SOAL = [{"id":"fis-01","no":1,"bidang":"Fisika","judul":"Kinematika Gerak","keywords":["kinematika","gerak","parabola","glbb","glb"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Sebuah pelari menempuh 100 m ke timur lalu 40 m ke barat. Besar perpindahannya adalah ....","t1":["A. 60 m ke barat","B. 100 m ke timur","C. 60 m ke timur","D. 140 m"],"t2":["A. Perpindahan memperhitungkan perubahan posisi beserta arahnya; jarak menjumlahkan seluruh lintasan.","B. Jarak dan perpindahan selalu sama.","C. Arah gerak terakhir selalu menentukan perpindahan total.","D. Perpindahan merupakan jumlah kelajuan setiap saat."],"kunci_t1":2,"kunci_t2":0,"fokus":"Menyamakan jarak dengan perpindahan."},{"paket":2,"aspek":"Prediksi","soal":"Pada grafik kecepatan-waktu, garis mendatar berada pada v = 5 m/s selama 4 s. Gerak benda adalah ....","t1":["A. Kecepatan bertambah 5 m/s setiap detik","B. Kecepatan tetap dan percepatan nol","C. Benda diam karena grafik mendatar","D. Percepatan tetap 5 m/s²"],"t2":["A. Tinggi grafik v-t selalu menyatakan percepatan.","B. Garis mendatar pada grafik apa pun berarti benda diam.","C. Luas grafik v-t menyatakan percepatan.","D. Kemiringan grafik v-t menyatakan percepatan; garis mendatar memiliki gradien nol."],"kunci_t1":1,"kunci_t2":3,"fokus":"Salah membaca grafik gerak."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dua benda dijatuhkan dari ketinggian sama pada saat bersamaan, satu benda lebih berat. Hambatan udara diabaikan. Keduanya ....","t1":["A. Mencapai tanah bersamaan","B. Benda berat lebih dahulu","C. Benda ringan lebih dahulu","D. Tidak jatuh karena tidak ada gaya dorong"],"t2":["A. Massa yang kecil selalu jatuh lebih lambat.","B. Benda perlu gaya ke bawah yang terus-menerus agar jatuh.","C. Percepatan gravitasi sama untuk semua benda di lokasi yang sama jika hambatan udara diabaikan.","D. Gaya berat lebih besar selalu membuat percepatan lebih besar."],"kunci_t1":0,"kunci_t2":2,"fokus":"Menganggap massa menentukan percepatan jatuh bebas."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Posisi partikel dinyatakan x(t) = 3t² − 2t (SI). Kecepatan sesaat pada t = 2 s adalah ....","t1":["A. 14 m/s","B. 10 m/s","C. 8 m/s","D. 6 m/s"],"t2":["A. Kecepatan sama dengan posisi dibagi waktu untuk semua gerak.","B. Koefisien t² langsung menjadi kecepatan.","C. Kecepatan sesaat sama dengan percepatan.","D. Kecepatan sesaat adalah turunan posisi terhadap waktu, v = dx/dt = 6t − 2."],"kunci_t1":1,"kunci_t2":3,"fokus":"Mencampur posisi, kecepatan, dan percepatan."},{"paket":2,"aspek":"Prediksi","soal":"Sebuah benda bergerak dengan v(t) = 4 − 2t. Pada t = 3 s, kecepatannya ....","t1":["A. −2 m/s","B. 2 m/s","C. −6 m/s","D. 10 m/s"],"t2":["A. Percepatan −2 berarti kecepatan selalu −2.","B. Waktu harus dikuadratkan karena gerak dipercepat.","C. Substitusi waktu pada fungsi kecepatan memberi 4 − 2(3) = −2 m/s; tanda negatif menyatakan arah.","D. Kelajuan dan kecepatan selalu bernilai positif."],"kunci_t1":0,"kunci_t2":2,"fokus":"Mengabaikan tanda arah pada besaran vektor."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada gerak parabola tanpa hambatan udara, komponen kecepatan horizontal selama penerbangan ....","t1":["A. Terus bertambah karena gravitasi","B. Terus berkurang hingga nol di puncak","C. Berubah arah setiap saat","D. Tetap"],"t2":["A. Gerak parabola memiliki percepatan searah lintasan.","B. Tidak ada percepatan horizontal jika gaya horizontal diabaikan; gravitasi hanya mengubah komponen vertikal.","C. Gravitasi bekerja sama besar pada arah horizontal dan vertikal.","D. Di titik tertinggi semua komponen kecepatan nol."],"kunci_t1":3,"kunci_t2":1,"fokus":"Menganggap gravitasi mengubah semua komponen kecepatan."}]},{"id":"fis-02","no":2,"bidang":"Fisika","judul":"Hukum Newton dan Gerak Melingkar","keywords":["newton","dinamika","gerak melingkar","sentripetal","gaya"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Buku diam di atas meja. Pernyataan yang benar tentang gaya pada buku adalah ....","t1":["A. Gaya normal merupakan pasangan aksi-reaksi dari berat buku","B. Gaya normal meja menyeimbangkan berat buku","C. Tidak ada gaya yang bekerja pada buku","D. Berat buku lebih besar daripada gaya normal"],"t2":["A. Benda diam berarti tidak mengalami gaya.","B. Benda selalu bergerak ke arah gaya yang paling besar walau diam.","C. Pasangan aksi-reaksi bekerja pada benda yang sama.","D. Resultan gaya nol untuk benda diam; berat dan normal bekerja pada benda yang sama dengan arah berlawanan."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi gaya pada benda diam dan pasangan aksi-reaksi."},{"paket":2,"aspek":"Prediksi","soal":"Penumpang terdorong ke depan ketika bus direm mendadak. Fenomena ini berkaitan dengan ....","t1":["A. Inersia, kecenderungan mempertahankan keadaan gerak","B. Gaya bus menarik penumpang ke depan","C. Massa penumpang tiba-tiba bertambah","D. Gravitasi berubah arah"],"t2":["A. Perubahan kecepatan mengubah massa benda.","B. Gravitasi mendatar saat bus direm.","C. Tubuh cenderung mempertahankan kecepatan semula ketika bus mengalami perlambatan.","D. Gaya selalu diperlukan untuk mempertahankan gerak."],"kunci_t1":0,"kunci_t2":2,"fokus":"Belum memahami Hukum I Newton."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Batu diputar dengan tali pada lintasan melingkar mendatar. Jika tali putus, batu bergerak ....","t1":["A. Langsung menuju pusat lingkaran","B. Tetap bergerak melingkar tanpa tali","C. Berhenti seketika","D. Menuruti arah garis singgung lintasan saat tali putus"],"t2":["A. Benda bergerak hanya jika gaya searah lintasan.","B. Kecepatan sesaat berarah tangensial; gaya sentripetal yang mempertahankan lintasan melingkar hilang.","C. Gaya sentripetal merupakan dorongan ke luar.","D. Gerak melingkar dapat berlangsung tanpa resultan gaya radial."],"kunci_t1":3,"kunci_t2":1,"fokus":"Menganggap gaya sentripetal sebagai gaya ke luar."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Mobil melaju melingkar dengan kelajuan 12 m/s pada radius 36 m. Percepatan sentripetalnya ....","t1":["A. 4 m/s²","B. 3 m/s²","C. 0,33 m/s²","D. 48 m/s²"],"t2":["A. Kelajuan tetap berarti percepatan nol.","B. Percepatan radial sama dengan v × r.","C. Percepatan radial a = v²/r = 144/36 = 4 m/s².","D. Rumus percepatan radial v/r."],"kunci_t1":0,"kunci_t2":2,"fokus":"Kesalahan penggunaan hubungan gerak melingkar."},{"paket":2,"aspek":"Prediksi","soal":"Sebuah benda bergerak melingkar beraturan. Pernyataan yang tepat adalah ....","t1":["A. Kecepatan tetap karena kelajuan tetap","B. Percepatan tangensial selalu maksimum","C. Resultan gaya nol","D. Kelajuan tetap, tetapi kecepatan berubah arah"],"t2":["A. Gaya sentripetal tidak diperlukan pada kelajuan tetap.","B. Vektor kecepatan berubah arah sehingga ada percepatan sentripetal meskipun besar kelajuan konstan.","C. Kecepatan merupakan besaran skalar.","D. Percepatan hanya ada jika kelajuan berubah."],"kunci_t1":3,"kunci_t2":1,"fokus":"Menyamakan kelajuan dan kecepatan."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada tikungan datar, gaya gesek statis ban-jalan menyediakan gaya sentripetal. Jika jalan licin, mobil cenderung ....","t1":["A. Bergerak radial ke pusat","B. Berhenti tepat di tikungan","C. Melanjutkan gerak menurut arah tangensial dan dapat tergelincir","D. Tetap berbelok karena berat menjadi gaya sentripetal"],"t2":["A. Gaya gesek menyediakan resultan radial; saat tidak cukup, arah gerak tidak dapat mengikuti lingkaran.","B. Berat selalu mengarah ke pusat tikungan.","C. Gaya sentripetal adalah gaya tambahan terpisah.","D. Gaya normal berubah menjadi gaya dorong ke depan."],"kunci_t1":2,"kunci_t2":0,"fokus":"Salah mengidentifikasi sumber gaya sentripetal."}]},{"id":"fis-03","no":3,"bidang":"Fisika","judul":"Energi Mekanik dan Energi Terbarukan","keywords":["energi","mekanik","terbarukan","kinetik","potensial"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Buah jatuh dari pohon. Ketika buah turun, energi potensial gravitasinya ....","t1":["A. Berkurang dan berubah menjadi energi kinetik","B. Bertambah karena kecepatannya bertambah","C. Tetap karena massa tidak berubah","D. Hilang seluruhnya"],"t2":["A. Energi kinetik tidak berkaitan dengan gerak.","B. Energi dapat musnah saat benda jatuh.","C. Dalam jatuh bebas ideal, energi mekanik terkonservasi; penurunan energi potensial diikuti kenaikan energi kinetik.","D. Energi potensial bergantung pada kecepatan."],"kunci_t1":0,"kunci_t2":2,"fokus":"Tidak memahami transformasi energi mekanik."},{"paket":2,"aspek":"Prediksi","soal":"Panel surya mengubah energi cahaya matahari terutama menjadi energi ....","t1":["A. Kimia bahan bakar","B. Bunyi","C. Nuklir","D. Listrik"],"t2":["A. Panel surya melakukan fisi inti.","B. Sel fotovoltaik mengubah energi foton menjadi energi listrik melalui proses pada semikonduktor.","C. Panel surya membakar cahaya menjadi panas untuk memutar turbin.","D. Cahaya berubah langsung menjadi bunyi."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi konversi energi terbarukan."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dua bola identik berada pada ketinggian sama; satu diam dan satu bergerak. Bola yang bergerak memiliki ....","t1":["A. Energi mekanik selalu nol","B. Energi potensial elastik lebih besar","C. Energi kinetik lebih besar","D. Energi potensial gravitasi lebih besar"],"t2":["A. Pada ketinggian sama energi potensial gravitasi sama; bola yang bergerak memiliki energi kinetik tambahan.","B. Kecepatan menentukan energi potensial gravitasi.","C. Benda diam tidak memiliki energi potensial.","D. Energi mekanik hanya dimiliki benda bergerak."],"kunci_t1":2,"kunci_t2":0,"fokus":"Mencampur energi potensial dan kinetik."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Benda 2 kg jatuh dari keadaan diam setinggi 5 m. Dengan g = 10 m/s² dan tanpa hambatan, kelajuan sesaat sebelum menyentuh tanah ....","t1":["A. 5 m/s","B. 20 m/s","C. 50 m/s","D. 10 m/s"],"t2":["A. Massa harus dikalikan dalam hasil akhir kelajuan.","B. mgh = ½mv² sehingga v = √(2gh) = 10 m/s.","C. Energi potensial seluruhnya menjadi momentum.","D. Kelajuan sama dengan gh."],"kunci_t1":3,"kunci_t2":1,"fokus":"Tidak menghubungkan kekekalan energi dengan kinematika."},{"paket":2,"aspek":"Prediksi","soal":"Turbin angin menghasilkan daya listrik. Rantai konversi energi yang paling tepat adalah ....","t1":["A. Energi potensial air → energi nuklir → listrik","B. Energi bunyi angin → energi listrik secara langsung","C. Energi kinetik angin → energi mekanik rotor → energi listrik generator","D. Energi listrik → energi kimia angin → energi panas"],"t2":["A. Angin melakukan kerja pada bilah, memutar rotor, kemudian generator mengubah energi mekanik menjadi listrik.","B. Generator mengubah listrik menjadi putaran sebagai proses pembangkitan utama.","C. Angin menyimpan energi nuklir.","D. Bunyi merupakan sumber utama putaran turbin."],"kunci_t1":2,"kunci_t2":0,"fokus":"Keliru memetakan rantai konversi energi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada sistem nyata, energi mekanik berkurang karena gesekan. Pernyataan yang benar adalah ....","t1":["A. Energi kinetik berubah seluruhnya menjadi massa diam","B. Energi mekanik berubah menjadi energi internal, sedangkan energi total tetap","C. Energi total sistem musnah","D. Gesekan menciptakan energi dari ketiadaan"],"t2":["A. Energi mekanik sama dengan energi total dalam semua sistem.","B. Gesekan melanggar hukum kekekalan energi.","C. Energi internal bukan bentuk energi.","D. Gaya nonkonservatif memindahkan energi mekanik ke bentuk lain; hukum kekekalan energi total tetap berlaku."],"kunci_t1":1,"kunci_t2":3,"fokus":"Menyamakan kekekalan energi mekanik dengan total."}]},{"id":"fis-04","no":4,"bidang":"Fisika","judul":"Momentum Linear","keywords":["momentum","impuls","tumbukan"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Dua troli bertumbukan dan saling menempel. Besaran yang tetap untuk sistem terisolasi adalah ....","t1":["A. Energi kinetik total","B. Kecepatan masing-masing troli","C. Energi potensial gravitasi","D. Momentum total"],"t2":["A. Kecepatan total sistem harus tetap.","B. Momentum total kekal jika impuls eksternal dapat diabaikan; energi kinetik dapat berubah menjadi bentuk lain.","C. Semua tumbukan mempertahankan energi kinetik.","D. Momentum benda masing-masing tetap."],"kunci_t1":3,"kunci_t2":1,"fokus":"Menggeneralisasi kekekalan energi kinetik."},{"paket":2,"aspek":"Prediksi","soal":"Benda yang sama bergerak dua kali lebih cepat. Momentumnya menjadi ....","t1":["A. Empat kali","B. Tetap","C. Dua kali","D. Setengah"],"t2":["A. Momentum p = mv berbanding lurus dengan kecepatan untuk massa tetap.","B. Momentum sebanding dengan kuadrat kecepatan.","C. Momentum hanya bergantung massa.","D. Kecepatan tidak memengaruhi momentum."],"kunci_t1":2,"kunci_t2":0,"fokus":"Keliru memahami p = mv."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Airbag memperpanjang waktu tumbukan tubuh ketika kecelakaan. Dampak utamanya adalah ....","t1":["A. Menghilangkan massa tubuh","B. Mengurangi gaya rata-rata untuk perubahan momentum yang sama","C. Meningkatkan perubahan momentum tubuh","D. Membuat impuls menjadi nol"],"t2":["A. Impuls tidak berkaitan dengan waktu kontak.","B. Airbag membuat momentum awal nol.","C. Gaya tumbukan hanya bergantung massa.","D. Impuls Δp = F rata-rata Δt; untuk perubahan momentum sama, waktu lebih lama berarti gaya rata-rata lebih kecil."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi impuls dan waktu tumbukan."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Bola 0,2 kg berubah kecepatan dari +10 m/s menjadi −5 m/s. Besar impulsnya ....","t1":["A. 2 N·s","B. 15 N·s","C. 3 N·s","D. 1 N·s"],"t2":["A. Impuls adalah perubahan momentum m(vf − vi) = 0,2(−5 − 10) = −3 N·s; besarnya 3 N·s.","B. Impuls sama dengan momentum akhir saja.","C. Arah kecepatan tidak perlu diperhitungkan.","D. Impuls adalah massa dikali perubahan kelajuan tanpa tanda."],"kunci_t1":2,"kunci_t2":0,"fokus":"Mengabaikan arah pada perubahan momentum."},{"paket":2,"aspek":"Prediksi","soal":"Dalam tumbukan lenting sempurna satu dimensi, besaran yang kekal pada sistem terisolasi adalah ....","t1":["A. Kecepatan setiap benda","B. Momentum dan energi kinetik","C. Momentum saja","D. Energi kinetik saja"],"t2":["A. Setiap tumbukan mengubah energi kinetik.","B. Momentum tidak kekal pada tumbukan.","C. Kecepatan masing-masing harus konstan.","D. Tumbukan lenting sempurna memenuhi kekekalan momentum serta energi kinetik total."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak membedakan jenis tumbukan."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Roket bergerak maju ketika gas disemburkan ke belakang. Penjelasan yang tepat adalah ....","t1":["A. Momentum total sistem roket-gas tetap; gas memperoleh momentum ke belakang dan roket ke depan","B. Gas mendorong roket karena udara luar menekan","C. Roket membutuhkan medium udara untuk memperoleh gaya dorong","D. Massa roket bertambah akibat gas keluar"],"t2":["A. Gas keluar tidak membawa momentum.","B. Roket dipercepat oleh pertambahan massa.","C. Perubahan momentum gas dan roket saling mengimbangi pada sistem dengan pengaruh eksternal kecil.","D. Aksi-reaksi hanya berlaku jika ada udara."],"kunci_t1":0,"kunci_t2":2,"fokus":"Tidak memahami momentum sistem dan propulsi."}]},{"id":"fis-05","no":5,"bidang":"Fisika","judul":"Rotasi Benda Tegar","keywords":["rotasi","benda tegar","torsi","momen inersia","menggelinding"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pintu lebih mudah dibuka dengan mendorong bagian yang jauh dari engsel karena ....","t1":["A. Massa pintu berkurang di bagian ujung","B. Engsel menghasilkan energi tambahan","C. Lengan momen lebih besar menghasilkan momen gaya lebih besar","D. Gaya gravitasi lebih besar di ujung pintu"],"t2":["A. Momen gaya bergantung gaya dan lengan momen tegak lurus; jarak lebih besar meningkatkan torsi.","B. Torsi hanya bergantung massa pintu.","C. Gaya gravitasi berubah menurut jarak dari engsel.","D. Engsel merupakan sumber energi."],"kunci_t1":2,"kunci_t2":0,"fokus":"Mengabaikan lengan momen."},{"paket":2,"aspek":"Prediksi","soal":"Dua benda memiliki massa sama tetapi bentuk sebaran massanya berbeda terhadap sumbu putar. Besaran yang dapat berbeda adalah ....","t1":["A. Jumlah partikel total","B. Momen inersia","C. Massa total","D. Berat di lokasi sama"],"t2":["A. Momen inersia sama dengan massa untuk semua benda.","B. Bentuk tidak berpengaruh pada rotasi.","C. Berat menentukan langsung momen inersia.","D. Momen inersia bergantung distribusi massa relatif terhadap sumbu, bukan hanya massa total."],"kunci_t1":1,"kunci_t2":3,"fokus":"Menganggap massa total cukup menentukan rotasi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Roda yang berputar diperlambat oleh rem. Rem memberikan ....","t1":["A. Torsi yang berlawanan dengan arah putaran","B. Gaya ke arah sumbu yang selalu mempercepat roda","C. Torsi searah putaran","D. Tidak ada torsi karena roda masih bergerak"],"t2":["A. Torsi searah putaran mengurangi kecepatan sudut.","B. Benda bergerak tidak dapat mengalami torsi.","C. Torsi resultan berlawanan arah kecepatan sudut menghasilkan percepatan sudut negatif.","D. Gaya radial selalu memperlambat rotasi."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi arah torsi dan percepatan sudut."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Cakram homogen berjari-jari R dan massa M berputar pada sumbu pusat. Momen inersianya ....","t1":["A. 2MR²","B. ½MR²","C. MR²","D. ¼MR²"],"t2":["A. MR² adalah rumus setiap benda berotasi.","B. Momen inersia tidak bergantung geometri.","C. Rumus bola pejal digunakan untuk cakram.","D. Integrasi distribusi massa cakram terhadap sumbu pusat menghasilkan I = ½MR²."],"kunci_t1":1,"kunci_t2":3,"fokus":"Salah memilih model momen inersia."},{"paket":2,"aspek":"Prediksi","soal":"Untuk torsi konstan pada benda tegar dengan I tetap, percepatan sudut ....","t1":["A. Berbanding lurus dengan torsi","B. Berbanding terbalik dengan torsi","C. Tidak bergantung torsi","D. Selalu sama dengan kecepatan sudut"],"t2":["A. Percepatan sudut ditentukan oleh massa linear saja.","B. Kecepatan sudut dan percepatan sudut identik.","C. Hukum rotasi Στ = Iα menunjukkan α = Στ/I.","D. Torsi yang lebih besar menghasilkan percepatan lebih kecil."],"kunci_t1":0,"kunci_t2":2,"fokus":"Tidak memahami dinamika rotasi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Sebuah silinder menggelinding tanpa selip di bidang miring. Hubungan kinematik yang berlaku adalah ....","t1":["A. v_cm = ω/R","B. v_cm = ωR²","C. v_cm = 0 untuk semua saat","D. v_cm = ωR"],"t2":["A. Kecepatan pusat massa tidak berkaitan dengan rotasi.","B. Kondisi tanpa selip menghubungkan translasi pusat massa dan rotasi melalui v = ωR.","C. Tanpa selip berarti benda tidak berotasi.","D. Radius harus dibagi untuk memperoleh kecepatan linear."],"kunci_t1":3,"kunci_t2":1,"fokus":"Salah memahami kendala menggelinding."}]},{"id":"fis-06","no":6,"bidang":"Fisika","judul":"Momentum Sudut","keywords":["momentum sudut","kecepatan sudut","orbit"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Penari berputar lalu merapatkan kedua lengan. Jika torsi eksternal diabaikan, putarannya ....","t1":["A. Tidak berubah karena massa tetap","B. Semakin cepat","C. Semakin lambat","D. Berhenti"],"t2":["A. Energi kinetik harus tetap sehingga ω turun.","B. Merapatkan lengan menambah momen inersia.","C. Momentum sudut hilang saat bentuk berubah.","D. Momentum sudut L = Iω kekal; saat I turun, ω naik."],"kunci_t1":1,"kunci_t2":3,"fokus":"Menyamakan kekekalan momentum sudut dengan energi."},{"paket":2,"aspek":"Prediksi","soal":"Arah momentum sudut untuk partikel yang bergerak pada lingkaran ditentukan oleh ....","t1":["A. Aturan tangan kanan pada r × p","B. Arah gaya berat saja","C. Arah kelajuan linear","D. Arah jari-jari ke luar saja"],"t2":["A. Arahnya selalu sama dengan kecepatan linear.","B. Arahnya selalu menuju pusat lintasan.","C. Momentum sudut merupakan vektor hasil perkalian silang posisi dan momentum.","D. Momentum sudut merupakan skalar."],"kunci_t1":0,"kunci_t2":2,"fokus":"Tidak memahami sifat vektor momentum sudut."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Ketika tidak ada torsi eksternal resultan pada suatu sistem, perubahan momentum sudut total ....","t1":["A. Selalu positif","B. Selalu negatif","C. Sama dengan perubahan energi kinetik","D. Nol"],"t2":["A. Energi kinetik dan L merupakan besaran yang sama.","B. Hukum dinamika rotasi memberi dL/dt = τ eksternal; torsi nol membuat L konstan.","C. Momentum sudut berubah karena gaya internal selalu memberi torsi total.","D. Tanda L menentukan apakah nilainya harus meningkat."],"kunci_t1":3,"kunci_t2":1,"fokus":"Tidak memahami hukum kekekalan momentum sudut."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Satelit bergerak pada orbit elips di bawah gaya gravitasi pusat. Besaran yang kekal terhadap pusat gaya adalah ....","t1":["A. Momentum sudut","B. Kelajuan","C. Jarak satelit ke pusat","D. Percepatan radial"],"t2":["A. Jarak ke pusat tetap pada orbit elips.","B. Percepatan selalu konstan arahnya.","C. Gaya pusat memiliki torsi nol terhadap pusat, sehingga momentum sudut kekal.","D. Kelajuan tetap pada orbit elips."],"kunci_t1":0,"kunci_t2":2,"fokus":"Menganggap semua besaran gerak orbit konstan."},{"paket":2,"aspek":"Prediksi","soal":"Untuk benda tegar berputar pada sumbu tetap, momentum sudutnya ....","t1":["A. L = I/ω","B. L = τt²","C. L = ½Iω²","D. L = Iω"],"t2":["A. Torsi dikalikan kuadrat waktu tanpa kondisi awal.","B. Pada sumbu tetap dan I konstan, momentum sudut adalah hasil kali momen inersia dan kecepatan sudut.","C. Rumus energi kinetik rotasi dipakai sebagai momentum sudut.","D. Momen inersia dibagi kecepatan sudut."],"kunci_t1":3,"kunci_t2":1,"fokus":"Mencampur momentum sudut dan energi rotasi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dua cakram koplanar berputar pada sumbu sama; cakram kedua dijatuhkan hingga menempel pada cakram pertama. Jika tidak ada torsi eksternal, setelah kontak ....","t1":["A. Momentum sudut total berkurang karena gesekan internal","B. Kecepatan sudut kedua cakram tetap berbeda","C. Momentum sudut total kekal, energi kinetik rotasi umumnya berkurang","D. Energi kinetik rotasi kekal selalu"],"t2":["A. Gesekan internal mengubah energi mekanik, tetapi tidak mengubah momentum sudut total sistem terisolasi.","B. Semua besaran mekanik kekal pada kontak.","C. Gaya internal dapat mengubah momentum sudut total tanpa torsi eksternal.","D. Benda yang menempel tetap memiliki kecepatan sudut berbeda."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi konservasi dalam tumbukan rotasi."}]},{"id":"fis-07","no":7,"bidang":"Fisika","judul":"Kesetimbangan Benda Tegar","keywords":["kesetimbangan","statis","titik berat","pusat massa","jungkat"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Sebuah papan tidak bergerak dan tidak berputar. Kondisi yang diperlukan adalah ....","t1":["A. Resultan gaya dan resultan torsi nol","B. Resultan gaya nol saja","C. Resultan torsi nol saja","D. Semua gaya harus nol"],"t2":["A. Benda dapat setimbang dengan torsi tak nol.","B. Gaya individu harus tidak ada.","C. Kesetimbangan statis memerlukan kesetimbangan translasi dan rotasi.","D. Resultan gaya nol selalu menjamin tidak berotasi."],"kunci_t1":0,"kunci_t2":2,"fokus":"Mengabaikan kesetimbangan rotasi/translasi."},{"paket":2,"aspek":"Prediksi","soal":"Seorang anak duduk di sisi jungkat-jungkit. Agar seimbang dengan anak lain, anak yang lebih berat sebaiknya ....","t1":["A. Duduk lebih jauh titik tumpu","B. Duduk tepat di atas anak lain","C. Memberi gaya ke atas","D. Duduk lebih dekat titik tumpu"],"t2":["A. Titik tumpu menghilangkan seluruh gaya berat.","B. Momen gaya adalah gaya dikali lengan momen; gaya lebih besar diseimbangkan dengan lengan lebih kecil.","C. Jarak tidak memengaruhi momen.","D. Berat lebih besar membutuhkan jarak lebih besar untuk seimbang."],"kunci_t1":3,"kunci_t2":1,"fokus":"Belum memahami prinsip momen gaya."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Tangga bersandar pada dinding licin dan lantai kasar. Gaya gesek yang relevan terutama bekerja pada ....","t1":["A. Titik tengah tangga tanpa kontak","B. Pusat massa tangga","C. Kontak tangga dengan lantai","D. Kontak tangga dengan dinding licin"],"t2":["A. Dinding licin tidak memberikan gaya gesek; lantai kasar dapat memberi gaya gesek untuk memenuhi keseimbangan.","B. Semua permukaan memberi gaya gesek.","C. Gaya gesek hanya bekerja di pusat massa.","D. Gaya normal selalu searah tangga."],"kunci_t1":2,"kunci_t2":0,"fokus":"Salah memetakan gaya kontak."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Balok homogen panjang L bersandar pada dinding licin dan lantai kasar. Untuk menghitung gaya normal dinding, pilihan titik acuan torsi yang memudahkan adalah ....","t1":["A. Pusat massa selalu wajib","B. Titik kontak dinding hanya jika gaya dinding nol","C. Sembarang titik tanpa memperhitungkan lengan gaya","D. Titik kontak lantai"],"t2":["A. Titik acuan tidak memengaruhi persamaan torsi.","B. Mengambil titik kontak lantai menghilangkan torsi gaya normal dan gesek lantai dalam persamaan momen.","C. Pusat massa menghilangkan semua gaya.","D. Titik dinding membuat gaya dinding memiliki lengan nol sehingga selalu nol."],"kunci_t1":3,"kunci_t2":1,"fokus":"Tidak memahami strategi persamaan torsi."},{"paket":2,"aspek":"Prediksi","soal":"Balok ditahan oleh dua kabel membentuk sudut berbeda. Untuk setimbang, harus dipenuhi ....","t1":["A. Στ = 0 saja","B. Tegangan kedua kabel harus sama","C. ΣFx = 0, ΣFy = 0, dan Στ = 0","D. ΣFx = ΣFy = 0 saja"],"t2":["A. Kesetimbangan benda tegar di bidang memerlukan dua persamaan translasi dan satu persamaan rotasi.","B. Tidak ada percepatan translasi otomatis berarti tidak ada rotasi.","C. Tegangan selalu sama tanpa bergantung sudut.","D. Torsi tidak relevan jika kabel tegang."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak lengkap menerapkan syarat kesetimbangan."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pusat massa sistem beberapa partikel dapat berada pada lokasi yang tidak ditempati materi. Pernyataan ini ....","t1":["A. Salah karena pusat massa selalu di pusat geometris","B. Benar; pusat massa adalah posisi rata-rata berbobot massa","C. Salah; pusat massa harus selalu bagian padat benda","D. Benar hanya untuk benda homogen"],"t2":["A. Pusat massa dan pusat geometris selalu identik.","B. Benda homogen saja memiliki pusat massa.","C. Pusat massa harus berada pada permukaan benda.","D. Pusat massa merupakan titik matematis rata-rata distribusi massa dan tidak harus berada dalam materi."],"kunci_t1":1,"kunci_t2":3,"fokus":"Menyamakan pusat massa dengan titik material/geometris."}]},{"id":"fis-08","no":8,"bidang":"Fisika","judul":"Mekanika Fluida","keywords":["fluida","hidrostatis","archimedes","bernoulli","tekanan"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Tekanan air pada dasar kolam lebih besar daripada dekat permukaan karena ....","t1":["A. Air di dasar lebih berat jenisnya selalu","B. Gaya gravitasi hanya bekerja di dasar","C. Tekanan bergantung bentuk kolam saja","D. Tekanan hidrostatik bertambah dengan kedalaman"],"t2":["A. Bentuk wadah menentukan tekanan pada kedalaman yang sama.","B. Tekanan hidrostatik p = ρgh meningkat dengan kedalaman untuk fluida diam homogen.","C. Tekanan sama di semua kedalaman.","D. Massa air di atas tidak memengaruhi tekanan."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi tekanan hidrostatik."},{"paket":2,"aspek":"Prediksi","soal":"Batu terasa lebih ringan ketika dicelupkan ke air karena ....","t1":["A. Gravitasi hilang di dalam air","B. Air menarik batu ke bawah lebih kecil karena suhunya","C. Ada gaya apung ke atas dari fluida","D. Massa batu berkurang"],"t2":["A. Tekanan fluida yang lebih besar di bawah menghasilkan resultan gaya ke atas.","B. Benda kehilangan massa saat terendam.","C. Berat benda nol di dalam fluida.","D. Suhu air mengubah gravitasi."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak memahami gaya apung."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Sedotan dapat digunakan untuk minum ketika seseorang mengisap udara dari dalamnya karena ....","t1":["A. Gravitasi berbalik arah","B. Tekanan dalam sedotan turun sehingga tekanan atmosfer mendorong cairan naik","C. Mulut menarik cairan ke atas melalui gaya tarik langsung","D. Air berubah menjadi gas di sedotan"],"t2":["A. Tekanan atmosfer tidak berperan pada minum dengan sedotan.","B. Cairan bergerak karena sedotan memberikan energi kimia.","C. Pengisapan membuat gaya gravitasi hilang.","D. Perbedaan tekanan antara permukaan minuman dan bagian dalam sedotan menggerakkan cairan."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi tekanan atmosfer."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Air mengalir ideal dalam pipa horizontal dari luas 4 cm² ke 2 cm². Jika laju awal 2 m/s, laju di bagian sempit ....","t1":["A. 2 m/s","B. 8 m/s","C. 4 m/s","D. 1 m/s"],"t2":["A. Persamaan kontinuitas A₁v₁ = A₂v₂ menghasilkan v₂ = 4 m/s.","B. Laju berbanding lurus dengan luas penampang.","C. Kecepatan tetap untuk semua penampang.","D. Laju berbanding dengan kuadrat luas."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak memahami kontinuitas."},{"paket":2,"aspek":"Prediksi","soal":"Untuk aliran ideal horizontal, tekanan statik pada bagian pipa yang lajunya lebih besar ....","t1":["A. Menjadi nol mutlak","B. Lebih kecil","C. Lebih besar","D. Sama selalu"],"t2":["A. Tekanan harus meningkat ketika kecepatan meningkat.","B. Bernoulli hanya berlaku pada fluida diam.","C. Tekanan tidak berkaitan dengan kecepatan.","D. Persamaan Bernoulli menyatakan kenaikan laju berkaitan dengan penurunan tekanan statik pada elevasi sama."],"kunci_t1":1,"kunci_t2":3,"fokus":"Salah menafsirkan persamaan Bernoulli."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Bilangan Reynolds digunakan untuk memperkirakan karakter aliran. Nilai Reynolds tinggi cenderung menunjukkan ....","t1":["A. Aliran turbulen","B. Aliran selalu laminar","C. Fluida tidak bergerak","D. Tekanan hidrostatik nol"],"t2":["A. Reynolds hanya mengukur tekanan.","B. Aliran turbulen tidak memiliki gerak partikel.","C. Bilangan Reynolds membandingkan efek inersia terhadap viskositas; nilai tinggi cenderung mendukung turbulensi.","D. Viskositas dominan pada Reynolds tinggi."],"kunci_t1":0,"kunci_t2":2,"fokus":"Tidak memahami makna bilangan Reynolds."}]},{"id":"fis-09","no":9,"bidang":"Fisika","judul":"Molekul dan Zat Padat","keywords":["molekul","zat padat","kristal","elastisitas","modulus"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Bau parfum menyebar ke seluruh ruangan karena ....","t1":["A. Udara menarik bau melalui gaya magnet","B. Molekul berhenti lalu berpindah bersamaan","C. Molekul bergerak acak dan berdifusi","D. Molekul parfum bergerak hanya ke atas"],"t2":["A. Gerak termal acak menyebabkan partikel menyebar dari konsentrasi tinggi ke rendah.","B. Molekul gas diam di antara tumbukan.","C. Difusi memerlukan medan magnet.","D. Semua partikel bergerak seragam searah."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak memahami gerak molekuler."},{"paket":2,"aspek":"Prediksi","soal":"Zat padat mempertahankan bentuk karena partikel-partikelnya ....","t1":["A. Berubah menjadi cair pada setiap getaran","B. Bergetar di sekitar posisi setimbang dan terikat relatif kuat","C. Bergerak bebas saling menjauh seperti gas","D. Tidak bergerak sama sekali"],"t2":["A. Partikel zat padat tidak memiliki energi gerak.","B. Jarak partikel padat sangat besar seperti gas.","C. Getaran berarti perubahan wujud.","D. Gaya antarmolekul menjaga partikel dekat posisi setimbang, meskipun ada getaran termal."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi model partikel zat padat."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Ketika logam dipanaskan, panjangnya bertambah terutama karena ....","t1":["A. Jarak rata-rata antaratomnya meningkat","B. Atom logam membesar ukurannya","C. Jumlah atom bertambah","D. Massa setiap atom bertambah"],"t2":["A. Pemanasan menghasilkan atom baru.","B. Massa atom bertambah saat dipanaskan.","C. Energi termal memperbesar amplitudo getaran dan jarak rata-rata antaratom pada umumnya.","D. Atom individu membesar karena panas."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah memahami pemuaian mikroskopis."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada kristal logam, ikatan logam dapat dijelaskan sebagai ....","t1":["A. Ikatan kovalen terarah antara semua ion logam","B. Ion positif dalam lautan elektron terdelokalisasi","C. Molekul netral terpisah tanpa gaya","D. Pasangan proton yang mengalir bebas"],"t2":["A. Elektron valensi selalu terikat pada satu atom.","B. Proton bergerak bebas pada logam padat.","C. Logam tidak memiliki struktur periodik.","D. Elektron valensi terdelokalisasi mengikat kisi ion logam dan mendukung konduktivitas."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi model ikatan logam."},{"paket":2,"aspek":"Prediksi","soal":"Cacat vakansi pada kristal berarti ....","t1":["A. Ada posisi kisi yang seharusnya ditempati atom tetapi kosong","B. Ada atom tambahan di sela kisi","C. Semua atom berpindah ke permukaan","D. Kisi kristal berubah menjadi amorf total"],"t2":["A. Cacat kristal selalu menghancurkan keteraturan seluruh kisi.","B. Atom hanya dapat berada di permukaan kristal.","C. Vakansi adalah cacat titik berupa situs kisi yang tidak terisi atom.","D. Vakansi sama dengan atom interstisial."],"kunci_t1":0,"kunci_t2":2,"fokus":"Tidak membedakan jenis cacat kristal."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Modulus Young menghubungkan tegangan dan regangan pada daerah elastis linear sebagai ....","t1":["A. E = regangan/tegangan","B. E = gaya × perubahan panjang","C. E = luas/volume","D. E = tegangan/regangan"],"t2":["A. Regangan memiliki satuan panjang.","B. Modulus Young adalah kemiringan kurva tegangan-regangan pada daerah linear elastis.","C. Modulus Young merupakan kebalikan modulus elastis.","D. Modulus hanya bergantung gaya tanpa luas."],"kunci_t1":3,"kunci_t2":1,"fokus":"Salah memahami sifat mekanik bahan."}]},{"id":"fis-10","no":10,"bidang":"Fisika","judul":"Principle of Least Action","keywords":["least action","aksi terkecil","lagrangian","euler-lagrange","fermat"],"catatan_smp":"Untuk jenjang SMP, ketiga butir merupakan diagnosis intuisi awal, bukan tuntutan penguasaan kalkulus variasi.","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Bola menggelinding menuruni lintasan. Gagasan umum prinsip aksi dapat dikenalkan sebagai ....","t1":["A. Gerak ditentukan oleh tujuan yang disadari benda","B. Gerak mengikuti lintasan yang memenuhi kondisi aksi stasioner","C. Benda selalu memilih lintasan terpendek secara geometris","D. Benda memilih lintasan dengan gaya terbesar"],"t2":["A. Aksi stasioner selalu berarti jarak paling pendek.","B. Prinsip aksi menyatakan benda memiliki kehendak.","C. Gaya terbesar selalu menghasilkan lintasan alamiah.","D. Prinsip aksi merumuskan gerak melalui besaran aksi yang stasioner terhadap variasi lintasan."],"kunci_t1":1,"kunci_t2":3,"fokus":"Menyamakan aksi dengan jarak tempuh."},{"paket":2,"aspek":"Prediksi","soal":"Dalam analogi cahaya yang menempuh lintasan waktu tempuh stasioner, perubahan medium dapat mengubah lintasan cahaya karena ....","t1":["A. Kelajuan rambat berbeda di medium berbeda","B. Cahaya memilih jalan terpendek saja","C. Cahaya berhenti saat memasuki medium","D. Warna cahaya menjadi gaya pendorong"],"t2":["A. Cahaya tidak merambat dalam medium.","B. Warna menentukan lintasan melalui gaya.","C. Perbedaan kelajuan dan kondisi batas menghasilkan lintasan dengan waktu tempuh stasioner.","D. Panjang geometris lintasan selalu menjadi satu-satunya faktor."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi prinsip Fermat sebagai analogi aksi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Kata “stasioner” pada prinsip aksi paling dekat artinya ....","t1":["A. Aksi selalu nol","B. Partikel harus diam","C. Aksi tidak bergantung waktu","D. Perubahan kecil lintasan tidak mengubah aksi pada orde pertama"],"t2":["A. Aksi tidak bergantung lintasan.","B. Kondisi stasioner dinyatakan δS = 0 untuk variasi kecil yang memenuhi syarat batas.","C. Stasioner berarti sistem tidak bergerak.","D. Aksi harus bernilai nol secara numerik."],"kunci_t1":3,"kunci_t2":1,"fokus":"Mengartikan stasioner sebagai diam/nol."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Untuk Lagrangian L(q, q̇, t), aksi didefinisikan sebagai ....","t1":["A. S = ∫L dt","B. S = ∫q dt","C. S = L/t","D. S = ∂L/∂q"],"t2":["A. Aksi adalah Lagrangian dibagi waktu.","B. Turunan parsial L terhadap koordinat adalah definisi aksi.","C. Aksi merupakan integral Lagrangian terhadap waktu sepanjang lintasan.","D. Koordinat saja yang diintegralkan tanpa Lagrangian."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah memahami definisi aksi."},{"paket":2,"aspek":"Prediksi","soal":"Persamaan Euler-Lagrange untuk koordinat umum q adalah ....","t1":["A. ∂L/∂q̇ − ∂L/∂q = 0","B. dL/dt = 0 untuk setiap sistem","C. ∂L/∂t = 0 selalu","D. d/dt(∂L/∂q̇) − ∂L/∂q = 0"],"t2":["A. Persamaan hanya melibatkan turunan waktu eksplisit.","B. Variasi aksi dengan titik ujung tetap menghasilkan persamaan Euler-Lagrange.","C. Turunan waktu pada suku momentum umum hilang.","D. Lagrangian selalu konstan terhadap waktu untuk semua sistem."],"kunci_t1":3,"kunci_t2":1,"fokus":"Kesulitan menghubungkan aksi dengan persamaan gerak."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Prinsip aksi terkecil lebih tepat disebut prinsip aksi stasioner karena ....","t1":["A. Aksi selalu maksimum","B. Semua lintasan memiliki aksi identik","C. Lintasan fisik dapat memberi minimum, maksimum, atau titik pelana","D. Aksi selalu minimum global"],"t2":["A. Syarat variasional δS = 0 tidak menentukan bahwa titik stasioner harus minimum.","B. Istilah least selalu berarti minimum matematis global.","C. Titik pelana tidak mungkin pada fungsi aksi.","D. Aksi sama untuk setiap lintasan."],"kunci_t1":2,"kunci_t2":0,"fokus":"Menyederhanakan prinsip stasioner menjadi minimum mutlak."}]},{"id":"fis-11","no":11,"bidang":"Fisika","judul":"Gelombang dan Bunyi","keywords":["gelombang","bunyi","doppler","frekuensi","amplitudo"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Saat gelombang pada tali merambat, bagian tali bergetar ....","t1":["A. Naik-turun sementara energi merambat sepanjang tali","B. Sepanjang tali mengikuti gelombang","C. Tidak bergerak sama sekali","D. Hanya berpindah menuju sumber"],"t2":["A. Gelombang merambat tanpa gerak medium sama sekali.","B. Energi merambat menuju sumber selalu.","C. Partikel medium berosilasi di sekitar posisi setimbang; gangguan dan energi merambat.","D. Partikel medium ikut berpindah sejauh gelombang."],"kunci_t1":0,"kunci_t2":2,"fokus":"Menyamakan gerak medium dengan rambat gelombang."},{"paket":2,"aspek":"Prediksi","soal":"Bunyi tidak dapat merambat di ruang hampa karena ....","t1":["A. Bunyi memerlukan cahaya","B. Ruang hampa terlalu dingin","C. Frekuensi bunyi menjadi nol","D. Bunyi memerlukan medium material"],"t2":["A. Bunyi merupakan gelombang elektromagnetik.","B. Bunyi adalah gelombang mekanik yang memerlukan getaran partikel medium.","C. Semua gelombang memerlukan medium.","D. Suhu merupakan syarat utama bunyi."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi gelombang mekanik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Nada tinggi berbeda dari nada rendah terutama karena ....","t1":["A. Kecepatan bunyi selalu lebih besar","B. Medium menjadi lebih padat","C. Frekuensi getaran berbeda","D. Amplitudo selalu lebih besar"],"t2":["A. Tinggi nada berkaitan dengan frekuensi, sedangkan kuat bunyi berkaitan dengan intensitas/amplitudo.","B. Amplitudo menentukan frekuensi secara langsung.","C. Kecepatan bunyi menentukan tinggi nada pada sumber yang sama.","D. Kerapatan medium menentukan nada sumber."],"kunci_t1":2,"kunci_t2":0,"fokus":"Mencampur frekuensi dengan amplitudo."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Gelombang berjalan y = A sin(kx − ωt). Cepat rambat fasenya adalah ....","t1":["A. k/ω","B. ωk","C. Aω","D. ω/k"],"t2":["A. Perkalian kω memiliki satuan kecepatan.","B. Fase konstan memberi dx/dt = ω/k.","C. Bilangan gelombang dibagi frekuensi sudut.","D. Amplitudo dikalikan frekuensi menentukan laju fase."],"kunci_t1":3,"kunci_t2":1,"fokus":"Salah menggunakan parameter gelombang."},{"paket":2,"aspek":"Prediksi","soal":"Pada gelombang bunyi bidang, kenaikan intensitas sebesar faktor 4 pada medium sama berarti amplitudo tekanan akustik menjadi ....","t1":["A. Delapan kali","B. Setengah","C. Dua kali","D. Empat kali"],"t2":["A. Intensitas sebanding kuadrat amplitudo; faktor 4 pada intensitas berarti amplitudo ×2.","B. Intensitas sebanding amplitudo linear.","C. Amplitudo harus ×4 karena intensitas ×4.","D. Intensitas berbanding terbalik amplitudo."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak memahami hubungan intensitas-amplitudo."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Ketika sumber bunyi mendekati pengamat diam, frekuensi yang terdengar ....","t1":["A. Menjadi nol","B. Lebih tinggi daripada frekuensi sumber","C. Lebih rendah","D. Tetap untuk semua kecepatan"],"t2":["A. Muka gelombang lebih renggang di depan sumber.","B. Pergerakan sumber tidak memengaruhi frekuensi teramati.","C. Frekuensi hanya ditentukan amplitudo.","D. Efek Doppler menyebabkan muka gelombang lebih rapat di depan sumber yang mendekat."],"kunci_t1":1,"kunci_t2":3,"fokus":"Salah memahami efek Doppler."}]},{"id":"fis-12","no":12,"bidang":"Fisika","judul":"Hukum I Termodinamika & Teori Kinetik","keywords":["hukum i termodinamika","teori kinetik","gas ideal","isokhorik","energi internal"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Gas dalam wadah dipanaskan. Jika gas melakukan pemuaian, energi yang diterima dapat ....","t1":["A. Selalu seluruhnya hilang","B. Hanya mengubah massa gas","C. Tidak dapat memengaruhi tekanan","D. Menambah energi internal dan/atau digunakan melakukan usaha"],"t2":["A. Tekanan tidak terkait keadaan gas.","B. Hukum I menghubungkan kalor, perubahan energi internal, dan usaha dengan konvensi tanda yang ditetapkan.","C. Kalor tidak dapat menjadi usaha.","D. Energi internal tidak dapat berubah."],"kunci_t1":3,"kunci_t2":1,"fokus":"Belum memahami neraca energi termodinamika."},{"paket":2,"aspek":"Prediksi","soal":"Menurut teori kinetik gas ideal, suhu mutlak berhubungan dengan ....","t1":["A. Massa total wadah","B. Warna gas","C. Energi kinetik translasi rata-rata molekul","D. Ukuran molekul"],"t2":["A. Suhu merupakan ukuran terkait energi kinetik rata-rata gerak translasi partikel gas ideal.","B. Suhu menentukan ukuran molekul.","C. Wadah menentukan energi molekul secara langsung.","D. Warna merupakan ukuran suhu mikroskopik."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi suhu pada teori kinetik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada proses isokhorik, volume gas ....","t1":["A. Tidak ada pertukaran energi dalam bentuk apa pun","B. Tetap sehingga usaha batas pΔV nol","C. Bertambah dan usaha selalu positif","D. Berkurang dan usaha selalu negatif"],"t2":["A. Volume tetap berarti kalor juga nol.","B. Usaha hanya bergantung tekanan, bukan perubahan volume.","C. Suhu gas tidak dapat berubah pada volume tetap.","D. Karena ΔV = 0, usaha batas W = ∫p dV = 0, tetapi kalor dan energi internal dapat berubah."],"kunci_t1":1,"kunci_t2":3,"fokus":"Menyamakan usaha nol dengan tidak ada transfer energi."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Gas ideal monoatomik memiliki energi internal U yang bergantung pada ....","t1":["A. Bentuk wadah","B. Jenis lintasan proses saja","C. Suhu mutlak dan jumlah mol","D. Tekanan saja tanpa volume/suhu"],"t2":["A. Untuk gas ideal monoatomik U = (3/2)nRT, fungsi keadaan bergantung pada T dan n.","B. Energi internal gas ideal ditentukan lintasan.","C. Tekanan saja menentukan U tanpa jumlah zat.","D. Bentuk wadah menentukan energi molekul."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak memahami energi internal gas ideal."},{"paket":2,"aspek":"Prediksi","soal":"Satu mol gas ideal dipanaskan pada tekanan tetap dari T ke 2T. Volumenya menjadi ....","t1":["A. Empat kali","B. Dua kali","C. Tetap","D. Setengah"],"t2":["A. Volume berbanding terbalik suhu.","B. Tekanan tetap membuat volume tetap.","C. Volume sebanding T².","D. Hukum gas ideal pada p, n tetap memberi V ∝ T mutlak."],"kunci_t1":1,"kunci_t2":3,"fokus":"Salah menerapkan hukum gas ideal."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Untuk gas ideal, hubungan energi kinetik translasi rata-rata per molekul dengan suhu adalah ....","t1":["A. (3/2)k_B T","B. k_B T/2","C. 3k_B T","D. RT per molekul"],"t2":["A. Terdapat enam derajat translasi.","B. R adalah konstanta per molekul.","C. Teori kinetik memberi rata-rata energi translasi tiga derajat kebebasan sebesar 3k_B T/2.","D. Hanya satu derajat kebebasan yang aktif pada gas ideal monoatomik."],"kunci_t1":0,"kunci_t2":2,"fokus":"Mencampur konstanta Boltzmann dan gas."}]},{"id":"fis-13","no":13,"bidang":"Fisika","judul":"Hukum II Termodinamika","keywords":["hukum ii termodinamika","entropi","carnot","mesin kalor","clausius"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Kalor mengalir spontan dari kopi panas ke udara yang lebih dingin. Peristiwa ini menunjukkan ....","t1":["A. Energi total tidak kekal","B. Kopi menghasilkan energi dari ketiadaan","C. Arah alami perpindahan kalor dari suhu tinggi ke rendah","D. Kalor spontan mengalir dari dingin ke panas"],"t2":["A. Hukum II menentukan arah proses spontan dan peningkatan entropi total untuk sistem terisolasi.","B. Arah kalor tidak berkaitan dengan suhu.","C. Hukum II menyatakan energi tidak kekal.","D. Energi internal kopi bertambah tanpa transfer."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak memahami arah proses termal."},{"paket":2,"aspek":"Prediksi","soal":"Mesin kalor tidak mungkin mengubah seluruh kalor yang diterima menjadi usaha dalam satu siklus. Ini karena ....","t1":["A. Mesin kekurangan massa","B. Ada batasan Hukum II dan entropi","C. Hukum I dilanggar jika ada kalor buang","D. Gesekan adalah satu-satunya penyebab"],"t2":["A. Hukum I melarang konversi kalor menjadi usaha sama sekali.","B. Mesin ideal tetap dapat efisiensi 100% antara dua reservoir berhingga.","C. Efisiensi ditentukan massa mesin.","D. Mesin siklik harus membuang kalor ke reservoir lebih dingin agar memenuhi Hukum II."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi efisiensi mesin kalor."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dua benda bersuhu berbeda disentuhkan hingga mencapai kesetimbangan termal. Entropi total sistem terisolasi ....","t1":["A. Bertambah atau tetap","B. Selalu berkurang","C. Selalu nol","D. Tidak berubah karena kalor kekal"],"t2":["A. Entropi sama dengan kalor total.","B. Kesetimbangan termal berarti entropi nol.","C. Proses spontan bersifat ireversibel sehingga entropi total meningkat; untuk batas reversibel ideal tetap.","D. Entropi berkurang karena suhu akhir seragam."],"kunci_t1":0,"kunci_t2":2,"fokus":"Menyamakan kesetimbangan dengan entropi nol."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Untuk mesin Carnot antara reservoir 600 K dan 300 K, efisiensi maksimum adalah ....","t1":["A. 100%","B. 50%","C. 25%","D. 75%"],"t2":["A. Efisiensi adalah Tc/Th.","B. Suhu harus dalam Celsius.","C. Mesin Carnot dapat mengubah seluruh kalor menjadi usaha.","D. η = 1 − Tc/Th = 1 − 300/600 = 0,5."],"kunci_t1":1,"kunci_t2":3,"fokus":"Salah menggunakan efisiensi Carnot."},{"paket":2,"aspek":"Prediksi","soal":"Pernyataan Clausius tentang Hukum II menyatakan bahwa ....","t1":["A. Tidak ada proses siklik yang satu-satunya akibatnya memindahkan kalor dari dingin ke panas","B. Kalor selalu mengalir dari dingin ke panas spontan","C. Energi tidak dapat dipindahkan","D. Semua proses alami reversibel"],"t2":["A. Hukum II melarang perpindahan energi.","B. Semua proses nyata reversibel.","C. Hukum II membatasi arah proses dan memerlukan kerja eksternal untuk memindahkan kalor dari dingin ke panas.","D. Kulkas memindahkan kalor tanpa kerja."],"kunci_t1":0,"kunci_t2":2,"fokus":"Tidak memahami pernyataan Clausius."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dalam proses adiabatik ireversibel pada sistem terisolasi, perubahan entropi total ....","t1":["A. Negatif","B. Nol selalu","C. Tidak dapat didefinisikan","D. Positif"],"t2":["A. Proses ireversibel mengurangi entropi total.","B. Adiabatik berarti tidak ada kalor lintas batas, tetapi irreversibilitas dapat menghasilkan entropi.","C. Adiabatik selalu reversibel.","D. Entropi hanya berubah jika kalor masuk."],"kunci_t1":3,"kunci_t2":1,"fokus":"Menyamakan adiabatik dengan isentropik."}]},{"id":"fis-14","no":14,"bidang":"Fisika","judul":"Hukum Gauss, Medan Listrik, Hukum Biot-Savart","keywords":["gauss","medan listrik","biot-savart","coulomb","fluks"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Sisir plastik digosok lalu dapat menarik potongan kertas kecil. Hal ini terjadi karena sisir ....","t1":["A. Mengubah kertas menjadi magnet","B. Memiliki muatan listrik yang menghasilkan medan listrik","C. Menghasilkan medan gravitasi yang sangat besar","D. Menghasilkan medan magnet permanen"],"t2":["A. Benda netral tidak dapat dipengaruhi medan listrik.","B. Gaya tarik berasal dari gravitasi sisir.","C. Semua benda bermuatan pasti magnet.","D. Muatan pada sisir mempolarisasi kertas netral sehingga timbul gaya tarik elektrostatik."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi interaksi elektrostatik."},{"paket":2,"aspek":"Prediksi","soal":"Garis medan listrik di sekitar muatan positif tunggal arahnya ....","t1":["A. Menjauhi muatan","B. Menuju muatan","C. Melingkar mengelilingi muatan","D. Tidak memiliki arah"],"t2":["A. Medan listrik selalu melingkar.","B. Medan listrik tidak memiliki arah.","C. Arah medan didefinisikan sebagai arah gaya pada muatan uji positif, menjauhi sumber positif.","D. Medan selalu menuju sumber."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah memahami arah medan listrik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Kompas menyimpang di dekat kawat yang dialiri arus karena ....","t1":["A. Arus menghasilkan gravitasi","B. Kawat mengubah kutub kompas secara kimia","C. Medan listrik selalu menarik jarum besi","D. Arus listrik menghasilkan medan magnet"],"t2":["A. Jarum kompas merespons medan listrik saja.","B. Arus bergerak menghasilkan medan magnet di sekitar kawat.","C. Medan magnet hanya dihasilkan magnet permanen.","D. Arus listrik tidak memiliki medan di luar kawat."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi hubungan arus-medan magnet."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Medan listrik pada jarak r dari muatan titik q di vakum memiliki besar ....","t1":["A. E = k|q|/r²","B. E = k|q|/r","C. E = kr²/|q|","D. E = |q|r²/k"],"t2":["A. Medan meningkat dengan kuadrat jarak.","B. Muatan berada di penyebut karena medan lebih kecil untuk q besar.","C. Hukum Coulomb dan definisi medan memberi ketergantungan kuadrat terbalik terhadap jarak.","D. Medan muatan titik mengikuti geometri silinder."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah memahami hukum Coulomb."},{"paket":2,"aspek":"Prediksi","soal":"Untuk distribusi muatan simetri bola, fluks medan listrik melalui permukaan Gaussian berjari-jari yang melingkupi seluruh muatan adalah ....","t1":["A. Nol selalu","B. E kali luas tanpa hubungan dengan muatan","C. Bergantung bahan permukaan Gaussian","D. Q_tertutup/ε₀"],"t2":["A. Muatan di luar permukaan menentukan fluks bersih.","B. Hukum Gauss menghubungkan fluks total dengan muatan tertutup, bukan bentuk permukaan yang dipilih.","C. Fluks selalu nol pada permukaan tertutup.","D. Hukum Gauss bergantung jenis permukaan material."],"kunci_t1":3,"kunci_t2":1,"fokus":"Tidak memahami fluks dan muatan tertutup."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Untuk elemen kawat berarus, hukum Biot-Savart menunjukkan kontribusi medan magnet sebanding dengan ....","t1":["A. I/r saja tanpa orientasi","B. Muatan listrik diam","C. I dl sinθ / r²","D. I dl r²"],"t2":["A. Biot-Savart memberi dB ∝ I dl sinθ / r² dengan arah ditentukan perkalian silang.","B. Sudut tidak berpengaruh pada kontribusi medan.","C. Medan membesar terhadap kuadrat jarak.","D. Muatan diam menghasilkan medan Biot-Savart."],"kunci_t1":2,"kunci_t2":0,"fokus":"Salah memahami variabel Biot-Savart."}]},{"id":"fis-15","no":15,"bidang":"Fisika","judul":"Kemagnetan","keywords":["kemagnetan","magnet","lorentz","feromagnetik","kompas"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Kutub utara magnet didekatkan ke kutub utara magnet lain. Kedua magnet ....","t1":["A. Tolak-menolak","B. Tarik-menarik","C. Tidak berinteraksi","D. Saling menetralkan secara permanen"],"t2":["A. Gaya magnet hanya muncul jika magnet bergerak.","B. Kutub magnet dapat saling meniadakan jika berdekatan.","C. Kutub sejenis tolak-menolak dan kutub tak sejenis tarik-menarik.","D. Semua kutub magnet saling tarik."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi interaksi kutub magnet."},{"paket":2,"aspek":"Prediksi","soal":"Serbuk besi di sekitar magnet membentuk pola tertentu karena ....","t1":["A. Serbuk berubah menjadi magnet permanen yang tersusun acak","B. Medan magnet hanya ada pada serbuk","C. Gaya gravitasi membentuk garis","D. Serbuk mengikuti pola medan magnet"],"t2":["A. Pola serbuk disebabkan gravitasi saja.","B. Serbuk mengalami magnetisasi dan cenderung sejajar dengan medan lokal.","C. Garis medan merupakan benda fisik yang terlihat.","D. Magnet tidak memiliki medan di ruang sekitarnya."],"kunci_t1":3,"kunci_t2":1,"fokus":"Menganggap garis medan sebagai objek nyata."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Jarum kompas menunjukkan arah tertentu karena ....","t1":["A. Selalu menunjuk arah angin","B. Digerakkan oleh medan listrik Matahari","C. Mengalami torsi oleh medan magnet Bumi","D. Tertarik oleh kutub geografis melalui gravitasi"],"t2":["A. Jarum magnet memperoleh torsi yang cenderung sejajar dengan komponen medan magnet Bumi.","B. Kompas adalah penunjuk gravitasi.","C. Arah kompas ditentukan angin.","D. Kompas merespons medan listrik saja."],"kunci_t1":2,"kunci_t2":0,"fokus":"Salah mengidentifikasi medan yang memengaruhi kompas."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Muatan q bergerak dengan kecepatan v tegak lurus medan magnet B. Besar gaya magnetnya ....","t1":["A. |q|B/v","B. qv/B²","C. Nol","D. |q|vB"],"t2":["A. Muatan bergerak tidak mengalami gaya jika tegak lurus B.","B. Gaya Lorentz magnetik F = |q|vB sinθ; untuk θ = 90° nilainya maksimum.","C. Gaya magnet berbanding terbalik dengan laju.","D. Medan magnet selalu membagi dua gaya."],"kunci_t1":3,"kunci_t2":1,"fokus":"Salah menggunakan gaya Lorentz."},{"paket":2,"aspek":"Prediksi","soal":"Partikel bermuatan memasuki medan magnet seragam dengan v tegak lurus B. Lintasannya ....","t1":["A. Spiral dengan kelajuan terus meningkat","B. Berhenti akibat gaya magnet","C. Melingkar dengan kelajuan tetap","D. Garis lurus dipercepat searah B"],"t2":["A. Gaya Lorentz tegak lurus kecepatan sehingga mengubah arah, bukan besar kelajuan.","B. Gaya magnet sejajar gerak.","C. Gaya magnet melakukan usaha positif terus-menerus.","D. Gaya magnet menghilangkan energi kinetik."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi usaha oleh gaya magnet."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Bahan feromagnetik berbeda dari paramagnetik karena ....","t1":["A. Tidak dipengaruhi suhu","B. Dapat memiliki domain yang tersusun dan mempertahankan magnetisasi kuat","C. Tidak memiliki momen magnet atomik","D. Selalu menolak medan magnet"],"t2":["A. Semua bahan magnet memiliki respons identik.","B. Feromagnetik merupakan diamagnetik kuat.","C. Domain tidak relevan bagi magnetisasi.","D. Feromagnetisme melibatkan interaksi kolektif yang menyelaraskan domain dan dapat menghasilkan remanensi."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak membedakan respons material magnetik."}]},{"id":"fis-16","no":16,"bidang":"Fisika","judul":"Hukum Ampere, Faraday, dan Persamaan Maxwell","keywords":["ampere","faraday","maxwell","induksi","lenz","arus perpindahan"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Arus pada kumparan berubah sehingga jarum galvanometer yang terhubung padanya menyimpang. Hal ini menunjukkan ....","t1":["A. Magnet harus menyentuh kumparan agar arus muncul","B. Arus induksi muncul karena kawat bertambah massa","C. Gaya gravitasi mengalir melalui kumparan","D. Perubahan fluks magnet dapat menginduksi gaya gerak listrik"],"t2":["A. Gravitasi merupakan sumber GGL induksi.","B. Hukum Faraday mengaitkan GGL induksi dengan laju perubahan fluks magnetik.","C. Induksi hanya terjadi jika ada kontak langsung.","D. Massa kawat menentukan arah arus."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi induksi elektromagnetik."},{"paket":2,"aspek":"Prediksi","soal":"Arah arus induksi pada kumparan mengikuti prinsip bahwa arus tersebut ....","t1":["A. Selalu searah gerak magnet","B. Tidak memiliki hubungan dengan perubahan fluks","C. Menentang perubahan fluks yang menyebabkannya","D. Selalu memperkuat perubahan fluks"],"t2":["A. Hukum Lenz mencerminkan konservasi energi: respons induksi menentang perubahan fluks.","B. Arus induksi selalu membantu penyebabnya tanpa batas.","C. Arah arus hanya ditentukan arah gerak tanpa orientasi kutub.","D. Arus induksi tidak memiliki arah."],"kunci_t1":2,"kunci_t2":0,"fokus":"Salah memahami Hukum Lenz."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada celah kapasitor yang sedang diisi, medan listrik berubah walaupun tidak ada arus konduksi melewati celah. Maxwell menjelaskan efek magnetiknya melalui ....","t1":["A. Gaya apung","B. Arus perpindahan","C. Arus massa","D. Muatan magnetik"],"t2":["A. Medan listrik berubah tidak dapat menimbulkan medan magnet.","B. Arus perpindahan berarti elektron menembus ruang hampa.","C. Magnet selalu memiliki muatan magnetik bebas.","D. Suku arus perpindahan terkait perubahan fluks listrik membuat hukum Ampere konsisten."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi arus perpindahan."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Hukum Faraday dalam bentuk integral menyatakan ....","t1":["A. ∮E·dA = Q/ε₀","B. ∮B·dA = 0 selalu untuk fluks berubah","C. ∮E·dl = −dΦ_B/dt","D. ∮B·dl = −dΦ_E/dt"],"t2":["A. Sirkulasi medan listrik terkait negatif laju perubahan fluks magnetik.","B. Persamaan Faraday menukar peran medan E dan B.","C. Hukum Faraday adalah hukum Gauss listrik.","D. Fluks magnet tidak dapat berubah."],"kunci_t1":2,"kunci_t2":0,"fokus":"Salah memilih bentuk integral persamaan Maxwell."},{"paket":2,"aspek":"Prediksi","soal":"Koreksi Maxwell pada hukum Ampere penting karena ....","t1":["A. Menghilangkan induksi Faraday","B. Menyertakan arus perpindahan dan menjaga konsistensi kontinuitas muatan","C. Menghapus hubungan arus dengan medan magnet","D. Menyatakan muatan listrik tidak kekal"],"t2":["A. Hukum Ampere sudah konsisten untuk semua permukaan tanpa suku tambahan.","B. Kekekalan muatan tidak berkaitan dengan persamaan Maxwell.","C. Koreksi Maxwell mengganti Hukum Faraday.","D. Arus perpindahan melengkapi hukum Ampere pada medan listrik berubah, termasuk celah kapasitor."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak memahami alasan koreksi Maxwell."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dalam ruang hampa tanpa sumber, persamaan Maxwell mengizinkan ....","t1":["A. Gelombang elektromagnetik dengan medan E dan B saling terkait","B. Medan listrik harus nol pada semua keadaan","C. Medan magnet tidak dapat berubah terhadap waktu","D. Gelombang hanya dapat merambat dalam bahan konduktor"],"t2":["A. Gelombang elektromagnetik hanya memiliki medan listrik.","B. Konduktor merupakan syarat mutlak perambatan.","C. Persamaan Maxwell memprediksi gelombang E dan B yang saling membangkitkan dan merambat di vakum.","D. Persamaan Maxwell tidak mengizinkan gelombang di vakum."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah memahami implikasi persamaan Maxwell."}]},{"id":"fis-17","no":17,"bidang":"Fisika","judul":"Gelombang Elektromagnetik","keywords":["gelombang elektromagnetik","spektrum","cahaya","poynting","pembiasan"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Cahaya Matahari dapat sampai ke Bumi melalui ruang hampa karena ....","t1":["A. Ruang hampa sebenarnya berisi air","B. Gravitasi mengangkut gelombang cahaya","C. Cahaya adalah gelombang elektromagnetik yang tidak memerlukan medium material","D. Cahaya membawa udara dari Matahari"],"t2":["A. Gelombang elektromagnetik dapat merambat di vakum melalui medan listrik dan magnet yang berubah.","B. Semua gelombang wajib memerlukan medium.","C. Vakum tidak dapat dilalui energi.","D. Gravitasi merupakan medium cahaya."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi kebutuhan medium."},{"paket":2,"aspek":"Prediksi","soal":"Gelombang radio dan cahaya tampak termasuk kelompok yang sama karena ....","t1":["A. Keduanya memiliki frekuensi sama","B. Keduanya gelombang elektromagnetik","C. Keduanya gelombang bunyi","D. Keduanya memerlukan udara"],"t2":["A. Gelombang radio merambat sebagai tekanan udara.","B. Gelombang elektromagnetik membutuhkan medium.","C. Semua gelombang elektromagnetik memiliki satu frekuensi.","D. Keduanya merupakan osilasi medan listrik dan magnet dengan spektrum frekuensi berbeda."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak memahami spektrum elektromagnetik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada gelombang elektromagnetik di vakum, arah medan listrik, medan magnet, dan arah rambat ....","t1":["A. Saling tegak lurus berpasangan","B. Semuanya sejajar","C. E dan B sejajar, tetapi tegak lurus arah rambat","D. Semua berada pada satu garis"],"t2":["A. Medan listrik dan magnet selalu sejajar.","B. Arah rambat sejajar dengan salah satu medan.","C. Gelombang elektromagnetik transversal; E, B, dan vektor rambat saling ortogonal.","D. Gelombang elektromagnetik longitudinal."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah memahami geometri gelombang elektromagnetik."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Hubungan panjang gelombang λ, frekuensi f, dan cepat rambat c di vakum adalah ....","t1":["A. c = fλ²","B. c = fλ","C. c = f/λ","D. c = λ/f"],"t2":["A. Frekuensi dibagi panjang gelombang.","B. Panjang gelombang dibagi frekuensi.","C. Kuadrat panjang gelombang menjadi faktor.","D. Kecepatan fase gelombang adalah hasil kali frekuensi dan panjang gelombang."],"kunci_t1":1,"kunci_t2":3,"fokus":"Salah memahami persamaan gelombang."},{"paket":2,"aspek":"Prediksi","soal":"Ketika cahaya masuk dari udara ke kaca, frekuensinya ....","t1":["A. Tetap, sedangkan panjang gelombang dan laju berubah","B. Bertambah karena medium lebih rapat","C. Berkurang menjadi nol","D. Tetap panjang gelombangnya dan frekuensinya berubah"],"t2":["A. Cahaya berhenti di medium lebih rapat.","B. Panjang gelombang harus tetap di batas medium.","C. Frekuensi ditentukan sumber dan kontinuitas fase; laju berubah sehingga panjang gelombang berubah.","D. Frekuensi ditentukan oleh indeks bias medium saja."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi perubahan frekuensi saat pembiasan."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Intensitas gelombang elektromagnetik bidang di vakum sebanding dengan ....","t1":["A. Amplitudo medan listrik saja","B. Kuadrat frekuensi tanpa amplitudo","C. Panjang gelombang saja","D. Kuadrat amplitudo medan listrik"],"t2":["A. Panjang gelombang sendirian menentukan intensitas.","B. Vektor Poynting rata-rata sebanding E₀² atau B₀² untuk gelombang bidang.","C. Energi gelombang berbanding linear amplitudo.","D. Intensitas hanya ditentukan frekuensi."],"kunci_t1":3,"kunci_t2":1,"fokus":"Salah memahami energi gelombang EM."}]},{"id":"fis-18","no":18,"bidang":"Fisika","judul":"Relativitas","keywords":["relativitas","lorentz","dilatasi waktu","einstein","kecepatan cahaya"],"catatan_smp":"Butir SMP menguji prakonsepsi tentang ruang-waktu dan cahaya, bukan perhitungan relativistik formal.","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pesawat bergerak sangat cepat relatif terhadap pengamat. Dalam relativitas khusus, jam di pesawat dibandingkan jam pengamat diam ....","t1":["A. Selalu menunjukkan waktu sama untuk semua pengamat","B. Terukur berjalan lebih lambat oleh pengamat diam","C. Selalu lebih cepat","D. Pasti berhenti"],"t2":["A. Waktu bersifat mutlak dalam semua kerangka.","B. Gerak cepat menghentikan waktu secara absolut.","C. Jam bergerak selalu lebih cepat.","D. Dilatasi waktu merupakan konsekuensi invarian kelajuan cahaya dan transformasi Lorentz."],"kunci_t1":1,"kunci_t2":3,"fokus":"Intuisi waktu Newtonian."},{"paket":2,"aspek":"Prediksi","soal":"Dalam relativitas, kelajuan cahaya di vakum bagi pengamat inersial ....","t1":["A. Sama, tidak bergantung gerak sumber/pengamat","B. Bertambah jika sumber mendekati pengamat","C. Berkurang jika pengamat bergerak searah","D. Sama dengan kelajuan sumber"],"t2":["A. c bergantung pada kecepatan sumber.","B. c sama dengan laju sumber dalam semua kasus.","C. Postulat relativitas khusus menyatakan c invariant bagi semua pengamat inersial.","D. Kecepatan cahaya mengikuti penjumlahan Galilea biasa."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi penjumlahan kecepatan cahaya."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dua peristiwa yang simultan bagi satu pengamat ....","t1":["A. Pasti simultan bagi semua pengamat","B. Selalu terjadi pada tempat sama","C. Tidak dapat diamati","D. Belum tentu simultan bagi pengamat lain yang bergerak relatif"],"t2":["A. Gerak relatif tidak memengaruhi waktu.","B. Relativitas keserentakan bergantung pada kerangka acuan karena transformasi Lorentz mencampur ruang dan waktu.","C. Simultanitas adalah sifat mutlak.","D. Peristiwa simultan harus berlangsung di titik sama."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi keserentakan absolut."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Faktor Lorentz γ untuk kelajuan v adalah ....","t1":["A. 1/√(1 − v²/c²)","B. √(1 − v²/c²)","C. 1 − v/c","D. c/v"],"t2":["A. Faktor Lorentz linear terhadap v.","B. Rasio c/v berlaku di semua kelajuan.","C. Transformasi Lorentz menghasilkan faktor γ = 1/√(1 − β²), β = v/c.","D. Akar faktor merupakan kebalikan γ."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah menggunakan faktor Lorentz."},{"paket":2,"aspek":"Prediksi","soal":"Energi total relativistik partikel bermassa diam m dan momentum p memenuhi ....","t1":["A. E = pc + mc² selalu","B. E² = (p/m)² + (mc)²","C. E = mv²","D. E² = (pc)² + (mc²)²"],"t2":["A. Energi relativistik sama dengan energi kinetik Newtonian.","B. Relasi energi-momentum menggabungkan energi total, momentum, dan energi diam.","C. Energi foton dan partikel bermassa memiliki rumus penjumlahan linear yang sama.","D. Momentum dibagi massa adalah energi total."],"kunci_t1":3,"kunci_t2":1,"fokus":"Tidak memahami relasi energi-momentum."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Jika partikel bermassa memiliki kelajuan mendekati c, energi kinetiknya meningkat tajam karena ....","t1":["A. Kelajuan dapat melewati c dengan gaya kecil","B. Momentum menjadi nol","C. γ meningkat tanpa batas saat v mendekati c","D. Massa diam bertambah hingga tak terhingga menurut semua definisi"],"t2":["A. Energi total γmc² dan energi kinetik (γ − 1)mc² meningkat tajam saat γ membesar.","B. Massa diam partikel berubah menurut kerangka.","C. Energi kinetik Newtonian terus berlaku hingga v > c.","D. Momentum menurun saat kelajuan bertambah."],"kunci_t1":2,"kunci_t2":0,"fokus":"Salah memahami batas kelajuan relativistik."}]},{"id":"fis-19","no":19,"bidang":"Fisika","judul":"Bilangan Imajiner dalam Fisika","keywords":["bilangan imajiner","kompleks","euler","modulus","fungsi gelombang"],"catatan_smp":"Versi SMP berfungsi sebagai literasi matematika dan diagnosis intuisi tentang representasi kompleks, bukan kurikulum Fisika SMP.","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Dalam matematika, i didefinisikan sebagai bilangan yang memenuhi ....","t1":["A. i² = −1","B. i² = 1","C. i = 0","D. i adalah bilangan real positif"],"t2":["A. Akar −1 merupakan bilangan real.","B. i selalu menyatakan besaran fisik yang tidak nyata.","C. Bilangan imajiner dibangun sebagai akar kuadrat dari −1.","D. Bilangan imajiner sama dengan nol."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah memahami definisi bilangan imajiner."},{"paket":2,"aspek":"Prediksi","soal":"Bilangan kompleks 3 + 4i memiliki modulus ....","t1":["A. 7","B. 1","C. 12","D. 5"],"t2":["A. Modulus sama dengan hasil kali komponen.","B. Modulus adalah √(3² + 4²) = 5.","C. Modulus adalah penjumlahan komponen tanpa geometri.","D. Bagian imajiner diabaikan."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi modulus kompleks."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Penggunaan bilangan kompleks pada gelombang dapat memudahkan perhitungan karena ....","t1":["A. Menghilangkan kebutuhan kondisi batas","B. Mengubah frekuensi menjadi bilangan bulat","C. Menyatukan amplitudo dan fase dalam representasi matematis","D. Membuktikan bahwa gelombang tidak nyata"],"t2":["A. Representasi kompleks menyederhanakan operasi fase dan diferensiasi; besaran terukur diambil dari bagian fisik yang sesuai.","B. Nilai kompleks berarti fenomena tidak dapat diukur.","C. Fase tidak relevan untuk gelombang.","D. Bilangan kompleks selalu mengubah frekuensi."],"kunci_t1":2,"kunci_t2":0,"fokus":"Menganggap bilangan kompleks tidak memiliki kegunaan fisik."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Untuk z = a + ib, kuadrat modulusnya adalah ....","t1":["A. |z|² = a² − b²","B. |z|² = a + b","C. |z|² = ab","D. |z|² = a² + b²"],"t2":["A. Perkalian komponen cukup menentukan modulus.","B. z z* = a² + b² merupakan bilangan real nonnegatif.","C. Konjugat tidak mengubah tanda bagian imajiner dalam hasil kali.","D. Modulus tidak melibatkan kuadrat."],"kunci_t1":3,"kunci_t2":1,"fokus":"Salah menggunakan konjugat kompleks."},{"paket":2,"aspek":"Prediksi","soal":"Fungsi gelombang harmonik e^(i(kx − ωt)) sering digunakan karena ....","t1":["A. Fase tidak berubah terhadap x atau t","B. Eksponensial kompleks menghilangkan superposisi","C. Turunan ruang dan waktu menghasilkan faktor ik dan −iω","D. Nilai fungsi selalu real"],"t2":["A. Eksponensial kompleks merupakan eigenfungsi operator turunan dan mempermudah representasi fase.","B. Fungsi kompleks selalu bernilai real.","C. Fase konstan berarti tidak ada gelombang.","D. Bilangan kompleks menghalangi superposisi."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak memahami representasi kompleks gelombang."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Jika amplitudo probabilitas ψ kompleks, rapat probabilitas Born diberikan oleh ....","t1":["A. 1/ψ","B. ψ*ψ = |ψ|²","C. ψ² tanpa konjugasi","D. Bagian imajiner ψ saja"],"t2":["A. Kuadrat kompleks dapat kompleks dan bukan probabilitas langsung.","B. Bagian imajiner saja menentukan peluang umum.","C. Kebalikan amplitudo merupakan rapat peluang.","D. Aturan Born memakai modulus kuadrat agar peluang real dan nonnegatif."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi interpretasi amplitudo kompleks."}]},{"id":"fis-20","no":20,"bidang":"Fisika","judul":"Fenomena Kuantum","keywords":["kuantum","foton","fotolistrik","heisenberg","celah ganda"],"catatan_smp":"Versi SMP menilai intuisi awal tentang cahaya, atom, dan probabilitas; rumus kuantum formal hanya digunakan pada SMA/PT.","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada percobaan celah ganda, elektron dikirim satu per satu dan membentuk pola interferensi setelah banyak deteksi. Hal ini menunjukkan ....","t1":["A. Setiap elektron harus berupa bola klasik yang membelah","B. Elektron saling bertumbukan di udara","C. Pola terbentuk karena layar bergelombang","D. Amplitudo kuantum dapat berinterferensi"],"t2":["A. Layar menentukan pola secara mekanik.","B. Penjumlahan amplitudo untuk alternatif lintasan menghasilkan interferensi meski deteksi partikel bersifat lokal.","C. Partikel klasik yang tidak berinteraksi tidak menghasilkan pola interferensi.","D. Interferensi memerlukan elektron datang bersamaan."],"kunci_t1":3,"kunci_t2":1,"fokus":"Menyederhanakan dualitas gelombang-partikel."},{"paket":2,"aspek":"Prediksi","soal":"Energi cahaya pada foton bergantung pada frekuensi. Cahaya berfrekuensi lebih tinggi memiliki foton dengan ....","t1":["A. Energi sama untuk semua frekuensi","B. Massa diam lebih besar","C. Energi lebih besar","D. Energi lebih kecil"],"t2":["A. Energi foton E = hf sehingga sebanding dengan frekuensi.","B. Energi foton bergantung hanya intensitas.","C. Frekuensi lebih tinggi berarti energi lebih kecil.","D. Foton memiliki massa diam yang menentukan energi."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi energi foton."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dalam model sederhana atom, elektron tidak dapat memiliki sembarang energi melainkan ....","t1":["A. Energi sama dengan inti untuk semua keadaan","B. Keadaan energi tertentu yang terkuantisasi","C. Semua nilai energi kontinu tanpa batasan","D. Energi nol di semua orbit"],"t2":["A. Semua sistem kuantum selalu memiliki spektrum kontinu.","B. Elektron tidak memiliki energi.","C. Energi elektron tidak bergantung keadaan.","D. Sistem terikat kuantum memiliki keadaan eigen energi diskret pada kondisi tertentu."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi kuantisasi energi."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Dalam efek fotolistrik, jika frekuensi cahaya di bawah frekuensi ambang, peningkatan intensitas ....","t1":["A. Pasti menghasilkan emisi elektron","B. Mengubah fungsi kerja logam menjadi nol","C. Tidak menyebabkan elektron terlepas pada model satu-foton","D. Selalu meningkatkan energi kinetik maksimum elektron"],"t2":["A. Energi setiap foton hf tetap di bawah fungsi kerja; penambahan jumlah foton tidak menaikkan energi per foton.","B. Intensitas menentukan energi masing-masing foton.","C. Jumlah foton yang banyak selalu cukup untuk mengeluarkan elektron dalam model satu-foton.","D. Fungsi kerja hilang jika intensitas cukup besar."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi intensitas-frekuensi efek fotolistrik."},{"paket":2,"aspek":"Prediksi","soal":"Prinsip ketidakpastian Heisenberg untuk posisi dan momentum menyatakan ....","t1":["A. Ketidakpastian semata-mata akibat alat ukur kasar","B. ΔxΔp ≥ ħ/2","C. ΔxΔp = 0","D. Δx = Δp untuk semua partikel"],"t2":["A. Posisi dan momentum dapat diketahui tepat bersamaan.","B. Ketidakpastian adalah kesalahan eksperimen saja.","C. Besaran ketidakpastian harus sama.","D. Ketidakpastian merupakan batas struktur keadaan kuantum, bukan hanya keterbatasan instrumen."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi prinsip ketidakpastian."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Untuk partikel dalam kotak satu dimensi tak hingga, tingkat energi ....","t1":["A. Diskret dan meningkat sebanding n²","B. Kontinu dan tidak bergantung panjang kotak","C. Sama untuk semua n","D. Menurun saat n meningkat"],"t2":["A. Semua keadaan eigen memiliki energi sama.","B. Energi menurun dengan bilangan kuantum.","C. Kondisi batas menghasilkan bilangan gelombang terkuantisasi dan E_n ∝ n²/L².","D. Energi partikel bebas dan terkurung selalu kontinu."],"kunci_t1":0,"kunci_t2":2,"fokus":"Tidak memahami kuantisasi pada sistem terikat."}]},{"id":"bio-01","no":1,"bidang":"Biologi","judul":"Genetika Dasar","keywords":["genetika dasar","mendel","alel","dominan","resesif"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada tanaman, alel T menyebabkan batang tinggi dan dominan terhadap t (pendek). Persilangan Tt × tt menghasilkan peluang tanaman pendek ....","t1":["A. 25%","B. 100%","C. 50%","D. 0%"],"t2":["A. Gamet induk Tt adalah T dan t, sedangkan induk tt hanya t; setengah keturunan tt.","B. Alel dominan selalu menghilangkan alel resesif.","C. Induk tinggi pasti menghasilkan seluruh keturunan tinggi.","D. Alel resesif hanya diwariskan induk betina."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi dominansi dan peluang pewarisan."},{"paket":2,"aspek":"Prediksi","soal":"Anak memperoleh satu salinan gen untuk suatu lokus dari ....","t1":["A. Lingkungan langsung","B. Masing-masing orang tua biologis","C. Hanya ibu","D. Hanya ayah"],"t2":["A. Semua gen diwariskan hanya melalui ovum.","B. Sel sperma tidak membawa gen.","C. Lingkungan menggantikan alel orang tua.","D. Pada pewarisan seksual, satu alel autosomal umumnya berasal dari setiap orang tua."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak memahami kontribusi kedua orang tua."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dua orang tua tidak menunjukkan kelainan resesif autosomal, tetapi memiliki anak dengan kelainan tersebut. Kemungkinan genotipe orang tua adalah ....","t1":["A. Keduanya heterozigot pembawa","B. Keduanya homozigot dominan","C. Salah satu pasti tidak memiliki alel","D. Keduanya homozigot resesif"],"t2":["A. Genotipe homozigot dominan menghasilkan keturunan resesif.","B. Kelainan resesif hanya muncul karena mutasi baru.","C. Anak resesif dapat menerima alel resesif dari kedua orang tua pembawa yang fenotipnya normal.","D. Alel resesif tidak dapat diturunkan oleh orang normal."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi pembawa sifat resesif."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Persilangan AaBb × AaBb dengan asortasi bebas menghasilkan peluang aabb sebesar ....","t1":["A. 3/16","B. 1/16","C. 1/4","D. 1/8"],"t2":["A. Peluang kedua lokus dijumlahkan.","B. Peluang satu alel resesif sama dengan peluang dua lokus resesif.","C. Peluang aabb sama dengan rasio fenotipe dominan.","D. Peluang aa = 1/4 dan bb = 1/4; keduanya independen sehingga 1/16."],"kunci_t1":1,"kunci_t2":3,"fokus":"Kesalahan peluang dihibrid."},{"paket":2,"aspek":"Prediksi","soal":"Jika suatu sifat terpaut kromosom X bersifat resesif, laki-laki lebih sering menampakkan sifat tersebut karena ....","t1":["A. Laki-laki hanya memiliki satu kromosom X sehingga alel resesif pada X terekspresi","B. Laki-laki memiliki dua kromosom X","C. Kromosom Y selalu membawa alel dominan","D. Alel resesif hanya aktif pada laki-laki karena hormon"],"t2":["A. Kromosom Y menutupi alel resesif X.","B. Dominansi ditentukan hanya hormon.","C. Laki-laki XY hemizigot untuk banyak gen pada X, sehingga tidak memiliki alel kedua yang menutupi alel resesif.","D. Laki-laki memiliki dua salinan gen X."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi pewarisan terpaut X."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pemetaan gen menggunakan frekuensi rekombinasi. Frekuensi rekombinasi 12% menunjukkan jarak peta sekitar ....","t1":["A. 6 cM","B. 24 cM","C. 88 cM","D. 12 cM"],"t2":["A. Jarak peta kebalikan rekombinasi.","B. Untuk frekuensi rekombinasi rendah, 1% rekombinasi diperkirakan setara 1 cM.","C. Jarak peta setengah frekuensi.","D. Frekuensi harus dikurangi dari 100%."],"kunci_t1":3,"kunci_t2":1,"fokus":"Salah membaca frekuensi rekombinasi."}]},{"id":"bio-02","no":2,"bidang":"Biologi","judul":"Genetika Lanjut","keywords":["genetika lanjut","pautan","pindah silang","mutasi","epigenetik","hardy-weinberg"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Jika dua gen diwariskan bersama lebih sering daripada kombinasi acaknya, kemungkinan kedua gen ....","t1":["A. Hanya diwariskan melalui sitoplasma","B. Terpaut pada kromosom yang sama","C. Selalu berada pada kromosom berbeda","D. Tidak memiliki alel"],"t2":["A. Gen pada kromosom berbeda selalu terpaut.","B. Gen yang terpaut tidak memiliki alel.","C. Semua gen diwariskan melalui mitokondria.","D. Gen pada kromosom yang sama cenderung diwariskan bersama, kecuali dipisahkan rekombinasi."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi pautan gen."},{"paket":2,"aspek":"Prediksi","soal":"Ketika kromosom homolog bertukar segmen pada meiosis, peristiwa itu disebut ....","t1":["A. Pindah silang","B. Replikasi DNA","C. Transkripsi","D. Translasi"],"t2":["A. Transkripsi menukar segmen kromosom.","B. Translasi berlangsung di kromosom.","C. Pindah silang terjadi antara kromatid non-saudara kromosom homolog pada profase I meiosis.","D. Pindah silang menggandakan seluruh genom."],"kunci_t1":0,"kunci_t2":2,"fokus":"Mencampur proses molekuler dan meiosis."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Mutasi pada sel tubuh umumnya ....","t1":["A. Selalu diwariskan ke semua keturunan","B. Mengubah semua sel tubuh secara serentak","C. Tidak dapat memengaruhi fungsi sel","D. Tidak diwariskan kepada keturunan melalui gamet"],"t2":["A. Mutasi selalu netral dan tanpa efek.","B. Mutasi somatik terjadi pada garis sel tubuh, bukan garis germinal yang menghasilkan gamet.","C. Semua mutasi otomatis masuk ke gamet.","D. Mutasi pada satu sel mengubah seluruh organisme."],"kunci_t1":3,"kunci_t2":1,"fokus":"Tidak membedakan mutasi somatik dan germinal."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada organisme diploid, nondisjunction meiosis I menghasilkan gamet dengan jumlah kromosom ....","t1":["A. n + 1 atau n − 1","B. Semua n normal","C. Semua 2n","D. Hanya n + 2"],"t2":["A. Nondisjunction menggandakan seluruh genom menjadi 2n pada semua gamet.","B. Hanya satu gamet terpengaruh.","C. Kegagalan pemisahan kromosom homolog pada meiosis I membuat semua gamet hasilnya aneuploid (n + 1 atau n − 1).","D. Meiosis I tidak memisahkan kromatid saudara dan semua gamet tetap normal."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi nondisjunction."},{"paket":2,"aspek":"Prediksi","soal":"Regulasi ekspresi gen eukariotik dapat terjadi pada tingkat epigenetik melalui ....","t1":["A. Penggantian semua basa DNA dengan RNA","B. Peleburan kromosom menjadi protein","C. Penghentian seluruh replikasi sel","D. Modifikasi histon dan metilasi DNA"],"t2":["A. Regulasi gen hanya terjadi setelah translasi.","B. Modifikasi kromatin memengaruhi akses faktor transkripsi tanpa mengubah urutan basa DNA.","C. Epigenetik selalu mengubah urutan nukleotida.","D. Histon tidak berinteraksi dengan DNA."],"kunci_t1":3,"kunci_t2":1,"fokus":"Tidak memahami regulasi epigenetik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dalam populasi besar yang memenuhi kesetimbangan Hardy-Weinberg, frekuensi heterozigot adalah ....","t1":["A. q²","B. p + q","C. 2pq","D. p²"],"t2":["A. Frekuensi genotipe heterozigot pada dua alel adalah 2pq dengan p + q = 1.","B. p² merupakan heterozigot.","C. q² merupakan frekuensi alel resesif saja.","D. p + q adalah frekuensi seluruh genotipe heterozigot."],"kunci_t1":2,"kunci_t2":0,"fokus":"Salah menggunakan persamaan Hardy-Weinberg."}]},{"id":"bio-03","no":3,"bidang":"Biologi","judul":"Virus","keywords":["virus","retrovirus","lisogenik","litik","bakteriofag","antigen"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Virus influenza hanya dapat memperbanyak diri di dalam sel inang karena ....","t1":["A. Memanfaatkan mesin sintesis dan metabolisme sel inang","B. Memiliki seluruh organel untuk hidup mandiri","C. Membelah diri seperti bakteri di udara","D. Menghasilkan makanan melalui fotosintesis"],"t2":["A. Replikasi virus adalah pembelahan biner.","B. Virus merupakan organisme fotosintetik.","C. Virus tidak memiliki sistem seluler lengkap untuk replikasi mandiri.","D. Virus memiliki ribosom dan mitokondria lengkap."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi sifat aseluler virus."},{"paket":2,"aspek":"Prediksi","soal":"Antibiotik tidak efektif untuk mengobati infeksi virus karena ....","t1":["A. Virus memiliki dinding sel peptidoglikan lebih kuat","B. Virus tidak memiliki materi genetik","C. Antibiotik hanya bekerja pada sel tumbuhan","D. Target antibiotik umumnya proses/struktur khas bakteri"],"t2":["A. Antibiotik khusus bekerja pada kloroplas.","B. Virus tidak memiliki struktur bakteri seperti ribosom dan dinding peptidoglikan yang menjadi sasaran banyak antibiotik.","C. Antibiotik selalu membunuh semua patogen.","D. Virus tidak membawa asam nukleat."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi penggunaan antibiotik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Materi genetik virus dapat berupa ....","t1":["A. Hanya protein","B. Hanya lipid","C. DNA atau RNA","D. Hanya DNA dan RNA sekaligus pada semua virus"],"t2":["A. Genom virus dapat berupa DNA atau RNA, dengan variasi untai dan bentuk.","B. Semua virus memiliki dua jenis genom sekaligus.","C. Kapsid merupakan materi genetik.","D. Virus tidak memiliki asam nukleat."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi komposisi virus."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Retrovirus menggunakan enzim transkriptase balik untuk ....","t1":["A. Menyintesis RNA dari protein","B. Menggandakan kapsid menjadi DNA","C. Memotong DNA inang menjadi asam amino","D. Menyintesis DNA dari cetakan RNA"],"t2":["A. DNA diubah menjadi asam amino.","B. Reverse transcriptase mengubah informasi RNA menjadi DNA yang dapat berintegrasi atau ditranskripsi.","C. Informasi genetik mengalir hanya protein ke RNA.","D. Kapsid merupakan cetakan DNA."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi aliran informasi genetik virus."},{"paket":2,"aspek":"Prediksi","soal":"Pada siklus lisogenik bakteriofag, genom virus ....","t1":["A. Tidak memasuki sel inang","B. Berubah menjadi organel bakteri","C. Dapat berintegrasi ke genom bakteri sebagai profag","D. Langsung melisis sel pada semua keadaan"],"t2":["A. Genom fag dapat berada laten sebagai bagian DNA bakteri dan bereplikasi bersama genom inang.","B. Lisogenik dan litik merupakan proses identik.","C. Virus tidak memasukkan genom ke sel.","D. Profag adalah organel yang menghasilkan ATP."],"kunci_t1":2,"kunci_t2":0,"fokus":"Tidak membedakan siklus litik dan lisogenik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Perubahan antigen permukaan virus influenza dapat menyulitkan respons imun karena ....","t1":["A. Virus kehilangan seluruh protein permukaan","B. Antibodi yang terbentuk sebelumnya mungkin mengenali antigen dengan kurang efektif","C. Antibodi berubah menjadi virus baru","D. Sel imun berhenti memiliki reseptor"],"t2":["A. Antibodi secara langsung berubah menjadi genom virus.","B. Reseptor imun tidak pernah mengenali antigen.","C. Virus tanpa protein permukaan tetap bereplikasi dengan cara sama.","D. Variasi antigenik mengubah epitop sehingga pengenalan oleh antibodi dapat berkurang."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi variasi antigenik dan imunitas."}]},{"id":"bio-04","no":4,"bidang":"Biologi","judul":"Sel Makhluk Hidup (2D & 3D)","keywords":["sel","organel","golgi","membran","retikulum","mikroskop"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Sel tumbuhan tampak memiliki dinding sel, kloroplas, dan vakuola besar. Struktur yang memberi kekuatan mekanik utama adalah ....","t1":["A. Kloroplas","B. Ribosom","C. Nukleolus","D. Dinding sel"],"t2":["A. Nukleolus mengatur tekanan turgor.","B. Dinding sel tersusun terutama dari selulosa dan membantu mempertahankan bentuk serta ketahanan mekanik.","C. Kloroplas menyusun lapisan pelindung luar.","D. Ribosom membentuk kerangka sel."],"kunci_t1":3,"kunci_t2":1,"fokus":"Mencampur fungsi organel."},{"paket":2,"aspek":"Prediksi","soal":"Dalam model 3D sel, organel yang tampak seperti tumpukan kantong pipih dan berperan memodifikasi serta mengemas protein adalah ....","t1":["A. Lisosom","B. Sentriol","C. Badan Golgi","D. Mitokondria"],"t2":["A. Badan Golgi memodifikasi, menyortir, dan mengemas molekul untuk tujuan tertentu.","B. Mitokondria mengemas protein untuk sekresi.","C. Lisosom melakukan fotosintesis.","D. Sentriol menyintesis protein sekretori."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi bentuk dan fungsi organel."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Sel darah merah manusia matang tidak memiliki inti. Dampaknya adalah ....","t1":["A. Tidak dapat mengikat oksigen","B. Ruang lebih besar untuk hemoglobin, tetapi tidak dapat membelah atau memperbaiki diri seperti sel berinti","C. Mampu membelah lebih cepat","D. Dapat melakukan fotosintesis"],"t2":["A. Tanpa inti sel tidak memiliki fungsi.","B. Sel darah merah menggunakan kloroplas.","C. Hemoglobin hanya disimpan di inti.","D. Kehilangan inti memberi ruang bagi hemoglobin tetapi membatasi sintesis protein dan pembelahan."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak memahami adaptasi struktur-fungsi sel."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Protein yang akan disekresikan dari sel umumnya disintesis oleh ribosom yang ....","t1":["A. Berada di matriks mitokondria","B. Terletak di nukleolus","C. Terikat pada retikulum endoplasma kasar","D. Bebas di sitosol saja"],"t2":["A. Ribosom pada RE kasar mensintesis protein yang memasuki jalur sekretori.","B. Protein sekretori seluruhnya dibuat di inti.","C. Mitokondria memproduksi semua protein sekretori.","D. Nukleolus adalah tempat translasi protein."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi jalur sintesis dan sekresi protein."},{"paket":2,"aspek":"Prediksi","soal":"Membran plasma bersifat selektif permeabel terutama karena ....","t1":["A. Membran hanya dapat dilalui air","B. Lapisan ganda fosfolipid dan protein transpor mengatur perpindahan zat","C. Tersusun dari selulosa kaku tanpa pori","D. Semua molekul melewati membran bebas"],"t2":["A. Membran plasma merupakan dinding sel selulosa.","B. Semua zat bergerak bebas tanpa seleksi.","C. Hanya molekul air dapat melintasi membran.","D. Bagian hidrofobik fosfolipid membatasi zat polar, sedangkan protein kanal/pembawa memediasi transport tertentu."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak memahami model mosaik fluida."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Perbedaan utama mikroskop elektron transmisi (TEM) dan pemindaian (SEM) adalah ....","t1":["A. TEM menampilkan ultrastruktur bagian dalam irisan; SEM menampilkan permukaan/topografi","B. TEM hanya untuk organisme hidup; SEM hanya untuk sel mati","C. SEM memiliki resolusi selalu lebih tinggi dalam melihat organel internal","D. Keduanya menghasilkan citra 3D identik"],"t2":["A. SEM digunakan untuk melihat bagian dalam irisan secara transmisi.","B. Keduanya memiliki prinsip citra sama.","C. TEM melewatkan elektron melalui sampel tipis; SEM memindai permukaan dan menghasilkan informasi topografi.","D. TEM hanya mengamati permukaan."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi teknik pencitraan sel."}]},{"id":"bio-05","no":5,"bidang":"Biologi","judul":"Protista","keywords":["protista","euglena","amoeba","plasmodium","diatom","alga"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Euglena memiliki kloroplas dan dapat bergerak menggunakan flagelum. Organisme ini menunjukkan ....","t1":["A. Ciri hewan multiseluler","B. Ciri jamur yang membentuk hifa","C. Ciri fotosintetik dan motil pada satu organisme eukariotik","D. Ciri bakteri tanpa inti"],"t2":["A. Euglena merupakan protista eukariotik dengan flagelum dan kemampuan fotosintesis pada kondisi tertentu.","B. Kloroplas hanya terdapat pada tumbuhan tingkat tinggi.","C. Flagelum selalu berarti bakteri.","D. Protista selalu multiseluler."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi keragaman Protista."},{"paket":2,"aspek":"Prediksi","soal":"Amoeba bergerak dengan membentuk kaki semu. Struktur itu disebut ....","t1":["A. Hifa","B. Pseudopodia","C. Silia","D. Flagelum"],"t2":["A. Silia merupakan penjuluran lebar sementara.","B. Flagelum merupakan gerak aliran sitoplasma tanpa struktur.","C. Hifa merupakan alat gerak Amoeba.","D. Pseudopodia merupakan penjuluran sitoplasma untuk pergerakan dan penangkapan makanan."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi alat gerak protista."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Protista mirip jamur dapat berperan sebagai pengurai karena ....","t1":["A. Menguraikan bahan organik dan menyerap hasilnya","B. Menghasilkan makanan dengan fotosintesis saja","C. Tidak berinteraksi dengan bahan organik","D. Selalu menjadi predator vertebrata"],"t2":["A. Semua protista berfotosintesis.","B. Protista tidak memiliki peran ekologi.","C. Sebagian protista mirip jamur bersifat saprotrof pada bahan organik.","D. Pengurai hanya bakteri dan hewan."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi peran ekologis protista."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada Plasmodium, reproduksi seksual utama berlangsung di ....","t1":["A. Air tawar","B. Nyamuk Anopheles betina","C. Eritrosit manusia","D. Hati manusia"],"t2":["A. Semua fase seksual malaria berlangsung dalam eritrosit manusia.","B. Nyamuk hanya menjadi tempat penyimpanan parasit.","C. Plasmodium bereproduksi seksual di air.","D. Siklus seksual Plasmodium berlangsung di tubuh nyamuk vektor; manusia menjadi tempat fase aseksual."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi daur hidup Plasmodium."},{"paket":2,"aspek":"Prediksi","soal":"Diatom memiliki dinding sel khas yang tersusun dari ....","t1":["A. Silika","B. Kitin","C. Selulosa murni","D. Peptidoglikan"],"t2":["A. Dindingnya sama dengan bakteri.","B. Diatom tidak memiliki dinding sel.","C. Frustul diatom tersusun dari silika dan memiliki dua bagian yang saling menutup.","D. Diatom merupakan jamur berkitin."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi struktur diatom."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Ledakan populasi alga tertentu di perairan dapat menurunkan oksigen terlarut setelah biomassa mati karena ....","t1":["A. Fotosintesis terus meningkat saat alga mati","B. Alga mengubah oksigen menjadi nitrogen secara langsung","C. Cahaya menghilangkan seluruh oksigen","D. Penguraian oleh mikroorganisme menggunakan oksigen"],"t2":["A. Cahaya mengikat oksigen secara kimia.","B. Respirasi dan dekomposisi biomassa meningkatkan kebutuhan oksigen biologis.","C. Kematian alga selalu menambah oksigen.","D. Oksigen terlarut tidak dipengaruhi dekomposisi."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi eutrofikasi dan oksigen terlarut."}]},{"id":"bio-06","no":6,"bidang":"Biologi","judul":"Kingdom Animalia","keywords":["animalia","vertebrata","annelida","chordata","deuterostomia","serangga"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Hewan yang memiliki tulang belakang termasuk kelompok ....","t1":["A. Cnidaria","B. Vertebrata","C. Invertebrata","D. Porifera"],"t2":["A. Semua hewan memiliki tulang belakang.","B. Vertebrata berarti hewan bertubuh lunak.","C. Porifera merupakan kelompok vertebrata.","D. Vertebrata memiliki kolumna vertebralis; banyak hewan lain tidak memilikinya."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi klasifikasi hewan."},{"paket":2,"aspek":"Prediksi","soal":"Cacing tanah memiliki tubuh bersegmen. Ciri tersebut mengarah pada filum ....","t1":["A. Annelida","B. Nematoda","C. Platyhelminthes","D. Mollusca"],"t2":["A. Platyhelminthes memiliki tubuh silindris bersegmen.","B. Mollusca selalu memiliki segmen berulang.","C. Annelida memiliki segmentasi tubuh yang jelas.","D. Nematoda memiliki tubuh bersegmen."],"kunci_t1":0,"kunci_t2":2,"fokus":"Salah mengidentifikasi ciri filum."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Serangga memiliki tiga pasang kaki dan tubuh umumnya terbagi menjadi ....","t1":["A. Kepala dan satu badan tanpa segmen","B. Sefalotoraks dan ekor saja","C. Kepala, dada, dan empat ruas kaki","D. Kepala, toraks, dan abdomen"],"t2":["A. Kaki serangga melekat pada abdomen.","B. Rencana tubuh serangga khas terdiri atas kepala, toraks, abdomen dan tiga pasang kaki pada toraks.","C. Semua Arthropoda memiliki empat pasang kaki.","D. Serangga tidak memiliki segmentasi tubuh."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi ciri kelas Insecta."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Ciri utama chordata setidaknya pada satu tahap perkembangan adalah ....","t1":["A. Notokorda","B. Eksoskeleton kitin","C. Sistem ambulakral","D. Sel penyengat"],"t2":["A. Sistem ambulakral adalah ciri semua vertebrata.","B. Sel penyengat merupakan karakter chordata.","C. Chordata memiliki notokorda, tali saraf dorsal berongga, celah faring, dan ekor pascaanal pada suatu tahap.","D. Notokorda hanya ada pada Arthropoda."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi karakter diagnostik Chordata."},{"paket":2,"aspek":"Prediksi","soal":"Pada filogeni hewan, kemiripan embrional dapat membantu klasifikasi karena ....","t1":["A. Selalu membuktikan dua hewan satu spesies","B. Tidak dipengaruhi sejarah evolusi","C. Hanya menunjukkan habitat yang sama","D. Dapat mencerminkan homologi dan kekerabatan evolusioner"],"t2":["A. Habitat menentukan seluruh struktur embrio.","B. Karakter perkembangan yang homolog dapat menjadi bukti hubungan evolusi, jika dianalisis bersama data lain.","C. Kemiripan embrio selalu berarti spesies identik.","D. Perkembangan embrio tidak terkait kekerabatan."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi bukti filogenetik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Hewan deuterostomia ditandai oleh pola perkembangan ketika ....","t1":["A. Tidak mengalami gastrulasi","B. Tidak membentuk rongga tubuh","C. Blastopor umumnya berkembang menjadi anus","D. Blastopor selalu menjadi mulut"],"t2":["A. Pada deuterostomia, blastopor umumnya menjadi anus dan mulut terbentuk kemudian.","B. Protostomia dan deuterostomia memiliki perkembangan identik.","C. Deuterostomia tidak mengalami pembentukan lapisan embrional.","D. Semua hewan deuterostomia tidak memiliki rongga tubuh."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi perkembangan embrio hewan."}]},{"id":"bio-07","no":7,"bidang":"Biologi","judul":"Sistem Gerak (2D & 3D)","keywords":["sistem gerak","otot","tulang","sarkomer","tendon","sendi"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Saat lengan bawah ditekuk, bisep berkontraksi dan trisep relaksasi. Kedua otot disebut ....","t1":["A. Antagonis","B. Sinergis","C. Involunter","D. Polos"],"t2":["A. Otot rangka merupakan otot polos.","B. Otot tidak bekerja melalui sendi.","C. Otot antagonis menghasilkan gerak berlawanan pada sendi.","D. Otot sinergis selalu bekerja berlawanan."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi pasangan otot."},{"paket":2,"aspek":"Prediksi","soal":"Tulang panjang dapat tumbuh memanjang terutama pada ....","t1":["A. Periosteum saja","B. Rongga sumsum","C. Tendon","D. Lempeng epifisis"],"t2":["A. Periosteum hanya membuat tulang memanjang.","B. Lempeng epifisis merupakan daerah pertumbuhan panjang tulang melalui pembelahan dan osifikasi.","C. Tendon menghasilkan pemanjangan tulang.","D. Rongga sumsum menjadi tempat pertumbuhan panjang."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi pertumbuhan tulang."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada model rangka 3D, jaringan yang menghubungkan otot ke tulang adalah ....","t1":["A. Kartilago artikular","B. Sumsum tulang","C. Tendon","D. Ligamen"],"t2":["A. Tendon menghubungkan otot dengan tulang; ligamen menghubungkan tulang dengan tulang.","B. Ligamen menghubungkan otot ke tulang.","C. Kartilago menghubungkan otot ke tulang.","D. Sumsum tulang membentuk sendi."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi jaringan penyusun sistem gerak."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada sarkomer yang berkontraksi, perubahan yang benar adalah ....","t1":["A. Pita A menyempit hingga hilang","B. Filamen aktin dan miosin memendek","C. Garis Z saling menjauh","D. Garis Z mendekat, pita I dan zona H menyempit; pita A relatif tetap"],"t2":["A. Kontraksi memperlebar zona H.","B. Filamen bergeser satu sama lain; panjang filamen tidak berubah, tetapi tumpang tindih meningkat.","C. Pita A merepresentasikan panjang aktin saja.","D. Filamen protein memendek secara fisik."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi model filamen geser."},{"paket":2,"aspek":"Prediksi","soal":"Osteoporosis meningkatkan risiko fraktur karena ....","t1":["A. Produksi sel darah merah selalu meningkat","B. Kartilago berubah menjadi tendon","C. Massa dan mikroarsitektur tulang menurun","D. Tulang menjadi terlalu padat dan elastis"],"t2":["A. Kehilangan massa tulang dan perubahan mikroarsitektur menurunkan kekuatan mekanik.","B. Osteoporosis berarti pertumbuhan tulang berlebihan.","C. Kekuatan tulang tidak berkaitan dengan mikroarsitektur.","D. Tendon menggantikan jaringan tulang."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi hubungan struktur dan kekuatan tulang."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Gaya otot menghasilkan momen pada sendi yang bergantung pada ....","t1":["A. Frekuensi impuls saraf saja","B. Besar gaya dan lengan momen terhadap sumbu sendi","C. Besar massa otot saja","D. Panjang tulang tanpa arah gaya"],"t2":["A. Torsi sama dengan massa otot.","B. Arah gaya tidak memengaruhi momen.","C. Frekuensi saraf langsung sama dengan torsi.","D. Momen gaya adalah perkalian gaya dengan lengan momen tegak lurus terhadap sumbu."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak mengintegrasikan biomekanika rotasi."}]},{"id":"bio-08","no":8,"bidang":"Biologi","judul":"Sistem Pencernaan dan Nutrisi","keywords":["pencernaan","nutrisi","enzim","usus","insulin","vitamin"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pencernaan pati dimulai di mulut oleh enzim ....","t1":["A. Pepsin","B. Lipase pankreas","C. Tripsin","D. Amilase saliva"],"t2":["A. Tripsin bekerja pada pati.","B. Amilase saliva menghidrolisis ikatan pada pati menjadi molekul lebih sederhana.","C. Pepsin mencerna karbohidrat.","D. Lipase bekerja utama pada protein."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi enzim pencernaan."},{"paket":2,"aspek":"Prediksi","soal":"Sebagian besar penyerapan nutrien hasil pencernaan berlangsung di ....","t1":["A. Kerongkongan","B. Usus besar","C. Usus halus","D. Lambung"],"t2":["A. Vili dan mikrovili memperluas permukaan absorpsi usus halus.","B. Lambung memiliki permukaan utama untuk semua nutrien.","C. Kerongkongan menyerap sebagian besar zat makanan.","D. Usus besar menyerap sebagian besar asam amino dan glukosa."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi lokasi absorpsi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Protein dalam makanan terutama dibutuhkan untuk ....","t1":["A. Menggantikan seluruh fungsi vitamin","B. Pertumbuhan dan perbaikan jaringan serta sintesis molekul fungsional","C. Sumber energi satu-satunya","D. Membentuk oksigen di paru"],"t2":["A. Protein hanya berfungsi sebagai bahan bakar.","B. Protein membentuk gas oksigen.","C. Vitamin dapat selalu menggantikan asam amino esensial.","D. Asam amino menjadi bahan pembangun protein tubuh, enzim, dan molekul lain."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi fungsi makronutrien."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada usus halus, asam lemak rantai panjang dan monogliserida umumnya ....","t1":["A. Diubah menjadi asam amino","B. Tidak dapat melewati membran sel","C. Diserap ke enterosit, dirakit menjadi trigliserida, lalu dikemas dalam kilomikron","D. Langsung masuk kapiler darah sebagai glukosa"],"t2":["A. Lipid rantai panjang dikemas sebagai kilomikron dan masuk ke pembuluh limfa sebelum sirkulasi darah.","B. Semua lipid masuk kapiler sebagai molekul utuh.","C. Lipid dicerna menjadi asam amino.","D. Enterosit tidak melakukan pemrosesan lipid."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi absorpsi dan transport lipid."},{"paket":2,"aspek":"Prediksi","soal":"Vitamin larut lemak (A, D, E, K) berbeda dari vitamin larut air karena ....","t1":["A. Hanya disintesis oleh bakteri usus","B. Absorpsinya berkaitan dengan penyerapan lipid dan dapat disimpan lebih lama","C. Semuanya langsung diekskresikan melalui urin","D. Tidak memerlukan pencernaan lemak"],"t2":["A. Vitamin larut lemak selalu mudah larut dalam plasma.","B. Penyerapan vitamin tidak berkaitan dengan lipid.","C. Vitamin larut lemak semuanya disintesis tubuh.","D. Vitamin larut lemak diserap bersama lipid dan dapat tersimpan pada jaringan, sehingga berisiko akumulasi."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi klasifikasi dan absorpsi vitamin."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Peningkatan glukosa darah setelah makan merangsang sel beta pankreas melepaskan insulin yang ....","t1":["A. Meningkatkan pengambilan glukosa oleh jaringan dan penyimpanan sebagai glikogen","B. Meningkatkan glukoneogenesis hati","C. Menghambat seluruh pengambilan glukosa","D. Mengubah glukosa menjadi protein secara langsung"],"t2":["A. Insulin menutup seluruh transporter glukosa.","B. Glukosa langsung menjadi protein tanpa metabolisme.","C. Insulin mendukung uptake glukosa pada jaringan responsif dan proses penyimpanan glikogen.","D. Insulin menaikkan glukosa darah dengan memecah glikogen."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi regulasi homeostasis glukosa."}]},{"id":"bio-09","no":9,"bidang":"Biologi","judul":"Sistem Pertukaran Gas (2D & 3D)","keywords":["pertukaran gas","pernapasan","alveolus","hemoglobin","efek bohr","ventilasi"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada paru-paru, oksigen berpindah dari alveolus ke kapiler karena ....","t1":["A. Oksigen dipompa aktif oleh silia","B. Hemoglobin mendorong oksigen ke alveolus","C. Tekanan parsial O₂ lebih tinggi di alveolus","D. Tekanan parsial O₂ lebih tinggi di darah vena"],"t2":["A. Gas berdifusi mengikuti gradien tekanan parsial melintasi membran respirasi.","B. Gas bergerak dari tekanan parsial rendah ke tinggi tanpa energi.","C. Pertukaran gas memerlukan pompa silia.","D. Hemoglobin mengalirkan O₂ keluar paru."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi difusi gas."},{"paket":2,"aspek":"Prediksi","soal":"Dinding alveolus sangat tipis dan jumlahnya banyak agar ....","t1":["A. Oksigen disimpan sebagai cairan","B. Luas permukaan besar dan jarak difusi pendek","C. Tekanan udara meningkat tanpa batas","D. Paru-paru menjadi kaku"],"t2":["A. Difusi lebih cepat jika jarak lebih panjang.","B. Alveolus harus kaku untuk menahan gas.","C. Oksigen diubah menjadi cairan di alveolus.","D. Luas permukaan luas dan penghalang tipis memfasilitasi pertukaran gas."],"kunci_t1":1,"kunci_t2":3,"fokus":"Tidak memahami adaptasi struktur-fungsi paru."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Saat diafragma berkontraksi ketika inspirasi, volume rongga dada ....","t1":["A. Bertambah dan tekanan intrapulmonal turun","B. Berkurang dan tekanan naik","C. Tetap karena paru pasif","D. Menjadi nol"],"t2":["A. Udara masuk karena paru menyedot aktif tanpa perubahan tekanan.","B. Tekanan tidak berubah selama ventilasi.","C. Kontraksi diafragma memperbesar volume toraks sehingga tekanan intrapulmonal turun dan udara masuk.","D. Volume toraks menurun pada inspirasi normal."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi mekanika ventilasi."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Efek Bohr menjelaskan bahwa peningkatan CO₂ dan H⁺ di jaringan aktif menyebabkan hemoglobin ....","t1":["A. Tidak dapat berikatan dengan gas","B. Menurunkan afinitas terhadap O₂ sehingga lebih mudah melepasnya","C. Mengikat O₂ lebih kuat","D. Mengubah O₂ menjadi CO₂"],"t2":["A. Hemoglobin mengikat O₂ lebih kuat ketika pH turun.","B. Oksigen secara kimiawi berubah menjadi karbon dioksida pada hemoglobin.","C. Afinitas Hb tidak dipengaruhi pH.","D. pH lebih rendah dan CO₂ lebih tinggi menggeser kurva disosiasi ke kanan, memfasilitasi pelepasan O₂."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi kurva disosiasi Hb-O₂."},{"paket":2,"aspek":"Prediksi","soal":"Pada jaringan, CO₂ terutama diangkut dalam darah dalam bentuk ....","t1":["A. Ion bikarbonat","B. Gas terlarut saja","C. Terikat seluruhnya pada hemoglobin sebagai karbamino","D. Asam karbonat murni tanpa disosiasi"],"t2":["A. Seluruh CO₂ terikat pada hemoglobin.","B. CO₂ hanya diangkut sebagai gas terlarut.","C. Sebagian besar CO₂ dikonversi menjadi bikarbonat dalam eritrosit melalui karbonat anhidrase.","D. CO₂ tidak bereaksi dengan air."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi transport karbon dioksida."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada gangguan difusi, penebalan membran alveolus-kapiler akan ....","t1":["A. Meningkatkan difusi karena jalur lebih panjang","B. Tidak memengaruhi pertukaran gas","C. Mengubah difusi menjadi transpor aktif","D. Menurunkan laju difusi gas jika faktor lain tetap"],"t2":["A. Semua gas harus dipompa aktif.","B. Menurut prinsip Fick, laju difusi berbanding terbalik dengan ketebalan membran.","C. Jalur difusi lebih panjang meningkatkan laju.","D. Difusi gas tidak dipengaruhi ketebalan."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi hukum difusi."}]},{"id":"bio-10","no":10,"bidang":"Biologi","judul":"Sistem Sirkulasi","keywords":["sirkulasi","jantung","pembuluh darah","vena","arteri","sinoatrial"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Jantung manusia memiliki empat ruang. Ruang yang memompa darah beroksigen ke seluruh tubuh adalah ....","t1":["A. Atrium kiri","B. Ventrikel kiri","C. Atrium kanan","D. Ventrikel kanan"],"t2":["A. Atrium kiri memompa darah ke seluruh tubuh.","B. Ventrikel kanan memompa darah ke aorta.","C. Atrium kanan menerima darah dari paru-paru.","D. Ventrikel kiri memompa darah ke aorta dan sirkulasi sistemik."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi aliran darah jantung."},{"paket":2,"aspek":"Prediksi","soal":"Pembuluh yang membawa darah kembali menuju jantung disebut ....","t1":["A. Vena","B. Arteri","C. Kapiler","D. Limfa saja"],"t2":["A. Vena membawa darah menjauhi jantung.","B. Kapiler langsung memompa darah ke jantung.","C. Vena membawa darah menuju jantung; arteri membawa darah menjauhi jantung.","D. Arteri selalu membawa darah kaya oksigen dan vena selalu miskin oksigen."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi definisi pembuluh darah."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Sel darah merah mengangkut oksigen terutama dengan bantuan ....","t1":["A. Insulin","B. Fibrinogen","C. Antibodi","D. Hemoglobin"],"t2":["A. Antibodi mengikat O₂ untuk respirasi.","B. Hemoglobin mengikat oksigen secara reversibel pada gugus heme.","C. Insulin merupakan protein pengikat oksigen.","D. Fibrinogen mengangkut gas."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi komponen darah."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada sirkulasi sistemik, tekanan darah tertinggi umumnya ditemukan di ....","t1":["A. Aorta/arteri besar","B. Vena kava","C. Atrium kanan","D. Kapiler vena"],"t2":["A. Atrium kanan memompa darah ke seluruh tubuh.","B. Tekanan kapiler lebih tinggi daripada aorta.","C. Tekanan tinggi dihasilkan ventrikel kiri dan diteruskan ke aorta.","D. Vena kava menerima tekanan tertinggi karena menuju jantung."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi gradien tekanan sirkulasi."},{"paket":2,"aspek":"Prediksi","soal":"Pada jaringan, pertukaran cairan kapiler dipengaruhi tekanan hidrostatik dan onkotik. Reabsorpsi cenderung didukung oleh ....","t1":["A. Tekanan hidrostatik kapiler yang mendorong air keluar","B. Tekanan atmosfer saja","C. Konsentrasi eritrosit yang memompa air","D. Tekanan onkotik plasma yang menarik air ke kapiler"],"t2":["A. Eritrosit menggunakan ATP memompa air ke kapiler.","B. Protein plasma menimbulkan tekanan onkotik yang cenderung menarik air masuk ke kapiler.","C. Tekanan hidrostatik selalu menarik air masuk.","D. Atmosfer menjadi penggerak utama pertukaran transkapiler."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi gaya Starling."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada sistem konduksi jantung normal, impuls yang memulai denyut jantung berasal dari ....","t1":["A. Serabut Purkinje","B. Ventrikel kiri","C. Nodus sinoatrial","D. Nodus atrioventrikular saja"],"t2":["A. Nodus SA merupakan pemacu alami yang memulai depolarisasi atrium.","B. Serabut Purkinje memulai setiap impuls jantung normal.","C. Ventrikel memulai impuls yang menyebar ke atrium.","D. Nodus AV selalu mendahului SA."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi sistem konduksi jantung."}]},{"id":"bio-11","no":11,"bidang":"Biologi","judul":"Osmoregulasi dan Ekskresi","keywords":["osmoregulasi","ekskresi","ginjal","nefron","adh","aldosteron"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Ketika tubuh kekurangan air, urin biasanya menjadi ....","t1":["A. Lebih sedikit dan lebih pekat","B. Lebih banyak dan encer","C. Tidak mengandung zat sisa","D. Sama dengan plasma darah"],"t2":["A. Ginjal berhenti menyaring zat sisa.","B. Urin selalu identik dengan plasma.","C. Reabsorpsi air meningkat untuk mempertahankan keseimbangan cairan tubuh.","D. Tubuh membuang lebih banyak air saat dehidrasi."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi respons ginjal pada dehidrasi."},{"paket":2,"aspek":"Prediksi","soal":"Unit struktural dan fungsional ginjal disebut ....","t1":["A. Alveolus","B. Neuron","C. Vili","D. Nefron"],"t2":["A. Vili merupakan unit ekskresi.","B. Nefron melakukan filtrasi, reabsorpsi, dan sekresi untuk membentuk urin.","C. Alveolus menyaring darah di ginjal.","D. Neuron mengatur filtrasi sebagai unit ginjal."],"kunci_t1":3,"kunci_t2":1,"fokus":"Salah mengidentifikasi struktur ekskresi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Keringat membantu mengatur suhu tubuh karena penguapannya ....","t1":["A. Menghentikan aliran darah","B. Meningkatkan suhu lingkungan secara langsung","C. Mengambil kalor dari permukaan tubuh","D. Menghasilkan kalor pada kulit"],"t2":["A. Penguapan memerlukan kalor laten yang diambil dari kulit sehingga mendinginkan tubuh.","B. Perubahan cair ke gas melepaskan kalor ke kulit.","C. Keringat menurunkan suhu dengan menghilangkan darah.","D. Keringat meningkatkan suhu karena garam."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi termoregulasi melalui evaporasi."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"ADH meningkatkan reabsorpsi air terutama dengan ....","t1":["A. Menghambat permeabilitas air duktus kolektivus","B. Meningkatkan filtrasi protein plasma","C. Menutup glomerulus","D. Meningkatkan pemasangan aquaporin pada duktus kolektivus"],"t2":["A. ADH menghentikan filtrasi glomerulus sepenuhnya.","B. ADH bekerja melalui reseptor V2 dan meningkatkan aquaporin-2 pada membran apikal sel principal.","C. ADH menurunkan jumlah kanal air.","D. Protein plasma difiltrasi untuk menarik air."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi mekanisme ADH."},{"paket":2,"aspek":"Prediksi","soal":"Pada ginjal, filtrasi glomerulus terutama dipicu oleh ....","t1":["A. Tekanan udara di kandung kemih","B. Kontraksi ureter","C. Tekanan hidrostatik darah dalam kapiler glomerulus","D. Transport aktif glukosa oleh tubulus"],"t2":["A. Tekanan hidrostatik mendorong air dan solut kecil melewati penghalang filtrasi.","B. Filtrasi dilakukan oleh ATP untuk setiap molekul.","C. Kandung kemih menghasilkan tekanan filtrasi glomerulus.","D. Ureter melakukan filtrasi plasma."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi mekanisme filtrasi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Aldosteron pada nefron distal umumnya meningkatkan ....","t1":["A. Sekresi glukosa ke urin","B. Reabsorpsi Na⁺ dan sekresi K⁺","C. Ekskresi Na⁺ dan reabsorpsi K⁺","D. Filtrasi eritrosit"],"t2":["A. Aldosteron menyebabkan kehilangan natrium.","B. Eritrosit difiltrasi sebagai respons aldosteron.","C. Glukosa normalnya disekresikan ke urin.","D. Aldosteron meningkatkan kanal/transport Na⁺ dan pompa Na-K, dengan peningkatan sekresi K⁺."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi regulasi elektrolit ginjal."}]},{"id":"bio-12","no":12,"bidang":"Biologi","judul":"Sistem Reproduksi","keywords":["reproduksi","fertilisasi","menstruasi","spermatogenesis","ovulasi","pembuahan"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pembuahan pada manusia umumnya terjadi di ....","t1":["A. Uterus","B. Vagina","C. Ovarium","D. Tuba falopi"],"t2":["A. Ovarium menjadi tempat implantasi.","B. Fertilisasi umumnya berlangsung pada ampula tuba uterina.","C. Embrio terbentuk di uterus sebelum pembuahan.","D. Fertilisasi berlangsung di vagina."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi lokasi fertilisasi."},{"paket":2,"aspek":"Prediksi","soal":"Menstruasi terjadi ketika ....","t1":["A. Oosit dibuahi dan menempel","B. Folikel tidak pernah berkembang","C. Kadar hormon ovarium turun sehingga lapisan endometrium luruh","D. Kadar progesteron selalu sangat tinggi"],"t2":["A. Penurunan progesteron dan estrogen setelah tidak terjadi kehamilan memicu peluruhan endometrium.","B. Progesteron tinggi memicu peluruhan normal.","C. Implantasi menyebabkan menstruasi.","D. Menstruasi terjadi tanpa perubahan hormon."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi siklus menstruasi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Testis menghasilkan ....","t1":["A. Urine dan insulin","B. Sperma dan testosteron","C. Ovum dan estrogen utama","D. Progesteron dan ASI"],"t2":["A. Testis merupakan tempat oogenesis.","B. Estrogen saja dihasilkan testis.","C. Testis menyaring darah menjadi urin.","D. Testis memiliki tubulus seminiferus untuk spermatogenesis serta sel Leydig penghasil testosteron."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi fungsi gonad."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada spermatogenesis, satu spermatosit primer setelah meiosis menghasilkan ....","t1":["A. Satu spermatozoa diploid","B. Empat spermatosit primer","C. Empat spermatid haploid","D. Dua spermatid diploid"],"t2":["A. Meiosis I dan II menghasilkan empat sel haploid yang berdiferensiasi menjadi spermatozoa.","B. Meiosis mempertahankan ploidi diploid pada semua produk.","C. Satu spermatosit hanya menghasilkan satu sel.","D. Empat sel hasil meiosis tetap diploid."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi hasil meiosis pada gametogenesis."},{"paket":2,"aspek":"Prediksi","soal":"Lonjakan LH pada siklus ovarium dipicu terutama oleh ....","t1":["A. Pelepasan ADH oleh ginjal","B. Umpan balik positif estradiol tinggi dari folikel matang","C. Penurunan tajam FSH ke nol","D. Kadar progesteron tinggi sepanjang fase folikular"],"t2":["A. Estrogen selalu memberi umpan balik negatif.","B. Progesteron fase luteal memicu lonjakan LH praovulasi.","C. ADH merupakan hormon utama reproduksi.","D. Estradiol tinggi yang menetap menjelang ovulasi beralih menjadi umpan balik positif terhadap hipotalamus-hipofisis."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi umpan balik hormonal siklus ovarium."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada pembuahan ganda angiosperma, satu inti sperma bergabung dengan dua inti polar membentuk ....","t1":["A. Endosperma triploid","B. Zigot diploid","C. Embrio haploid","D. Kulit biji diploid"],"t2":["A. Zigot terbentuk dari dua inti polar.","B. Endosperma selalu haploid.","C. Peleburan inti sperma dengan dua inti polar menghasilkan inti endosperma primer 3n.","D. Endosperma terbentuk dari satu sperma dan ovum."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi pembuahan ganda."}]},{"id":"bio-13","no":13,"bidang":"Biologi","judul":"Sistem Saraf","keywords":["sistem saraf","neuron","refleks","sinaps","potensial aksi","mielin"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Neuron menerima rangsang dari sel lain terutama melalui ....","t1":["A. Mielin","B. Nodus Ranvier saja","C. Dendrit","D. Akson terminal saja"],"t2":["A. Dendrit umumnya menerima sinyal dan menghantarkannya menuju badan sel.","B. Akson menerima semua sinyal ke arah badan sel.","C. Mielin merupakan bagian reseptor sinaptik.","D. Nodus Ranvier menghasilkan neurotransmiter."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi struktur neuron."},{"paket":2,"aspek":"Prediksi","soal":"Gerak refleks menarik tangan dari benda panas dapat berlangsung cepat karena ....","t1":["A. Impuls tidak memerlukan neuron","B. Integrasi awal dapat dilakukan di sumsum tulang belakang","C. Otak tidak pernah menerima informasi","D. Otot menerima panas secara langsung"],"t2":["A. Refleks sepenuhnya tidak melibatkan sistem saraf pusat.","B. Otot mendeteksi suhu dan bergerak sendiri.","C. Impuls hanya bergerak dari otot ke kulit.","D. Lintasan refleks spinal memungkinkan respons motorik cepat, sementara informasi juga mencapai otak."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi busur refleks."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Zat kimia yang dilepaskan neuron ke celah sinaps disebut ....","t1":["A. Neurotransmiter","B. Hormon tiroid","C. Hemoglobin","D. Enzim pencernaan"],"t2":["A. Hormon tiroid dilepas di sinaps saraf.","B. Enzim pencernaan menghantarkan impuls.","C. Neurotransmiter mengikat reseptor pada sel postsinaptik untuk meneruskan sinyal.","D. Semua sinyal saraf ditransmisikan oleh hemoglobin."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi komunikasi sinaptik."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Potensial aksi pada akson terjadi ketika ....","t1":["A. Potensial membran selalu tetap","B. Depolarisasi mencapai ambang dan kanal Na⁺ berpintu tegangan terbuka","C. Kanal K⁺ tertutup permanen pada semua waktu","D. Pompa Na-K berhenti selamanya"],"t2":["A. Potensial aksi muncul tanpa perubahan permeabilitas ion.","B. Pompa Na-K merupakan satu-satunya penyebab fase naik potensial aksi.","C. Membran neuron tidak dapat berubah potensial.","D. Ambang memicu umpan balik positif masuknya Na⁺ dan depolarisasi cepat."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi mekanisme potensial aksi."},{"paket":2,"aspek":"Prediksi","soal":"Konduksi saltatori pada akson bermielin mempercepat transmisi karena ....","t1":["A. Potensial aksi diregenerasi pada nodus Ranvier dan arus menyebar di bawah mielin","B. Impuls melompat melalui ruang ekstraseluler tanpa arus","C. Mielin meningkatkan kebocoran ion sepanjang akson","D. Nodus Ranvier menghambat semua perubahan tegangan"],"t2":["A. Konduksi saltatori tidak melibatkan nodus.","B. Nodus Ranvier menutup kanal ion.","C. Mielin meningkatkan resistansi membran dan menurunkan kapasitansi, sehingga depolarisasi efektif menjalar antar nodus.","D. Mielin membuat semua bagian membran terbuka bagi Na⁺."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi peran mielin."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Inhibisi pada sinaps dapat terjadi ketika neurotransmiter ....","t1":["A. Selalu membuka kanal Na⁺ dan mendepolarisasi","B. Mengubah neuron menjadi sel otot","C. Menghentikan seluruh metabolisme neuron","D. Meningkatkan konduktansi ion yang membawa membran menjauh dari ambang"],"t2":["A. Sinaps hanya mengendalikan kontraksi otot.","B. Potensial postsinaptik inhibitor dapat meningkatkan Cl⁻ masuk atau K⁺ keluar sehingga mengurangi kemungkinan potensial aksi.","C. Semua neurotransmiter bersifat eksitatorik.","D. Inhibisi berarti neuron mati."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi eksitasi dan inhibisi sinaptik."}]},{"id":"bio-14","no":14,"bidang":"Biologi","judul":"Sistem Sensori","keywords":["sensori","indera","mata","telinga","retina","vestibular","reseptor"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Mata mengatur banyaknya cahaya yang masuk terutama dengan mengubah ukuran ....","t1":["A. Kornea menjadi gelap","B. Pupil melalui kerja iris","C. Retina","D. Saraf optik"],"t2":["A. Retina mengubah ukuran untuk mengatur cahaya.","B. Saraf optik menjadi diafragma mata.","C. Kornea berkontraksi untuk menutup cahaya.","D. Iris mengatur diameter pupil sehingga mengontrol intensitas cahaya yang masuk."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi anatomi dan fungsi mata."},{"paket":2,"aspek":"Prediksi","soal":"Sel rambut pada telinga dalam berperan mengubah getaran menjadi ....","t1":["A. Sinyal listrik pada saraf pendengaran","B. Gelombang cahaya","C. Zat makanan","D. Impuls pada otot rangka secara langsung"],"t2":["A. Telinga mengubah suara menjadi cahaya.","B. Sel rambut merupakan sel pencernaan.","C. Gerakan stereosilia membuka kanal mekanosensitif dan mengubah potensial sel rambut.","D. Sel rambut menghasilkan gelombang suara baru saja."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi transduksi sensorik."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Reseptor kulit yang peka terhadap tekanan dan getaran disebut ....","t1":["A. Fotoreseptor","B. Kemoreseptor","C. Termoreseptor saja","D. Mekanoreseptor"],"t2":["A. Termoreseptor mendeteksi suara.","B. Mekanoreseptor mendeteksi deformasi mekanik seperti tekanan dan vibrasi.","C. Fotoreseptor mendeteksi tekanan.","D. Kemoreseptor hanya mendeteksi sentuhan."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi jenis reseptor."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada retina, sel batang lebih sensitif terhadap cahaya redup dibanding sel kerucut karena ....","t1":["A. Memiliki sensitivitas tinggi tetapi tidak memberikan penglihatan warna tajam","B. Mengandung tiga jenis opsin warna","C. Hanya aktif dalam cahaya terang","D. Mempunyai ketajaman spasial paling tinggi di fovea"],"t2":["A. Sel batang tidak aktif di cahaya redup.","B. Fovea didominasi sel batang.","C. Sel batang sangat peka pada cahaya rendah, tetapi resolusi dan diskriminasi warna lebih rendah.","D. Sel batang bertanggung jawab utama untuk penglihatan warna."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi fungsi fotoreseptor."},{"paket":2,"aspek":"Prediksi","soal":"Pada sistem vestibular, kanalis semisirkularis terutama mendeteksi ....","t1":["A. Percepatan linear vertikal saja","B. Intensitas cahaya","C. Tekanan darah","D. Percepatan sudut/rotasi kepala"],"t2":["A. Kanalis mengukur tekanan vaskular.","B. Gerak endolimfa relatif terhadap kanalis menekuk kupula dan sel rambut sebagai respons rotasi.","C. Kanalis mendeteksi suara melalui getaran udara.","D. Kanalis mendeteksi warna."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi fungsi sistem vestibular."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Adaptasi sensorik menyebabkan respons reseptor terhadap rangsang konstan sering ....","t1":["A. Tidak pernah berubah","B. Berubah menjadi potensial aksi otot","C. Menurun seiring waktu","D. Meningkat terus tanpa batas"],"t2":["A. Adaptasi mengurangi respons terhadap rangsang yang menetap, bergantung tipe reseptor.","B. Reseptor selalu mempertahankan respons maksimal.","C. Adaptasi berarti reseptor rusak permanen.","D. Adaptasi mengubah reseptor menjadi efektor."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi adaptasi sensorik."}]},{"id":"bio-15","no":15,"bidang":"Biologi","judul":"Fisiologi Tumbuhan","keywords":["fisiologi tumbuhan","xilem","floem","stomata","auksin","transpirasi"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Air dari akar dapat naik ke daun melalui xilem terutama karena ....","t1":["A. Tarikan transpirasi dan kohesi air","B. Pompa jantung pada batang","C. Tekanan udara di daun saja","D. Air bergerak melawan gradien potensial air tanpa mekanisme"],"t2":["A. Air naik hanya karena tekanan atmosfer.","B. Xilem mengangkut gula dari daun.","C. Penguapan air di daun menimbulkan tegangan pada kolom air xilem yang kohesif.","D. Tumbuhan memiliki jantung yang memompa air."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi transport air pada tumbuhan."},{"paket":2,"aspek":"Prediksi","soal":"Stomata membuka ketika sel penjaga ....","t1":["A. Kehilangan seluruh air","B. Dinding selnya menghilang","C. Berhenti melakukan respirasi","D. Menyerap ion dan air sehingga turgid"],"t2":["A. Turgor tidak berpengaruh pada stomata.","B. Peningkatan turgor sel penjaga membuka celah stomata karena bentuk dan penebalan dindingnya.","C. Sel penjaga membuka saat flasid.","D. Stomata terbuka karena sel penjaga mati."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi mekanisme stomata."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Floem terutama mengangkut ....","t1":["A. Oksigen dari tanah ke daun","B. Hormon saja tanpa zat terlarut","C. Sukrosa dan hasil fotosintesis dari source ke sink","D. Air mineral dari akar saja"],"t2":["A. Floem memindahkan fotosintat dari jaringan sumber menuju jaringan pengguna/penyimpan.","B. Floem hanya mengangkut air dan mineral.","C. Xilem mengangkut semua hasil fotosintesis.","D. Floem tidak memiliki aliran massa."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi fungsi jaringan vaskular."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Menurut hipotesis aliran tekanan pada floem, pemuatan sukrosa di source menyebabkan ....","t1":["A. Potensial air naik, air keluar, tekanan turun","B. Tidak ada perubahan osmotik","C. Sukrosa langsung menguap dari floem","D. Potensial air turun, air masuk osmosis, tekanan turgor meningkat"],"t2":["A. Tekanan tidak berperan dalam translokasi.","B. Pemuatan sukrosa menurunkan potensial air floem sehingga air masuk dari xilem dan mendorong aliran massa.","C. Sukrosa meningkatkan potensial air sehingga air keluar.","D. Floem mengangkut zat hanya dengan difusi jarak jauh."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi mekanisme translokasi floem."},{"paket":2,"aspek":"Prediksi","soal":"Asam absisat (ABA) berperan saat kekeringan dengan ....","t1":["A. Merangsang pembelahan sel penjaga tanpa batas","B. Menghentikan seluruh respirasi","C. Mendorong penutupan stomata","D. Membuka stomata secara maksimal"],"t2":["A. ABA memicu sinyal pada sel penjaga yang meningkatkan kehilangan anion/K⁺ dan air sehingga stomata menutup.","B. ABA selalu meningkatkan turgor sel penjaga.","C. ABA hanya berperan pada pembentukan bunga.","D. ABA menghentikan seluruh metabolisme tanaman."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi peran ABA."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Dominansi apikal pada pucuk banyak dipengaruhi oleh ....","t1":["A. Giberelin yang menghentikan pemanjangan batang","B. Auksin dari meristem apikal yang menghambat pertumbuhan tunas lateral","C. Etilen dari akar yang menutup stomata","D. ABA yang merangsang cabang lateral"],"t2":["A. Auksin hanya dihasilkan akar.","B. ABA merupakan pemicu utama pertumbuhan tunas lateral.","C. Giberelin menghambat pemanjangan batang.","D. Auksin dari pucuk mempertahankan dominansi apikal melalui pengaturan tunas lateral."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi regulasi pertumbuhan tumbuhan."}]},{"id":"bio-16","no":16,"bidang":"Biologi","judul":"Fotosintesis & Reproduksi Tumbuhan","keywords":["fotosintesis","reproduksi tumbuhan","calvin","rubisco","serbuk sari"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Fotosintesis membutuhkan cahaya, air, dan ....","t1":["A. Oksigen sebagai sumber karbon","B. Nitrogen bebas sebagai pengganti CO₂","C. Glukosa dari tanah sebagai bahan utama","D. Karbon dioksida"],"t2":["A. Glukosa harus diserap dari tanah.","B. Karbon pada bahan organik hasil fotosintesis berasal dari CO₂; air dan energi cahaya juga diperlukan.","C. Oksigen merupakan sumber karbon untuk glukosa.","D. Nitrogen bebas menggantikan CO₂ dalam siklus Calvin."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi bahan baku fotosintesis."},{"paket":2,"aspek":"Prediksi","soal":"Serbuk sari pada tumbuhan berbunga berfungsi membawa ....","t1":["A. Sel telur","B. Endosperma matang","C. Gametofit jantan menuju struktur reproduksi betina","D. Embrio yang telah terbentuk"],"t2":["A. Serbuk sari membawa sel/gametofit jantan untuk menyampaikan inti sperma ke ovulum.","B. Serbuk sari adalah ovum.","C. Embrio terbentuk sebelum pembuahan.","D. Endosperma dibentuk pada kepala sari."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi struktur reproduksi bunga."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada fotosintesis, oksigen yang dilepas terutama berasal dari ....","t1":["A. Nitrogen atmosfer","B. Pemecahan molekul air pada reaksi terang","C. Karbon dioksida pada siklus Calvin","D. Glukosa yang dipecah mitokondria"],"t2":["A. Oksigen dilepaskan langsung dari CO₂ pada siklus Calvin.","B. Respirasi mitokondria merupakan sumber O₂ fotosintesis.","C. Nitrogen diubah menjadi oksigen.","D. Fotolisis air di fotosistem II melepaskan elektron, proton, dan O₂."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi asal oksigen fotosintesis."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada siklus Calvin, CO₂ difiksasi oleh enzim ....","t1":["A. PEP karboksilase pada semua tumbuhan C₃","B. NADP reduktase","C. Rubisco","D. ATP sintase"],"t2":["A. Rubisco mengkatalisis karboksilasi RuBP pada siklus Calvin tumbuhan C₃.","B. ATP sintase mengikat karbon menjadi gula.","C. PEP karboksilase menggantikan Rubisco pada semua spesies.","D. NADP reduktase memfiksasi CO₂."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi enzim fotosintesis."},{"paket":2,"aspek":"Prediksi","soal":"Pada tumbuhan C₄, pemisahan ruang fiksasi awal CO₂ dan siklus Calvin terjadi antara ....","t1":["A. Xilem dan floem","B. Sel mesofil dan seludang pembuluh","C. Akar dan bunga","D. Epidermis dan kutikula"],"t2":["A. Semua tahapan C₄ berlangsung hanya di akar.","B. Siklus Calvin berlangsung di epidermis.","C. Xilem dan floem merupakan lokasi fiksasi CO₂.","D. Fiksasi awal oleh PEP karboksilase berlangsung di mesofil; CO₂ dilepas di seludang pembuluh untuk siklus Calvin."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi anatomi fotosintesis C₄."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada angiosperma, pembuahan ganda menghasilkan ....","t1":["A. Zigot diploid dan endosperma umumnya triploid","B. Dua embrio diploid","C. Zigot triploid dan endosperma haploid","D. Dua biji dari satu ovum"],"t2":["A. Endosperma terbentuk dari satu inti sperma saja.","B. Pembuahan ganda menghasilkan dua embrio identik.","C. Satu sperma membuahi ovum membentuk zigot 2n; sperma lain bergabung dengan dua inti polar membentuk endosperma 3n.","D. Kedua sperma membuahi dua ovum."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi fertilisasi ganda."}]},{"id":"bio-17","no":17,"bidang":"Biologi","judul":"Tumbuhan Berbiji & Tak Berbiji","keywords":["tumbuhan berbiji","lumut","paku","gymnosperma","angiosperma","pergiliran keturunan"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Lumut berkembang biak dengan spora dan memerlukan air untuk ....","t1":["A. Membentuk bunga","B. Menghasilkan serbuk sari","C. Membantu spermatozoid berenang menuju arkegonium","D. Membawa biji ke tempat jauh"],"t2":["A. Spermatozoid lumut berflagela memerlukan lapisan air untuk mencapai sel telur.","B. Spora adalah biji yang memerlukan angin.","C. Lumut menghasilkan serbuk sari.","D. Bunga lumut menghasilkan buah."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi reproduksi lumut."},{"paket":2,"aspek":"Prediksi","soal":"Tumbuhan paku berbeda dari tumbuhan berbiji karena paku ....","t1":["A. Tidak mengalami pergiliran keturunan","B. Tidak menghasilkan biji dan umumnya berkembang biak dengan spora","C. Tidak memiliki jaringan pembuluh","D. Selalu hidup di air laut"],"t2":["A. Paku tidak memiliki xilem dan floem.","B. Semua paku akuatik.","C. Paku tidak memiliki fase gametofit.","D. Paku adalah tumbuhan vaskular tanpa biji yang menghasilkan spora."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi ciri tumbuhan paku."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Biji membantu tumbuhan bertahan hidup karena ....","t1":["A. Melindungi embrio dan menyediakan cadangan makanan","B. Menggantikan seluruh fungsi akar","C. Selalu dapat tumbuh tanpa air","D. Tidak mengandung embrio"],"t2":["A. Perkecambahan tidak memerlukan air.","B. Biji tidak berisi embrio sampai tumbuh.","C. Biji memiliki embrio, jaringan pelindung, dan cadangan makanan pada banyak kelompok.","D. Biji merupakan akar dewasa."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi fungsi biji."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Pada gymnosperma, bakal biji ....","t1":["A. Tidak mengalami fertilisasi","B. Tidak tertutup ovarium sehingga biji tidak berada dalam buah sejati","C. Tertutup karpel dan membentuk buah","D. Selalu berada di dalam bunga lengkap"],"t2":["A. Gymnosperma memiliki ovarium tertutup.","B. Buah sejati terbentuk pada semua tumbuhan berbiji.","C. Gymnosperma tidak membentuk biji.","D. Gymnosperma menghasilkan biji terbuka pada struktur reproduksi seperti strobilus."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi ciri gymnosperma."},{"paket":2,"aspek":"Prediksi","soal":"Pergiliran keturunan pada tumbuhan melibatkan fase ....","t1":["A. Gametofit haploid dan sporofit diploid","B. Dua fase diploid","C. Dua fase haploid","D. Hanya fase sporofit pada seluruh tumbuhan"],"t2":["A. Sporofit merupakan fase haploid.","B. Semua tumbuhan tidak memiliki gametofit.","C. Siklus hidup tumbuhan bergantian antara gametofit pembentuk gamet dan sporofit pembentuk spora.","D. Gametofit menghasilkan spora melalui meiosis."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi alternasi generasi."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Pada angiosperma, struktur yang berkembang menjadi buah adalah ....","t1":["A. Antera","B. Stigma","C. Ovulum saja","D. Ovarium"],"t2":["A. Ovulum membentuk seluruh dinding buah.","B. Setelah fertilisasi, ovarium berkembang menjadi buah; ovulum berkembang menjadi biji.","C. Antera berubah menjadi buah.","D. Stigma menjadi embrio."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi asal struktur buah dan biji."}]},{"id":"bio-18","no":18,"bidang":"Biologi","judul":"Ekologi Komunitas","keywords":["ekologi","komunitas","jaring makanan","suksesi","predator","dekomposer"],"catatan_smp":"","smp":[{"paket":1,"aspek":"Konsep Dasar","soal":"Dalam jaring-jaring makanan, tumbuhan hijau berperan sebagai ....","t1":["A. Dekomposer","B. Produsen","C. Konsumen primer","D. Konsumen sekunder"],"t2":["A. Tumbuhan memperoleh energi dengan memakan hewan.","B. Produsen selalu berada di tingkat trofik tertinggi.","C. Dekomposer melakukan fotosintesis.","D. Produsen mengubah energi cahaya menjadi energi kimia yang tersimpan pada bahan organik."],"kunci_t1":1,"kunci_t2":3,"fokus":"Miskonsepsi tingkat trofik."},{"paket":2,"aspek":"Prediksi","soal":"Dua spesies burung menggunakan sumber makanan yang sama pada habitat terbatas. Hubungan yang mungkin terjadi adalah ....","t1":["A. Kompetisi","B. Mutualisme wajib","C. Predasi","D. Komensalisme selalu"],"t2":["A. Kompetisi memerlukan satu spesies memakan yang lain.","B. Komensalisme terjadi jika keduanya dirugikan.","C. Kedua spesies dapat berkompetisi jika sumber daya yang dibutuhkan sama dan terbatas.","D. Penggunaan sumber sama selalu mutualisme."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi interaksi komunitas."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Jamur dan bakteri pengurai penting dalam ekosistem karena ....","t1":["A. Menghentikan daur materi","B. Mengubah energi menjadi materi tanpa batas","C. Menghasilkan semua energi matahari","D. Mengembalikan unsur hara dari bahan organik ke lingkungan"],"t2":["A. Pengurai merupakan sumber energi primer matahari.","B. Dekomposer memineralisasi bahan organik sehingga unsur hara dapat digunakan kembali.","C. Materi tidak mengalami daur.","D. Energi dapat didaur ulang sempurna seperti materi."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi aliran energi dan daur materi."}],"smapt":[{"paket":1,"aspek":"Konsep Dasar","soal":"Dalam model Lotka-Volterra predator-mangsa sederhana, peningkatan populasi mangsa biasanya diikuti ....","t1":["A. Peningkatan populasi predator setelah jeda waktu","B. Penurunan predator seketika","C. Tidak ada perubahan predator","D. Kepunahan kedua populasi selalu"],"t2":["A. Dinamika kedua populasi sepenuhnya independen.","B. Model memprediksi kepunahan langsung pada setiap peningkatan mangsa.","C. Ketersediaan mangsa yang lebih tinggi memungkinkan predator bertambah dengan jeda demografis.","D. Predator selalu merespons sebelum mangsa berubah."],"kunci_t1":0,"kunci_t2":2,"fokus":"Miskonsepsi dinamika predator-mangsa."},{"paket":2,"aspek":"Prediksi","soal":"Keanekaragaman spesies dalam komunitas dapat dipengaruhi oleh kekayaan spesies dan ....","t1":["A. Jumlah batuan saja","B. Warna habitat","C. Laju fotosintesis satu individu saja","D. Kemerataan kelimpahan relatif"],"t2":["A. Satu individu dominan meningkatkan kemerataan.","B. Indeks keanekaragaman umum mempertimbangkan jumlah spesies dan distribusi kelimpahan antarspesies.","C. Kemerataan tidak berpengaruh pada keanekaragaman.","D. Habitat fisik selalu menentukan indeks secara tunggal."],"kunci_t1":3,"kunci_t2":1,"fokus":"Miskonsepsi metrik keanekaragaman."},{"paket":3,"aspek":"Penerapan / Mekanisme","soal":"Suksesi primer berbeda dari suksesi sekunder karena suksesi primer ....","t1":["A. Tidak melibatkan spesies pionir","B. Terjadi setelah kebakaran yang menyisakan tanah","C. Dimulai pada substrat tanpa tanah yang berkembang","D. Selalu berlangsung lebih cepat"],"t2":["A. Suksesi primer dimulai pada substrat baru tanpa tanah; sekunder dimulai ketika tanah masih ada.","B. Suksesi primer dimulai pada lahan dengan tanah matang.","C. Spesies pionir hanya hadir pada suksesi sekunder.","D. Kebakaran selalu menyebabkan suksesi primer."],"kunci_t1":2,"kunci_t2":0,"fokus":"Miskonsepsi jenis suksesi."}]}];

  var state = {
    isOpen: false,
    step: "setup", // "setup" | "running" | "result" | "history"
    bidangFilter: "Semua",
    selectedModuleId: BANK_SOAL[0].id,
    jenjang: "SMP", // "SMP" | "SMA/PT"
    student: {
      nama: "",
      kelas: "",
      institusi: ""
    },
    timerId: null,
    endTimeMs: 0,
    remainingSec: DURATION_SECONDS,
    startedAtIso: "",
    answers: [
      { t1: null, t2: null },
      { t1: null, t2: null },
      { t1: null, t2: null }
    ],
    lastReport: null
  };

  // Muat profil peserta didik dari localStorage bila ada
  try {
    var savedStudent = JSON.parse(localStorage.getItem(STORAGE_STUDENT_KEY) || "null");
    if (savedStudent && typeof savedStudent === "object") {
      state.student.nama = savedStudent.nama || "";
      state.student.kelas = savedStudent.kelas || "";
      state.student.institusi = savedStudent.institusi || "";
      if (savedStudent.jenjang === "SMP" || savedStudent.jenjang === "SMA/PT") {
        state.jenjang = savedStudent.jenjang;
      }
    }
  } catch (e) {}

  function saveStudentPrefs() {
    try {
      localStorage.setItem(
        STORAGE_STUDENT_KEY,
        JSON.stringify({
          nama: state.student.nama,
          kelas: state.student.kelas,
          institusi: state.student.institusi,
          jenjang: state.jenjang
        })
      );
    } catch (e) {}
  }

  function getHistory() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_HISTORY_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      return [];
    }
  }

  function pushHistory(report) {
    try {
      var list = getHistory();
      list.unshift(report);
      if (list.length > 30) list = list.slice(0, 30);
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function findModuleByQuery(query) {
    if (!query) return null;
    var q = normalizeText(query);
    if (!q) return null;
    for (var i = 0; i < BANK_SOAL.length; i++) {
      if (BANK_SOAL[i].id === query) return BANK_SOAL[i];
    }
    var best = null;
    var bestScore = 0;
    for (var j = 0; j < BANK_SOAL.length; j++) {
      var m = BANK_SOAL[j];
      var titleNorm = normalizeText(m.judul);
      if (titleNorm === q) return m;
      if (q.indexOf(titleNorm) !== -1 || titleNorm.indexOf(q) !== -1) {
        var sc = Math.min(q.length, titleNorm.length) + 10;
        if (sc > bestScore) {
          bestScore = sc;
          best = m;
        }
      }
      if (Array.isArray(m.keywords)) {
        for (var k = 0; k < m.keywords.length; k++) {
          var kw = normalizeText(m.keywords[k]);
          if (kw && q.indexOf(kw) !== -1) {
            if (kw.length > bestScore) {
              bestScore = kw.length;
              best = m;
            }
          }
        }
      }
    }
    return best;
  }

  function getSelectedModule() {
    for (var i = 0; i < BANK_SOAL.length; i++) {
      if (BANK_SOAL[i].id === state.selectedModuleId) return BANK_SOAL[i];
    }
    return BANK_SOAL[0];
  }

  function getActiveQuestions() {
    var mod = getSelectedModule();
    return state.jenjang === "SMP" ? mod.smp : mod.smapt;
  }

  // ==================== STYLING INJECTION ====================
  function injectStyles() {
    if (document.getElementById("ps-diag-styles")) return;
    var css = `
      :root {
        --ps-diag-bg: #FAF7F0;
        --ps-diag-card: #FFFDF9;
        --ps-diag-surface: #F3EDE0;
        --ps-diag-border: #E2D9C5;
        --ps-diag-primary: #1E5B47;
        --ps-diag-primary-hover: #164636;
        --ps-diag-primary-soft: #E6F2EE;
        --ps-diag-amber: #B45309;
        --ps-diag-amber-soft: #FEF3C7;
        --ps-diag-danger: #B91C1C;
        --ps-diag-danger-soft: #FEE2E2;
        --ps-diag-text: #1F2933;
        --ps-diag-muted: #52606D;
      }

      .ps-diag-trigger-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: 10px;
        border: 1.5px solid #1E5B47;
        background: #E6F2EE;
        color: #164636;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.18s ease;
        text-decoration: none;
        line-height: 1.2;
        white-space: nowrap;
      }
      .ps-diag-trigger-btn:hover {
        background: #1E5B47;
        color: #FFFDF9;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(30, 91, 71, 0.22);
      }

      .ps-diag-card-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        padding: 6px 11px;
        border-radius: 8px;
        border: 1.5px solid #1E5B47;
        background: #E6F2EE;
        color: #164636;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.16s ease;
        line-height: 1.2;
      }
      .ps-diag-card-btn:hover {
        background: #1E5B47;
        color: #FFFDF9;
      }

      .ps-diag-floating-btn {
        position: fixed;
        right: 18px;
        bottom: 18px;
        z-index: 9990;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 11px 18px;
        border-radius: 999px;
        border: 1.5px solid #164636;
        background: #1E5B47;
        color: #FFFDF9;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 13.5px;
        font-weight: 700;
        box-shadow: 0 8px 24px rgba(22, 70, 54, 0.28);
        cursor: pointer;
        transition: transform 0.18s ease, background 0.18s ease;
      }
      .ps-diag-floating-btn:hover {
        background: #164636;
        transform: translateY(-2px);
      }

      #ps-diag-overlay {
        position: fixed;
        inset: 0;
        z-index: 10050;
        background: rgba(24, 31, 28, 0.62);
        backdrop-filter: blur(3px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 14px;
        box-sizing: border-box;
      }
      #ps-diag-overlay.open {
        display: flex;
      }

      .ps-diag-modal {
        width: 100%;
        max-width: 880px;
        max-height: 92vh;
        background: var(--ps-diag-bg);
        color: var(--ps-diag-text);
        border: 1.5px solid var(--ps-diag-border);
        border-radius: 18px;
        box-shadow: 0 24px 60px rgba(15, 23, 20, 0.32);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        font-family: "Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif;
      }

      .ps-diag-header {
        background: var(--ps-diag-primary);
        color: #FFFDF9;
        padding: 15px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-shrink: 0;
      }
      .ps-diag-header-title {
        margin: 0;
        font-size: 17px;
        font-weight: 800;
        letter-spacing: -0.01em;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .ps-diag-header-sub {
        margin: 3px 0 0;
        font-size: 12px;
        opacity: 0.9;
      }
      .ps-diag-header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .ps-diag-icon-btn {
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.26);
        color: #FFFDF9;
        border-radius: 9px;
        padding: 6px 11px;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.15s;
      }
      .ps-diag-icon-btn:hover {
        background: rgba(255, 255, 255, 0.25);
      }

      .ps-diag-body {
        padding: 18px 20px 24px;
        overflow-y: auto;
        flex: 1;
        line-height: 1.55;
      }

      .ps-diag-card {
        background: var(--ps-diag-card);
        border: 1px solid var(--ps-diag-border);
        border-radius: 14px;
        padding: 16px 18px;
        margin-bottom: 14px;
        box-shadow: 0 2px 8px rgba(31, 41, 51, 0.04);
      }

      .ps-diag-grid-2 {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .ps-diag-grid-3 {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 10px;
      }
      @media (max-width: 680px) {
        .ps-diag-grid-2, .ps-diag-grid-3 {
          grid-template-columns: 1fr;
        }
        .ps-diag-body {
          padding: 14px;
        }
      }

      .ps-diag-label {
        display: block;
        font-size: 12.5px;
        font-weight: 700;
        color: var(--ps-diag-text);
        margin-bottom: 5px;
      }
      .ps-diag-input, .ps-diag-select {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 12px;
        border-radius: 10px;
        border: 1.5px solid var(--ps-diag-border);
        background: #FFFFFF;
        color: var(--ps-diag-text);
        font-size: 13.5px;
        font-family: inherit;
        outline: none;
        transition: border-color 0.15s;
      }
      .ps-diag-input:focus, .ps-diag-select:focus {
        border-color: var(--ps-diag-primary);
      }

      .ps-diag-seg-group {
        display: flex;
        gap: 8px;
      }
      .ps-diag-seg-btn {
        flex: 1;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1.5px solid var(--ps-diag-border);
        background: var(--ps-diag-surface);
        color: var(--ps-diag-text);
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
        text-align: center;
        transition: all 0.15s;
      }
      .ps-diag-seg-btn.active {
        background: var(--ps-diag-primary);
        border-color: var(--ps-diag-primary);
        color: #FFFDF9;
      }

      .ps-diag-pill-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 10px;
      }
      .ps-diag-filter-pill {
        padding: 5px 11px;
        border-radius: 999px;
        border: 1px solid var(--ps-diag-border);
        background: var(--ps-diag-surface);
        color: var(--ps-diag-muted);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
      .ps-diag-filter-pill.active {
        background: var(--ps-diag-primary-soft);
        border-color: var(--ps-diag-primary);
        color: var(--ps-diag-primary);
      }

      .ps-diag-notice {
        background: var(--ps-diag-amber-soft);
        border: 1px solid #F59E0B;
        color: #78350F;
        border-radius: 10px;
        padding: 10px 13px;
        font-size: 12.5px;
        margin-top: 10px;
      }

      .ps-diag-rules {
        background: var(--ps-diag-surface);
        border: 1px dashed #C7BBA4;
        border-radius: 12px;
        padding: 12px 15px;
        font-size: 13px;
      }
      .ps-diag-rules ul {
        margin: 6px 0 0 18px;
        padding: 0;
      }
      .ps-diag-rules li {
        margin-bottom: 4px;
      }

      .ps-diag-btn-primary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 12px 20px;
        border-radius: 11px;
        border: none;
        background: var(--ps-diag-primary);
        color: #FFFDF9;
        font-size: 14px;
        font-weight: 800;
        cursor: pointer;
        transition: background 0.16s, transform 0.14s;
      }
      .ps-diag-btn-primary:hover {
        background: var(--ps-diag-primary-hover);
        transform: translateY(-1px);
      }
      .ps-diag-btn-secondary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        padding: 10px 16px;
        border-radius: 10px;
        border: 1.5px solid var(--ps-diag-border);
        background: var(--ps-diag-card);
        color: var(--ps-diag-text);
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .ps-diag-btn-secondary:hover {
        background: var(--ps-diag-surface);
      }

      /* Timer Sticky Bar */
      .ps-diag-timer-bar {
        position: sticky;
        top: -18px;
        z-index: 20;
        background: var(--ps-diag-card);
        border: 1.5px solid var(--ps-diag-primary);
        border-radius: 12px;
        padding: 10px 14px;
        margin-bottom: 16px;
        box-shadow: 0 6px 18px rgba(30, 91, 71, 0.12);
      }
      .ps-diag-timer-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }
      .ps-diag-clock {
        font-variant-numeric: tabular-nums;
        font-size: 18px;
        font-weight: 800;
        padding: 4px 12px;
        border-radius: 8px;
        background: var(--ps-diag-primary-soft);
        color: var(--ps-diag-primary);
        border: 1px solid #99C7B8;
      }
      .ps-diag-clock.warn {
        background: var(--ps-diag-amber-soft);
        color: var(--ps-diag-amber);
        border-color: #F59E0B;
      }
      .ps-diag-clock.danger {
        background: var(--ps-diag-danger-soft);
        color: var(--ps-diag-danger);
        border-color: #EF4444;
        animation: psDiagPulse 1s infinite;
      }
      @keyframes psDiagPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.72; }
      }
      .ps-diag-progress-track {
        height: 6px;
        background: var(--ps-diag-surface);
        border-radius: 999px;
        overflow: hidden;
        margin-top: 8px;
      }
      .ps-diag-progress-fill {
        height: 100%;
        background: var(--ps-diag-primary);
        transition: width 0.35s linear, background 0.3s ease;
      }

      /* Question Item Card */
      .ps-diag-q-badge {
        display: inline-block;
        padding: 3px 10px;
        border-radius: 999px;
        background: var(--ps-diag-primary-soft);
        color: var(--ps-diag-primary);
        font-size: 11.5px;
        font-weight: 800;
        margin-bottom: 8px;
      }
      .ps-diag-q-stem {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--ps-diag-text);
        margin: 0 0 12px;
      }
      .ps-diag-tier-box {
        background: var(--ps-diag-bg);
        border: 1px solid var(--ps-diag-border);
        border-radius: 11px;
        padding: 11px 13px;
        margin-bottom: 10px;
      }
      .ps-diag-tier-title {
        font-size: 12.5px;
        font-weight: 800;
        color: var(--ps-diag-primary);
        margin-bottom: 8px;
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
      .ps-diag-opt {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        padding: 8px 10px;
        border-radius: 9px;
        border: 1.5px solid transparent;
        background: #FFFFFF;
        margin-bottom: 6px;
        cursor: pointer;
        font-size: 13.5px;
        transition: all 0.14s;
      }
      .ps-diag-opt:last-child {
        margin-bottom: 0;
      }
      .ps-diag-opt:hover {
        border-color: #99C7B8;
        background: #F6FBF9;
      }
      .ps-diag-opt.selected {
        border-color: var(--ps-diag-primary);
        background: var(--ps-diag-primary-soft);
        font-weight: 600;
      }
      .ps-diag-opt input[type="radio"] {
        margin-top: 3px;
        accent-color: var(--ps-diag-primary);
        flex-shrink: 0;
      }

      /* Result Badges */
      .ps-diag-stat-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        margin-bottom: 14px;
      }
      @media (max-width: 720px) {
        .ps-diag-stat-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }
      .ps-diag-stat-box {
        border-radius: 12px;
        padding: 11px 12px;
        border: 1px solid var(--ps-diag-border);
        background: var(--ps-diag-card);
      }
      .ps-diag-stat-num {
        font-size: 22px;
        font-weight: 800;
        line-height: 1.1;
      }
      .ps-diag-stat-lbl {
        font-size: 11.5px;
        font-weight: 700;
        margin-top: 4px;
      }

      .ps-badge-utuh { background: #DCFCE7; color: #166534; border: 1px solid #86EFAC; }
      .ps-badge-tebakan { background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D; }
      .ps-badge-penerapan { background: #E0F2FE; color: #075985; border: 1px solid #7DD3FC; }
      .ps-badge-miskonsepsi { background: #FEE2E2; color: #991B1B; border: 1px solid #FCA5A5; }

      .ps-diag-res-pill {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
      }
    `;
    var styleEl = document.createElement("style");
    styleEl.id = "ps-diag-styles";
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  // ==================== EVALUASI POLA TWO-TIER ====================
  function classifyTwoTier(t1Correct, t2Correct) {
    if (t1Correct && t2Correct) {
      return {
        kode: "UTUH",
        label: "Pemahaman Ilmiah Utuh (T1 Benar, T2 Benar)",
        singkat: "Pemahaman Ilmiah Utuh",
        cssClass: "ps-badge-utuh",
        interpretasi: "Pemahaman konsep dan alasan ilmiah selaras."
      };
    }
    if (t1Correct && !t2Correct) {
      return {
        kode: "TEBAKAN",
        label: "Tebakan / Hafalan Tanpa Alasan (T1 Benar, T2 Salah)",
        singkat: "Tebakan / Hafalan",
        cssClass: "ps-badge-tebakan",
        interpretasi: "Jawaban benar belum didukung alasan yang tepat; kemungkinan tebakan atau hafalan."
      };
    }
    if (!t1Correct && t2Correct) {
      return {
        kode: "PENERAPAN",
        label: "Kesalahan Penerapan / Pembacaan Soal (T1 Salah, T2 Benar)",
        singkat: "Kesalahan Penerapan",
        cssClass: "ps-badge-penerapan",
        interpretasi: "Prinsip umum dapat dikenali, tetapi penerapan atau pembacaan soal belum tepat."
      };
    }
    return {
      kode: "MISKONSEPSI",
      label: "Terindikasi Miskonsepsi / Prasyarat Belum Terbentuk (T1 Salah, T2 Salah)",
      singkat: "Terindikasi Miskonsepsi",
      cssClass: "ps-badge-miskonsepsi",
      interpretasi: "Kemungkinan miskonsepsi atau pengetahuan prasyarat belum terbentuk."
    };
  }

  function buildReport(autoTimeout) {
    var mod = getSelectedModule();
    var questions = getActiveQuestions();
    var elapsed = Math.min(DURATION_SECONDS, Math.max(1, DURATION_SECONDS - state.remainingSec));
    var counts = { UTUH: 0, TEBAKAN: 0, PENERAPAN: 0, MISKONSEPSI: 0 };
    var t1Score = 0;
    var t2Score = 0;
    var itemsDetail = [];

    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var ans = state.answers[i] || { t1: null, t2: null };
      var t1Ok = ans.t1 === q.kunci_t1;
      var t2Ok = ans.t2 === q.kunci_t2;
      if (t1Ok) t1Score++;
      if (t2Ok) t2Score++;
      var cls = classifyTwoTier(t1Ok, t2Ok);
      counts[cls.kode]++;

      itemsDetail.push({
        paket: q.paket,
        aspek: q.aspek,
        soal: q.soal,
        userT1Index: ans.t1,
        userT1Text: ans.t1 !== null ? q.t1[ans.t1] : "(Tidak dijawab)",
        keyT1Text: q.t1[q.kunci_t1],
        t1Ok: t1Ok,
        userT2Index: ans.t2,
        userT2Text: ans.t2 !== null ? q.t2[ans.t2] : "(Tidak dijawab)",
        keyT2Text: q.t2[q.kunci_t2],
        t2Ok: t2Ok,
        kategoriKode: cls.kode,
        kategoriLabel: cls.label,
        kategoriSingkat: cls.singkat,
        cssClass: cls.cssClass,
        interpretasi: cls.interpretasi,
        fokusDiagnosis: q.fokus
      });
    }

    var now = new Date();
    var tanggalStr = now.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }) + " " + now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

    var report = {
      id: "diag-" + Date.now(),
      tanggal: tanggalStr,
      nama: state.student.nama.trim() || "Peserta Didik",
      kelas: state.student.kelas.trim() || "-",
      institusi: state.student.institusi.trim() || "-",
      bidang: mod.bidang,
      modulNo: mod.no,
      modulId: mod.id,
      modulJudul: mod.judul,
      jenjang: state.jenjang,
      catatanSmp: state.jenjang === "SMP" ? (mod.catatan_smp || "") : "",
      durasiBatasSec: DURATION_SECONDS,
      durasiPakaiSec: elapsed,
      autoTimeout: !!autoTimeout,
      t1Score: t1Score,
      t2Score: t2Score,
      counts: counts,
      items: itemsDetail
    };

    state.lastReport = report;
    pushHistory(report);
    return report;
  }

  // ==================== SANITASI UNICODE UNTUK PDF STANDAR ====================
  function sanitizeForPdf(text) {
    if (!text) return "";
    var map = {
      "²": "^2",
      "³": "^3",
      "¹": "^1",
      "⁰": "^0",
      "₀": "0",
      "₁": "1",
      "₂": "2",
      "₃": "3",
      "₄": "4",
      "₅": "5",
      "₆": "6",
      "₇": "7",
      "₈": "8",
      "₉": "9",
      "⁺": "+",
      "⁻": "-",
      "−": "-",
      "–": "-",
      "—": "-",
      "×": "x",
      "·": ".",
      "•": "-",
      "→": "->",
      "←": "<-",
      "↔": "<->",
      "≥": ">=",
      "≤": "<=",
      "≠": "!=",
      "≈": "~=",
      "∝": "sebanding",
      "√": "akar",
      "∫": "integral ",
      "∮": "integral tertutup ",
      "∂": "d",
      "Δ": "Delta ",
      "δ": "delta ",
      "Σ": "Sigma ",
      "Φ": "Phi",
      "Ω": "Omega",
      "ω": "omega",
      "α": "alpha",
      "β": "beta",
      "γ": "gamma",
      "ε": "epsilon",
      "η": "eta",
      "θ": "theta",
      "λ": "lambda",
      "μ": "mu",
      "ρ": "rho",
      "τ": "tau",
      "ψ": "psi",
      "ħ": "h-bar",
      "°": " derajat",
      "“": '"',
      "”": '"',
      "‘": "'",
      "’": "'",
      "✓": "[BENAR]",
      "✗": "[SALAH]"
    };
    var out = String(text);
    for (var key in map) {
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        out = out.split(key).join(map[key]);
      }
    }
    return out.replace(/[^\x20-\x7E\n]/g, "");
  }

  // ==================== GENERATOR PDF (jsPDF + OFFLINE FALLBACK) ====================
  function loadJsPdfIfNeeded() {
    return new Promise(function (resolve) {
      if (window.jspdf && window.jspdf.jsPDF) {
        resolve(window.jspdf.jsPDF);
        return;
      }
      var existing = document.querySelector('script[data-ps-jspdf="1"]');
      if (existing) {
        existing.addEventListener("load", function () {
          resolve(window.jspdf && window.jspdf.jsPDF ? window.jspdf.jsPDF : null);
        });
        existing.addEventListener("error", function () {
          resolve(null);
        });
        return;
      }
      var sc = document.createElement("script");
      sc.src = JSPDF_CDN;
      sc.async = true;
      sc.setAttribute("data-ps-jspdf", "1");
      sc.onload = function () {
        resolve(window.jspdf && window.jspdf.jsPDF ? window.jspdf.jsPDF : null);
      };
      sc.onerror = function () {
        resolve(null);
      };
      document.head.appendChild(sc);
    });
  }

  // Built-in pure JS PDF 1.4 generator (berjalan 100% offline tanpa internet)
  function buildOfflinePdfBlob(report) {
    var lines = [];
    lines.push("PORTASIMUSA - LAPORAN DIAGNOSTIK KONSEP TWO-TIER");
    lines.push("======================================================================");
    lines.push("Nama Peserta Didik : " + sanitizeForPdf(report.nama));
    lines.push("Kelas / NIM        : " + sanitizeForPdf(report.kelas));
    lines.push("Sekolah / PT       : " + sanitizeForPdf(report.institusi));
    lines.push("Bidang & Modul     : " + sanitizeForPdf(report.bidang + " - Modul " + report.modulNo + ". " + report.modulJudul));
    lines.push("Jenjang            : " + sanitizeForPdf(report.jenjang));
    lines.push("Waktu Pengerjaan   : " + formatTime(report.durasiPakaiSec) + " dari batas " + formatTime(report.durasiBatasSec) + (report.autoTimeout ? " (Waktu Habis)" : ""));
    lines.push("Tanggal Tes        : " + sanitizeForPdf(report.tanggal));
    lines.push("----------------------------------------------------------------------");
    lines.push("REKAPITULASI POLA RESPONS TWO-TIER (3 BUTIR)");
    lines.push("- Tier 1 (Jawaban) Benar : " + report.t1Score + " / 3");
    lines.push("- Tier 2 (Alasan) Benar  : " + report.t2Score + " / 3");
    lines.push("- Pemahaman Ilmiah Utuh (T1 Benar, T2 Benar)     : " + report.counts.UTUH + " butir");
    lines.push("- Tebakan / Hafalan (T1 Benar, T2 Salah)         : " + report.counts.TEBAKAN + " butir");
    lines.push("- Kesalahan Penerapan (T1 Salah, T2 Benar)       : " + report.counts.PENERAPAN + " butir");
    lines.push("- Terindikasi Miskonsepsi (T1 Salah, T2 Salah)   : " + report.counts.MISKONSEPSI + " butir");
    lines.push("======================================================================");

    function wrapText(str, maxLen) {
      var clean = sanitizeForPdf(str);
      var words = clean.split(" ");
      var res = [];
      var cur = "";
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        if ((cur + " " + w).trim().length > maxLen) {
          if (cur) res.push(cur.trim());
          cur = w;
        } else {
          cur = (cur + " " + w).trim();
        }
      }
      if (cur) res.push(cur.trim());
      return res;
    }

    for (var i = 0; i < report.items.length; i++) {
      var it = report.items[i];
      lines.push("");
      lines.push("BUTIR " + it.paket + " [" + sanitizeForPdf(it.aspek).toUpperCase() + "] -> " + sanitizeForPdf(it.kategoriSingkat).toUpperCase());
      var soalLines = wrapText("Pertanyaan: " + it.soal, 82);
      for (var s = 0; s < soalLines.length; s++) lines.push(soalLines[s]);
      lines.push("  Tier 1 (Jawaban Anda) : " + sanitizeForPdf(it.userT1Text) + (it.t1Ok ? " [BENAR]" : " [SALAH]"));
      if (!it.t1Ok) {
        lines.push("  Kunci Tier 1          : " + sanitizeForPdf(it.keyT1Text));
      }
      lines.push("  Tier 2 (Alasan Anda)  : " + sanitizeForPdf(it.userT2Text) + (it.t2Ok ? " [BENAR]" : " [SALAH]"));
      if (!it.t2Ok) {
        lines.push("  Kunci Tier 2          : " + sanitizeForPdf(it.keyT2Text));
      }
      var fokLines = wrapText("  Fokus Diagnosis       : " + it.fokusDiagnosis, 80);
      for (var fk = 0; fk < fokLines.length; fk++) lines.push(fokLines[fk]);
      var intLines = wrapText("  Interpretasi          : " + it.interpretasi, 80);
      for (var ip = 0; ip < intLines.length; ip++) lines.push(intLines[ip]);
      lines.push("----------------------------------------------------------------------");
    }

    lines.push("Catatan: Satu respons merupakan indikasi awal; konfirmasi melalui eksplorasi simulasi PortaSimuSa.");

    var pages = [];
    var perPage = 52;
    for (var p = 0; p < lines.length; p += perPage) {
      pages.push(lines.slice(p, p + perPage));
    }

    function pdfEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
    }

    var objects = [];
    objects.push("1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj");
    var pageObjIds = [];
    var nextId = 4;
    for (var pg = 0; pg < pages.length; pg++) {
      pageObjIds.push(nextId);
      nextId += 2;
    }
    objects.push("2 0 obj << /Type /Pages /Kids [" + pageObjIds.map(function (id) { return id + " 0 R"; }).join(" ") + "] /Count " + pages.length + " >> endobj");
    objects.push("3 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj");

    for (var pgIdx = 0; pgIdx < pages.length; pgIdx++) {
      var pId = pageObjIds[pgIdx];
      var cId = pId + 1;
      var content = "BT\n/F1 9.5 Tf\n40 800 Td\n13.5 TL\n";
      var pgLines = pages[pgIdx];
      for (var ln = 0; ln < pgLines.length; ln++) {
        content += "(" + pdfEscape(pgLines[ln]) + ") Tj\nT*\n";
      }
      content += "ET";
      objects.push(pId + " 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents " + cId + " 0 R >> endobj");
      objects.push(cId + " 0 obj << /Length " + content.length + " >> stream\n" + content + "\nendstream endobj");
    }

    var pdf = "%PDF-1.4\n";
    var offsets = [0];
    for (var o = 0; o < objects.length; o++) {
      offsets.push(pdf.length);
      pdf += objects[o] + "\n";
    }
    var xrefPos = pdf.length;
    pdf += "xref\n0 " + (objects.length + 1) + "\n";
    pdf += "0000000000 65535 f \n";
    for (var off = 1; off < offsets.length; off++) {
      var pad = String(offsets[off]);
      while (pad.length < 10) pad = "0" + pad;
      pdf += pad + " 00000 n \n";
    }
    pdf += "trailer << /Size " + (objects.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF";
    return new Blob([pdf], { type: "application/pdf" });
  }

  function downloadPdfReport(report, btnEl) {
    if (!report) return;
    var origText = btnEl ? btnEl.innerHTML : "";
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.innerHTML = "Menyiapkan PDF...";
    }

    var safeMod = report.modulJudul.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");
    var safeName = report.nama.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");
    var safeLevel = report.jenjang.replace(/[^a-zA-Z0-9]+/g, "");
    var fileName = "Laporan_Diagnostik_" + safeLevel + "_" + safeMod + "_" + safeName + ".pdf";

    loadJsPdfIfNeeded().then(function (JsPDF) {
      try {
        if (!JsPDF) {
          var fallbackBlob = buildOfflinePdfBlob(report);
          var url = URL.createObjectURL(fallbackBlob);
          var a = document.createElement("a");
          a.href = url;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
          return;
        }

        var doc = new JsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
        var pageW = 210;
        var margin = 15;
        var contentW = pageW - margin * 2;
        var y = 16;

        function ensureSpace(needH) {
          if (y + needH > 280) {
            doc.addPage();
            y = 16;
          }
        }

        // Header Banner
        doc.setFillColor(30, 91, 71);
        doc.roundedRect(margin, y, contentW, 21, 2.5, 2.5, "F");
        doc.setTextColor(255, 253, 249);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text("PORTASIMUSA - LAPORAN DIAGNOSTIK KONSEP TWO-TIER", margin + 5, y + 8.5);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.text(
          sanitizeForPdf("Instrumen Diagnostik Miskonsepsi Cepat | " + report.bidang + " - Modul " + report.modulNo + ". " + report.modulJudul),
          margin + 5,
          y + 15.5
        );
        y += 26;

        // Kotak Identitas
        doc.setFillColor(250, 247, 240);
        doc.setDrawColor(226, 217, 197);
        doc.roundedRect(margin, y, contentW, 27, 2, 2, "FD");
        doc.setTextColor(31, 41, 51);
        doc.setFontSize(9.5);

        doc.setFont("helvetica", "bold");
        doc.text("Nama Peserta:", margin + 4, y + 6.5);
        doc.text("Kelas / NIM:", margin + 4, y + 13);
        doc.text("Sekolah / PT:", margin + 4, y + 19.5);

        doc.setFont("helvetica", "normal");
        doc.text(sanitizeForPdf(report.nama), margin + 33, y + 6.5);
        doc.text(sanitizeForPdf(report.kelas), margin + 33, y + 13);
        doc.text(sanitizeForPdf(report.institusi), margin + 33, y + 19.5);

        doc.setFont("helvetica", "bold");
        doc.text("Jenjang:", margin + 105, y + 6.5);
        doc.text("Durasi Kerja:", margin + 105, y + 13);
        doc.text("Tanggal Tes:", margin + 105, y + 19.5);

        doc.setFont("helvetica", "normal");
        doc.text(sanitizeForPdf(report.jenjang), margin + 131, y + 6.5);
        doc.text(
          formatTime(report.durasiPakaiSec) + " / " + formatTime(report.durasiBatasSec) + (report.autoTimeout ? " (Habis)" : ""),
          margin + 131,
          y + 13
        );
        doc.text(sanitizeForPdf(report.tanggal), margin + 131, y + 19.5);
        y += 32;

        // Rekapitulasi 4 Pola Two-Tier
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10.5);
        doc.setTextColor(30, 91, 71);
        doc.text("1. Ringkasan Profil Pemahaman Two-Tier", margin, y);
        y += 4;

        var boxW = (contentW - 9) / 4;
        var stats = [
          { lbl: "Pemahaman Utuh", sub: "T1 Benar, T2 Benar", val: report.counts.UTUH + " / 3", bg: [220, 252, 231], fg: [22, 101, 52] },
          { lbl: "Tebakan / Hafalan", sub: "T1 Benar, T2 Salah", val: report.counts.TEBAKAN + " / 3", bg: [254, 243, 199], fg: [146, 64, 14] },
          { lbl: "Salah Penerapan", sub: "T1 Salah, T2 Benar", val: report.counts.PENERAPAN + " / 3", bg: [224, 242, 254], fg: [7, 89, 133] },
          { lbl: "Miskonsepsi", sub: "T1 Salah, T2 Salah", val: report.counts.MISKONSEPSI + " / 3", bg: [254, 226, 226], fg: [153, 27, 27] }
        ];

        for (var st = 0; st < stats.length; st++) {
          var bx = margin + st * (boxW + 3);
          doc.setFillColor(stats[st].bg[0], stats[st].bg[1], stats[st].bg[2]);
          doc.roundedRect(bx, y, boxW, 19, 2, 2, "F");
          doc.setTextColor(stats[st].fg[0], stats[st].fg[1], stats[st].fg[2]);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(12);
          doc.text(stats[st].val, bx + 3, y + 7);
          doc.setFontSize(8.2);
          doc.text(stats[st].lbl, bx + 3, y + 12.5);
          doc.setFont("helvetica", "normal");
          doc.setFontSize(7.3);
          doc.text(stats[st].sub, bx + 3, y + 16.8);
        }
        y += 25;

        // Rincian Butir
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10.5);
        doc.setTextColor(30, 91, 71);
        doc.text("2. Rincian Diagnostik per Butir Soal", margin, y);
        y += 5;

        for (var i = 0; i < report.items.length; i++) {
          var it = report.items[i];
          var soalWrapped = doc.splitTextToSize("Pertanyaan: " + sanitizeForPdf(it.soal), contentW - 8);
          var t1UserWrapped = doc.splitTextToSize("Jawaban Tier 1 Anda: " + sanitizeForPdf(it.userT1Text) + (it.t1Ok ? " [BENAR]" : " [SALAH]"), contentW - 8);
          var t1KeyWrapped = it.t1Ok ? [] : doc.splitTextToSize("Kunci Tier 1: " + sanitizeForPdf(it.keyT1Text), contentW - 8);
          var t2UserWrapped = doc.splitTextToSize("Alasan Tier 2 Anda: " + sanitizeForPdf(it.userT2Text) + (it.t2Ok ? " [BENAR]" : " [SALAH]"), contentW - 8);
          var t2KeyWrapped = it.t2Ok ? [] : doc.splitTextToSize("Kunci Tier 2: " + sanitizeForPdf(it.keyT2Text), contentW - 8);
          var fokusWrapped = doc.splitTextToSize("Fokus Diagnosis: " + sanitizeForPdf(it.fokusDiagnosis), contentW - 8);
          var interpWrapped = doc.splitTextToSize("Interpretasi: " + sanitizeForPdf(it.interpretasi), contentW - 8);

          var totalLines = 1 + soalWrapped.length + t1UserWrapped.length + t1KeyWrapped.length + t2UserWrapped.length + t2KeyWrapped.length + fokusWrapped.length + interpWrapped.length;
          var blockH = totalLines * 4.5 + 10;
          ensureSpace(blockH);

          doc.setFillColor(255, 253, 249);
          doc.setDrawColor(218, 208, 188);
          doc.roundedRect(margin, y, contentW, blockH, 2, 2, "FD");

          var cy = y + 6;
          doc.setFont("helvetica", "bold");
          doc.setFontSize(9.5);
          doc.setTextColor(30, 91, 71);
          doc.text(
            sanitizeForPdf("Butir " + it.paket + " (" + it.aspek + ") - " + it.kategoriSingkat.toUpperCase()),
            margin + 4,
            cy
          );
          cy += 5;

          doc.setFont("helvetica", "bold");
          doc.setFontSize(8.8);
          doc.setTextColor(31, 41, 51);
          doc.text(soalWrapped, margin + 4, cy);
          cy += soalWrapped.length * 4.5;

          doc.setFont("helvetica", "normal");
          doc.setTextColor(it.t1Ok ? 22 : 153, it.t1Ok ? 101 : 27, it.t1Ok ? 52 : 27);
          doc.text(t1UserWrapped, margin + 4, cy);
          cy += t1UserWrapped.length * 4.5;

          if (t1KeyWrapped.length) {
            doc.setTextColor(30, 91, 71);
            doc.text(t1KeyWrapped, margin + 4, cy);
            cy += t1KeyWrapped.length * 4.5;
          }

          doc.setTextColor(it.t2Ok ? 22 : 153, it.t2Ok ? 101 : 27, it.t2Ok ? 52 : 27);
          doc.text(t2UserWrapped, margin + 4, cy);
          cy += t2UserWrapped.length * 4.5;

          if (t2KeyWrapped.length) {
            doc.setTextColor(30, 91, 71);
            doc.text(t2KeyWrapped, margin + 4, cy);
            cy += t2KeyWrapped.length * 4.5;
          }

          doc.setFont("helvetica", "bold");
          doc.setTextColor(120, 53, 15);
          doc.text(fokusWrapped, margin + 4, cy);
          cy += fokusWrapped.length * 4.5;

          doc.setFont("helvetica", "normal");
          doc.setTextColor(82, 96, 109);
          doc.text(interpWrapped, margin + 4, cy);

          y += blockH + 4;
        }

        // Catatan tindak lanjut
        ensureSpace(18);
        doc.setFillColor(243, 237, 224);
        doc.roundedRect(margin, y, contentW, 14, 2, 2, "F");
        doc.setFont("helvetica", "italic");
        doc.setFontSize(8.3);
        doc.setTextColor(82, 96, 109);
        var noteLines = doc.splitTextToSize(
          "Catatan Interpretasi: Satu respons butir merupakan indikasi awal dan bukan penetapan miskonsepsi permanen. Gunakan simulasi interaktif PortaSimuSa pada modul terkait untuk menguji prediksi dan memperkuat penalaran ilmiah.",
          contentW - 8
        );
        doc.text(noteLines, margin + 4, y + 5.5);

        doc.save(fileName);
      } catch (err) {
        var fbBlob = buildOfflinePdfBlob(report);
        var fbUrl = URL.createObjectURL(fbBlob);
        var fbLink = document.createElement("a");
        fbLink.href = fbUrl;
        fbLink.download = fileName;
        document.body.appendChild(fbLink);
        fbLink.click();
        document.body.removeChild(fbLink);
        setTimeout(function () { URL.revokeObjectURL(fbUrl); }, 2000);
      } finally {
        if (btnEl) {
          btnEl.disabled = false;
          btnEl.innerHTML = origText;
        }
      }
    });
  }

  // ==================== TIMER & KONTROL SESI ====================
  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startDiagnosticSession() {
    var nameInput = document.getElementById("ps-diag-nama");
    var kelasInput = document.getElementById("ps-diag-kelas");
    var instInput = document.getElementById("ps-diag-institusi");

    if (nameInput) state.student.nama = nameInput.value.trim();
    if (kelasInput) state.student.kelas = kelasInput.value.trim();
    if (instInput) state.student.institusi = instInput.value.trim();

    if (!state.student.nama) {
      if (nameInput) {
        nameInput.focus();
        nameInput.style.borderColor = "#B91C1C";
      }
      return;
    }

    saveStudentPrefs();
    state.answers = [
      { t1: null, t2: null },
      { t1: null, t2: null },
      { t1: null, t2: null }
    ];
    state.remainingSec = DURATION_SECONDS;
    state.endTimeMs = Date.now() + DURATION_SECONDS * 1000;
    state.startedAtIso = new Date().toISOString();
    state.step = "running";

    // Render soal BARU SEKARANG setelah waktu berjalan
    renderModalBody();

    stopTimer();
    state.timerId = setInterval(function () {
      var left = Math.ceil((state.endTimeMs - Date.now()) / 1000);
      state.remainingSec = Math.max(0, left);
      updateTimerDisplay();
      if (state.remainingSec <= 0) {
        stopTimer();
        finishDiagnosticSession(true);
      }
    }, 250);
  }

  function updateTimerDisplay() {
    var clockEl = document.getElementById("ps-diag-clock");
    var fillEl = document.getElementById("ps-diag-progress-fill");
    var progTxtEl = document.getElementById("ps-diag-answered-count");
    if (clockEl) {
      clockEl.textContent = formatTime(state.remainingSec);
      clockEl.classList.remove("warn", "danger");
      if (state.remainingSec <= 10) {
        clockEl.classList.add("danger");
      } else if (state.remainingSec <= 30) {
        clockEl.classList.add("warn");
      }
    }
    if (fillEl) {
      var pct = Math.max(0, Math.min(100, (state.remainingSec / DURATION_SECONDS) * 100));
      fillEl.style.width = pct + "%";
      if (state.remainingSec <= 10) {
        fillEl.style.background = "#B91C1C";
      } else if (state.remainingSec <= 30) {
        fillEl.style.background = "#B45309";
      } else {
        fillEl.style.background = "#1E5B47";
      }
    }
    if (progTxtEl) {
      var completeCount = 0;
      for (var i = 0; i < state.answers.length; i++) {
        if (state.answers[i].t1 !== null && state.answers[i].t2 !== null) completeCount++;
      }
      progTxtEl.textContent = completeCount + " / 3 Butir Lengkap";
    }
  }

  function finishDiagnosticSession(autoTimeout) {
    if (!autoTimeout) {
      var incomplete = 0;
      for (var i = 0; i < state.answers.length; i++) {
        if (state.answers[i].t1 === null || state.answers[i].t2 === null) incomplete++;
      }
      if (incomplete > 0) {
        var ok = window.confirm(
          "Masih ada " + incomplete + " butir yang belum terisi lengkap (Tier 1 dan Tier 2). Tetap kumpulkan jawaban sekarang?"
        );
        if (!ok) return;
      }
    }
    stopTimer();
    buildReport(autoTimeout);
    state.step = "result";
    renderModalBody();
  }

  // ==================== RENDER UI MODAL ====================
  function ensureModalDom() {
    if (document.getElementById("ps-diag-overlay")) return;
    injectStyles();

    var overlay = document.createElement("div");
    overlay.id = "ps-diag-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "ps-diag-title");

    overlay.innerHTML =
      '<div class="ps-diag-modal">' +
        '<div class="ps-diag-header">' +
          '<div>' +
            '<h2 class="ps-diag-header-title" id="ps-diag-title">Diagnostik Miskonsepsi Cepat (Two-Tier)</h2>' +
            '<p class="ps-diag-header-sub">38 Modul Fisika &amp; Biologi &bull; SMP &amp; SMA/PT &bull; 3 Butir (02:30)</p>' +
          '</div>' +
          '<div class="ps-diag-header-actions">' +
            '<button type="button" class="ps-diag-icon-btn" id="ps-diag-btn-history">Riwayat</button>' +
            '<button type="button" class="ps-diag-icon-btn" id="ps-diag-btn-close" aria-label="Tutup">Tutup &#10005;</button>' +
          '</div>' +
        '</div>' +
        '<div class="ps-diag-body" id="ps-diag-body"></div>' +
      '</div>';

    document.body.appendChild(overlay);

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay && state.step !== "running") {
        closeModal();
      }
    });

    document.getElementById("ps-diag-btn-close").addEventListener("click", function () {
      if (state.step === "running") {
        var quit = window.confirm("Waktu diagnostik sedang berjalan. Yakin ingin menutup dan membatalkan sesi ini?");
        if (!quit) return;
        stopTimer();
      }
      closeModal();
    });

    document.getElementById("ps-diag-btn-history").addEventListener("click", function () {
      if (state.step === "running") {
        var quit = window.confirm("Waktu diagnostik sedang berjalan. Batalkan sesi untuk melihat riwayat?");
        if (!quit) return;
        stopTimer();
      }
      state.step = state.step === "history" ? "setup" : "history";
      renderModalBody();
    });
  }

  function renderSetupView(body) {
    var filtered = BANK_SOAL.filter(function (m) {
      return state.bidangFilter === "Semua" || m.bidang === state.bidangFilter;
    });
    var foundSelected = filtered.some(function (m) { return m.id === state.selectedModuleId; });
    if (!foundSelected && filtered.length > 0) {
      state.selectedModuleId = filtered[0].id;
    }
    var selectedMod = getSelectedModule();

    var optionsHtml = filtered
      .map(function (m) {
        var sel = m.id === selectedMod.id ? "selected" : "";
        return (
          '<option value="' +
          escapeHtml(m.id) +
          '" ' +
          sel +
          ">[" +
          escapeHtml(m.bidang) +
          " #" +
          m.no +
          "] " +
          escapeHtml(m.judul) +
          "</option>"
        );
      })
      .join("");

    var smpNoteHtml = "";
    if (state.jenjang === "SMP" && selectedMod.catatan_smp) {
      smpNoteHtml =
        '<div class="ps-diag-notice"><strong>Catatan Jenjang SMP:</strong> ' +
        escapeHtml(selectedMod.catatan_smp) +
        "</div>";
    }

    body.innerHTML =
      '<div class="ps-diag-card">' +
        '<div class="ps-diag-grid-2" style="margin-bottom: 12px;">' +
          '<div>' +
            '<label class="ps-diag-label">1. Pilih Jenjang Sasaran</label>' +
            '<div class="ps-diag-seg-group">' +
              '<button type="button" class="ps-diag-seg-btn ' + (state.jenjang === "SMP" ? "active" : "") + '" data-set-jenjang="SMP">Jenjang SMP</button>' +
              '<button type="button" class="ps-diag-seg-btn ' + (state.jenjang === "SMA/PT" ? "active" : "") + '" data-set-jenjang="SMA/PT">Jenjang SMA / PT</button>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<label class="ps-diag-label">2. Filter Bidang (38 Modul)</label>' +
            '<div class="ps-diag-pill-row" style="margin-bottom:0;">' +
              '<button type="button" class="ps-diag-filter-pill ' + (state.bidangFilter === "Semua" ? "active" : "") + '" data-set-bidang="Semua">Semua (38)</button>' +
              '<button type="button" class="ps-diag-filter-pill ' + (state.bidangFilter === "Fisika" ? "active" : "") + '" data-set-bidang="Fisika">Fisika (20)</button>' +
              '<button type="button" class="ps-diag-filter-pill ' + (state.bidangFilter === "Biologi" ? "active" : "") + '" data-set-bidang="Biologi">Biologi (18)</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<label class="ps-diag-label" for="ps-diag-modul-select">3. Pilih Modul Simulasi</label>' +
          '<select id="ps-diag-modul-select" class="ps-diag-select">' + optionsHtml + '</select>' +
        '</div>' +
        smpNoteHtml +
      '</div>' +

      '<div class="ps-diag-card">' +
        '<label class="ps-diag-label" style="margin-bottom: 8px;">4. Identitas Peserta Didik (Untuk Laporan PDF)</label>' +
        '<div class="ps-diag-grid-3">' +
          '<div>' +
            '<label class="ps-diag-label" for="ps-diag-nama" style="font-weight:600;font-size:12px;">Nama Lengkap *</label>' +
            '<input type="text" id="ps-diag-nama" class="ps-diag-input" placeholder="Contoh: Izqifa Masyifi" value="' + escapeHtml(state.student.nama) + '" />' +
          '</div>' +
          '<div>' +
            '<label class="ps-diag-label" for="ps-diag-kelas" style="font-weight:600;font-size:12px;">Kelas/Nomor Absen/NIM</label>' +
            '<input type="text" id="ps-diag-kelas" class="ps-diag-input" placeholder="Contoh: VIII-A/XI IPA 2" value="' + escapeHtml(state.student.kelas) + '" />' +
          '</div>' +
          '<div>' +
            '<label class="ps-diag-label" for="ps-diag-institusi" style="font-weight:600;font-size:12px;">Sekolah / Perguruan Tinggi</label>' +
            '<input type="text" id="ps-diag-institusi" class="ps-diag-input" placeholder="Contoh: SMP/MTs/SMA/MA/PT" value="' + escapeHtml(state.student.institusi) + '" />' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="ps-diag-rules">' +
        '<strong>Ketentuan Diagnostik Cepat Two-Tier:</strong>' +
        '<ul>' +
          '<li>Terdiri atas <strong>3 butir soal</strong> terpadu untuk modul terpilih: <em>Butir 1 (Konsep Dasar)</em>, <em>Butir 2 (Prediksi)</em>, dan <em>Butir 3 (Penerapan / Mekanisme)</em>.</li>' +
          '<li>Waktu pengerjaan adalah <strong>2 menit 30 detik (02:30)</strong>. Soal baru akan ditampilkan setelah Anda menekan tombol mulai dan penghitung waktu berjalan.</li>' +
          '<li>Pada setiap butir, pilih <strong>Tier 1 (Jawaban)</strong> dan <strong>Tier 2 (Alasan Ilmiah)</strong>. Setelah selesai, laporan hasil dapat langsung diunduh dalam format <strong>PDF</strong>.</li>' +
        '</ul>' +
      '</div>' +

      '<div style="display:flex; justify-content:flex-end; align-items:center; gap:10px; margin-top:16px;">' +
        '<button type="button" class="ps-diag-btn-primary" id="ps-diag-start-btn">' +
          'Mulai Diagnostik &amp; Jalankan Waktu (02:30)' +
        '</button>' +
      '</div>';

    body.querySelectorAll("[data-set-jenjang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.jenjang = btn.getAttribute("data-set-jenjang");
        saveStudentPrefs();
        renderModalBody();
      });
    });

    body.querySelectorAll("[data-set-bidang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.bidangFilter = btn.getAttribute("data-set-bidang");
        renderModalBody();
      });
    });

    var modSelect = document.getElementById("ps-diag-modul-select");
    if (modSelect) {
      modSelect.addEventListener("change", function () {
        state.selectedModuleId = modSelect.value;
        renderModalBody();
      });
    }

    var startBtn = document.getElementById("ps-diag-start-btn");
    if (startBtn) {
      startBtn.addEventListener("click", startDiagnosticSession);
    }
  }

  function renderRunningView(body) {
    // Keamanan ketat: hanya merender soal jika timer benar-benar berjalan
    if (state.step !== "running" || !state.endTimeMs) {
      body.innerHTML = "";
      return;
    }

    var mod = getSelectedModule();
    var questions = getActiveQuestions();

    var cardsHtml = questions
      .map(function (q, qIdx) {
        var ans = state.answers[qIdx] || { t1: null, t2: null };

        var t1Html = q.t1
          .map(function (opt, oIdx) {
            var checked = ans.t1 === oIdx;
            return (
              '<label class="ps-diag-opt ' +
              (checked ? "selected" : "") +
              '">' +
              '<input type="radio" name="ps-t1-' +
              qIdx +
              '" value="' +
              oIdx +
              '" ' +
              (checked ? "checked" : "") +
              " />" +
              "<span>" +
              escapeHtml(opt) +
              "</span>" +
              "</label>"
            );
          })
          .join("");

        var t2Html = q.t2
          .map(function (opt, oIdx) {
            var checked = ans.t2 === oIdx;
            return (
              '<label class="ps-diag-opt ' +
              (checked ? "selected" : "") +
              '">' +
              '<input type="radio" name="ps-t2-' +
              qIdx +
              '" value="' +
              oIdx +
              '" ' +
              (checked ? "checked" : "") +
              " />" +
              "<span>" +
              escapeHtml(opt) +
              "</span>" +
              "</label>"
            );
          })
          .join("");

        return (
          '<div class="ps-diag-card" data-q-card="' + qIdx + '">' +
            '<span class="ps-diag-q-badge">Butir ' + q.paket + ' dari 3 &bull; ' + escapeHtml(q.aspek) + '</span>' +
            '<p class="ps-diag-q-stem">' + escapeHtml(q.soal) + '</p>' +
            '<div class="ps-diag-tier-box">' +
              '<div class="ps-diag-tier-title">Tier 1 &mdash; Pilih Jawaban</div>' +
              t1Html +
            '</div>' +
            '<div class="ps-diag-tier-box" style="margin-bottom:0;">' +
              '<div class="ps-diag-tier-title">Tier 2 &mdash; Pilih Alasan Ilmiah</div>' +
              t2Html +
            '</div>' +
          '</div>'
        );
      })
      .join("");

    body.innerHTML =
      '<div class="ps-diag-timer-bar">' +
        '<div class="ps-diag-timer-top">' +
          '<div>' +
            '<div style="font-size:13px;font-weight:800;color:var(--ps-diag-text);">' +
              escapeHtml(mod.bidang) + ' &bull; ' + escapeHtml(mod.judul) + ' (' + escapeHtml(state.jenjang) + ')' +
            '</div>' +
            '<div style="font-size:12px;color:var(--ps-diag-muted);" id="ps-diag-answered-count">0 / 3 Butir Lengkap</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<span style="font-size:12px;font-weight:700;color:var(--ps-diag-muted);">Sisa Waktu:</span>' +
            '<span class="ps-diag-clock" id="ps-diag-clock">' + formatTime(state.remainingSec) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="ps-diag-progress-track">' +
          '<div class="ps-diag-progress-fill" id="ps-diag-progress-fill" style="width:100%;"></div>' +
        '</div>' +
      '</div>' +
      cardsHtml +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:14px;">' +
        '<span style="font-size:12.5px;color:var(--ps-diag-muted);">Pastikan Tier 1 dan Tier 2 terpilih pada ketiga butir sebelum waktu habis.</span>' +
        '<button type="button" class="ps-diag-btn-primary" id="ps-diag-submit-btn">' +
          'Selesai &amp; Lihat Laporan Diagnostik' +
        '</button>' +
      '</div>';

    for (var qIdx = 0; qIdx < 3; qIdx++) {
      (function (idx) {
        body.querySelectorAll('input[name="ps-t1-' + idx + '"]').forEach(function (inp) {
          inp.addEventListener("change", function () {
            state.answers[idx].t1 = parseInt(inp.value, 10);
            inp.closest(".ps-diag-tier-box").querySelectorAll(".ps-diag-opt").forEach(function (el) {
              el.classList.remove("selected");
            });
            inp.closest(".ps-diag-opt").classList.add("selected");
            updateTimerDisplay();
          });
        });

        body.querySelectorAll('input[name="ps-t2-' + idx + '"]').forEach(function (inp) {
          inp.addEventListener("change", function () {
            state.answers[idx].t2 = parseInt(inp.value, 10);
            inp.closest(".ps-diag-tier-box").querySelectorAll(".ps-diag-opt").forEach(function (el) {
              el.classList.remove("selected");
            });
            inp.closest(".ps-diag-opt").classList.add("selected");
            updateTimerDisplay();
          });
        });
      })(qIdx);
    }

    var submitBtn = document.getElementById("ps-diag-submit-btn");
    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        finishDiagnosticSession(false);
      });
    }

    updateTimerDisplay();
  }

  function renderResultView(body) {
    var rep = state.lastReport;
    if (!rep) {
      state.step = "setup";
      renderModalBody();
      return;
    }

    var itemsHtml = rep.items
      .map(function (it) {
        return (
          '<div class="ps-diag-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">' +
              '<span class="ps-diag-q-badge" style="margin-bottom:0;">Butir ' + it.paket + ' &bull; ' + escapeHtml(it.aspek) + '</span>' +
              '<span class="ps-diag-res-pill ' + it.cssClass + '">' + escapeHtml(it.kategoriSingkat) + '</span>' +
            '</div>' +
            '<p class="ps-diag-q-stem">' + escapeHtml(it.soal) + '</p>' +
            '<div style="font-size:13px;margin-bottom:6px;">' +
              '<strong>Tier 1 (Jawaban Anda):</strong> ' +
              '<span style="color:' + (it.t1Ok ? "#166534" : "#991B1B") + ';font-weight:700;">' +
                escapeHtml(it.userT1Text) + ' ' + (it.t1Ok ? "&#10003;" : "&#10007;") +
              '</span>' +
              (!it.t1Ok ? '<div style="color:#1E5B47;margin-top:2px;"><strong>Kunci Tier 1:</strong> ' + escapeHtml(it.keyT1Text) + '</div>' : '') +
            '</div>' +
            '<div style="font-size:13px;margin-bottom:8px;">' +
              '<strong>Tier 2 (Alasan Anda):</strong> ' +
              '<span style="color:' + (it.t2Ok ? "#166534" : "#991B1B") + ';font-weight:700;">' +
                escapeHtml(it.userT2Text) + ' ' + (it.t2Ok ? "&#10003;" : "&#10007;") +
              '</span>' +
              (!it.t2Ok ? '<div style="color:#1E5B47;margin-top:2px;"><strong>Kunci Tier 2:</strong> ' + escapeHtml(it.keyT2Text) + '</div>' : '') +
            '</div>' +
            '<div style="background:var(--ps-diag-surface);border-radius:9px;padding:9px 12px;font-size:12.5px;">' +
              '<div><strong>Fokus Diagnosis:</strong> ' + escapeHtml(it.fokusDiagnosis) + '</div>' +
              '<div style="color:var(--ps-diag-muted);margin-top:2px;"><strong>Interpretasi:</strong> ' + escapeHtml(it.interpretasi) + '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join("");

    body.innerHTML =
      '<div class="ps-diag-card" style="background:var(--ps-diag-primary-soft);border-color:#99C7B8;">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">' +
          '<div>' +
            '<div style="font-size:12px;font-weight:800;color:var(--ps-diag-primary);text-transform:uppercase;">Laporan Hasil Diagnostik Two-Tier</div>' +
            '<h3 style="margin:3px 0 4px;font-size:17px;">' + escapeHtml(rep.bidang) + ' &mdash; ' + escapeHtml(rep.modulJudul) + ' (' + escapeHtml(rep.jenjang) + ')</h3>' +
            '<div style="font-size:13px;color:var(--ps-diag-text);">' +
              '<strong>' + escapeHtml(rep.nama) + '</strong> &bull; Kelas/NIM: ' + escapeHtml(rep.kelas) + ' &bull; ' + escapeHtml(rep.institusi) +
            '</div>' +
            '<div style="font-size:12px;color:var(--ps-diag-muted);margin-top:2px;">' +
              'Waktu pengerjaan: <strong>' + formatTime(rep.durasiPakaiSec) + '</strong> dari ' + formatTime(rep.durasiBatasSec) +
              (rep.autoTimeout ? ' (Otomatis terkumpul saat waktu habis)' : '') + ' &bull; ' + escapeHtml(rep.tanggal) +
            '</div>' +
          '</div>' +
          '<button type="button" class="ps-diag-btn-primary" id="ps-diag-download-pdf-btn">' +
            'Unduh Laporan PDF' +
          '</button>' +
        '</div>' +
      '</div>' +

      '<div class="ps-diag-stat-grid">' +
        '<div class="ps-diag-stat-box ps-badge-utuh">' +
          '<div class="ps-diag-stat-num">' + rep.counts.UTUH + ' / 3</div>' +
          '<div class="ps-diag-stat-lbl">Pemahaman Utuh</div>' +
          '<div style="font-size:11px;opacity:0.9;">T1 Benar, T2 Benar</div>' +
        '</div>' +
        '<div class="ps-diag-stat-box ps-badge-tebakan">' +
          '<div class="ps-diag-stat-num">' + rep.counts.TEBAKAN + ' / 3</div>' +
          '<div class="ps-diag-stat-lbl">Tebakan / Hafalan</div>' +
          '<div style="font-size:11px;opacity:0.9;">T1 Benar, T2 Salah</div>' +
        '</div>' +
        '<div class="ps-diag-stat-box ps-badge-penerapan">' +
          '<div class="ps-diag-stat-num">' + rep.counts.PENERAPAN + ' / 3</div>' +
          '<div class="ps-diag-stat-lbl">Salah Penerapan</div>' +
          '<div style="font-size:11px;opacity:0.9;">T1 Salah, T2 Benar</div>' +
        '</div>' +
        '<div class="ps-diag-stat-box ps-badge-miskonsepsi">' +
          '<div class="ps-diag-stat-num">' + rep.counts.MISKONSEPSI + ' / 3</div>' +
          '<div class="ps-diag-stat-lbl">Miskonsepsi</div>' +
          '<div style="font-size:11px;opacity:0.9;">T1 Salah, T2 Salah</div>' +
        '</div>' +
      '</div>' +

      itemsHtml +

      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px;">' +
        '<button type="button" class="ps-diag-btn-secondary" id="ps-diag-retry-btn">' +
          'Ulangi / Pilih Modul Lain' +
        '</button>' +
        '<button type="button" class="ps-diag-btn-primary" id="ps-diag-download-pdf-btn-bottom">' +
          'Unduh Laporan PDF' +
        '</button>' +
      '</div>';

    var pdfBtn1 = document.getElementById("ps-diag-download-pdf-btn");
    var pdfBtn2 = document.getElementById("ps-diag-download-pdf-btn-bottom");
    if (pdfBtn1) {
      pdfBtn1.addEventListener("click", function () {
        downloadPdfReport(rep, pdfBtn1);
      });
    }
    if (pdfBtn2) {
      pdfBtn2.addEventListener("click", function () {
        downloadPdfReport(rep, pdfBtn2);
      });
    }

    var retryBtn = document.getElementById("ps-diag-retry-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", function () {
        state.step = "setup";
        renderModalBody();
      });
    }
  }

  function renderHistoryView(body) {
    var list = getHistory();
    if (list.length === 0) {
      body.innerHTML =
        '<div class="ps-diag-card" style="text-align:center;padding:28px;">' +
          '<p style="margin:0 0 12px;color:var(--ps-diag-muted);">Belum ada riwayat pengerjaan diagnostik pada peramban ini.</p>' +
          '<button type="button" class="ps-diag-btn-primary" id="ps-diag-back-setup">Mulai Diagnostik Baru</button>' +
        '</div>';
      document.getElementById("ps-diag-back-setup").addEventListener("click", function () {
        state.step = "setup";
        renderModalBody();
      });
      return;
    }

    var rowsHtml = list
      .map(function (item, idx) {
        return (
          '<div class="ps-diag-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
            '<div>' +
              '<div style="font-weight:800;font-size:14px;">' + escapeHtml(item.modulJudul) + ' (' + escapeHtml(item.jenjang) + ')</div>' +
              '<div style="font-size:12.5px;color:var(--ps-diag-text);">' + escapeHtml(item.nama) + ' &bull; ' + escapeHtml(item.kelas) + ' &bull; ' + escapeHtml(item.tanggal) + '</div>' +
              '<div style="font-size:12px;color:var(--ps-diag-muted);margin-top:2px;">' +
                'Utuh: ' + item.counts.UTUH + '/3 | Tebakan: ' + item.counts.TEBAKAN + '/3 | Penerapan: ' + item.counts.PENERAPAN + '/3 | Miskonsepsi: ' + item.counts.MISKONSEPSI + '/3' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;">' +
              '<button type="button" class="ps-diag-btn-secondary" data-view-hist="' + idx + '">Detail</button>' +
              '<button type="button" class="ps-diag-btn-primary" style="padding:8px 13px;font-size:12.5px;" data-pdf-hist="' + idx + '">Unduh PDF</button>' +
            '</div>' +
          '</div>'
        );
      })
      .join("");

    body.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
        '<strong style="font-size:14.5px;">Riwayat Diagnostik Tersimpan (' + list.length + ')</strong>' +
        '<button type="button" class="ps-diag-btn-secondary" id="ps-diag-back-setup">Kembali ke Pemilihan Modul</button>' +
      '</div>' +
      rowsHtml;

    document.getElementById("ps-diag-back-setup").addEventListener("click", function () {
      state.step = "setup";
      renderModalBody();
    });

    body.querySelectorAll("[data-view-hist]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-view-hist"), 10);
        if (list[idx]) {
          state.lastReport = list[idx];
          state.step = "result";
          renderModalBody();
        }
      });
    });

    body.querySelectorAll("[data-pdf-hist]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-pdf-hist"), 10);
        if (list[idx]) {
          downloadPdfReport(list[idx], btn);
        }
      });
    });
  }

  function renderModalBody() {
    var body = document.getElementById("ps-diag-body");
    if (!body) return;
    if (state.step === "setup") renderSetupView(body);
    else if (state.step === "running") renderRunningView(body);
    else if (state.step === "result") renderResultView(body);
    else if (state.step === "history") renderHistoryView(body);
  }

  function openModal(moduleHint) {
    ensureModalDom();
    if (state.step !== "running") {
      if (moduleHint) {
        var matched = findModuleByQuery(moduleHint);
        if (matched) {
          state.selectedModuleId = matched.id;
          state.bidangFilter = "Semua";
        }
      }
      state.step = "setup";
    }
    var overlay = document.getElementById("ps-diag-overlay");
    overlay.classList.add("open");
    state.isOpen = true;
    renderModalBody();
  }

  function closeModal() {
    var overlay = document.getElementById("ps-diag-overlay");
    if (overlay) overlay.classList.remove("open");
    state.isOpen = false;
  }

  // ==================== PENEMPATAN TOMBOL DI SAMPING LKPD ====================
  function detectCardModuleTitle(el) {
    var card = el.closest("article, .card, .sim-card, .modul-card, .module-card, [data-modul], [data-module], li, .grid > div");
    if (!card) return "";
    var attrTitle = card.getAttribute("data-modul") || card.getAttribute("data-module") || card.getAttribute("data-title");
    if (attrTitle) return attrTitle;
    var heading = card.querySelector("h1, h2, h3, h4, .card-title, .modul-title, .title");
    if (heading && heading.textContent) return heading.textContent.trim();
    return "";
  }

  function mountButtonsBesideLkpd() {
    injectStyles();
    var placedBesideLkpd = 0;

    // Cari seluruh tombol atau tautan LKPD di halaman (header maupun kartu simulasi)
    var candidates = document.querySelectorAll('button, a, [role="button"]');
    candidates.forEach(function (el) {
      if (el.closest('#ps-diag-overlay, [role="dialog"], [aria-modal="true"], [id*="modal"], [id*="overlay"], [class*="modal"], [class*="overlay"]')) return;
      if (el.getAttribute("data-ps-diag-attached") === "1") {
        placedBesideLkpd++;
        return;
      }
      var txt = (el.textContent || "").trim();
      var idAttr = (el.id || "").toLowerCase();
      var clsAttr = (typeof el.className === "string" ? el.className : "").toLowerCase();
      var isLkpdBtn =
        /\blkpd\b/i.test(txt) ||
        idAttr.indexOf("lkpd") !== -1 ||
        clsAttr.indexOf("lkpd") !== -1;

      if (!isLkpdBtn) return;

      el.setAttribute("data-ps-diag-attached", "1");
      placedBesideLkpd++;

      var modTitle = detectCardModuleTitle(el);
      var isInsideCard = Boolean(modTitle && el.closest(".card, .sim-card, .modul-card, .module-card, article"));

      var diagBtn = document.createElement("button");
      diagBtn.type = "button";
      diagBtn.className = isInsideCard ? "ps-diag-card-btn" : "ps-diag-trigger-btn";
      diagBtn.setAttribute("data-ps-diag-btn", "1");
      diagBtn.title = "Diagnostik Miskonsepsi Cepat (Two-Tier 02:30)";
      diagBtn.innerHTML = isInsideCard ? "🔍Tes Diagnostik" : "🔍Tes Diagnostik";

      diagBtn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        openModal(modTitle || "");
      });

      if (el.parentNode) {
        el.parentNode.insertBefore(diagBtn, el.nextSibling);
      }
    });

    // Tampilkan tombol floating cadangan jika belum ada satu pun tombol terpasang di samping LKPD
    var floatingBtn = document.getElementById("ps-diag-floating-btn");
    if (placedBesideLkpd === 0) {
      if (!floatingBtn) {
        floatingBtn = document.createElement("button");
        floatingBtn.id = "ps-diag-floating-btn";
        floatingBtn.type = "button";
        floatingBtn.className = "ps-diag-floating-btn";
        floatingBtn.innerHTML = "Cek Diagnostik (Two-Tier)";
        floatingBtn.addEventListener("click", function () {
          openModal("");
        });
        document.body.appendChild(floatingBtn);
      }
    } else if (floatingBtn) {
      floatingBtn.remove();
    }
  }

  function init() {
    mountButtonsBesideLkpd();
    var observer = new MutationObserver(function () {
      mountButtonsBesideLkpd();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // Ekspos API global untuk integrasi fleksibel di PortaSimuSa
  window.PortaSimuSaDiagnostik = {
    open: openModal,
    close: closeModal,
    getModules: function () {
      return BANK_SOAL;
    },
    getHistory: getHistory
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
