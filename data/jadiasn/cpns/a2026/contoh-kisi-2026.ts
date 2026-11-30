import type { Kelompok } from '@/lib/skema';

/**
 * Contoh soal SKD CPNS 2026 per materi kisi-kisi: 40 butir dari presentasi internal
 * "Product Knowledge Kisi-Kisi SKD 2026" (TWK 10, TIU 24, TKP 6), dipasang SETELAH paket
 * 110 soal SKD Generator (contoh-paket.ts) di subtes masing-masing. Nomor melanjutkan
 * paket: TWK 31 sampai 40, TIU 36 sampai 59, TKP 46 sampai 51.
 *
 * Dari 44 butir presentasi, 4 butir berlabel "Format lama" tidak dipasang karena tipenya
 * tidak ada di kisi-kisi 2026: verbal-analogi (Analogi 2 Kata), kuantitatif-lama dan
 * kuantitatif-lama-cerita (Hubungan 2 Variabel), figural-beda (Figural Ketidaksamaan).
 *
 * Konversi: pembahasan = baris "explain" presentasi digabung per baris (format Konsep, Kata
 * Kunci, dan Alasan opsi salah dipertahankan); tabel soal ditulis sebagai rumus array LaTeX
 * seperti di paket; soal figural memakai satu gambar yang memuat soal dan pilihan A sampai E
 * (opsi di data hanya penanda), disalin dari assets/soal ke public/gambar/jadiasn/skd2026-*;
 * diagram pembahasan deret 1 towew dan figural analogi dipotong dari assets/pembahasan.
 * TKP bertipe 'skala': kunci adalah opsi berskor 5, skor semua opsi ada di pembahasan.
 * Label lesson memakai nama 2026 yang sama dengan materi di t2-skd.ts.
 *
 * Kunci analitis-jadwal (Jadwal) dipilih A (Selasa) karena pembahasan membuktikan A; tabel
 * riset menulis C (dicatat di pembahasannya).
 *
 * Status 'draft': belum ditelaah tim akademik.
 */

/** 10 soal TWK (nomor 31 sampai 40). */
export const contohKisi2026Twk: Kelompok[] = [
  {
    stimulus: { judul: `Kisi-kisi 2026: Nasionalisme` },
    soal: [
      // skd_2026 · nasionalisme · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 31,
        lesson: 'Nasionalisme',
        tipe: 'pg',
        pertanyaan: `Tiga kabupaten hendak membuka pasar bersama bagi produsen pangan olahan. Ambang mutu, prosedur audit, dan masa berlaku hasil uji sudah sama, tetapi setiap kabupaten meminta pengujian ulang untuk produk dari luar daerah. Sistem bersama dapat memeriksa identitas produk dan keaslian dokumen. Kesepakatan harus mencakup seluruh produsen yang hasil ujinya masih berlaku.
Kebijakan yang paling tepat untuk membuka pasar bersama dengan tetap menjaga pengawasan mutu adalah ...`,
        opsi: [
          { label: 'A', teks: `Menerima hasil uji dari kabupaten asal sebagai syarat pendaftaran, lalu memakai uji setempat untuk persetujuan penjualan.` },
          { label: 'B', teks: `Mengakui hasil uji yang masih berlaku setelah memeriksa identitas produk dan keaslian dokumen pada sistem bersama.` },
          { label: 'C', teks: `Mengakui hasil uji yang masih berlaku berdasarkan daftar produsen terdaftar, lalu memeriksa kesesuaian dokumen pada audit berkala.` },
          { label: 'D', teks: `Mengakui hasil uji antarkabupaten untuk produk dengan volume penjualan tinggi, lalu menyubsidi uji ulang bagi produsen lainnya.` },
          { label: 'E', teks: `Menggunakan sistem bersama untuk memeriksa hasil uji, lalu memberikan prioritas pemeriksaan ulang kepada produsen dari luar daerah.` },
        ],
        kunci: 'B',
        pembahasan: `Konsep: Integrasi pasar antardaerah melalui pengakuan hasil uji dengan standar yang setara.
Kata Kunci: Standar setara, verifikasi hasil uji.
Opsi B paling tepat. Ketiga kabupaten memakai standar dan masa berlaku yang sama. Hasil uji dari daerah asal dapat digunakan di kabupaten tujuan setelah dipastikan masih berlaku, autentik, dan cocok dengan produk yang akan dijual. Pengakuan dengan pemeriksaan tersebut menghilangkan uji berulang untuk seluruh produsen yang memenuhi syarat sambil mempertahankan pengawasan mutu.
Alasan opsi salah:
Opsi A: Hasil uji asal membantu pendaftaran, tetapi persetujuan penjualan tetap bergantung pada uji ulang.
Opsi C: Audit berkala memudahkan pengawasan, tetapi kecocokan dokumen dengan produk baru diperiksa setelah hasil uji diakui.
Opsi D: Pengakuan mengurangi hambatan bagi produk berpenjualan tinggi, tetapi syarat kesepakatan berlaku untuk semua produsen dengan hasil uji yang sah.
Opsi E: Verifikasi dan prioritas mempercepat proses, tetapi keputusan penjualan tetap mensyaratkan uji ulang.
Cara cepat: Tentukan hambatan yang berlaku saat produk memasuki daerah lain. Periksa apakah pilihan menghilangkan hambatan itu sambil menjaga standar mutu.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Integritas` },
    soal: [
      // skd_2026 · integritas · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 32,
        lesson: 'Integritas',
        tipe: 'pg',
        pertanyaan: `Anda menyusun laporan tahunan layanan. Indikator publik mengukur permohonan yang selesai tepat waktu dibandingkan dengan seluruh permohonan. Kepala tim juga meminta ukuran baru yang memakai hanya permohonan yang sudah selesai sebagai penyebut. Laporan harus menunjukkan tren indikator publik selama dua tahun dan menyediakan angka ukuran baru bagi evaluasi internal. Data kedua tahun tersedia.
Tindakan yang paling mencerminkan integritas pelaporan adalah ...`,
        opsi: [
          { label: 'A', teks: `Menghitung tren dua tahun dengan ukuran baru, lalu menampilkan angka indikator publik tahun ini di lampiran.` },
          { label: 'B', teks: `Menyajikan indikator publik tahun ini dan angka ukuran baru tahun lalu, lalu menjelaskan perubahan penyebut pada catatan tabel.` },
          { label: 'C', teks: `Membandingkan indikator publik dengan penyebut yang sama selama dua tahun, lalu menyajikan ukuran baru pada bagian evaluasi internal.` },
          { label: 'D', teks: `Mempertahankan tren indikator publik selama dua tahun, lalu memasukkan ukuran baru sebagai catatan metode di bawah grafik utama.` },
          { label: 'E', teks: `Menampilkan kedua ukuran untuk tahun berjalan pada panel terpisah, lalu menjelaskan perbedaan penyebut yang dipakai pada setiap panel.` },
        ],
        kunci: 'C',
        pembahasan: `Konsep: Integritas pelaporan melalui dasar pengukuran yang konsisten dan penyajian indikator secara transparan.
Kata Kunci: Tren dua tahun, penyebut konsisten.
Opsi C paling tepat. Tren publik perlu dibangun dari dua angka dengan penyebut yang sama agar perubahan kinerja dapat dibaca secara sah. Ukuran baru tetap berguna bagi kepala tim karena menjawab pertanyaan lain, yaitu ketepatan waktu di antara permohonan yang sudah selesai. Menyajikannya di bagian evaluasi internal memenuhi kedua tujuan dan mencegah pembaca menafsirkan dua ukuran berbeda sebagai satu tren.
Alasan opsi salah:
Opsi A: Tren ukuran baru konsisten, tetapi satu angka indikator publik belum menunjukkan perubahan indikator publik selama dua tahun.
Opsi B: Catatan memberi transparansi, tetapi dua angka memakai penyebut berbeda sehingga tidak menunjukkan tren indikator yang sama.
Opsi D: Tren publik tetap dapat dibaca, tetapi catatan metode belum menyediakan angka evaluasi internal yang diminta.
Opsi E: Pemisahan panel memperjelas definisi. Data tahun lalu untuk indikator publik tetap diperlukan agar perubahan dapat dibaca.
Cara cepat: Periksa apakah perubahan terjadi pada kinerja, dasar hitung, atau keduanya. Sajikan tren dengan dasar hitung yang sama.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Bela Negara` },
    soal: [
      // skd_2026 · bela · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 33,
        lesson: 'Bela Negara',
        tipe: 'pg',
        pertanyaan: `Gelombang tinggi menghentikan kapal utama pemasok obat ke sebuah pulau selama lima hari. Pada akhir hari ketiga, stok insulin habis. Stok obat rutin lain cukup hingga hari kesepuluh. Kapal kecil dapat tiba besok dengan kotak pendingin teruji yang cukup untuk membawa kebutuhan insulin sampai hari kelima. Ruang keringnya dapat membawa sebagian obat rutin.
Langkah yang paling tepat untuk menjaga keberlangsungan layanan kesehatan pulau adalah ...`,
        opsi: [
          { label: 'A', teks: `Membawa insulin untuk menutup kekurangan sampai hari kelima, lalu mengisi ruang kering dengan obat rutin prioritas.` },
          { label: 'B', teks: `Membawa insulin sampai hari keempat dan obat rutin prioritas, lalu menjadwalkan tambahan insulin bersama kapal utama.` },
          { label: 'C', teks: `Membawa insulin untuk pasien rujukan sampai hari kelima dan memakai ruang kering untuk kebutuhan rutin terbanyak.` },
          { label: 'D', teks: `Membawa persediaan insulin cadangan untuk kedatangan pasien baru dan mengirim obat rutin bagi seluruh pasien terdaftar.` },
          { label: 'E', teks: `Membawa kebutuhan obat rutin untuk menjaga cadangan dan mengirim insulin segera setelah kapal utama kembali beroperasi.` },
        ],
        kunci: 'A',
        pembahasan: `Konsep: Kesiapsiagaan menjaga keberlangsungan layanan kesehatan saat pasokan terganggu.
Kata Kunci: Insulin habis hari ketiga, rantai dingin.
Opsi A paling tepat. Insulin memiliki waktu penyangga paling pendek dan membutuhkan rantai dingin. Kapal kecil dapat memenuhi kedua kebutuhan itu karena rutenya masih dapat dilalui dan kotak pendinginnya sudah teruji. Sisa kapasitas dapat dipakai untuk obat rutin prioritas, sementara stok obat rutin yang tersedia masih memberi waktu untuk pengiriman berikutnya.
Alasan opsi salah:
Opsi B: Pengiriman awal mengurangi kekurangan, tetapi jumlah yang dibawa hanya mencukupi sampai hari keempat. Hari kelima masih belum terlindungi.
Opsi C: Cadangan untuk rujukan terjaga, tetapi pasien insulin rutin juga memerlukan pasokan sebelum kapal utama kembali.
Opsi D: Cadangan memberi ruang menghadapi pasien baru, tetapi kebutuhan insulin pasien yang sudah terdaftar tetap belum tertutup hingga hari kelima.
Opsi E: Cadangan rutin meningkat, tetapi insulin akan habis dua hari sebelum jalur utama pulih.
Cara cepat: Bandingkan waktu hingga masing-masing stok habis, lalu cocokkan kebutuhan paling mendesak dengan kapasitas dan syarat angkut.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Empat Konsensus Kebangsaan` },
    soal: [
      // skd_2026 · konsensus · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 34,
        lesson: 'Empat Konsensus Kebangsaan',
        tipe: 'pg',
        pertanyaan: `Tim kesehatan melayani warga dua pulau dari pelabuhan transit. Kapal pulau pertama tiba pukul 08.00 dan kapal pulau kedua tiba pukul 09.15, sedangkan jadwal tim berakhir pukul 09.00. Tim bisa memperpanjang layanan sampai pukul 10.00. Operator dapat memajukan kapal pulau kedua paling banyak 10 menit. Pemeriksaan warga pulau kedua memerlukan 30 menit.
Penyesuaian jadwal yang paling tepat agar warga dari kedua pulau dapat diperiksa pada hari yang sama adalah ...`,
        opsi: [
          { label: 'A', teks: `Memajukan keberangkatan kapal pulau kedua sepuluh menit dan mempertahankan pelayanan tim kesehatan sampai pukul 09.00.` },
          { label: 'B', teks: `Memperpanjang layanan tim sampai pukul 09.30 dan memberi giliran awal kepada warga pulau kedua saat mereka tiba.` },
          { label: 'C', teks: `Memulai layanan tim lebih awal dan menyelesaikan pemeriksaan warga pulau pertama sebelum jadwal berakhir pukul 09.00.` },
          { label: 'D', teks: `Memperpanjang layanan tim sampai pukul 10.00 dan menjadwalkan pemeriksaan pulau kedua setelah kapal mereka tiba.` },
          { label: 'E', teks: `Mempercepat pendaftaran warga pulau kedua melalui operator kapal dan mempertahankan pelayanan tim kesehatan sampai pukul 09.00.` },
        ],
        kunci: 'D',
        pembahasan: `Konsep: Kesatuan wilayah NKRI melalui keterhubungan antarpulau dan pemerataan akses layanan.
Kata Kunci: Tiba 09.15, pemeriksaan 30 menit.
Opsi D paling tepat. Warga pulau kedua tiba pukul 09.15 dan memerlukan 30 menit pemeriksaan. Layanan harus tersedia hingga setidaknya pukul 09.45. Jadwal sampai pukul 10.00 menyediakan waktu yang cukup sesudah kapal tiba dan tetap mencakup warga pulau pertama. Penyesuaian ini menghubungkan jadwal layanan dengan perjalanan warga dari kedua pulau.
Alasan opsi salah:
Opsi A: Memajukan kapal mengurangi selisih jadwal. Warga tiba paling cepat pukul 09.05, setelah layanan berakhir.
Opsi B: Tim masih tersedia ketika kapal tiba, tetapi tersisa 15 menit dari 30 menit yang diperlukan.
Opsi C: Pulau pertama mendapat waktu lebih leluasa. Warga pulau kedua tetap tiba setelah layanan berakhir.
Opsi E: Pendaftaran awal mempercepat administrasi. Warga tetap akan tiba setelah tim selesai melayani.
Cara cepat: Telusuri rute warga hingga saat mereka bisa diperiksa. Perbaiki titik sambungan yang membuat satu kelompok kehilangan akses.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Bahasa Indonesia > Ide pokok atau gagasan utama` },
    soal: [
      // skd_2026 · bahasa · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 35,
        lesson: 'Bahasa Indonesia > Ide pokok atau gagasan utama',
        tipe: 'pg',
        pertanyaan: `Dalam katalog museum, satu benda dapat dicari melalui bahan, wilayah asal, atau kegunaannya. Nama lokal tetap dicatat bersama istilah umum agar pengguna dapat memilih jalur pencarian yang dikenalnya. Foto membantu membedakan benda yang memiliki nama serupa. Ketiga jenis informasi itu dipakai bersama untuk memudahkan identifikasi koleksi. Gagasan utama paragraf tersebut adalah ...`,
        opsi: [
          { label: 'A', teks: `Nama lokal dicatat bersama istilah umum dalam katalog` },
          { label: 'B', teks: `Foto membantu membedakan benda yang namanya serupa` },
          { label: 'C', teks: `Pengguna dapat mencari koleksi melalui wilayah asalnya` },
          { label: 'D', teks: `Katalog memakai foto sebagai satu-satunya alat identifikasi` },
          { label: 'E', teks: `Katalog memadukan beberapa jenis informasi untuk memudahkan identifikasi koleksi` },
        ],
        kunci: 'E',
        pembahasan: `Konsep: Gagasan utama sebagai fokus yang merangkum rincian pendukung paragraf.
Kata Kunci: Katalog, identifikasi koleksi.
Opsi E paling tepat karena bahan, asal, kegunaan, nama, dan foto merupakan sarana untuk mengenali benda.
Alasan opsi salah:
Opsi A: “Nama lokal dicatat bersama istilah umum dalam katalog” adalah rincian pendukung. Cakupannya lebih sempit daripada fokus paragraf.
Opsi B: “Foto membantu membedakan benda yang namanya serupa” adalah rincian pendukung. Cakupannya lebih sempit daripada fokus paragraf.
Opsi C: “Pengguna dapat mencari koleksi melalui wilayah asalnya” adalah rincian pendukung. Cakupannya lebih sempit daripada fokus paragraf.
Opsi D: Klaim “Katalog memakai foto sebagai satu-satunya alat identifikasi” tidak didukung oleh uraian tentang hubungan antarrincian dalam paragraf.
Cara cepat: Periksa hubungan semua kalimat penjelas, lalu pilih rumusan yang mencakup fokusnya.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Bahasa Indonesia > Simpulan paragraf` },
    soal: [
      // skd_2026 · bahasa-simpulan · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 36,
        lesson: 'Bahasa Indonesia > Simpulan paragraf',
        tipe: 'pg',
        pertanyaan: `Kelas mengganti ujian akhir dengan portofolio pada satu angkatan. Nilai tugas meningkat, tetapi rubrik dan jumlah kesempatan memperbaiki tugas juga berubah. Tidak ada angkatan pembanding yang menggunakan rubrik baru dengan ujian akhir. Simpulan yang dapat diambil adalah ...`,
        opsi: [
          { label: 'A', teks: `Portofolio sendiri terbukti meningkatkan nilai tugas` },
          { label: 'B', teks: `Rubrik baru tidak memberi pengaruh terhadap hasil tugas` },
          { label: 'C', teks: `Kesempatan revisi membuat semua peserta mencapai nilai yang sama` },
          { label: 'D', teks: `Nilai tugas meningkat, tetapi data belum menetapkan perubahan bentuk penilaian sebagai penyebab tunggal` },
          { label: 'E', teks: `Kenaikan akan terjadi pula jika bentuk ujian lama dipertahankan` },
        ],
        kunci: 'D',
        pembahasan: `Konsep: Penarikan simpulan berdasarkan bukti dan batas klaim sebab-akibat.
Kata Kunci: Rubrik ikut berubah, tanpa pembanding.
Opsi D paling tepat karena rubrik dan kesempatan revisi berubah bersamaan dengan jenis penilaian, tanpa pembanding untuk memisahkan pengaruhnya.
Alasan opsi salah:
Opsi A: Perubahan bentuk penilaian tidak diuji terpisah dari rubrik dan kesempatan revisi.
Opsi B: Pengaruh rubrik belum dipisahkan, sehingga tidak bisa dinyatakan nihil.
Opsi C: Kenaikan nilai tidak berarti nilai seluruh peserta sama.
Opsi E: Tidak ada kelompok pembanding dengan rubrik baru dan ujian lama.
Cara cepat: Satukan hasil yang dinyatakan dan periksa batas klaim sebelum menarik simpulan.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Bahasa Indonesia > Kalimat efektif dan tidak efektif` },
    soal: [
      // skd_2026 · bahasa-kalimat-efektif · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 37,
        lesson: 'Bahasa Indonesia > Kalimat efektif dan tidak efektif',
        tipe: 'pg',
        pertanyaan: `Pilih perbaikan kalimat “Pengurus bertujuan menambah koleksi, pengaturan jadwal, dan memperbaiki ruang baca” yang mempertahankan ketiga tujuan.`,
        opsi: [
          { label: 'A', teks: `Pengurus bertujuan menambah koleksi, mengatur jadwal, dan memperbaiki ruang baca.` },
          { label: 'B', teks: `Pengurus bertujuan penambahan koleksi, mengatur jadwal, dan perbaikan ruang baca.` },
          { label: 'C', teks: `Pengurus menambah koleksi agar jadwal dan ruang baca membaik.` },
          { label: 'D', teks: `Pengurus bertujuan menambah koleksi, jadwal diatur, dan memperbaiki ruang baca.` },
          { label: 'E', teks: `Pengurus bertujuan menambah koleksi dan jadwal untuk perbaikan ruang baca.` },
        ],
        kunci: 'A',
        pembahasan: `Konsep: Keefektifan kalimat melalui kesejajaran bentuk verba dalam perincian.
Kata Kunci: Verba sejajar, tiga tujuan.
Opsi A paling tepat. Ketiga tujuan ditulis sebagai verba sejajar sehingga masing-masing tetap menyatakan tindakan pengurus.
Alasan opsi salah:
Opsi B: Bentuk nominal dan verbal masih bercampur.
Opsi C: Tiga tujuan berubah menjadi satu tindakan dan akibat.
Opsi D: Unsur kedua berupa klausa pasif yang tidak sejajar.
Opsi E: Penambahan jadwal berbeda makna dengan pengaturannya.
Cara cepat: Tandai pelaku, tindakan, dan makna yang harus dipertahankan sebelum menyunting.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Bahasa Indonesia > Kata baku dan tidak baku` },
    soal: [
      // skd_2026 · bahasa-kata-baku · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 38,
        lesson: 'Bahasa Indonesia > Kata baku dan tidak baku',
        tipe: 'pg',
        pertanyaan: `Urutan kata baku untuk melengkapi “Petugas memeriksa ___ sebelum menyerahkan ___ pembayaran” adalah ...`,
        opsi: [
          { label: 'A', teks: `ijin, kuitansi` },
          { label: 'B', teks: `izin, kwitansi` },
          { label: 'C', teks: `ijin, kwitansi` },
          { label: 'D', teks: `izin, kwitansie` },
          { label: 'E', teks: `izin, kuitansi` },
        ],
        kunci: 'E',
        pembahasan: `Konsep: Pemilihan bentuk baku sesuai makna kata dalam konteks dokumen.
Kata Kunci: Izin, kuitansi.
Opsi E paling tepat karena memakai izin dan kuitansi sebagai bentuk baku yang sesuai dengan fungsi kedua dokumen. Izin dan kuitansi adalah bentuk yang diperlukan untuk menyebut dokumen persetujuan dan bukti pembayaran.
Alasan opsi salah:
Opsi A: Ijin perlu ditulis izin.
Opsi B: Kwitansi perlu ditulis kuitansi.
Opsi C: Kedua kata belum memakai bentuk baku.
Opsi D: Kwitansie tidak memakai bentuk baku kuitansi.
Cara cepat: Periksa tiap bentuk dalam konteks dan jangan berhenti setelah menemukan satu kata baku.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Bahasa Indonesia > Penulisan tanda baca` },
    soal: [
      // skd_2026 · bahasa-tanda-baca · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 39,
        lesson: 'Bahasa Indonesia > Penulisan tanda baca',
        tipe: 'pg',
        pertanyaan: `Keterangan “yang baru tiba dari gudang” dimaksudkan sebagai sisipan tentang seluruh paket. Kalimat yang tepat adalah ...`,
        opsi: [
          { label: 'A', teks: `Paket-paket itu yang baru tiba dari gudang, diperiksa petugas.` },
          { label: 'B', teks: `Paket-paket itu, yang baru tiba dari gudang diperiksa petugas.` },
          { label: 'C', teks: `Paket-paket itu yang baru tiba, dari gudang diperiksa petugas.` },
          { label: 'D', teks: `Paket-paket itu, yang baru tiba dari gudang, diperiksa petugas.` },
          { label: 'E', teks: `Paket-paket itu yang baru tiba dari gudang diperiksa, petugas.` },
        ],
        kunci: 'D',
        pembahasan: `Konsep: Penggunaan sepasang tanda koma untuk mengapit keterangan tambahan.
Kata Kunci: Sisipan, dua koma.
Opsi D paling tepat karena mengapit seluruh keterangan sisipan dengan koma sehingga kalimat inti tetap utuh. Kedua koma mengapit keterangan tambahan dan kalimat inti tetap dapat dibaca sebagai paket-paket itu diperiksa petugas.
Alasan opsi salah:
Opsi A: Koma pembuka sisipan hilang.
Opsi B: Koma penutup sisipan hilang.
Opsi C: Koma memutus isi sisipan.
Opsi E: Koma memisahkan predikat dari pelaku dalam kalimat pasif.
Cara cepat: Tentukan fungsi dan batas unsur sebelum memilih letak tanda baca.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Bahasa Indonesia > Penulisan Ejaan Bahasa Indonesia yang Disempurnakan (EYD)` },
    soal: [
      // skd_2026 · bahasa-eyd · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 40,
        lesson: 'Bahasa Indonesia > Penulisan Ejaan Bahasa Indonesia yang Disempurnakan (EYD)',
        tipe: 'pg',
        pertanyaan: `Kalimat yang tepat menggunakan kapital pada nama lembaga dan sebutan umumnya adalah ...`,
        opsi: [
          { label: 'A', teks: `Peneliti itu bekerja di Badan Riset dan Inovasi Nasional, sebuah lembaga pemerintah.` },
          { label: 'B', teks: `Peneliti itu bekerja di badan Riset dan Inovasi Nasional, sebuah lembaga pemerintah.` },
          { label: 'C', teks: `Peneliti itu bekerja di Badan Riset Dan Inovasi Nasional, sebuah lembaga pemerintah.` },
          { label: 'D', teks: `Peneliti itu bekerja di Badan Riset dan Inovasi Nasional, sebuah Lembaga Pemerintah.` },
          { label: 'E', teks: `Peneliti itu bekerja di Badan riset dan inovasi nasional, sebuah lembaga pemerintah.` },
        ],
        kunci: 'A',
        pembahasan: `Konsep: Kapitalisasi unsur nama resmi lembaga serta penggunaan huruf kecil pada kata tugas dan sebutan umum.
Kata Kunci: Nama resmi, sebutan umum.
Opsi A paling tepat. Nama resmi memakai kapital pada unsur namanya, dengan dan sebagai kata tugas. Sebutan umum lembaga pemerintah tetap huruf kecil.
Alasan opsi salah:
Opsi B: Awal nama resmi belum dikapitalkan.
Opsi C: Kata tugas dan tidak perlu diawali kapital di tengah nama.
Opsi D: Sebutan umum keliru dikapitalkan.
Opsi E: Unsur utama nama resmi belum dikapitalkan.
Cara cepat: Kenali fungsi unsur yang diuji, lalu periksa spasi, kapital, atau tanda hubungnya.`,
        status: 'draft',
      },
    ],
  },
];

/** 24 soal TIU (nomor 36 sampai 59). */
export const contohKisi2026Tiu: Kelompok[] = [
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Silogisme > 3 Premis` },
    soal: [
      // skd_2026 · silo3 · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 36,
        lesson: 'Verbal > Silogisme > 3 Premis',
        tipe: 'pg',
        pertanyaan: `Lampu lalu lintas berwarna merah membuat kendaraan harus berhenti. Di saat kendaraan harus berhenti maka pejalan kaki boleh melintas. Saat ini lampu lalu lintas berwarna merah.
Kesimpulan yang tepat adalah …`,
        opsi: [
          { label: 'A', teks: `Pejalan kaki sedang menunggu` },
          { label: 'B', teks: `Kendaraan melaju kencang` },
          { label: 'C', teks: `Pejalan kaki boleh melintas` },
          { label: 'D', teks: `Kendaraan tidak berhenti` },
          { label: 'E', teks: `Lampu lalu lintas akan segera hijau` },
        ],
        kunci: 'C',
        pembahasan: `Gabungkan lampu merah → kendaraan berhenti dan kendaraan berhenti → pejalan kaki boleh melintas. Karena lampu sedang merah, pejalan kaki boleh melintas.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Silogisme > 2 Premis - Narasi` },
    soal: [
      // skd_2026 · silo2n · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 37,
        lesson: 'Verbal > Silogisme > 2 Premis - Narasi',
        tipe: 'pg',
        pertanyaan: `Catatan pengambilan perlengkapan menunjukkan pesanan milik Rendra tercantum dalam daftar siap diserahkan pada layanan pengambilan perlengkapan yang sedang ditinjau. Pesanan perlengkapan milik Rendra dengan pembayaran terverifikasi oleh bagian layanan tercakup dalam daftar pesanan siap diserahkan pada pengambilan perlengkapan yang sedang dibahas.
Apa yang dapat disimpulkan mengenai kebenaran pernyataan bahwa pembayaran pesanan perlengkapan milik Rendra terverifikasi oleh bagian layanan?`,
        opsi: [
          { label: 'A', teks: `Pesanan Rendra siap diserahkan dan pembayarannya terverifikasi oleh bagian layanan.` },
          { label: 'B', teks: `Tidak dapat disimpulkan.` },
          { label: 'C', teks: `Pembayaran pesanan perlengkapan milik Rendra telah terverifikasi oleh bagian layanan.` },
          { label: 'D', teks: `Pembayaran pesanan perlengkapan milik Rendra tidak terverifikasi oleh bagian layanan.` },
          { label: 'E', teks: `Pesanan Rendra tercantum dalam daftar siap diserahkan dan pembayarannya tidak terverifikasi.` },
        ],
        kunci: 'B',
        pembahasan: `Pembayaran terverifikasi menjamin pesanan masuk daftar siap diserahkan. Rendra ada di daftar, tetapi keberadaan dalam daftar tidak cukup untuk menyimpulkan status pembayarannya.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Silogisme > 3 Premis - Narasi` },
    soal: [
      // skd_2026 · silo3n · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 38,
        lesson: 'Verbal > Silogisme > 3 Premis - Narasi',
        tipe: 'pg',
        pertanyaan: `Berkas usulan program P18 yang diterima dalam penelaahan administrasi berada dalam cakupan daftar penelaahan isi untuk usulan program pada periode pengajuan yang dibahas. Menurut ketentuan penelaahan usulan nomor agenda penelaahan melekat pada berkas usulan program P18 yang tercantum dalam daftar penelaahan isi pada periode pengajuan tersebut. Berkas usulan program P18 bernomor agenda penelaahan merupakan bagian dari arsip penelaahan program untuk periode pengajuan yang menjadi pokok pembahasan dalam pengelolaan berkas tersebut.
Hubungan yang pasti mengikuti ketentuan tersebut adalah ….`,
        opsi: [
          { label: 'A', teks: `Berkas P18 yang diterima dalam penelaahan administrasi tercakup dalam arsip penelaahan program pada periode yang dibahas.` },
          { label: 'B', teks: `Berkas P18 bernomor agenda penelaahan termasuk berkas yang diterima dalam penelaahan administrasi pada periode yang dibahas.` },
          { label: 'C', teks: `Berkas P18 dalam arsip penelaahan program termasuk berkas yang diterima dalam penelaahan administrasi pada periode yang dibahas.` },
          { label: 'D', teks: `Berkas P18 yang diterima dalam penelaahan administrasi berada di luar arsip penelaahan program pada periode yang dibahas.` },
          { label: 'E', teks: `Berkas P18 yang tidak diterima dalam penelaahan administrasi berada di luar arsip penelaahan program pada periode yang dibahas.` },
        ],
        kunci: 'A',
        pembahasan: `Rantai premisnya adalah lolos penelaahan administrasi → masuk daftar penelaahan isi → mendapat nomor agenda → masuk arsip penelaahan program.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Penalaran Induktif > Memperkuat/Memperlemah Argumen` },
    soal: [
      // skd_2026 · induktif · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 39,
        lesson: 'Verbal > Penalaran Induktif > Memperkuat/Memperlemah Argumen',
        tipe: 'pg',
        pertanyaan: `Penggunaan transportasi umum dapat mengurangi kemacetan karena mampu mengangkut banyak orang dalam satu kendaraan. Oleh karena itu, semakin banyak masyarakat beralih ke transportasi umum, semakin berkurang kemacetan di kota.
Manakah pernyataan berikut yang MEMPERLEMAH pernyataan di atas?`,
        opsi: [
          { label: 'A', teks: `Transportasi umum memiliki kapasitas penumpang yang lebih besar daripada kendaraan pribadi.` },
          { label: 'B', teks: `Banyak transportasi umum memiliki jadwal keberangkatan yang tidak menentu sehingga masyarakat tetap memilih kendaraan pribadi.` },
          { label: 'C', teks: `Sebagian besar masyarakat menggunakan transportasi umum untuk pergi bekerja.` },
          { label: 'D', teks: `Pemerintah terus menambah jumlah armada transportasi umum di perkotaan.` },
          { label: 'E', teks: `Penggunaan transportasi umum dapat mengurangi jumlah kendaraan pribadi di jalan.` },
        ],
        kunci: 'B',
        pembahasan: `Pilihan B memperlemah argumen karena menunjukkan adanya alasan masyarakat tetap menggunakan kendaraan pribadi, yaitu jadwal transportasi umum yang tidak menentu.
Jika masyarakat tetap menggunakan kendaraan pribadi, jumlah kendaraan di jalan tidak banyak berkurang. Akibatnya, anggapan bahwa semakin banyak penggunaan transportasi umum akan mengurangi kemacetan menjadi kurang kuat.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Analitis > Susunan & Posisi` },
    soal: [
      // skd_2026 · analitis · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 40,
        lesson: 'Verbal > Analitis > Susunan & Posisi',
        tipe: 'pg',
        pertanyaan: `Terdapat lima orang (A, B, C, D, dan E) berdiri berjejer dari kiri ke kanan. A tidak berada di posisi paling kiri maupun paling kanan. B berdiri di sebelah kiri C. D berdiri tepat di tengah. E tidak berdiri di samping C dan tidak berada di antara tiga posisi pertama.
Siapakah yang berdiri di posisi paling kanan?`,
        opsi: [
          { label: 'A', teks: `A` },
          { label: 'B', teks: `B` },
          { label: 'C', teks: `C` },
          { label: 'D', teks: `D` },
          { label: 'E', teks: `E` },
        ],
        kunci: 'E',
        pembahasan: `D berada di posisi ketiga. E hanya bisa di posisi 4 atau 5. Jika E di posisi 4, C tidak mungkin di posisi 5 karena berdampingan dengan E. Agar B di kiri C, B dan C harus mengisi posisi 1 dan 2. A akan terpaksa di posisi 5, padahal A tidak boleh di ujung. Jadi E di posisi 5.
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|c|c|c|c|} \\hline \\textbf{1} & \\textbf{2} & \\textbf{3} & \\textbf{4} & \\textbf{5} \\\\ \\hline \\text{B} & \\text{C} & \\text{D} & \\text{A} & \\text{E} \\\\ \\hline \\end{array}\\)`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Analitis > Urutan & Peringkat` },
    soal: [
      // skd_2026 · analitis-urutan · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 41,
        lesson: 'Verbal > Analitis > Urutan & Peringkat',
        tipe: 'pg',
        pertanyaan: `Sekolah Sukamaju mengadakan lomba lari yang diikuti enam siswa, yaitu Anisah, Bobi, Helmi, Intan, Jonathan, dan Yasmin. Yasmin berada di posisi ketiga. Helmi memasuki garis finis tepat sebelum Yasmin. Helmi lebih lambat daripada Bobi. Anisah lebih cepat daripada Intan tetapi lebih lambat daripada Yasmin. Jonathan berada di urutan terakhir.
Urutan pelari yang benar dari posisi pertama hingga terakhir adalah ...`,
        opsi: [
          { label: 'A', teks: `Bobi - Helmi - Yasmin - Jonathan - Anisah - Intan` },
          { label: 'B', teks: `Bobi - Helmi - Yasmin - Intan - Anisah - Jonathan` },
          { label: 'C', teks: `Bobi - Helmi - Yasmin - Anisah - Intan - Jonathan` },
          { label: 'D', teks: `Bobi - Anisah - Yasmin - Helmi - Intan - Jonathan` },
          { label: 'E', teks: `Bobi - Anisah - Intan - Yasmin - Helmi - Jonathan` },
        ],
        kunci: 'C',
        pembahasan: `Yasmin berada di posisi ketiga.
Helmi tepat sebelum Yasmin, sehingga Helmi berada di posisi kedua.
Helmi lebih lambat daripada Bobi, sehingga Bobi berada sebelum Helmi. Posisi yang tersedia sebelum Helmi adalah posisi pertama, maka Bobi berada di posisi pertama.
Anisah lebih cepat daripada Intan tetapi lebih lambat daripada Yasmin. Karena Yasmin berada di posisi ketiga, Anisah berada setelah Yasmin dan sebelum Intan.
Jonathan berada di urutan terakhir.
Urutan yang terbentuk adalah Bobi - Helmi - Yasmin - Anisah - Intan - Jonathan.
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|c|c|c|c|c|} \\hline \\textbf{1} & \\textbf{2} & \\textbf{3} & \\textbf{4} & \\textbf{5} & \\textbf{6} \\\\ \\hline \\text{Bobi} & \\text{Helmi} & \\text{Yasmin} & \\text{Anisah} & \\text{Intan} & \\text{Jonathan} \\\\ \\hline \\end{array}\\)`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Analitis > Jadwal` },
    soal: [
      // skd_2026 · analitis-jadwal · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 42,
        lesson: 'Verbal > Analitis > Jadwal',
        tipe: 'pg',
        pertanyaan: `Toko Berkah Bergizi adalah sebuah toko yang menjual beberapa kebutuhan pokok yaitu beras, gula, minyak goreng, daging ayam, telur, bawang dan garam. Toko tersebut bekerjasama dengan tujuh distributor yang disebut sebagai distributor A, B, C, D, E, F dan G. Diketahui bahwa setiap bahan pokok yang dikirim ke Toko Berkah Bergizi berasal dari distributor yang berbeda dan masing-masing dikirim sekali dalam seminggu di hari yang berbeda pula. Terdapat beberapa informasi sebagai berikut:
1. Beras dikirim dari distributor D pada hari Rabu.
2. Minyak goreng tidak dikirim dari distributor A ataupun C.
3. Bawang dikirim pada hari Jumat oleh distributor E.
4. Minyak goreng dikirim keesokan hari dari pengiriman daging ayam oleh distributor F pada hari Sabtu.
5. Garam dikirim pada hari Senin, tetapi tidak dikirim dari distributor C ataupun G.
6. Telur dikirim pada hari Kamis oleh distributor A.
Berdasarkan informasi tersebut, gula dikirim pada hari....`,
        opsi: [
          { label: 'A', teks: `Selasa` },
          { label: 'B', teks: `Rabu` },
          { label: 'C', teks: `Kamis` },
          { label: 'D', teks: `Sabtu` },
          { label: 'E', teks: `Minggu` },
        ],
        kunci: 'A',
        pembahasan: `Senin terisi garam, Rabu beras, Kamis telur, Jumat bawang, Sabtu daging ayam, dan Minggu minyak goreng. Selasa tersisa untuk gula.
Catatan: riset menulis kunci C, tetapi tabel dan kesimpulan pembahasannya menunjukkan hari Selasa, yaitu opsi A. Kunci di sini A.
\\(\\def\\arraystretch{1.4}\\begin{array}{|l|l|l|} \\hline \\textbf{Hari} & \\textbf{Bahan Pokok} & \\textbf{Distributor} \\\\ \\hline \\text{Senin} & \\text{Garam} & \\  \\\\ \\hline \\text{Selasa} & \\  & \\  \\\\ \\hline \\text{Rabu} & \\text{Beras} & \\text{D} \\\\ \\hline \\text{Kamis} & \\text{Telur} & \\text{A} \\\\ \\hline \\text{Jumat} & \\text{Bawang} & \\text{E} \\\\ \\hline \\text{Sabtu} & \\text{Daging Ayam} & \\text{F} \\\\ \\hline \\text{Minggu} & \\text{Minyak Goreng} & \\  \\\\ \\hline \\end{array}\\)`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Analitis > Logika Pernyataan` },
    soal: [
      // skd_2026 · analitis-logika · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 43,
        lesson: 'Verbal > Analitis > Logika Pernyataan',
        tipe: 'pg',
        pertanyaan: `Katia menyusun lima sepatu pada rak bertingkat lima. Lima sepatu tersebut adalah sepatu olahraga biru, sepatu olahraga merah, sepatu pantofel, sepatu gunung, dan sepatu berhak. Terdapat beberapa informasi sebagai berikut:
1. Sepatu olahraga biru tidak ditempatkan pada rak paling atas.
2. Sepatu berhak dan sepatu pantofel diposisikan berurutan pada rak.
3. Terdapat satu jenis sepatu yang memisahkan sepatu berhak dan sepatu olahraga merah.
Jika sepatu berhak ditempatkan pada rak urutan ketiga dari atas, manakah pernyataan di bawah ini yang PASTI benar?`,
        opsi: [
          { label: 'A', teks: `Sepatu pantofel tidak ditempatkan pada rak kelima dari atas.` },
          { label: 'B', teks: `Sepatu olahraga biru tidak ditempatkan pada rak keempat dari atas.` },
          { label: 'C', teks: `Sepatu pantofel ditempatkan pada rak paling atas.` },
          { label: 'D', teks: `Sepatu gunung ditempatkan pada paling bawah.` },
          { label: 'E', teks: `Sepatu olahraga merah ditempatkan pada rak kedua dari atas.` },
        ],
        kunci: 'A',
        pembahasan: `Sepatu berhak berada di rak ke-3.
Sepatu pantofel harus berurutan dengan sepatu berhak, sehingga sepatu pantofel hanya mungkin berada di rak ke-2 atau ke-4.
Dengan demikian, sepatu pantofel pasti tidak berada di rak ke-5.
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|l|} \\hline 1 & \\text{Sepatu olahraga merah (mungkin)} \\\\ \\hline 2 & \\text{Sepatu pantofel (mungkin)} \\\\ \\hline 3 & \\text{Sepatu berhak (pasti)} \\\\ \\hline 4 & \\text{Sepatu pantofel (mungkin)} \\\\ \\hline 5 & \\text{Sepatu olahraga merah (mungkin)} \\\\ \\hline \\end{array}\\)`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Analitis > Distribusi & Kategori` },
    soal: [
      // skd_2026 · analitis-distribusi · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 44,
        lesson: 'Verbal > Analitis > Distribusi & Kategori',
        tipe: 'pg',
        pertanyaan: `Sukma, Bayu, dan Alya bersekolah di SMA yang sama. Masing-masing dari mereka mengikuti dua jenis ekstrakurikuler di sekolahnya. Terdapat beberapa informasi sebagai berikut:
1. Hanya salah satu di antara mereka yang tidak mengikuti ekstrakurikuler basket.
2. Bayu adalah satu-satunya di antara mereka yang mengikuti ekstrakurikuler paduan suara.
3. Alya mengikuti ekstrakurikuler basket.
4. Sukma dan Bayu sama-sama mengikuti ekstrakurikuler teater.
Di antara mereka bertiga, siapakah yang mengikuti ekstrakurikuler fotografi?`,
        opsi: [
          { label: 'A', teks: `Hanya Alya` },
          { label: 'B', teks: `Hanya Bayu` },
          { label: 'C', teks: `Hanya Sukma` },
          { label: 'D', teks: `Sukma dan Bayu` },
          { label: 'E', teks: `Sukma dan Alya` },
        ],
        kunci: 'A',
        pembahasan: `Bayu mengikuti paduan suara dan teater. Karena setiap siswa mengikuti dua ekstrakurikuler, Bayu tidak mengikuti basket.
Hanya satu siswa yang tidak mengikuti basket. Karena Bayu tidak mengikuti basket, maka Sukma dan Alya mengikuti basket.
Sukma dan Bayu sama-sama mengikuti teater. Maka Sukma mengikuti basket dan teater.
Alya sudah diketahui mengikuti basket. Karena fotografi belum dimiliki oleh Sukma maupun Bayu, maka fotografi diikuti oleh Alya.
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|c|c|} \\hline \\textbf{Sukma} & \\textbf{Bayu} & \\textbf{Alya} \\\\ \\hline \\text{Basket} & \\text{Paduan Suara} & \\text{Basket} \\\\ \\hline \\text{Teater} & \\text{Teater} & \\text{Fotografi} \\\\ \\hline \\end{array}\\)`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Verbal > Analitis > Rute & Jalur` },
    soal: [
      // skd_2026 · analitis-rute · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 45,
        lesson: 'Verbal > Analitis > Rute & Jalur',
        tipe: 'pg',
        pertanyaan: `Risa pergi ke festival makanan. Di dekat pintu masuk, ia melihat gerai A. Dari gerai A dapat pergi ke gerai B dan C. Dari gerai B dapat pergi ke gerai D dan E. Gerai D dan gerai E saling terhubung. Dari gerai D dapat menuju gerai I. Dari gerai E dapat menuju gerai I dan H. Dari gerai C dapat menuju gerai G. Gerai G terhubung dengan gerai H. Dari gerai H dan I langsung terhubung dengan gerai J yang berada di dekat pintu keluar.
Berapa banyak rute yang dapat dilewati Risa dari pintu masuk hingga pintu keluar jika tidak diperbolehkan mengunjungi gerai sebelumnya?`,
        opsi: [
          { label: 'A', teks: `3 rute` },
          { label: 'B', teks: `4 rute` },
          { label: 'C', teks: `5 rute` },
          { label: 'D', teks: `6 rute` },
          { label: 'E', teks: `7 rute` },
        ],
        kunci: 'E',
        pembahasan: `Daftar rute yang mungkin adalah sebagai berikut:
1. A - B - D - I - J
2. A - B - D - E - I - J
3. A - B - D - E - H - J
4. A - B - E - I - J
5. A - B - E - H - J
6. A - B - E - D - I - J
7. A - C - G - H - J`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Berhitung > Operasi Hitung - Pecahan Sederhana` },
    soal: [
      // skd_2026 · pecahan · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 46,
        lesson: 'Numerik > Berhitung > Operasi Hitung - Pecahan Sederhana',
        tipe: 'pg',
        pertanyaan: `Berapakah hasil dari \\(\\frac{3}{5}\\) + \\(\\frac{1}{5}\\) − \\(\\frac{7}{10}\\)?`,
        opsi: [
          { label: 'A', teks: `0,1` },
          { label: 'B', teks: `0,3` },
          { label: 'C', teks: `0,55` },
          { label: 'D', teks: `0,7` },
          { label: 'E', teks: `1` },
        ],
        kunci: 'A',
        pembahasan: `Jumlahkan \\(\\frac{3}{5}\\) dan \\(\\frac{1}{5}\\) menjadi \\(\\frac{4}{5}\\), lalu samakan penyebut. Hasilnya \\(\\frac{8}{10}\\) − \\(\\frac{7}{10}\\) = \\(\\frac{1}{10}\\) = 0,1.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Berhitung > Perkalian Setara` },
    soal: [
      // skd_2026 · perkalian · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 47,
        lesson: 'Numerik > Berhitung > Perkalian Setara',
        tipe: 'pg',
        pertanyaan: `Sebuah percetakan sedang menentukan kombinasi jumlah paket dan banyaknya brosur dalam setiap paket. Kombinasi yang menghasilkan jumlah brosur keseluruhan yang sama adalah...`,
        opsi: [
          { label: 'A', teks: `18 × 800 sama dengan 24 × 650` },
          { label: 'B', teks: `20 × 720 sama dengan 30 × 500` },
          { label: 'C', teks: `24 × 750 sama dengan 30 × 600` },
          { label: 'D', teks: `32 × 450 sama dengan 36 × 420` },
          { label: 'E', teks: `40 × 360 sama dengan 45 × 300` },
        ],
        kunci: 'C',
        pembahasan: `Pada opsi C, kedua hasil sama. Setelah menghapus satu faktor 10 dari tiap sisi, diperoleh 24 × 75 = 30 × 60 = 1.800. Hasil sebelum disederhanakan adalah 18.000.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Berhitung > Pembagian Setara` },
    soal: [
      // skd_2026 · pembagian · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 48,
        lesson: 'Numerik > Berhitung > Pembagian Setara',
        tipe: 'pg',
        pertanyaan: `Sebuah gudang akan membagi sejumlah kotak makanan secara merata ke beberapa rak. Kombinasi yang menghasilkan jumlah kotak makanan pada setiap rak yang sama adalah...`,
        opsi: [
          { label: 'A', teks: `840 ÷ 20 sama dengan 960 ÷ 24` },
          { label: 'B', teks: `900 ÷ 25 sama dengan 1080 ÷ 27` },
          { label: 'C', teks: `1260 ÷ 30 sama dengan 1320 ÷ 33` },
          { label: 'D', teks: `1120 ÷ 28 sama dengan 1440 ÷ 36` },
          { label: 'E', teks: `1500 ÷ 50 sama dengan 1600 ÷ 40` },
        ],
        kunci: 'D',
        pembahasan: `Pada opsi D, 1.120 ÷ 28 = 40 dan 1.440 ÷ 36 = 40. Kesetaraan juga dapat diperiksa dengan perkalian silang.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Perbandingan Kuantitatif > Kecukupan Data - Aljabar` },
    soal: [
      // skd_2026 · kuantitatif-aljabar · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 49,
        lesson: 'Numerik > Perbandingan Kuantitatif > Kecukupan Data - Aljabar',
        tipe: 'pg',
        pertanyaan: `Diketahui dua bilangan positif A dan B. Tentukan apakah A lebih besar daripada B!
(1). A + B = 420
(2). A - B = 60`,
        opsi: [
          { label: 'A', teks: `Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi (2) saja tidak cukup.` },
          { label: 'B', teks: `Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi (1) saja tidak cukup.` },
          { label: 'C', teks: `KEDUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.` },
          { label: 'D', teks: `Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan (2) SAJA cukup` },
          { label: 'E', teks: `Pertanyaan (1) dan (2) TIDAK CUKUP untuk menjawab pertanyaan.` },
        ],
        kunci: 'B',
        pembahasan: `A + B = 420 dapat terjadi saat A lebih besar atau lebih kecil daripada B. Sebaliknya, A − B = 60 memastikan A lebih besar daripada B. Pernyataan (2) saja cukup.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Perbandingan Kuantitatif > Kecukupan Data - Bilangan` },
    soal: [
      // skd_2026 · kuantitatif-bilangan · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 50,
        lesson: 'Numerik > Perbandingan Kuantitatif > Kecukupan Data - Bilangan',
        tipe: 'pg',
        pertanyaan: `Diketahui n merupakan bilangan bulat positif. Apakah n merupakan bilangan prima?
(1) n merupakan bilangan ganjil yang lebih besar dari 2.
(2) n memiliki tepat dua faktor positif, yaitu 1 dan n.`,
        opsi: [
          { label: 'A', teks: `Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi (2) saja tidak cukup.` },
          { label: 'B', teks: `Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi (1) saja tidak cukup.` },
          { label: 'C', teks: `KEDUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.` },
          { label: 'D', teks: `Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan (2) SAJA cukup` },
          { label: 'E', teks: `Pertanyaan (1) dan (2) TIDAK CUKUP untuk menjawab pertanyaan.` },
        ],
        kunci: 'B',
        pembahasan: `Bilangan ganjil di atas 2 belum tentu prima, misalnya 9. Memiliki tepat dua faktor positif, 1 dan dirinya sendiri, adalah ciri bilangan prima. Pernyataan (2) saja cukup.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Deret Angka > Deret Angka - 1 Towew` },
    soal: [
      // skd_2026 · deret · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 51,
        lesson: 'Numerik > Deret Angka > Deret Angka - 1 Towew',
        tipe: 'pg',
        pertanyaan: `2, 4, 6, 8, 10, ...`,
        opsi: [
          { label: 'A', teks: `11` },
          { label: 'B', teks: `12` },
          { label: 'C', teks: `13` },
          { label: 'D', teks: `14` },
          { label: 'E', teks: `16` },
        ],
        kunci: 'B',
        pembahasan: `⟦gambar:gambar/jadiasn/skd2026-deret-1towew-pembahasan-1.png⟧
↑ ↑ ↑ artinya 1 towew
Pola yang terlihat:
⟦gambar:gambar/jadiasn/skd2026-deret-1towew-pembahasan-2.png⟧
Selisih antar suku selalu +2, sehingga suku berikutnya adalah 10 + 2 = 12.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Deret Angka > Matriks Deret` },
    soal: [
      // skd_2026 · matriks-deret · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 52,
        lesson: 'Numerik > Deret Angka > Matriks Deret',
        tipe: 'pg',
        pertanyaan: `Tentukan nilai x.
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|c|c|} \\hline 2 & -3 & 0 \\\\ \\hline 6 & 9 & 8 \\\\ \\hline 4 & 3 & \\text{x} \\\\ \\hline \\end{array}\\)`,
        opsi: [
          { label: 'A', teks: `−8` },
          { label: 'B', teks: `−4` },
          { label: 'C', teks: `0` },
          { label: 'D', teks: `4` },
          { label: 'E', teks: `6` },
        ],
        kunci: 'D',
        pembahasan: `Angka di baris bawah berada tepat di tengah angka dari dua baris di atasnya, pada kolom yang sama. Kolom pertama memberi (2 + 6) ÷ 2 = 4 dan kolom kedua memberi (−3 + 9) ÷ 2 = 3. Pada kolom ketiga, (0 + 8) ÷ 2 = 4.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Deret Angka > Pola Bilangan Tabel` },
    soal: [
      // skd_2026 · pola-tabel · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 53,
        lesson: 'Numerik > Deret Angka > Pola Bilangan Tabel',
        tipe: 'pg',
        pertanyaan: `Perhatikan tabel berikut!
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|c|} \\hline \\textbf{Urutan ke-} & \\textbf{Nilai} \\\\ \\hline 1 & 0 \\\\ \\hline 2 & 3 \\\\ \\hline 9 & 24 \\\\ \\hline 18 & \\text{?} \\\\ \\hline 25 & 72 \\\\ \\hline \\end{array}\\)
Jika perubahan nilai mengikuti pola yang sama, nilai pada urutan ke-18 adalah...`,
        opsi: [
          { label: 'A', teks: `23` },
          { label: 'B', teks: `29` },
          { label: 'C', teks: `30` },
          { label: 'D', teks: `31` },
          { label: 'E', teks: `51` },
        ],
        kunci: 'E',
        pembahasan: `Nilai mengikuti rumus 3 × urutan − 3. Untuk urutan ke-18, hasilnya 54 − 3 = 51.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Soal Cerita > Tabel Pernyataan - Kombinasi Pernyataan` },
    soal: [
      // skd_2026 · cerita-pernyataan · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 54,
        lesson: 'Numerik > Soal Cerita > Tabel Pernyataan - Kombinasi Pernyataan',
        tipe: 'pg',
        pertanyaan: `Daftar harga di sebuah toko alat tulis:
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|c|} \\hline \\textbf{Barang} & \\textbf{Harga} \\\\ \\hline \\text{Pulpen} & \\text{Rp4.500} \\\\ \\hline \\text{Buku tulis} & \\text{Rp6.000} \\\\ \\hline \\text{Pensil} & \\text{Rp3.000} \\\\ \\hline \\text{Penghapus} & \\text{Rp2.500} \\\\ \\hline \\end{array}\\)
Pernyataan:
(1) Rani membeli 2 pulpen dan 1 buku tulis seharga Rp15.000.
(2) Sinta membeli 3 pensil dan 2 penghapus seharga Rp13.000.
(3) Doni membeli 1 buku tulis, 1 pensil, dan 1 penghapus seharga Rp11.500.
(4) Eka membeli 4 pulpen seharga Rp17.000.
Kombinasi pernyataan yang benar adalah ....`,
        opsi: [
          { label: 'A', teks: `1 dan 2` },
          { label: 'B', teks: `1 dan 3` },
          { label: 'C', teks: `2 dan 4` },
          { label: 'D', teks: `1, 2, dan 3` },
          { label: 'E', teks: `1, 2, 3, dan 4` },
        ],
        kunci: 'B',
        pembahasan: `(1) 9.000 + 6.000 = 15.000 ✓
(2) 9.000 + 5.000 = 14.000 ≠ 13.000 ✗ coret A, C, D, E
(3) 6.000 + 3.000 + 2.500 = 11.500 ✓
(4) 4 × 4.500 = 18.000 ≠ 17.000 ✗`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Soal Cerita > Tabel Pernyataan - Kombinasi Optimal` },
    soal: [
      // skd_2026 · cerita-optimal · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 55,
        lesson: 'Numerik > Soal Cerita > Tabel Pernyataan - Kombinasi Optimal',
        tipe: 'pg',
        pertanyaan: `Sebanyak 480 pegawai sebuah perusahaan akan mengikuti kegiatan pelatihan di luar kota. Untuk menuju lokasi kegiatan, perusahaan menyediakan tiga jenis bus dengan kapasitas sebagai berikut:
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|c|} \\hline \\textbf{Jenis bus} & \\textbf{Kapasitas} \\\\ \\hline \\text{Bus A} & \\text{40 orang} \\\\ \\hline \\text{Bus B} & \\text{60 orang} \\\\ \\hline \\text{Bus C} & \\text{80 orang} \\\\ \\hline \\end{array}\\)
Dengan ketentuan:
(1) Seluruh pegawai harus dapat terangkut.
(2) Jumlah kursi kosong dari seluruh bus yang digunakan tidak boleh lebih dari 20 kursi.
Kombinasi bus yang memenuhi ketentuan tersebut adalah...`,
        opsi: [
          { label: 'A', teks: `2 Bus A dan 3 Bus C` },
          { label: 'B', teks: `5 Bus B dan 3 Bus C` },
          { label: 'C', teks: `3 Bus A, 2 Bus B, dan 3 Bus C` },
          { label: 'D', teks: `2 Bus A, 2 Bus B, dan 3 Bus C` },
          { label: 'E', teks: `4 Bus A, 2 Bus B, dan 2 Bus C` },
        ],
        kunci: 'C',
        pembahasan: `Kapasitas harus berada antara 480 dan 500 kursi. Opsi C menyediakan 3 × 40 + 2 × 60 + 3 × 80 = 480 kursi. Semua pegawai dapat terangkut dan tidak ada kursi kosong.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Numerik > Soal Cerita > Kecukupan Data - Soal Cerita` },
    soal: [
      // skd_2026 · cerita-data · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 56,
        lesson: 'Numerik > Soal Cerita > Kecukupan Data - Soal Cerita',
        tipe: 'pg',
        pertanyaan: `Sebuah pusat workshop menyediakan dua jenis layanan, yaitu Workshop Offline dan Akses Streaming. Setiap tiket hanya berlaku untuk satu peserta. Perhatikan tabel berikut.
\\(\\def\\arraystretch{1.4}\\begin{array}{|c|c|c|} \\hline \\textbf{Jenis peserta} & \\textbf{Harga/tiket} & \\textbf{Jumlah terjual} \\\\ \\hline \\text{Workshop Offline} & \\text{Rp150.000} & \\text{m} \\\\ \\hline \\text{Akses Streaming} & \\text{Rp75.000} & \\text{n} \\\\ \\hline \\end{array}\\)
Berapakah total pendapatan yang diperoleh dari pendaftaran seluruh peserta workshop?
Pilihlah informasi yang dapat digunakan untuk menjawab pertanyaan tersebut!
(1) Jumlah peserta workshop offline dan akses streaming adalah 180 peserta.
(2) Jumlah peserta akses streaming 60 peserta lebih banyak daripada peserta workshop offline.`,
        opsi: [
          { label: 'A', teks: `Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi (2) saja tidak cukup.` },
          { label: 'B', teks: `Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi (1) saja tidak cukup.` },
          { label: 'C', teks: `KEDUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.` },
          { label: 'D', teks: `Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan (2) SAJA cukup` },
          { label: 'E', teks: `Pertanyaan (1) dan (2) TIDAK CUKUP untuk menjawab pertanyaan.` },
        ],
        kunci: 'C',
        pembahasan: `Pernyataan (1) memberi m + n = 180. Pernyataan (2) memberi n = m + 60. Secara terpisah masing-masing belum cukup. Bersama-sama diperoleh m = 60 dan n = 120, dengan pendapatan Rp18.000.000.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Figural > Serial` },
    soal: [
      // skd_2026 · figural-serial · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 57,
        lesson: 'Figural > Serial',
        tipe: 'pg',
        pertanyaan: `Tentukanlah gambar berikutnya dari seri gambar di bawah ini!
⟦gambar:gambar/jadiasn/skd2026-figural-serial-soal.png⟧`,
        opsi: [
          { label: 'A', teks: `Pilihan A (lihat gambar soal)` },
          { label: 'B', teks: `Pilihan B (lihat gambar soal)` },
          { label: 'C', teks: `Pilihan C (lihat gambar soal)` },
          { label: 'D', teks: `Pilihan D (lihat gambar soal)` },
          { label: 'E', teks: `Pilihan E (lihat gambar soal)` },
        ],
        kunci: 'A',
        pembahasan: `Terdapat dua pola jumlah objek yang berjalan secara bersamaan.
Jumlah bintang berkurang satu pada setiap kotak: 4, 3, 2, 1, sehingga kotak kelima tidak memiliki bintang.
Jumlah bulan sabit bertambah dua pada setiap kotak: 0, 2, 4, 6, sehingga kotak kelima memiliki 8 bulan sabit.
Opsi A menampilkan 8 bulan sabit tanpa bintang. Jadi, jawaban yang benar adalah A.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Figural > Analogi` },
    soal: [
      // skd_2026 · figural-analogi · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 58,
        lesson: 'Figural > Analogi',
        tipe: 'pg',
        pertanyaan: `Tentukanlah gambar yang tepat untuk menggantikan tanda tanya "?", sehingga kedua pasangan gambar di bawah ini memiliki hubungan yang serupa.
⟦gambar:gambar/jadiasn/skd2026-figural-analogi-soal.png⟧`,
        opsi: [
          { label: 'A', teks: `Pilihan A (lihat gambar soal)` },
          { label: 'B', teks: `Pilihan B (lihat gambar soal)` },
          { label: 'C', teks: `Pilihan C (lihat gambar soal)` },
          { label: 'D', teks: `Pilihan D (lihat gambar soal)` },
          { label: 'E', teks: `Pilihan E (lihat gambar soal)` },
        ],
        kunci: 'D',
        pembahasan: `Berdasarkan pasangan gambar yang diketahui, didapatkan hubungan sebagai berikut:
⟦gambar:gambar/jadiasn/skd2026-figural-analogi-pembahasan-1.png⟧
Dengan mengaplikasikan hubungan yang sama, didapatkan:
⟦gambar:gambar/jadiasn/skd2026-figural-analogi-pembahasan-2.png⟧
Pasangan pertama menunjukkan rotasi keseluruhan 45° berlawanan arah jarum jam. Putar gambar ketiga dengan sudut dan arah yang sama. Bentuk S dan panah berada pada posisi yang ditampilkan di opsi D.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Figural > Penalaran Matriks` },
    soal: [
      // skd_2026 · figural-matriks · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 59,
        lesson: 'Figural > Penalaran Matriks',
        tipe: 'pg',
        pertanyaan: `Tentukan gambar yang mengisi tanda tanya pada matriks.
⟦gambar:gambar/jadiasn/skd2026-figural-matriks-soal.png⟧`,
        opsi: [
          { label: 'A', teks: `Pilihan A (lihat gambar soal)` },
          { label: 'B', teks: `Pilihan B (lihat gambar soal)` },
          { label: 'C', teks: `Pilihan C (lihat gambar soal)` },
          { label: 'D', teks: `Pilihan D (lihat gambar soal)` },
          { label: 'E', teks: `Pilihan E (lihat gambar soal)` },
        ],
        kunci: 'B',
        pembahasan: `Setiap baris dan kolom memiliki bangun datar bintang, lingkaran besar, lingkaran kecil, segitiga, dan persegi panjang. Masing-masing bangun datar bergesar searah jarum jam. Bangun datar yang berwarna hitam pada masing-masing kotak mengikuti pola berikut:
Lingkaran kecil → Segitiga → Persegi panjang → Bintang → Lingkaran besar`,
        status: 'draft',
      },
    ],
  },
];

/** 6 soal TKP (nomor 46 sampai 51). */
export const contohKisi2026Tkp: Kelompok[] = [
  {
    stimulus: { judul: `Kisi-kisi 2026: Pelayanan Publik` },
    soal: [
      // skd_2026 · layanan · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 46,
        lesson: 'Pelayanan Publik',
        tipe: 'skala',
        pertanyaan: `Portal izin kios tidak dapat dipakai dan mungkin baru pulih sore hari. Anda boleh menerima berkas manual dan memberi tanda terima. Verifikasi harus menunggu sistem pulih. Pemohon perlu menyerahkan bukti penerimaan dan kabar apakah verifikasi sudah dimulai kepada panitia bantuan sebelum pukul 15.00. Ia telah menyetujui pemberitahuan lewat nomor terverifikasi. Langkah yang paling tepat adalah ... (Pelayanan Publik)`,
        opsi: [
          { label: 'A', teks: `Menerima berkas dengan tanda terima dan meminta pemohon memantau kabar verifikasi pada halaman status setelah portal pulih.` },
          { label: 'B', teks: `Mencatat kedatangan dan mengirim pembaruan sebelum pukul 15.00, lalu menjadwalkan penerimaan berkas setelah sistem pulih.` },
          { label: 'C', teks: `Memberi jadwal verifikasi setelah portal pulih dan meminta pemohon menggunakan jadwal tersebut sebagai informasi pengajuan kepada panitia.` },
          { label: 'D', teks: `Menerima berkas dengan tanda terima dan mengirim kabar status verifikasi melalui nomor terverifikasi sebelum pukul 15.00.` },
          { label: 'E', teks: `Memeriksa kelengkapan berkas bersama pemohon dan memberikan catatan hasil pemeriksaan awal untuk dibawa ke panitia bantuan.` },
        ],
        kunci: 'D',
        pembahasan: `Opsi D (5 poin): Penerimaan manual menyediakan bukti yang sah. Kabar yang dikirim sebelum tenggat memenuhi kebutuhan kedua dan tetap dapat menyatakan bahwa verifikasi belum dimulai.
Opsi A (4 poin): Pemohon mendapat bukti penerimaan. Kabar verifikasi tetap bergantung pada portal yang mungkin baru pulih setelah tenggat.
Opsi B (3 poin): Pemohon mendapat kabar tepat waktu. Catatan kedatangan belum menjadi tanda terima berkas yang harus disampaikan kepada panitia.
Opsi C (1 poin): Pemohon mendapat jadwal, tetapi belum memiliki bukti penerimaan maupun status verifikasi aktual yang diminta panitia.
Opsi E (2 poin): Catatan pemeriksaan memberi informasi awal. Catatan itu belum membuktikan berkas diterima dan belum memberi kabar tentang verifikasi sistem.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Jejaring Kerja` },
    soal: [
      // skd_2026 · jejaring · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 47,
        lesson: 'Jejaring Kerja',
        tipe: 'skala',
        pertanyaan: `Dinas kesehatan dan sekolah akan menerbitkan poster keamanan pangan. Dinas menjawab pertanyaan kesehatan, sedangkan sekolah mengatur jadwal. Saat uji baca, orang tua mengirim pertanyaan jadwal ke dinas dan tidak mendapat jawaban karena belum ada alur penerusan. Anda dapat meminta persetujuan penghubung kedua lembaga sebelum poster ditayangkan. Langkah koordinasi sebelum publikasi yang paling tepat adalah ... (Jejaring Kerja)`,
        opsi: [
          { label: 'A', teks: `Menyepakati kontak untuk tiap jenis pertanyaan beserta alur penerusannya, lalu mencantumkan petunjuk tersebut pada poster.` },
          { label: 'B', teks: `Menyepakati kontak untuk tiap jenis pertanyaan dan menguji keterbacaan kedua petunjuk kontak sebelum poster ditayangkan.` },
          { label: 'C', teks: `Menyepakati satu kontak awal di sekolah serta format pencatatan pertanyaan kesehatan untuk disampaikan pada rapat rutin.` },
          { label: 'D', teks: `Menyepakati nomor bergantian berdasarkan jadwal petugas dan menambahkan petunjuk bahwa pertanyaan akan dijawab pada jam kerja.` },
          { label: 'E', teks: `Menyepakati satu kontak di dinas dan menetapkan sekolah sebagai pihak yang menerbitkan poster kepada orang tua.` },
        ],
        kunci: 'A',
        pembahasan: `Opsi A (5 poin): Orang tua dapat memilih kontak berdasarkan jenis pertanyaan. Kesepakatan penerusan juga menjaga pertanyaan yang salah alamat tetap sampai ke mitra yang berwenang.
Opsi B (4 poin): Uji keterbacaan menekan pertanyaan salah alamat. Pertanyaan yang masih masuk ke kontak keliru belum memiliki penanggung jawab penerusan.
Opsi C (3 poin): Kontak awal memberi arah dan pencatatan mencegah pertanyaan hilang. Jawaban kesehatan tetap tertahan sampai rapat.
Opsi D (2 poin): Jadwal meningkatkan peluang ada petugas yang menerima pertanyaan, tetapi penerimanya ditentukan jadwal kerja, sedangkan jawaban bergantung pada mandat tiap lembaga.
Opsi E (1 poin): Tanggung jawab publikasi jelas, tetapi pertanyaan jadwal tetap masuk ke dinas, persis seperti kendala yang ditemukan pada uji baca.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Sosial Budaya` },
    soal: [
      // skd_2026 · budaya · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 48,
        lesson: 'Sosial Budaya',
        tipe: 'skala',
        pertanyaan: `Seorang warga dapat membaca formulir dasar, tetapi meminta bantuan memahami istilah pada pertanyaan verifikasi tentang keluarganya. Ia meminta tetangga yang menemani tetap di luar. Anda memiliki bilik tertutup, daftar pertanyaan dengan versi sederhana, dan akses ke penerjemah resmi saat itu. Prosedur mengharuskan warga sendiri menjawab semua pertanyaan. Respons yang paling tepat adalah ... (Sosial Budaya)`,
        opsi: [
          { label: 'A', teks: `Menggunakan daftar pertanyaan versi sederhana di bilik tertutup, lalu mencatat istilah yang masih perlu dijelaskan pada akhir pemeriksaan.` },
          { label: 'B', teks: `Meminta persetujuan warga menggunakan penerjemah resmi di bilik tertutup dan mencatat jawaban warga untuk seluruh pertanyaan verifikasi.` },
          { label: 'C', teks: `Memberikan daftar pertanyaan versi sederhana untuk dipelajari warga, lalu menjadwalkan verifikasi privat saat petugas dwibahasa berjaga.` },
          { label: 'D', teks: `Mengajak tetangga menerjemahkan istilah umum di luar bilik, lalu meminta warga menjawab pertanyaan verifikasi secara mandiri di dalam.` },
          { label: 'E', teks: `Menggunakan formulir sebagai panduan tunggal di bilik dan meminta warga mengonfirmasi bahwa seluruh pertanyaan sudah dimengerti.` },
        ],
        kunci: 'B',
        pembahasan: `Opsi B (5 poin): Penerjemah membantu memahami istilah saat pertanyaan diajukan. Bilik menjaga permintaan privasi dan warga tetap menjadi pihak yang menjawab.
Opsi A (4 poin): Bilik memenuhi kebutuhan privasi dan bahasa sederhana membantu. Penjelasan yang ditunda dapat membuat warga telanjur memberi jawaban berdasarkan istilah yang belum dipahami.
Opsi C (3 poin): Persiapan dan jadwal privat membantu calon pemeriksaan, tetapi warga perlu datang kembali meskipun dukungan resmi tersedia saat itu.
Opsi D (2 poin): Jawaban pribadi tetap berada di bilik, tetapi bantuan berhenti saat istilah dalam pertanyaan sensitif perlu dipahami.
Opsi E (1 poin): Bilik melindungi privasi. Formulir dan konfirmasi umum belum membantu warga memahami istilah yang sebelumnya sudah ia nyatakan sulit.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Teknologi Informasi dan Komunikasi` },
    soal: [
      // skd_2026 · tik · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 49,
        lesson: 'Teknologi Informasi dan Komunikasi',
        tipe: 'skala',
        pertanyaan: `Anda mengelola folder pengajuan bantuan. Satu berkas berisi kontak pemohon dapat dibuka oleh siapa saja yang memiliki tautan. Dua petugas dan satu mitra resmi sedang memeriksa berkas hari ini. Anda dapat membatasi izin dan memiliki daftar akun yang berhak. Belum diketahui siapa yang pernah membuka tautan. Tindakan yang paling tepat adalah ... (Teknologi Informasi dan Komunikasi)`,
        opsi: [
          { label: 'A', teks: `Menutup tautan publik dan meminta pengelola meninjau daftar pengguna sebelum membuka akses baru untuk pemeriksaan pengajuan.` },
          { label: 'B', teks: `Mengirim salinan berkas ke akun resmi dan mengganti alamat tautan agar tim memakai salinan yang sudah dibagikan.` },
          { label: 'C', teks: `Membatasi akses pada akun resmi dan meneruskan laporan kemungkinan paparan melalui jalur penanganan yang berlaku.` },
          { label: 'D', teks: `Membatasi akses pada akun resmi dan mencatat perubahan izin serta waktu penutupan tautan dalam log tim.` },
          { label: 'E', teks: `Menutup tautan publik setelah seluruh pemeriksa mengonfirmasi penerimaan salinan yang dikirim ke akun resmi mereka.` },
        ],
        kunci: 'C',
        pembahasan: `Opsi C (5 poin): Izin terbatas menutup jalur publik sambil menjaga akses pemeriksa yang sah. Laporan diperlukan karena belum diketahui apakah orang di luar tim telah membuka berkas.
Opsi A (3 poin): Tautan terbuka ditutup segera, tetapi pemeriksaan hari itu ikut tertunda walau akun yang berhak sudah diketahui.
Opsi B (1 poin): Akun resmi memperoleh salinan. Mengganti alamat yang dipakai tim belum mencabut izin berkas asli sehingga tautan lama masih berisiko digunakan.
Opsi D (4 poin): Pemeriksaan dapat berlanjut dan perubahan izin terlacak. Riwayat kemungkinan akses di luar tim belum diteruskan untuk ditangani.
Opsi E (2 poin): Konfirmasi membantu menjaga pekerjaan, tetapi paparan masih berlangsung selama menunggu penerimaan salinan.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Profesionalisme` },
    soal: [
      // skd_2026 · profesional · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 50,
        lesson: 'Profesionalisme',
        tipe: 'skala',
        pertanyaan: `Draf laporan capaian sudah dikirim untuk rapat dua jam lagi. Dua transaksi dalam rekap tercatat ganda. Anda dapat membuka kedua bukti sumber dan mengirim pembaruan kepada semua penerima. Materi rapat memakai angka pada draf, sehingga pengguna perlu mengetahui angka yang berubah sebelum rapat dibuka. Langkah yang paling tepat adalah ... (Profesionalisme)`,
        opsi: [
          { label: 'A', teks: `Memverifikasi transaksi dan mengirim catatan angka yang berubah sebelum rapat, lalu menyusulkan draf pengganti setelah rapat.` },
          { label: 'B', teks: `Memverifikasi transaksi dan mengirim draf pengganti beserta catatan perubahan kepada seluruh penerima sebelum rapat.` },
          { label: 'C', teks: `Memverifikasi transaksi dan menyiapkan catatan koreksi untuk dibahas pada evaluasi penyusunan laporan setelah rapat.` },
          { label: 'D', teks: `Mengirim hasil hitung sementara kepada pemimpin rapat dan meminta konfirmasi transaksi kepada pengelola data setelah rapat.` },
          { label: 'E', teks: `Memverifikasi transaksi dan mengirim draf pengganti sebelum rapat, lalu menjelaskan bagian yang berubah saat draf dibahas.` },
        ],
        kunci: 'B',
        pembahasan: `Opsi B (5 poin): Bukti memastikan transaksi yang dihapus memang ganda. Draf pengganti dan catatan perubahan membantu semua penerima memperbarui materi sebelum pembahasan.
Opsi A (3 poin): Angka koreksi tersedia sebelum rapat, tetapi draf lama tetap menjadi materi rapat. Pengguna bisa melewatkan catatan terpisah.
Opsi C (1 poin): Verifikasi dan pencatatan mendukung koreksi berikutnya. Penerima saat ini tidak diberi tahu dan tetap berpotensi memakai angka ganda.
Opsi D (2 poin): Pemimpin rapat mendapat peringatan awal, tetapi angka pengganti belum terverifikasi dan belum disebarkan kepada penerima draf lainnya.
Opsi E (4 poin): Draf yang lebih akurat tersedia. Karena perubahan baru dijelaskan saat pembahasan, penerima yang menyalin angka ke materi lain belum tahu bagian mana yang perlu diperbarui.`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: { judul: `Kisi-kisi 2026: Anti Radikalisme` },
    soal: [
      // skd_2026 · radikalisme · presentasi internal "Product Knowledge Kisi-Kisi SKD 2026"
      {
        nomor: 51,
        lesson: 'Anti Radikalisme',
        tipe: 'skala',
        pertanyaan: `Dalam forum anggaran kelurahan, warga menyoroti penundaan perbaikan drainase dengan menunjukkan foto banjir. Ia berbicara tegas tanpa ancaman atau serangan pribadi. Peserta lain menyebut kritik itu radikal dan meminta moderator mencabut gilirannya. Aturan forum memberi setiap pembicara waktu yang sama dan membolehkan moderator menegur pelabelan pribadi. Respons moderator yang paling tepat adalah ... (Anti Radikalisme)`,
        opsi: [
          { label: 'A', teks: `Mencatat foto dalam daftar masukan dan memberi warga giliran menjelaskan bukti sesudah agenda anggaran ditutup.` },
          { label: 'B', teks: `Menyediakan jalur penyampaian tertulis bagi warga dan melanjutkan pembahasan anggaran dengan pembicara berikutnya.` },
          { label: 'C', teks: `Mengembalikan diskusi pada bukti drainase dan mempertahankan giliran warga sesuai aturan forum yang berlaku.` },
          { label: 'D', teks: `Mengoreksi pelabelan pribadi, mempertahankan giliran warga, dan meminta tanggapan tim anggaran terhadap bukti yang diajukan.` },
          { label: 'E', teks: `Menghentikan pembahasan sementara untuk mendengar penjelasan kedua pihak tentang perselisihan, lalu melanjutkan urutan agenda forum.` },
        ],
        kunci: 'D',
        pembahasan: `Opsi D (5 poin): Kritik menyangkut kebijakan dan disampaikan tanpa ancaman. Mengoreksi label dan mempertahankan giliran menjaga partisipasi, sementara tanggapan tim memusatkan pembahasan pada bukti.
Opsi A (3 poin): Bukti terdokumentasi dan berpeluang dibahas. Warga kehilangan kesempatan agar buktinya dipertimbangkan pada agenda yang relevan.
Opsi B (1 poin): Kanal tertulis menampung masukan, tetapi pembicara damai kehilangan giliran hanya karena pelabelan peserta lain.
Opsi C (4 poin): Bukti dan hak bicara tetap terjaga. Sebutan terhadap warga belum dikoreksi sehingga peserta lain masih dapat menganggap pelabelan sebagai alasan membatasi kritik.
Opsi E (2 poin): Jeda dapat meredakan ketegangan. Memusatkan waktu pada perselisihan pribadi menunda telaah foto dan membuka kemungkinan agenda beralih sebelum warga selesai.`,
        status: 'draft',
      },
    ],
  },
];
