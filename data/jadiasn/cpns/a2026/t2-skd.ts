import type { Tahapan } from '@/lib/skema';
import { paketTwk2026, paketTiu2026, paketTkp2026 } from './contoh-paket';
import { contohKisi2026Twk, contohKisi2026Tiu, contohKisi2026Tkp } from './contoh-kisi-2026';

/**
 * Seleksi Kompetensi Dasar CPNS 2026 (Tahun Anggaran 2026).
 *
 * Dasar: KEPMENPANRB No. 674 Tahun 2026 (ditetapkan 20 November 2026), dibaca langsung dari
 * dokumennya: Lampiran I huruf F (materi, waktu, jumlah soal, bobot, nilai kumulatif) dan
 * Lampiran II (nilai ambang batas). Sumber pendamping: riset "JadiASN - Riset Seleksi CPNS 2026"
 * (tab "New: Kisi-Kisi 2026", Nov 2026) dan presentasi internal "Product Knowledge Kisi-Kisi SKD
 * 2026".
 *
 * Perubahan dari SKD 2024 (riset BAB III): TWK mengganti nama Pilar Negara menjadi Empat Konsensus
 * Kebangsaan dan Bahasa Negara menjadi Bahasa Indonesia; TIU menghapus Analogi verbal dan Figural
 * Ketidaksamaan, menambah Penalaran Induktif, dan merombak bentuk soal numerik; TKP tetap enam
 * aspek. Ringkasannya ada di Informasi Seleksi ("Perubahan Materi SKD: 2024 ke 2026").
 *
 * Materi dan mapping tiap subtes memakai Mapping SKD dari SKD Generator (chapter berkuota, 3 paket
 * x 30, 35, dan 45 soal; disusun sebelum Kepmen 674 terbit, dengan nama 2027), disesuaikan ke nama
 * 2026. Contoh soal tiap subtes: satu paket 110 soal SKD Generator (contoh-paket.ts, turunan dari
 * ../paket-skd-generator.ts yang juga dipakai SKD Sekolah Kedinasan 2026), ditambah contoh per
 * materi kisi-kisi 2026 dari presentasi internal (contoh-kisi-2026.ts).
 */
export const tahapSkd: Tahapan = {
  kode: 'skd',
  nama: 'Seleksi Kompetensi Dasar (SKD)',
  mode: 'online',
  waktuBersama: true,
  deskripsi: `110 soal dengan sistem CAT BKN: TWK 30 soal, TIU 35 soal, dan TKP 45 soal. 100 menit untuk peserta umum dan 130 menit untuk pelamar penyandang disabilitas sensorik netra yang melamar pada kebutuhan khusus penyandang disabilitas. Ketiga subtes dikerjakan serentak, sehingga 110 soal harus diselesaikan dalam rentang waktu tersebut. Nilai kumulatif paling tinggi 550 (TWK 150, TIU 175, TKP 225). Hasil SKD menjadi dasar menentukan peserta yang berhak mengikuti SKB: yang memenuhi nilai ambang batas dan berperingkat terbaik, paling banyak tiga kali jumlah kebutuhan jabatan.

Nilai ambang batas (KEPMENPANRB No. 674 Tahun 2026, Lampiran II):
- Kebutuhan umum: TWK 65, TIU 80, TKP 166
- Putra/putri lulusan terbaik berpredikat dengan pujian (cum laude) dan diaspora: nilai kumulatif 311 dengan TIU minimal 85
- Penyandang disabilitas dan putra/putri Papua: nilai kumulatif 286 dengan TIU minimal 60
- Olahragawan berprestasi: berdasarkan nilai terendah dari pelamar pada kebutuhan khusus olahragawan berprestasi

Perubahan dari SKD 2024: kisi-kisi TWK dan TIU berubah dan TKP tetap enam aspek (lihat Informasi Seleksi, "Perubahan Materi SKD: 2024 ke 2026"). Ketentuan 2026 juga membolehkan pelamar memakai nilai SKD tahun anggaran 2024 (lihat Informasi Seleksi, "Sistem Penilaian dan Nilai SKD 2024").`,
  status: 'terkonfirmasi',
  subtes: [
    {
      kode: 'twk',
      nama: 'Tes Wawasan Kebangsaan (TWK)',
      jumlahSoal: 30,
      waktuMenit: 100,
      formatKetentuan: `100 menit untuk peserta umum dan 130 menit untuk pelamar penyandang disabilitas sensorik netra yang melamar pada kebutuhan khusus penyandang disabilitas. Pengerjaan 3 subtes dilakukan serentak, sehingga 110 soal harus diselesaikan dalam rentang waktu tersebut.`,
      penilaian: `Bobot benar 5 poin. Bobot salah atau tidak menjawab 0 poin. Skor maksimal 150. Nilai ambang batas 65 (kebutuhan umum); kebutuhan khusus memakai nilai kumulatif dan nilai TIU (lihat deskripsi tahapan).`,
      catatan: `Lima materi menurut KEPMENPANRB No. 674 Tahun 2026 (Lampiran I huruf F angka 1 huruf a): Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan, dan Bahasa Indonesia. Dari SKD 2024 hanya dua nama yang berganti: Pilar Negara menjadi Empat Konsensus Kebangsaan dan Bahasa Negara menjadi Bahasa Indonesia; materinya sama. Kuota per paket memakai Mapping SKD dari SKD Generator (10 chapter, 30 soal per paket; dokumen mapping itu masih menyebut nama lama Pilar Negara dan Bahasa Negara). Contoh soal: paket 1 dari SKD Generator (30 soal, nomor 1 sampai 30: 6 tiap materi, Bahasa Indonesia 1 tiap chapter) dan 10 contoh per materi kisi-kisi 2026 (nomor 31 sampai 40, judul "Kisi-kisi 2026: ..."). Semua contoh berstatus draft.`,
      materi: [
        { nama: `Nasionalisme`, catatan: `6 soal per paket. Mengukur kemampuan memahami, menghayati, dan mengaktualisasikan nilai-nilai nasionalisme yang diwujudkan melalui sikap cinta tanah air, kesadaran berbangsa dan bernegara, penghargaan terhadap keberagaman, serta komitmen menjaga persatuan dan kesatuan bangsa dalam rangka mewujudkan cita-cita dan tujuan nasional dengan tetap mempertahankan identitas nasional. Tipe soal yang muncul antara lain: meneladani sikap nasionalisme dari peristiwa sejarah, tokoh pemuda, dan tokoh pahlawan; ciri dan sikap dalam mempertahankan persatuan dan kesatuan bangsa; sikap semangat kebangsaan dan persatuan; toleransi antar suku, agama, ras, dan golongan.` },
        { nama: `Integritas`, catatan: `6 soal per paket. Mengukur kemampuan memahami dan menerapkan nilai-nilai integritas yang tercermin dalam keselarasan antara pikiran, perkataan, sikap, dan tindakan berdasarkan prinsip kejujuran, tanggung jawab, konsistensi, keteguhan moral, serta komitmen terhadap kepentingan bangsa dan negara.` },
        { nama: `Bela Negara`, catatan: `6 soal per paket. Mengukur kemampuan memahami dan mengaktualisasikan nilai-nilai dasar bela negara melalui kecintaan kepada tanah air, kesadaran berbangsa dan bernegara, kesetiaan kepada Pancasila sebagai ideologi negara, kerelaan berkorban untuk bangsa dan negara, serta kemampuan awal bela negara sesuai peran, tanggung jawab, dan ketentuan peraturan perundang-undangan guna menjaga kedaulatan negara, keutuhan wilayah, dan keselamatan bangsa. Mencakup aspek seperti: kesadaran berbangsa dan bernegara; penghayatan nilai-nilai Pancasila; komitmen terhadap Negara Kesatuan Republik Indonesia (NKRI); peran aktif dalam menjaga kedaulatan negara.` },
        { nama: `Empat Konsensus Kebangsaan`, catatan: `6 soal per paket. Dulu bernama Pilar Negara. Mengukur kemampuan memahami, menganalisis, dan menerapkan nilai-nilai yang terkandung dalam empat konsensus kebangsaan, yaitu Pancasila sebagai dasar negara dan ideologi negara, UUD NRI Tahun 1945 sebagai hukum dasar tertulis, NKRI sebagai bentuk negara, serta Bhinneka Tunggal Ika sebagai semboyan negara yang menegaskan persatuan dalam keberagaman. Tipe soal berupa penerapan nilai-nilai tersebut pada kasus atau peristiwa yang relevan saat ini, misalnya pemilu dan demo buruh.` },
        { nama: `Bahasa Indonesia > Ide pokok atau gagasan utama`, catatan: `1 soal per paket. Bahasa Indonesia (dulu Bahasa Negara) menilai pengetahuan tentang bahasa (kebahasaan) dan kemampuan menggunakan bahasa Indonesia sebagai bahasa nasional dan bahasa negara dengan baik dan/atau benar untuk memahami, menggunakan, mengevaluasi, dan merefleksi informasi dalam berbagai bidang kehidupan bermasyarakat, berbangsa, dan bernegara. Tipe soal yang muncul antara lain: penentuan ide pokok; kesimpulan; pernyataan yang benar atau salah; makna kata pada penggalan kalimat; perbaikan kalimat dan kata; tata tulis (huruf miring, titik dan koma, kutipan, dan sebagainya).` },
        { nama: `Bahasa Indonesia > Simpulan paragraf`, catatan: `1 soal per paket.` },
        { nama: `Bahasa Indonesia > Kalimat efektif dan tidak efektif`, catatan: `1 soal per paket.` },
        { nama: `Bahasa Indonesia > Kata baku dan tidak baku`, catatan: `1 soal per paket.` },
        { nama: `Bahasa Indonesia > Penulisan tanda baca`, catatan: `1 soal per paket.` },
        { nama: `Bahasa Indonesia > Penulisan Ejaan Bahasa Indonesia yang Disempurnakan (EYD)`, catatan: `1 soal per paket.` },
      ],
      mapping: [
        {
          tipe: 'tryout',
          paket: 3,
          soalPerPaket: 30,
          dibutuhkan: 90,
          tersedia: 90,
          status: 'berjalan',
          catatan: `Mapping SKD dari SKD Generator (disusun untuk 2027, dipakai apa adanya untuk 2026): 3 paket x 30 soal. Tersedia = 90 contoh tryout generator (18 soal tiap materi: Nasionalisme, Integritas, Bela Negara, Pilar Negara yang kini bernama Empat Konsensus Kebangsaan, dan Bahasa Negara yang kini bernama Bahasa Indonesia). Angka ketersediaan SIADU di workbook tidak dihitung.`,
        },
      ],
      contoh: [...paketTwk2026, ...contohKisi2026Twk],
    },
    {
      kode: 'tiu',
      nama: 'Tes Intelegensia Umum (TIU)',
      jumlahSoal: 35,
      waktuMenit: 100,
      formatKetentuan: `100 menit untuk peserta umum dan 130 menit untuk pelamar penyandang disabilitas sensorik netra yang melamar pada kebutuhan khusus penyandang disabilitas. Pengerjaan 3 subtes dilakukan serentak, sehingga 110 soal harus diselesaikan dalam rentang waktu tersebut.`,
      penilaian: `Bobot benar 5 poin. Bobot salah atau tidak menjawab 0 poin. Skor maksimal 175. Nilai ambang batas 80 (kebutuhan umum), TIU minimal 85 untuk cum laude dan diaspora, dan TIU minimal 60 untuk penyandang disabilitas serta putra/putri Papua (dua kelompok terakhir juga punya nilai kumulatif minimal; lihat deskripsi tahapan).`,
      catatan: `Kisi-kisi TIU menurut KEPMENPANRB No. 674 Tahun 2026 (Lampiran I huruf F angka 1 huruf b): verbal (silogisme, penalaran induktif, analitis), numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), dan figural (serial, analogi, penalaran matriks). Dari SKD 2024 (riset BAB III; lihat Informasi Seleksi): Analogi verbal (2 Kata dan Kalimat) dan Figural Ketidaksamaan dihapus; Penalaran Induktif (Memperkuat/Memperlemah Argumen) menjadi kategori sendiri; Silogisme bertambah 3 Premis, 2 Premis - Narasi, dan 3 Premis - Narasi; Deret Angka bertambah Matriks Deret dan Pola Bilangan Tabel; Berhitung bertambah Perkalian dan Pembagian Setara; bentuk soal Perbandingan Kuantitatif dan Soal Cerita dirombak (Kecukupan Data dan Tabel Pernyataan); Penalaran Matriks dipisah dari Figural Serial.

Kuota per paket memakai Mapping SKD dari SKD Generator (35 soal per paket, disusun untuk 2027) dengan nama 2026. Dua tipe di mapping itu tidak ada lagi di kisi-kisi 2026 dan karena itu tidak dimasukkan ke daftar materi: Verbal > Analogi > 2 Kata (1 soal per paket) dan Figural > Ketidaksamaan (2 soal per paket). Artinya 3 dari 35 soal per paket (9 dari 105 yang dibutuhkan) perlu diganti tim dengan tipe yang masih ada.

Contoh soal: (1) paket 1 SKD Generator (seed PK-SKD-2027-PAKET-2, 2026-11-05), nomor 1 sampai 35. Nomor 6 (Analogi 2 Kata), 30 dan 31 (Figural Ketidaksamaan) tidak ditampilkan di sini karena tipenya tidak ada di kisi-kisi 2026; nomor lainnya sama dengan yang tampil di SKD Sekolah Kedinasan 2026. Soal Kecukupan Data generator (nomor 15 sampai 20) tetap tampil sebagai draft, tetapi bentuk soalnya dirombak di kisi-kisi 2026 dan menunggu telaah tim. Variasi buatan mesin generator (silogisme dan figural) belum ditelaah ahli. (2) 24 contoh per materi kisi-kisi 2026 dari presentasi internal (nomor 36 sampai 59, judul "Kisi-kisi 2026: ..."), termasuk bentuk baru Kecukupan Data, Matriks Deret, Pola Bilangan Tabel, Tabel Pernyataan, dan Penalaran Induktif. Empat butir berlabel "Format lama" di presentasi tidak dipasang. Semua contoh berstatus draft. Deret Angka - Fibonacci tercantum di riset tetapi tidak berkuota di mapping. Enam tipe Analitis selain Susunan & Posisi tidak punya baris kuota sendiri di mapping (sebagian bergilir antarpaket, sisanya untuk latihan).`,
      materi: [
        { nama: `Verbal > Silogisme > 3 Premis`, catatan: `1 soal per paket. Silogisme mengukur kemampuan bernalar secara deduktif dengan menghubungkan premis-premis yang diberikan untuk menarik satu kesimpulan logis yang pasti benar tanpa menambahkan asumsi di luar batas informasi.` },
        { nama: `Verbal > Silogisme > 2 Premis - Narasi`, catatan: `2 soal per paket.` },
        { nama: `Verbal > Silogisme > 3 Premis - Narasi`, catatan: `2 soal per paket.` },
        { nama: `Verbal > Penalaran Induktif > Memperkuat/Memperlemah Argumen`, catatan: `3 soal per paket (di mapping generator masih tertulis di bawah Analitis). Penalaran induktif mengukur kemampuan mengidentifikasi pola hubungan, tren, atau prinsip umum dari serangkaian informasi yang terpisah untuk merumuskan generalisasi, penjelasan, atau perkiraan yang paling berpeluang benar. Kategori baru di kisi-kisi 2026.` },
        { nama: `Verbal > Analitis > Susunan & Posisi`, catatan: `2 soal per paket. Analitis mengukur kemampuan mengurai informasi kompleks, memetakan struktur hubungan antarvariabel, serta menyusun atau mengevaluasi kombinasi keputusan yang valid berdasarkan seperangkat syarat dan batasan. Lima tipe lain, tanpa baris kuota sendiri di mapping: Urutan & Peringkat, Jadwal, Logika Pernyataan, Distribusi & Kategori, dan Rute & Jalur.` },
        { nama: `Numerik > Berhitung > Operasi Hitung - Pecahan Sederhana`, catatan: `1 soal per paket (di mapping generator bernama Operasi Hitung - Dasar). Berhitung mengukur kemampuan hitung sederhana.` },
        { nama: `Numerik > Berhitung > Perkalian Setara`, catatan: `1 soal per paket. Baru di kisi-kisi 2026.` },
        { nama: `Numerik > Berhitung > Pembagian Setara`, catatan: `1 soal per paket. Baru di kisi-kisi 2026.` },
        { nama: `Numerik > Perbandingan Kuantitatif > Kecukupan Data - Aljabar`, catatan: `2 soal per paket (di mapping generator: Aljabar - Operasi Aljabar, yang berotasi antarpaket dengan Persamaan dan Sistem Persamaan). Perbandingan kuantitatif mengukur kemampuan menarik kesimpulan berdasarkan dua atau tiga data kuantitatif. Bentuk soal dirombak di kisi-kisi 2026.` },
        { nama: `Numerik > Perbandingan Kuantitatif > Kecukupan Data - Bilangan`, catatan: `1 soal per paket (di mapping generator: Bilangan - Jenis dan Sifat Bilangan, yang berotasi dengan Keterbagian Bilangan serta Faktor dan Kelipatan).` },
        { nama: `Numerik > Soal Cerita > Kecukupan Data - Soal Cerita`, catatan: `3 soal per paket (di mapping generator: Soal Cerita - Aljabar, yang berotasi antarpaket dengan Geometri, JKW, VDW, Aritmatika Sosial, serta Perbandingan Senilai dan Berbalik). Soal cerita mengukur kemampuan melakukan analisis kuantitatif dari informasi yang diberikan. Bentuk soal dirombak di kisi-kisi 2026.` },
        { nama: `Numerik > Soal Cerita > Tabel Pernyataan - Kombinasi Pernyataan`, catatan: `1 soal per paket.` },
        { nama: `Numerik > Soal Cerita > Tabel Pernyataan - Kombinasi Optimal`, catatan: `1 soal per paket.` },
        { nama: `Numerik > Deret Angka > Deret Angka - 1 Towew`, catatan: `1 soal per paket. Deret angka mengukur kemampuan melihat pola hubungan angka. Baris mapping ini menerima semua deret angka klasik di generator (1 Towew, 2 Towew, 3 Towew, Hijab, Template, Campuran, Fibonacci); contoh di paket bertipe 3 Towew, gambar acuan pembahasannya dari generator. Deret angka klasik menjadi lebih jarang muncul tetapi tetap ada.` },
        { nama: `Numerik > Deret Angka > Matriks Deret`, catatan: `2 soal per paket. Bentuk soal baru di kisi-kisi 2026.` },
        { nama: `Numerik > Deret Angka > Pola Bilangan Tabel`, catatan: `2 soal per paket. Bentuk soal baru di kisi-kisi 2026.` },
        { nama: `Figural > Serial`, catatan: `2 soal per paket. Mengukur kemampuan melihat pola hubungan dalam bentuk gambar. Contoh di paket buatan mesin figural generator; belum ditelaah ahli.` },
        { nama: `Figural > Analogi`, catatan: `2 soal per paket. Mengukur kemampuan bernalar melalui perbandingan dua gambar yang memiliki hubungan tertentu, lalu memakai hubungan itu pada situasi lain. Contoh di paket buatan mesin figural generator; belum ditelaah ahli.` },
        { nama: `Figural > Penalaran Matriks`, catatan: `2 soal per paket (di mapping generator: Figural Matriks Kotak 3x3). Mengukur kemampuan memahami pola melalui berbagai perspektif dan menentukan perspektif yang dapat menyelesaikan permasalahan. Dipisah dari Figural Serial di kisi-kisi 2026. Contoh di paket buatan mesin figural generator; belum ditelaah ahli.` },
      ],
      mapping: [
        {
          tipe: 'tryout',
          paket: 3,
          soalPerPaket: 35,
          dibutuhkan: 105,
          tersedia: 105,
          status: 'berjalan',
          catatan: `Mapping SKD dari SKD Generator (disusun untuk 2027, dipakai apa adanya untuk 2026): 3 paket x 35 soal. Tersedia = 105 soal yang lolos validasi generator untuk 3 paket tanpa soal berulang (diuji 2026-11-05, seed PK-SKD-2027-KAPASITAS): 60 contoh tryout generator (48 numerik dan 12 verbal) dan 45 variasi terhitung mesin generator (21 verbal: silogisme, analogi dua kata, dan sebagian susunan dan posisi; 24 figural buatan mesin figural). Variasi mesin dan figural belum ditelaah ahli. Catatan 2026: 9 dari 105 butir (Analogi 2 Kata 1 per paket dan Figural Ketidaksamaan 2 per paket) tidak ada lagi di kisi-kisi 2026, sehingga angka tersedia ini belum memperhitungkan penggantinya; bentuk soal Kecukupan Data juga dirombak dan menunggu telaah tim. Angka ketersediaan SIADU di workbook tidak dihitung.`,
        },
      ],
      contoh: [...paketTiu2026, ...contohKisi2026Tiu],
    },
    {
      kode: 'tkp',
      nama: 'Tes Karakteristik Pribadi (TKP)',
      jumlahSoal: 45,
      waktuMenit: 100,
      formatKetentuan: `Soal berskala: setiap opsi punya bobot paling rendah 1 dan paling tinggi 5. 100 menit untuk peserta umum dan 130 menit untuk pelamar penyandang disabilitas sensorik netra yang melamar pada kebutuhan khusus penyandang disabilitas. Pengerjaan 3 subtes dilakukan serentak, sehingga 110 soal harus diselesaikan dalam rentang waktu tersebut.`,
      penilaian: `Bobot benar paling rendah 1 dan paling tinggi 5. Bobot tidak menjawab 0. Skor maksimal 225. Nilai ambang batas 166 (kebutuhan umum); kebutuhan khusus memakai nilai kumulatif dan nilai TIU (lihat deskripsi tahapan). Pada contoh soal produksi, lima opsi tiap soal memakai skor berbeda (1 sampai 5); skor 5 untuk respons yang paling lengkap dan proporsional (patuh aturan, adil, dan aktif membantu), sedangkan respons yang melanggar aturan atau integritas tidak boleh mendapat skor tinggi meskipun tampak membantu.`,
      catatan: `Semua materi mengacu pada nilai-nilai dasar ASN, yaitu elemen BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif). Enam aspek TKP tetap sama dengan SKD 2024 (KEPMENPANRB No. 674 Tahun 2026, Lampiran I huruf F angka 1 huruf c); Kepmen menyebut aspek keempat "Adaptasi terhadap Perkembangan Teknologi Informasi dan Komunikasi". Kisi-kisi enam aspek berasal dari "Panduan Produksi TKP SKD CPNS" (PT Cerebrum Edukanesia Nusantara, 2026), yang dirujuk riset 2027 dan tetap dipakai sebagai kisi-kisi produksi karena aspeknya tidak berubah. Contoh soal: paket 1 dari SKD Generator (45 soal, nomor 1 sampai 45: 8 Pelayanan Publik, 8 Jejaring Kerja, 8 Sosial Budaya, 7 TIK, 7 Profesionalisme, dan 7 Anti Radikalisme) dan 6 contoh per aspek dari presentasi internal "Product Knowledge Kisi-Kisi SKD 2026" (nomor 46 sampai 51, judul "Kisi-kisi 2026: ..."); kunci tiap contoh adalah opsi berskor 5, dan skor semua opsi ditulis di pembahasan. Contoh paket adalah kasus orisinal generator dengan skor rubrik latihan, bukan soal dokumen tryout; skor 1 sampai 5 tiap opsi di 6 contoh kisi-kisi 2026 mengikuti presentasi. Semua contoh berstatus draft. Ringkasan aturan produksi tiap aspek ada di Informasi Seleksi (item berjudul "TKP: ...").`,
      materi: [
        { nama: `Pelayanan Publik`, catatan: `8 soal per paket. Orientasi memberi layanan yang dapat diakses, adil, jelas, cepat, aman, akuntabel, dan berorientasi pada kebutuhan masyarakat; keramahan saja tidak cukup. Materi pokok dan rentang Bloom: Konsep Dasar dan Ruang Lingkup (C2-C5); Prinsip dan Standar (C3-C5); Pelayanan Prima dan Kepuasan (C3-C5); Adil, Inklusif, dan Tidak Diskriminatif (C3-C5); Pengambilan Keputusan (C4-C6).` },
        { nama: `Jejaring Kerja`, catatan: `8 soal per paket. Membangun dan memelihara hubungan profesional berdasarkan tujuan bersama, kepercayaan, komunikasi terbuka, saling menghargai, dan komitmen tindak lanjut, di dalam tim maupun lintas unit dan pemangku kepentingan. Materi pokok dan rentang Bloom: Konsep Dasar dan Prinsip (C2-C5); Komunikasi, Koordinasi, dan Berbagi Informasi (C3-C5); Kolaborasi dan Penyelesaian Masalah dalam Tim (C3-C5); Pengembangan Hubungan Kerja dan Kemitraan Produktif (C3-C5).` },
        { nama: `Sosial Budaya`, catatan: `8 soal per paket. Memahami dan merespons keragaman nilai, norma, identitas, kebiasaan, kelompok, dan perubahan sosial secara terbuka, adil, empatik, dan konstruktif; dinilai dari tindakan nyata, bukan dari pernyataan bahwa seseorang toleran. Materi pokok dan rentang Bloom: Konsep Dasar, Unsur, dan Struktur Sosial Budaya (C2-C4); Adaptasi dalam Masyarakat Majemuk (C3-C5); Empati, Kepedulian, dan Harmoni Sosial (C3-C5); Perubahan Sosial Budaya dan Penyelesaian Konflik (C4-C6).` },
        { nama: `Teknologi Informasi dan Komunikasi`, catatan: `7 soal per paket. Di Kepmen 674 bernama "Adaptasi terhadap Perkembangan Teknologi Informasi dan Komunikasi". Menggunakan, mempelajari, dan mengelola teknologi secara produktif, aman, etis, adaptif, dan bertanggung jawab; dinilai dari kualitas keputusan saat teknologi memberi peluang sekaligus risiko, bukan dari banyaknya aplikasi yang dikuasai. Materi pokok dan rentang Bloom: Konsep Dasar dan Pemanfaatan TIK dalam Pekerjaan (C2-C6); Adaptasi terhadap Perubahan Teknologi (C3-C6); Etika, Keamanan, dan Tanggung Jawab Digital (C2-C6).` },
        { nama: `Profesionalisme`, catatan: `7 soal per paket. Menjalankan peran berdasarkan kompetensi, standar, etika, tanggung jawab, dan orientasi mutu, dengan cara mencapai hasil yang dapat dipertanggungjawabkan. Materi pokok dan rentang Bloom: Konsep Dasar, Ciri, dan Etika Profesional (C2-C5); Tanggung Jawab, Akuntabilitas, dan Disiplin Kerja (C3-C5); Kualitas Kinerja, Penyelesaian Masalah, dan Pengembangan Kompetensi (C3-C6).` },
        { nama: `Anti Radikalisme`, catatan: `7 soal per paket. Menjaga kehidupan bersama yang damai, setara, plural, dan taat aturan lewat pencegahan serta respons terhadap intoleransi, propaganda kebencian, pemaksaan, dan pembenaran kekerasan. Materi pokok dan rentang Bloom: Konsep Dasar Anti Radikalisme (C2-C5); Ciri-Ciri dan Bentuk Paparan Radikalisme (C2-C5); Sikap Pencegahan dan Penolakan terhadap Radikalisme (C3-C5); Respons terhadap Radikalisme di Lingkungan Kerja, Sosial, dan Digital (C3-C6).` },
      ],
      mapping: [
        {
          tipe: 'tryout',
          paket: 3,
          soalPerPaket: 45,
          dibutuhkan: 135,
          tersedia: 144,
          status: 'berjalan',
          catatan: `Mapping SKD dari SKD Generator (disusun untuk 2027, dipakai apa adanya untuk 2026): 3 paket x 45 soal. Tersedia = 144 kasus orisinal generator (data/tkp-kasus: 25 Pelayanan Publik, 26 Jejaring Kerja, 26 Sosial Budaya, 23 TIK, 21 Profesionalisme, 23 Anti Radikalisme); 3 paket memakai 135 di antaranya tanpa kasus berulang. Skor 1 sampai 5 tiap opsi adalah skor rubrik latihan generator, bukan skor dokumen tryout. Angka ketersediaan SIADU di workbook tidak dihitung.`,
        },
      ],
      contoh: [...paketTkp2026, ...contohKisi2026Tkp],
    },
  ],
};
