import type { Angkatan } from '@/lib/skema';
import { tahapAdministrasi } from './t1-administrasi';
import { tahapSkd } from './t2-skd';
import { tahapSkb } from './t3-skb';

/**
 * CPNS 2026 (Tahun Anggaran 2026).
 *
 * Dasar: KEPMENPANRB No. 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai
 * Ambang Batas SKD Tahun Anggaran 2026 (ditetapkan 20 November 2026), dibaca langsung dari
 * dokumennya. Angkatan dan ketiga tahapannya berstatus 'terkonfirmasi'. Pengecualian: jadwal
 * seleksi (Informasi Seleksi) adalah PERKIRAAN dari riset dan ditandai begitu di tempatnya.
 *
 * Sumber pendamping: riset internal "JadiASN - Riset Seleksi CPNS 2026" (Product Management,
 * PT Cerebrum Edukanesia Nusantara, Nov 2026; tab "New: Kisi-Kisi 2026") dan presentasi
 * internal "Product Knowledge Kisi-Kisi SKD 2026". Kisi-kisi enam aspek TKP tetap dari
 * "Panduan Produksi TKP SKD CPNS". PERMENPANRB No. 18 Tahun 2026 hanya disebut sebagai
 * peraturan yang dirujuk Kepmen 674; isinya belum dibaca, jadi tidak dikutip (mis. bobot
 * nilai akhir SKD dan SKB tidak dicantumkan). Aturan 2024 hanya muncul sebagai pembanding
 * ("perubahan dari 2024"), bukan sebagai dasar.
 *
 * Angkatan ini menggantikan dua angkatan sebelumnya (Formasi 2026 berdasar aturan 2024 dan
 * Formasi 2027 dari riset Oktober 2026), yang digabung di rilis 1.13.0; tautan
 * /jadiasn/cpns/2027 dialihkan ke /jadiasn/cpns/2026 di next.config.mjs. Contoh soal SKD: paket
 * 110 soal SKD Generator (../paket-skd-generator.ts; versi tampilan di contoh-paket.ts) dan
 * 40 contoh per materi kisi-kisi 2026 (contoh-kisi-2026.ts); semuanya draft.
 */
export const cpns2026: Angkatan = {
  kode: '2026',
  nama: 'Formasi 2026',
  tahun: 2026,
  status: 'terkonfirmasi',
  ringkasan:
    'Tiga tahap: seleksi administrasi, SKD (TWK 30, TIU 35, TKP 45 soal), lalu SKB. ' +
    'Ketentuannya bersumber dari KEPMENPANRB No. 674 Tahun 2026 (ditetapkan 20 November 2026); ' +
    'jadwal seleksi masih perkiraan. Contoh soal SKD: satu paket 110 soal SKD Generator ' +
    'ditambah contoh per materi kisi-kisi 2026 (draf).',
  diperbarui: '2026-11-30',
  info: [
    {
      tipe: 'pendahuluan',
      judul: 'Catatan Status dan Sumber Informasi 2026',
      isi: `Angkatan ini memuat seleksi CPNS Tahun Anggaran 2026. Ketentuan seleksinya bersumber dari KEPMENPANRB No. 674 Tahun 2026 (ditetapkan 20 November 2026; https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf) dan berstatus terkonfirmasi.

- Terkonfirmasi (dibaca langsung dari Kepmen 674): persyaratan umum, batas usia, kebutuhan khusus, materi SKD, jumlah soal, waktu, bobot, nilai ambang batas, penggunaan nilai SKD 2024, dan ketentuan SKB.
- Jadwal seleksi di item "Jadwal Seleksi CPNS TA 2026" adalah PERKIRAAN dari riset internal, bukan jadwal resmi. Jadwal resmi ditetapkan PPK dan Ketua Panselnas serta diumumkan lewat SSCASN dan laman resmi tiap instansi. Jangan disampaikan ke peserta sebagai kepastian.
- Kepmen 674 merujuk PERMENPANRB No. 18 Tahun 2026 tentang Pengadaan Pegawai ASN (pengolahan hasil akhir mengikuti peraturan itu). Isi peraturan itu belum dibaca tim, jadi tidak dikutip di sini dan hal yang bergantung padanya, misalnya bobot nilai akhir SKD dan SKB, belum dicantumkan.
- Aturan 2024 hanya dipakai sebagai pembanding pada item "Perubahan Materi SKD: 2024 ke 2026". Ketentuan 2024 yang tidak ada di Kepmen 674, misalnya batas usia khusus Papua (48 dan 50 tahun) dan nilai ambang batas Daerah Tertinggal, tidak dimuat.
- Materi dan mapping SKD memakai Mapping SKD dari SKD Generator (disusun untuk 2027, nama materinya disesuaikan ke 2026). Contoh soal SKD: satu paket 110 soal dari SKD Generator (TWK 30, TIU 35, TKP 45; TIU tanpa tiga soal yang tipenya sudah dihapus) ditambah 40 contoh per materi kisi-kisi 2026 dari presentasi internal "Product Knowledge Kisi-Kisi SKD 2026". Semua contoh berstatus draft sampai ditelaah tim.
- Angkatan Formasi 2027 (draf riset Oktober 2026) digabung ke angkatan ini; tautan lama /jadiasn/cpns/2027 dialihkan ke /jadiasn/cpns/2026.`,
    },
    {
      tipe: 'pendahuluan',
      judul: 'Gambaran Umum ASN',
      isi: `Aparatur Sipil Negara (ASN) adalah profesi bagi PNS dan PPPK yang bekerja pada instansi pemerintah, baik instansi pusat maupun instansi daerah, untuk melaksanakan tugas pemerintahan dan pelayanan publik. ASN berperan sebagai pelaksana kebijakan publik, pelayan masyarakat, serta perekat dan pemersatu bangsa. Dalam menjalankan tugasnya, ASN dituntut bekerja secara profesional, netral, dan berintegritas sesuai dengan prinsip sistem merit (UU Nomor 20 Tahun 2023 tentang ASN).

ASN terdiri atas dua jenis:
1. Pegawai Negeri Sipil (PNS): warga negara Indonesia yang memenuhi syarat tertentu dan diangkat sebagai pegawai ASN secara tetap oleh pejabat pembina kepegawaian untuk menduduki jabatan pemerintahan, serta memiliki Nomor Induk Pegawai (NIP) secara nasional. PNS menjalankan tugas pemerintahan dan pelayanan publik dengan status kepegawaian permanen.
2. Pegawai Pemerintah dengan Perjanjian Kerja (PPPK): warga negara Indonesia yang memenuhi syarat tertentu dan diangkat sebagai pegawai ASN berdasarkan perjanjian kerja untuk jangka waktu tertentu dalam pemerintahan sesuai kebutuhan instansi. PPPK berkedudukan sebagai ASN, tetapi hubungan kerjanya bersifat kontraktual.

Pembagian ini memberi pemerintah fleksibilitas memenuhi kebutuhan aparatur sesuai karakteristik jabatan, dan menjadi dasar untuk memahami perbedaan jalur seleksi CPNS dan PPPK.`,
    },
    {
      tipe: 'pendahuluan',
      judul: 'Perbedaan CPNS dan PPPK',
      isi: `Status kepegawaian
- CPNS: tahap awal sebelum seseorang diangkat menjadi Pegawai Negeri Sipil (PNS) dengan status kepegawaian tetap.
- PPPK: pegawai ASN dengan hubungan kerja berdasarkan perjanjian kerja untuk jangka waktu tertentu.

Pola pengangkatan
- CPNS: diangkat melalui tahapan seleksi dan masa percobaan sebelum ditetapkan sebagai PNS.
- PPPK: diangkat langsung sebagai ASN berdasarkan kontrak kerja sesuai kebutuhan instansi tanpa melalui masa CPNS.

Sistem seleksi
- CPNS: seleksi bersifat kompetitif dan menggunakan sistem peringkat dengan nilai ambang batas tertentu.
- PPPK: seleksi lebih menekankan pemenuhan kompetensi sesuai jabatan yang dilamar dan disesuaikan dengan kebutuhan instansi.

Karakter jabatan
- CPNS: umumnya mengisi jabatan yang bersifat berjenjang dan memiliki jalur pengembangan karier jangka panjang.
- PPPK: lebih diarahkan untuk mengisi jabatan fungsional atau jabatan tertentu yang membutuhkan keahlian spesifik.

Dasar: UU Nomor 20 Tahun 2023 tentang ASN.`,
    },
    {
      tipe: 'pendahuluan',
      judul: 'Gambaran Umum Seleksi ASN dan Tahapan CASN',
      isi: `Seleksi Calon Aparatur Sipil Negara (CASN) memiliki dua jalur utama, CPNS dan PPPK. Keduanya diawali seleksi administrasi, tetapi tahapan berikutnya berbeda.

Pelamaran dilakukan secara daring lewat portal SSCASN (sscasn.bkn.go.id). Pelamar hanya dapat melamar pada 1 jenis pengadaan (PNS atau PPPK), 1 instansi, dan 1 jenis jabatan dalam satu periode tahun anggaran. Menurut Buku Panduan SSCASN, pendaftaran meliputi pembuatan akun, login dan aktivasi Multi-Factor Authentication (MFA), pengisian profil peserta, pendaftaran formasi (memilih formasi, mengunggah dokumen, dan meninjau resume), serta pemantauan pengumuman hasil seleksi administrasi.

Seleksi CPNS secara umum:
1. Seleksi Administrasi: pemeriksaan kesesuaian persyaratan dan dokumen pendaftaran dengan ketentuan yang berlaku.
2. Seleksi Kompetensi Dasar (SKD): menilai kompetensi dasar peserta sesuai standar nasional.
3. Seleksi Kompetensi Bidang (SKB): menilai kompetensi peserta sesuai dengan jabatan atau bidang yang dilamar.

Seleksi PPPK secara umum:
1. Seleksi Administrasi: pemeriksaan kelengkapan dan kesesuaian persyaratan administrasi peserta.
2. Seleksi Kompetensi: menilai kompetensi peserta sesuai kebutuhan jabatan, meliputi Kompetensi Teknis, Kompetensi Manajerial, dan Kompetensi Sosial Kultural.

Kurikulum CPNS dan PPPK dibahas terpisah di dokumen riset yang berbeda; angkatan ini hanya memuat jalur CPNS.`,
    },
    {
      tipe: 'pendahuluan',
      judul: 'Latar Belakang SKD',
      isi: `Seleksi Kompetensi Dasar (SKD) dalam rekrutmen CPNS adalah tahap awal yang krusial untuk menjaring individu berkualitas mengisi jabatan di lingkungan pemerintahan. SKD mengukur kemampuan dan karakteristik dalam diri pelamar berupa pengetahuan, keterampilan, dan perilaku yang menjadi ciri-ciri seorang PNS, melalui Tes Wawasan Kebangsaan (TWK), Tes Intelegensia Umum (TIU), dan Tes Karakteristik Pribadi (TKP). Melalui SKD diharapkan diperoleh calon pegawai yang memiliki integritas, profesionalisme, loyalitas, dan komitmen tinggi terhadap negara dan bangsa.

Landasan hukumnya adalah UU Nomor 20 Tahun 2023 tentang ASN, payung hukum seluruh manajemen ASN termasuk rekrutmen. Untuk pengadaan PNS Tahun Anggaran 2026, ketentuan teknisnya diatur dalam Peraturan Menteri PANRB Nomor 18 Tahun 2026 tentang Pengadaan Pegawai ASN dan Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD Tahun Anggaran 2026. Angkatan ini hanya mengutip Kepmen 674; peraturan menterinya belum dibaca.

SKD dilaksanakan dengan sistem Computer Assisted Test (CAT) untuk meningkatkan objektivitas, efisiensi, dan transparansi. Peserta mengerjakan sejumlah soal dalam waktu terbatas. Hasil SKD menjadi dasar menentukan peserta yang berhak mengikuti SKB: peserta yang memenuhi nilai ambang batas dan berperingkat terbaik, paling banyak tiga kali jumlah kebutuhan jabatan.`,
    },
    {
      tipe: 'persyaratan',
      judul: 'Peserta dan Batas Usia',
      isi: `Rentang usia pelamar pada saat melamar (KEPMENPANRB No. 674 Tahun 2026, Lampiran I huruf D angka 1 huruf a):
- Pelamar CPNS umum: 18 sampai 35 tahun
- Dokter dan dokter gigi dengan kualifikasi pendidikan dokter spesialis dan dokter gigi spesialis: 18 sampai 40 tahun
- Dokter pendidik klinis: 18 sampai 40 tahun
- Dosen, peneliti, dan perekayasa dengan kualifikasi pendidikan doktor: 18 sampai 40 tahun`,
    },
    {
      tipe: 'persyaratan',
      judul: 'Persyaratan Umum',
      isi: `Sesuai KEPMENPANRB No. 674 Tahun 2026, Lampiran I huruf D angka 1, setiap warga negara Indonesia mempunyai kesempatan yang sama untuk melamar menjadi PNS dengan memenuhi persyaratan berikut:
1. Usia paling rendah 18 tahun dan paling tinggi 35 tahun pada saat melamar, dengan pengecualian untuk jabatan tertentu (lihat Peserta dan Batas Usia).
2. Tidak pernah dipidana dengan pidana penjara berdasarkan putusan pengadilan yang sudah mempunyai kekuatan hukum tetap karena melakukan tindak pidana dengan pidana penjara 2 tahun atau lebih.
3. Tidak berkedudukan sebagai calon PNS, PNS, prajurit Tentara Nasional Indonesia, atau anggota Kepolisian Negara Republik Indonesia pada saat melamar.
4. Tidak pernah diberhentikan dengan hormat tidak atas permintaan sendiri atau tidak dengan hormat sebagai PNS, PPPK, prajurit Tentara Nasional Indonesia, anggota Kepolisian Negara Republik Indonesia, atau diberhentikan tidak dengan hormat sebagai pegawai swasta pada saat melamar.
5. Tidak menjadi anggota atau pengurus partai politik atau terlibat politik praktis.
6. Memiliki kualifikasi pendidikan yang sesuai dengan persyaratan jabatan. Lulusan dalam negeri wajib memiliki ijazah dari perguruan tinggi dan/atau program studi yang terakreditasi pada saat kelulusan (dibuktikan dengan tanggal kelulusan pada ijazah); lulusan perguruan tinggi luar negeri wajib memiliki dokumen yang membuktikan kesetaraan kualifikasi pendidikannya.
7. Memiliki kompetensi yang dibuktikan dengan sertifikasi keahlian tertentu yang masih berlaku dari lembaga profesi yang berwenang untuk jabatan yang mempersyaratkan pada saat melamar.
8. Sehat jasmani dan rohani sesuai dengan persyaratan jabatan yang dilamar.
9. Tidak pernah melakukan dan/atau terlibat tindakan pelanggaran seleksi dalam 3 tahun terakhir.
10. Tidak berstatus sebagai pelamar yang sedang mengikuti seleksi pengadaan Pegawai ASN lainnya.
11. Tidak berstatus sebagai peserta lulus seleksi calon ASN yang sedang dalam proses pengusulan penetapan nomor induk pegawai.
12. Persyaratan lain sesuai kebutuhan jabatan yang ditetapkan oleh Pejabat Pembina Kepegawaian (PPK).
13. Bersedia ditempatkan di seluruh wilayah Negara Kesatuan Republik Indonesia atau negara lain yang ditentukan oleh instansi pemerintah.

Pelamar jabatan fungsional Guru juga wajib memiliki kualifikasi pendidikan paling rendah sarjana/diploma empat dan sertifikat pendidik yang linier dengan mata pelajaran yang dilamar serta terdaftar pada pangkalan data kementerian bidang pendidikan dasar dan menengah (Lampiran I huruf E).`,
    },
    {
      tipe: 'persyaratan',
      judul: 'Jenis Kebutuhan dan Persyaratan Khusus',
      isi: `Jenis kebutuhan PNS dibagi menjadi kebutuhan umum dan kebutuhan khusus (KEPMENPANRB No. 674 Tahun 2026, Lampiran I huruf C dan huruf D angka 2).

Kebutuhan khusus Instansi Pusat: putra/putri lulusan terbaik berpredikat dengan pujian (cum laude), penyandang disabilitas, diaspora, putra/putri Papua, dan olahragawan berprestasi. Kebutuhan khusus Instansi Daerah: cum laude, penyandang disabilitas, dan diaspora.

Persyaratan tambahan tiap kebutuhan khusus:
- Cum laude: kualifikasi pendidikan paling rendah sarjana/diploma empat; lulusan dalam negeri berpredikat dengan pujian dari perguruan tinggi dan program studi terakreditasi A/unggul pada saat kelulusan; lulusan luar negeri melampirkan dokumen penyetaraan ijazah dan dokumen yang menyatakan predikat kelulusannya setara dengan cum laude.
- Penyandang disabilitas: melampirkan surat keterangan dokter rumah sakit pemerintah atau Puskesmas tentang jenis dan derajat kedisabilitasan, serta video singkat kegiatan sehari-hari sesuai jabatan yang dilamar. Instansi wajib mengalokasikan paling sedikit 2 persen dari total alokasi kebutuhan PNS yang ditetapkan Menteri. Penyandang disabilitas juga boleh melamar kebutuhan umum atau kebutuhan khusus lain.
- Diaspora: warga negara Indonesia berpaspor RI yang masih berlaku, menetap di luar wilayah RI, dan bekerja sebagai tenaga profesional di bidangnya paling singkat 2 tahun (dibuktikan surat rekomendasi tempat kerja); tidak sedang menempuh pascadoktoral yang dibiayai pemerintah; membuat surat pernyataan bermaterai bebas dari permasalahan hukum dan tidak terafiliasi pada ideologi yang bertentangan dengan Pancasila. Jabatan yang boleh dialokasikan: dosen, peneliti, dan perekayasa (pendidikan paling rendah magister), serta dokter dan dokter pendidik klinis (paling rendah dokter spesialis).
- Putra/putri Papua: melampirkan akta kelahiran atau surat keterangan lahir, dan surat keterangan dari kepala desa atau kepala suku.
- Olahragawan berprestasi: hanya dialokasikan pada Kementerian Pemuda dan Olahraga.`,
    },
    {
      tipe: 'jadwal',
      judul: 'Jadwal Seleksi CPNS TA 2026 (perkiraan)',
      isi: `PERKIRAAN dari riset internal, bukan jadwal resmi. Riset menyusunnya berdasarkan linimasa seleksi sebelumnya. Jadwal resmi ditetapkan oleh PPK dan Ketua Panselnas serta diumumkan melalui SSCASN dan laman resmi tiap instansi. Jangan disampaikan ke peserta sebagai kepastian.

1. Pengumuman Seleksi: 25 November s.d. 9 Desember 2026
2. Pendaftaran Seleksi: 27 November s.d. 21 Desember 2026
3. Seleksi Administrasi: 27 November 2026 s.d. 4 Januari 2027
4. Pengumuman Hasil Seleksi Administrasi: 5 s.d. 8 Januari 2027
5. Masa Sanggah: 9 s.d. 11 Januari 2027
6. Jawab Sanggah: 9 s.d. 13 Januari 2027
7. Pengumuman Pasca Masa Sanggah: 14 s.d. 16 Januari 2027
8. Pemetaan Lokasi SKD CPNS: 17 s.d. 22 Januari 2027
9. Penjadwalan SKD CPNS: 23 s.d. 26 Januari 2027
10. Pengumuman Daftar Peserta, Waktu dan Tempat Seleksi SKD CPNS: 27 Januari s.d. 1 Februari 2027
11. Pelaksanaan SKD CPNS: 2 s.d. 21 Februari 2027
12. Pengolahan Nilai SKD CPNS: 17 s.d. 28 Februari 2027
13. Pengumuman Hasil SKD CPNS: 1 s.d. 7 Maret 2027
14. Pemetaan Titik Lokasi SKB CPNS dengan CAT: 16 s.d. 17 Maret 2027
15. Pemilihan Titik Lokasi SKB CPNS dengan CAT oleh Peserta: 18 s.d. 20 Maret 2027
16. Penjadwalan SKB CPNS dengan CAT: 21 s.d. 23 Maret 2027
17. Pengumuman Daftar Peserta, Waktu dan Tempat SKB CPNS dengan CAT: 24 s.d. 29 Maret 2027
18. Pelaksanaan SKB CPNS: 30 Maret s.d. 6 April 2027
19. Pelaksanaan SKB CPNS Non CAT: 3 s.d. 12 April 2027
20. Pengolahan Nilai Integrasi SKD dan SKB CPNS: 13 s.d. 17 April 2027
21. Pengumuman Hasil Seleksi CPNS: 15 s.d. 20 April 2027
22. Masa Sanggah: 21 s.d. 23 April 2027
23. Jawab Sanggah: 21 s.d. 24 April 2027
24. Pengumuman Seleksi Hasil Sanggah: 25 s.d. 28 April 2027
25. Pengumuman Pasca Masa Sanggah: 29 April s.d. 2 Mei 2027
26. Pengisian DRH NIP CPNS: 3 s.d. 17 Mei 2027`,
    },
    {
      tipe: 'penilaian',
      judul: 'Sistem Penilaian dan Nilai SKD 2024',
      isi: `Sistem penilaian dirancang mengukur kemampuan peserta secara objektif dan adil sesuai kompetensi yang dibutuhkan jabatan. Penilaian tidak hanya menitikberatkan penguasaan pengetahuan, tetapi juga kesesuaian kompetensi peserta dengan tuntutan tugas dan fungsi jabatan yang dilamar.

Prinsip umumnya (riset):
1. Penilaian berbasis kompetensi: mengukur kompetensi yang relevan dengan jabatan, baik teknis maupun pendukung. Hasilnya mencerminkan kesiapan peserta menjalankan tugas jabatan yang dilamar.
2. Penggunaan Computer Assisted Test (CAT): penilaian dilakukan langsung, objektif, dan transparan; intervensi manual diminimalkan dan hasil tes dapat dipantau secara real time.
3. Nilai ambang batas dan peringkat: nilai ambang batas menjadi batas minimal kelulusan pada tahapan tertentu, dan penetapan kelulusan juga mempertimbangkan peringkat peserta berdasarkan nilai yang diperoleh.

Nilai SKD 2024 boleh dipakai (KEPMENPANRB No. 674 Tahun 2026, Lampiran I huruf F angka 6 dan 7). Pelamar pengadaan PNS TA 2026 dapat menggunakan nilai SKD yang diperoleh pada seleksi pengadaan PNS TA 2024 dengan ketentuan:
- melamar di SSCASN dengan NIK yang sama dengan pendaftaran seleksi TA 2024;
- melamar pada jenjang pendidikan yang sama dengan seleksi TA 2024, sedangkan jabatan dan/atau instansinya boleh sama atau berbeda;
- memenuhi nilai ambang batas SKD TA 2026 sesuai jenis kebutuhan yang dilamar, dan dinyatakan lulus seleksi administrasi TA 2026.

Aturan lanjutan:
- Pelamar yang memilih memakai nilai SKD 2024 tidak dapat mengikuti SKD TA 2026. Pelamar yang memilih mengikuti SKD 2026 dinilai berdasarkan hasil SKD 2026.
- Instansi mengumumkan pelamar yang memakai nilai SKD 2024 dan yang mengikuti SKD 2026 dalam pengumuman hasil seleksi administrasi.
- Kedua kelompok pelamar dapat mengikuti SKB paling banyak tiga kali jumlah kebutuhan jabatan setelah memenuhi nilai ambang batas SKD TA 2026 pada jenis kebutuhan yang dilamar dan berperingkat terbaik.
- Pelamar yang memilih mengikuti SKD 2026 dapat memakai nilai itu hanya pada pengadaan PNS berikutnya; bila memilih mengikuti SKD lagi pada pengadaan tersebut, nilai SKD 2026 dinyatakan tidak berlaku.`,
    },
    {
      tipe: 'lainnya',
      judul: 'Perubahan Materi SKD: 2024 ke 2026',
      isi: `Perubahan materi SKD CPNS dari 2024 ke 2026 menurut riset (BAB III) berdasarkan KEPMENPANRB No. 674 Tahun 2026. Materi 2026 sudah resmi (terkonfirmasi); keterangan perubahannya adalah perbandingan tim riset dengan SKD 2024.

TWK
- Nasionalisme, Integritas, Bela Negara: tetap sama.
- Pilar Negara menjadi Empat Konsensus Kebangsaan: hanya ganti nama, materinya sama.
- Bahasa Negara menjadi Bahasa Indonesia: hanya ganti nama, materinya sama.

TIU - Verbal
- Analogi (2024: 2 Kata, Kalimat): DIHAPUS, tidak lagi tercantum di Kepmen 674.
- Silogisme (2024: 2 Premis): dikembangkan menjadi 3 Premis, 2 Premis - Narasi, 3 Premis - Narasi (narasi lebih panjang).
- Penalaran Induktif (Memperkuat/Memperlemah Argumen): BARU sebagai kategori sendiri; di 2024 belum tercantum.
- Analitis (Susunan & Posisi, Urutan & Peringkat, Jadwal, Logika Pernyataan, Distribusi & Kategori, Rute & Jalur): tetap sama.

TIU - Numerik
- Deret Angka (2024: 1 Towew, 2 Towew, 3 Towew, Hijab, Template, Campuran, Fibonacci): dikembangkan; ditambah Matriks Deret dan Pola Bilangan Tabel. Deret angka klasik lebih jarang muncul tetapi tetap ada.
- Berhitung (2024: Operasi Hitung - Pecahan Sederhana): dikembangkan; ditambah Perkalian Setara dan Pembagian Setara.
- Soal Cerita (2024: Rata-rata, Perbandingan Senilai dan Berbalik, Polemik Proyek, JKW, VDW, Tabel, Aritmatika Sosial): menjadi Tabel Pernyataan - Kombinasi Pernyataan, Tabel Pernyataan - Kombinasi Optimal, dan Kecukupan Data - Soal Cerita. Materi soal cerita masih terpakai, tetapi bentuk soalnya berkembang.
- Perbandingan Kuantitatif (2024: Hubungan 2 Variabel dan Tabel - Berhitung, Hubungan 2 Variabel dan Tabel - Soal Cerita): menjadi Kecukupan Data - Aljabar dan Kecukupan Data - Bilangan. Bentuk soal dirombak.

TIU - Figural
- Ketidaksamaan: DIHAPUS.
- Analogi dan Serial: tetap sama.
- Penalaran Matriks (Figural 9 Kotak): hanya dipisahkan; di 2024 disatukan dengan Figural Serial.

TKP
- Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Teknologi Informasi dan Komunikasi, Profesionalisme, Anti Radikalisme: semuanya tetap sama.`,
    },
    {
      tipe: 'lainnya',
      judul: 'TKP: Taksonomi Bloom untuk Penyusun Soal',
      isi: `Panduan produksi TKP memakai Taksonomi Bloom untuk menentukan jenjang berpikir tiap soal. Tiap contoh soal di panduan itu mencantumkan Level Bloom dan Tingkat Kesulitan.

- C1 Mengingat (Mudah): mengenali atau menyebutkan kembali informasi dasar yang eksplisit. Hindari kosakata terlalu asing agar soal tidak terasa sulit secara tidak proporsional.
- C2 Memahami (Sedang): memahami makna, konsep, atau hubungan, bukan sekadar hafalan. Pengecoh boleh mulai mirip, tetapi tidak terlalu menjebak.
- C3 Menerapkan (Sulit): memakai konsep, aturan, atau prinsip pada konteks baru dan perlu beberapa langkah. Pastikan data cukup dan tidak ada lebih dari satu jawaban benar.
- C4 Menganalisis (HOTS): menguraikan informasi, membandingkan unsur, menemukan hubungan sebab-akibat atau pola tersembunyi. HOTS utama; pengecoh kuat tetapi harus bisa dieliminasi dengan alasan logis.
- C5 Mengevaluasi (HOTS): menimbang dan memilih opsi paling tepat berdasarkan kriteria. Beberapa opsi tampak benar, hanya satu yang paling tepat; hindari opsi yang sama-sama benar tanpa pembeda jelas.
- C6 Menciptakan (HOTS): pada pilihan ganda, memilih rancangan, strategi, susunan, atau solusi terbaik yang dibangun dari beberapa informasi. Dipakai selektif.

Catatan penting: level Bloom bukan satu-satunya penentu kesulitan. Panjang stimulus, kejelasan perintah, kompleksitas data, jumlah langkah, keabstrakan konsep, dan kualitas pengecoh ikut menentukan. Soal C1 bisa sulit bila istilahnya terlalu asing, sedangkan soal C4 atau C5 bisa terlalu mudah bila pola jawabannya terlalu terlihat.

Rentang Bloom dan tingkat kesulitan tiap materi pokok ada di item tiap aspek (Pelayanan Publik sampai Anti Radikalisme).`,
    },
    {
      tipe: 'lainnya',
      judul: 'TKP: Aspek Pelayanan Publik',
      isi: `Mengukur orientasi peserta dalam memberikan layanan yang dapat diakses, adil, jelas, cepat, aman, akuntabel, dan berorientasi pada kebutuhan masyarakat. Yang diuji tidak terbatas pada keramahan: petugas yang ramah tetapi memberi informasi salah, melanggar prosedur, atau tidak adil tetap berkualitas rendah.

Hierarki penilaian respons (urutan filter untuk menentukan skor):
1. Legalitas dan integritas: pelanggaran serius tidak boleh menjadi skor 5 meskipun tampak membantu.
2. Hak, keselamatan, dan keadilan: pilih kasih, manipulasi antrean, atau diskriminasi menurunkan skor.
3. Orientasi pada kebutuhan: respons solutif lebih tinggi daripada yang pasif atau sekadar mengalihkan.
4. Empati dan komunikasi: memperkuat skor, tetapi tidak menggantikan solusi.
5. Efektivitas dan keberlanjutan: perbaikan akar masalah lebih tinggi daripada tindakan kosmetik.
6. Akuntabilitas dan tindak lanjut: eskalasi atau koordinasi yang tepat menaikkan skor bila memang diperlukan.

Prinsip kunci: respons terbaik hampir selalu memadukan dua sisi, yaitu tetap patuh dan adil tetapi aktif membantu. Hindari pasangan semu "taat aturan tetapi tidak peduli" versus "peduli tetapi melanggar aturan"; opsi skor 5 harus menunjukkan cara membantu tanpa mengorbankan integritas.

Lima materi pokok (rentang Bloom; tingkat kesulitan; fokus dan contoh konflik):
1.1 Konsep Dasar dan Ruang Lingkup (C2-C5; Sedang-HOTS): tujuan layanan, pihak yang dilayani, partisipasi, pengaduan, perbaikan berkelanjutan; target internal versus kebutuhan masyarakat. Indikator: orientasi pengguna, partisipasi, keberlanjutan, keterhubungan layanan.
1.2 Prinsip dan Standar (C3-C5; Sedang-HOTS): SOP, syarat, waktu, biaya, transparansi, akuntabilitas, kepastian proses; kepatuhan prosedur versus kemudahan layanan. Prinsip penilaian: kepastian dan legalitas, keterbukaan, akuntabilitas, kesetaraan, ketepatan waktu, kemudahan akses, keamanan dan kerahasiaan.
1.3 Pelayanan Prima dan Kepuasan (C3-C5; Sedang-HOTS): empati, komunikasi, respons cepat, service recovery, pengelolaan emosi; warga marah, sistem lambat, atau informasi tidak jelas. Kesalahan umum penyusun: menjadikan "meminta maaf" otomatis skor 5, menilai ketegasan sebagai kasar, memberi skor tinggi pada janji yang tidak realistis.
1.4 Adil, Inklusif, dan Tidak Diskriminatif (C3-C5; Sedang-HOTS): kesetaraan, akomodasi layak, akses kelompok rentan, anti-favoritisme; loket prioritas, hambatan disabilitas, atau kesenjangan digital. Akomodasi tidak boleh menjadi perlakuan istimewa karena kedekatan, tekanan, jabatan, atau kemampuan ekonomi.
1.5 Pengambilan Keputusan (C4-C6; Sulit-HOTS): analisis risiko, urgensi, kewenangan, koordinasi, diskresi yang sah; situasi darurat, aturan berubah, atau dokumen bermasalah. Bentuk paling kuat untuk soal TKP: semua opsi tampak masuk akal, hanya satu yang paling lengkap dan proporsional.`,
    },
    {
      tipe: 'lainnya',
      judul: 'TKP: Aspek Jejaring Kerja',
      isi: `Kemampuan membangun dan memelihara hubungan profesional yang dilandasi tujuan bersama, kepercayaan, komunikasi terbuka, saling menghargai, pertukaran informasi atau sumber daya yang tepat, serta komitmen tindak lanjut. Mencakup hubungan di dalam tim maupun lintas unit, organisasi, sektor, komunitas, dan pemangku kepentingan lain.

Hierarki penilaian respons (urutan filter untuk menentukan skor):
1. Integritas dan batas etis: relasi, data, dan koneksi dipakai secara sah, transparan, dan tanpa konflik kepentingan; penyalahgunaan relasi tidak boleh bernilai tinggi.
2. Tujuan dan kepentingan bersama: respons yang terlalu individualistis atau berpihak menurunkan skor.
3. Kepercayaan dan penghargaan: mempermalukan, menekan, atau mengabaikan pihak lain menurunkan skor.
4. Komunikasi dan informasi: informasi akurat, relevan, dibagikan ke pihak yang tepat lewat saluran yang sesuai; menahan, menyebarkan selektif, atau membagikan data tanpa verifikasi menurunkan skor.
5. Koordinasi dan kejelasan peran: kolaborasi tanpa pembagian peran mudah menjadi simbolik dan tidak produktif.
6. Efektivitas dan keberlanjutan: solusi bersama dan mekanisme evaluasi lebih tinggi daripada tindakan sesaat.

Prinsip kunci: respons terbaik bukan selalu yang paling formal atau paling akrab. Nilai tinggi muncul ketika peserta memilih cara yang tepat untuk pihak, masalah, waktu, dan risiko: langsung tetapi sopan, terbuka tetapi menjaga kerahasiaan, kolaboratif tetapi tetap jelas peran dan tanggung jawabnya.

Empat materi pokok (rentang Bloom; tingkat kesulitan; fokus dan contoh konflik):
2.1 Konsep Dasar dan Prinsip (C2-C5; Sedang-HOTS): tujuan bersama, kepercayaan, kesetaraan, timbal balik, keterbukaan, etika, akuntabilitas; pihak belum percaya, hubungan terlalu formal, atau kerja sama berat sebelah. Panduan tidak memuat contoh soal untuk materi ini.
2.2 Komunikasi, Koordinasi, dan Berbagi Informasi (C3-C5; Sedang-HOTS): komunikasi langsung, mendengar aktif, akses informasi, verifikasi data, kanal, waktu, kejelasan peran; data terlambat, informasi tidak merata, rapat tidak efektif, atau salah koordinasi. Pembeda skor 5 dan 4: skor 5 membagikan informasi lewat kanal bersama kepada semua pihak relevan dan menyediakan ruang klarifikasi, sedangkan skor 4 hanya menjangkau sebagian pihak atau belum memberi kepastian.
2.3 Kolaborasi dan Penyelesaian Masalah dalam Tim (C3-C5; Sedang-HOTS): partisipasi, pembagian tugas, mediasi, keputusan bersama, dukungan, umpan balik, tanggung jawab kolektif; konflik, anggota pasif, dominasi, beban tidak seimbang, atau target terlambat. Respons skor tinggi menggali fakta, memediasi secara objektif, memperjelas peran, dan meninjau kapasitas; pengecoh umum: menyalahkan, mengambil alih tugas, atau memaksakan keputusan.
2.4 Pengembangan Hubungan Kerja dan Kemitraan Produktif (C3-C5; Sedang-HOTS): pemetaan mitra, manfaat timbal balik, pemanfaatan jejaring secara etis, pemeliharaan relasi, evaluasi, keberlanjutan. Tahap kemitraan: pemetaan, pendekatan, perancangan, pelaksanaan, pemeliharaan, evaluasi.`,
    },
    {
      tipe: 'lainnya',
      judul: 'TKP: Aspek Sosial Budaya',
      isi: `Kompetensi memahami dan merespons keragaman nilai, norma, identitas, kebiasaan, kelompok, dan perubahan sosial secara terbuka, adil, empatik, serta konstruktif. Terlihat dari tindakan nyata dalam interaksi, bukan dari pernyataan bahwa seseorang toleran atau menghargai budaya.

Empat materi pokok (rentang Bloom; tingkat kesulitan; fokus dan contoh konflik):
3.1 Konsep Dasar, Unsur, dan Struktur Sosial Budaya (C2-C4; Sedang-HOTS): nilai, norma, adat, kebiasaan, identitas, peran sosial, lembaga sosial, struktur sosial, hubungan antarkelompok; salah memahami norma lokal, benturan peran formal dan informal, atau perbedaan adat. Bukan hafalan istilah sosiologi, tetapi kemampuan membaca struktur sosial sebelum bertindak. Indikator: membedakan penghormatan budaya dari kepatuhan buta, menghindari generalisasi kelompok, memahami makna simbolik sebelum menilai.
3.2 Adaptasi dalam Masyarakat Majemuk (C3-C5; Sulit-HOTS): keterbukaan, toleransi, penyesuaian komunikasi, bahasa, tata krama, kebiasaan, fleksibilitas; masuk lingkungan baru, kesulitan memahami bahasa lokal, atau tuntutan mengikuti tata cara setempat. Pembeda: adaptasi (mencari informasi, bertanya dengan sopan, menyesuaikan secara proporsional, tetap menjaga aturan dan keselamatan) versus penyeragaman (memaksakan cara sendiri atau mengikuti semua kebiasaan tanpa batas).
3.3 Empati, Kepedulian, dan Harmoni Sosial (C3-C5; Sulit-HOTS): empati, kepedulian, dukungan sosial, inklusivitas, partisipasi setara, nondiskriminasi, perlindungan martabat; kelompok minoritas tersisih, rekan didiskriminasi, atau stereotip. Tingkatan respons empatik: empati pasif (belum cukup untuk skor tinggi), dukungan personal, intervensi kelompok, perbaikan sistem (cocok untuk skenario pimpinan atau kebijakan).
3.4 Perubahan Sosial Budaya dan Penyelesaian Konflik (C4-C6; HOTS): perubahan nilai, modernisasi, pelestarian budaya, dialog, musyawarah, mediasi, integrasi sosial; konflik antargenerasi, penolakan perubahan, atau pembangunan yang berbenturan dengan nilai lokal. Urutan penyelesaian konflik: stabilisasi, klarifikasi, dialog, keputusan, tindak lanjut.`,
    },
    {
      tipe: 'lainnya',
      judul: 'TKP: Aspek Teknologi Informasi dan Komunikasi',
      isi: `Kemampuan menggunakan, mempelajari, dan mengelola teknologi secara produktif, aman, etis, adaptif, dan bertanggung jawab. Terlihat dari kualitas keputusan ketika teknologi memberi peluang sekaligus risiko, bukan dari banyaknya aplikasi yang dikuasai.

Tiga materi pokok (rentang Bloom; tingkat kesulitan; fokus dan contoh konflik):
4.1 Konsep Dasar dan Pemanfaatan TIK dalam Pekerjaan (C2-C6; Sedang-HOTS): efisiensi, produktivitas, akurasi, pemilihan teknologi, kolaborasi digital, otomatisasi, validasi hasil, kesinambungan pekerjaan; memilih cara manual atau digital, aplikasi yang belum teruji, hasil otomatisasi tidak akurat, atau sistem antarunit tidak terintegrasi. Yang diuji ketepatan memilih alat, bukan langkah teknis aplikasi. Kesalahan umum: memakai alat terbaru hanya karena canggih, mengejar kecepatan tanpa verifikasi, menerima keluaran aplikasi atau AI tanpa validasi.
4.2 Adaptasi terhadap Perubahan Teknologi (C3-C6; Sulit-HOTS): pembelajaran mandiri, kesiapan berubah, penerapan bertahap, pendampingan, berbagi pengetahuan, pengelolaan resistensi, evaluasi; pegawai menolak sistem baru, kemampuan digital tidak merata, atau perubahan tanpa pelatihan. Spektrum adaptasi: memahami, belajar, mencoba terkontrol, berbagi dan mendampingi, mengelola transisi, mengevaluasi. Pengecoh umum: menunggu instruksi, menolak karena cara lama masih berjalan, memaksa semua beralih, mencoba pada data penting tanpa izin.
4.3 Etika, Keamanan, dan Tanggung Jawab Digital (C2-C6; Sedang-HOTS): privasi, kerahasiaan, keamanan akses, verifikasi informasi, etika bermedia, perlindungan data, pelaporan insiden, akuntabilitas digital; phishing, berbagi kata sandi, aplikasi tidak resmi, kebocoran data, atau penggunaan AI tanpa verifikasi. Fokusnya bukan teknik keamanan siber, tetapi mengenali risiko, membatasi tindakan, melapor lewat jalur yang tepat, menjaga bukti, dan mencegah pengulangan. Dimensi: kerahasiaan, integritas, ketersediaan, privasi dan minimalisasi, jejak dan akuntabilitas, etika komunikasi, penggunaan AI atau otomatisasi.`,
    },
    {
      tipe: 'lainnya',
      judul: 'TKP: Aspek Profesionalisme',
      isi: `Kemampuan menjalankan peran berdasarkan kompetensi, standar, etika, tanggung jawab, dan orientasi mutu. Profesional tidak hanya mencapai hasil, tetapi memastikan caranya dapat dipertanggungjawabkan, menghormati pihak lain, menjaga kepentingan organisasi, dan terus memperbaiki kemampuan serta sistem kerja.

Komponen penilaian utama: standar dan etika; tanggung jawab; akuntabilitas; disiplin; mutu kinerja; penyelesaian masalah; pengembangan kompetensi.

Profesionalisme bukan: kepatuhan buta kepada atasan ketika instruksi bertentangan dengan standar; mengejar kesempurnaan sampai pekerjaan terlambat; mengambil semua tugas sendiri agar terlihat mampu; melaporkan setiap kesalahan kecil secara formal tanpa klarifikasi; menjaga citra dengan menutup-nutupi masalah; menilai kinerja hanya dari kesibukan atau jam kerja panjang.

Tiga materi pokok (rentang Bloom; tingkat kesulitan; fokus dan contoh konflik):
5.1 Konsep Dasar, Ciri, dan Etika Profesional (C2-C5; Sedang-HOTS): integritas kerja, objektivitas, ketelitian, etika komunikasi, batas kewenangan, kerahasiaan, kepatuhan terhadap standar, kepercayaan profesional; diminta menyetujui dokumen yang belum diperiksa, menemukan kesalahan rekan senior, menghadapi konflik kepentingan, atau diminta membagikan informasi rahasia. Inti penilaian: konsistensi antara nilai, proses, dan hasil.
5.2 Tanggung Jawab, Akuntabilitas, dan Disiplin Kerja (C3-C5; Sedang-HOTS): komitmen, disiplin, ketepatan waktu, prioritas, transparansi, pertanggungjawaban, kepatuhan prosedur, delegasi, tindak lanjut; tenggat terancam, rekan melanggar disiplin, kesalahan kerja, atau beberapa tugas mendesak sekaligus. Tanggung jawab berfokus pada siapa yang harus bertindak, akuntabilitas pada bagaimana keputusan dapat dibuktikan, disiplin pada konsistensi menjalankan kewajiban dan aturan.
5.3 Kualitas Kinerja, Penyelesaian Masalah, dan Pengembangan Kompetensi (C3-C6; Sedang-HOTS): orientasi mutu, pemecahan masalah, adaptabilitas, efisiensi, pemanfaatan sumber daya, pembelajaran, umpan balik, pembinaan, perbaikan berkelanjutan; perangkat kerja bermasalah, sumber daya terbatas, kualitas hendak dikurangi, atau kesalahan yang sama terus berulang. Siklus penyelesaian masalah: klarifikasi, analisis, prioritas, tindakan, kendali, belajar.`,
    },
    {
      tipe: 'lainnya',
      judul: 'TKP: Aspek Anti Radikalisme',
      isi: `Kemampuan menjaga kehidupan bersama yang damai, setara, plural, dan taat aturan melalui pencegahan serta respons terhadap intoleransi sistematis, dehumanisasi, propaganda kebencian, pemaksaan, pembenaran kekerasan, perekrutan, dan tindakan yang mengancam hak atau keselamatan orang lain.

Komponen penilaian utama: ketepatan identifikasi (membedakan fakta, dugaan, kritik, intoleransi, propaganda, dan ancaman); proporsionalitas; keselamatan; non-diskriminasi; kewenangan; pencegahan; komunikasi.

Anti radikalisme bukan: membungkam perbedaan pendapat atau kritik yang disampaikan damai; menyimpulkan seseorang berbahaya hanya dari agama, suku, ras, pakaian, nama, atau komunitas; menyebarkan ulang konten provokatif; menghadapi kelompok atau akun berisiko seorang diri; melaporkan setiap pernyataan yang tidak disukai tanpa verifikasi; mengandalkan tindakan represif ketika dialog masih memadai; memaksakan dialog ketika ada ancaman nyata.

Empat materi pokok (rentang Bloom; tingkat kesulitan; fokus):
6.1 Konsep Dasar Anti Radikalisme (C2-C5; Sedang-HOTS): toleransi, persatuan, penghormatan hak, nondiskriminasi, penolakan kekerasan, moderasi, keadilan, dan pembedaan kritik dari intoleransi.
6.2 Ciri-Ciri dan Bentuk Paparan Radikalisme (C2-C5; Sedang-HOTS): ujaran kebencian, dehumanisasi, propaganda, intoleransi, pembenaran kekerasan, perekrutan, tekanan kelompok, konten provokatif. Identifikasi dilihat dari isi pesan, pola komunikasi, tekanan kelompok, perilaku digital, dan dampak; satu unggahan ambigu, keanggotaan komunitas yang sah, atau sekadar mengikuti akun bukan bukti yang cukup.
6.3 Sikap Pencegahan dan Penolakan terhadap Radikalisme (C3-C5; Sulit-HOTS): klarifikasi, edukasi, dialog, penolakan tegas, perlindungan pihak terdampak, penghentian penyebaran, dokumentasi, pelaporan yang proporsional. Urutan respons: cermati, lindungi, pilih cara, tindak lanjut, evaluasi.
6.4 Respons terhadap Radikalisme di Lingkungan Kerja, Sosial, dan Digital (C3-C6; Sulit-HOTS): penilaian risiko, kekuatan bukti, pengulangan, keselamatan, kewenangan, koordinasi, moderasi digital, perlindungan pelapor, eskalasi resmi. Dialog atau klarifikasi lebih tepat bila informasi masih ambigu, perilaku baru terjadi sekali, dan peserta aman untuk berbicara; pelaporan atau eskalasi lebih tepat bila ada ancaman, ajakan pemaksaan atau kekerasan, perilaku berulang atau terorganisasi, atau peserta tidak berwenang.`,
    },
    {
      tipe: 'lainnya',
      judul: 'Simulasi CAT SKD',
      isi: `Simulasi CAT SKD CPNS yang dirujuk riset:
- Simulasi CAT BKN: https://cat.bkn.go.id/simulasi/ujian_peserta
- Simulasi CAT Figma: prototipe CAT di Figma (tautannya ada di dokumen riset)`,
    },
    {
      tipe: 'lainnya',
      judul: 'Tujuan, Metode, dan Evaluasi Pembelajaran',
      isi: `Tujuan pembelajaran umum: peserta mampu memahami, menganalisis, dan mengaplikasikan konsep-konsep kunci yang diujikan dalam SKD 2026 untuk memenuhi nilai ambang batas setiap subtes (TWK, TIU, dan TKP) dan bersaing secara peringkat dalam simulasi CAT SKD.

Tujuan pembelajaran khusus, peserta mampu:
1. Mengidentifikasi kompetensi inti pada TWK, TIU, dan TKP.
2. Menganalisis pola-pola soal CAT SKD berdasarkan tingkat kesulitan dan kategori yang diujikan.
3. Mengaplikasikan strategi pengerjaan soal secara efektif untuk mengoptimalkan waktu dalam simulasi CAT SKD.
4. Mengevaluasi hasil simulasi sebelumnya untuk mengembangkan pendekatan belajar yang lebih efektif.

Metode pembelajaran, dua pendekatan:
1. Synchronous: pembelajaran langsung atau waktu nyata (real-time) lewat konferensi video seperti Zoom atau Google Meet, dengan metode ceramah, latihan, dan diskusi.
2. Asynchronous: pembelajaran tidak langsung memakai video pembelajaran, dengan metode ceramah.

Evaluasi, tiga sasaran:
1. Evaluasi program: mengukur keberhasilan dan efektivitas program pembelajaran (sejauh mana tujuan tercapai dan area apa yang perlu diperbaiki). Memakai kuesioner yang dibagikan di akhir pembelajaran dan diisi oleh peserta dan pengajar.
2. Evaluasi pengajar: mengidentifikasi kekuatan dan kelemahan pengajar serta memberi masukan untuk pengembangan profesional. Memakai kuesioner di akhir pembelajaran yang diisi oleh peserta.
3. Evaluasi peserta: mengukur sejauh mana peserta mencapai tujuan pembelajaran, lewat latihan soal dan try out untuk menguji pemahaman. Tipe soal SKD dan contoh soal disesuaikan dengan yang asli supaya peserta mendapat pengalaman langsung lewat simulasi.`,
    },
  ],
  tahapan: [tahapAdministrasi, tahapSkd, tahapSkb],
  sumber: [
    {
      jenis: 'resmi',
      judul: 'KEPMENPANRB No. 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD Tahun Anggaran 2026',
      url: 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf',
      tanggalAkses: '2026-11-30',
      keandalan: 'resmi',
      catatan:
        'Ditetapkan 20 November 2026. Dibaca langsung dari salinan PDF-nya: Lampiran I huruf C sampai H ' +
        '(kebutuhan, persyaratan, SKD, SKB) dan Lampiran II (nilai ambang batas SKD). Dasar seluruh ketentuan ' +
        'seleksi di angkatan ini.',
    },
    {
      jenis: 'internal',
      judul: 'JadiASN - Riset Seleksi CPNS 2026',
      tanggalAkses: '2026-11-30',
      keandalan: 'resmi',
      catatan:
        'Dokumen Product Management, PT Cerebrum Edukanesia Nusantara, November 2026 (tab "New: Kisi-Kisi 2026"). ' +
        'Dasar gambaran ASN, rincian kisi-kisi, perubahan materi dari 2024, dan jadwal. Jadwal seleksi TA 2026 ' +
        'di dalamnya adalah PERKIRAAN; ketentuan lainnya sudah dicocokkan dengan Kepmen 674.',
    },
    {
      jenis: 'internal',
      judul: 'Product Knowledge Kisi-Kisi SKD 2026',
      tanggalAkses: '2026-11-30',
      keandalan: 'asumsi',
      catatan:
        'Presentasi internal berisi 44 contoh soal per materi kisi-kisi 2026 beserta pembahasannya. 40 butir dipasang ' +
        '(TWK 10, TIU 24, TKP 6); 4 butir berlabel "Format lama" tidak dipasang. Berstatus draft sampai ditelaah tim. ' +
        'Kunci analitis-jadwal memakai A (pembahasan membuktikan A; tabel riset menulis C).',
    },
    {
      jenis: 'internal',
      judul: 'Panduan Produksi TKP SKD CPNS',
      tanggalAkses: '2026-10-15',
      keandalan: 'resmi',
      catatan:
        'PT Cerebrum Edukanesia Nusantara, 2026. Sumber kisi-kisi dan ringkasan aturan produksi enam aspek TKP; ' +
        'tetap dipakai karena enam aspek tidak berubah di Kepmen 674.',
    },
    {
      jenis: 'internal',
      judul: 'SKD Generator - mapping SKD (skd-mapping.json)',
      tanggalAkses: '2026-11-05',
      keandalan: 'resmi',
      catatan:
        'Mapping SKD 2027.xlsx (sheet "1 TO 0 Latsol" dan rotasi tiga paket) yang dibaca SKD Generator: 57 chapter, 37 di antaranya ' +
        'berkuota (TWK 30, TIU 35, TKP 45 soal per paket). Disusun sebelum Kepmen 674 terbit; dipakai apa adanya untuk mapping dan ' +
        'susunan paket contoh soal SKD, dengan nama materi disesuaikan ke 2026. Dua tipe TIU di dalamnya (Analogi 2 Kata dan ' +
        'Figural Ketidaksamaan) sudah tidak ada di kisi-kisi 2026.',
    },
    {
      jenis: 'internal',
      judul: 'SKD Generator - 12 dokumen tryout',
      tanggalAkses: '2026-11-05',
      keandalan: 'asumsi',
      catatan:
        'Contoh tryout internal: 12 dokumen tim yang diterima SKD Generator (312 soal: TWK 90, TIU 87, TKP 135; satu dokumen versi awal ' +
        'tidak dihitung). Berstatus draf sampai ditelaah tim. Sumber 51 dari 110 soal paket contoh SKD (TWK 30 dan TIU 21). Angka ketersediaan SIADU tidak dihitung.',
    },
    {
      jenis: 'internal',
      judul: 'SKD Generator - kasus TKP orisinal dan mesin figural',
      tanggalAkses: '2026-11-05',
      keandalan: 'asumsi',
      catatan:
        'SKD Generator (HEAD 3d4e92e, ada perubahan yang belum di-commit), seed PK-SKD-2027-PAKET-2. ' +
        'Sumber 45 soal TKP (kasus orisinal data/tkp-kasus; skor 1 sampai 5 adalah skor rubrik latihan, bukan skor dokumen tryout) ' +
        'dan 14 soal TIU buatan mesin generator (5 silogisme, 1 analogi dua kata, 8 figural). Belum ditelaah ahli.',
    },
    {
      jenis: 'resmi',
      judul: 'PERMENPANRB No. 18 Tahun 2026 tentang Pengadaan Pegawai Aparatur Sipil Negara',
      tanggalAkses: '2026-11-30',
      keandalan: 'resmi',
      catatan:
        'Hanya disebut sebagai peraturan yang dirujuk Kepmen 674 (Mengingat angka 9; Lampiran I huruf H angka 1: pengolahan hasil akhir). ' +
        'Isinya belum dibaca dan tidak dikutip di angkatan ini.',
    },
    {
      jenis: 'resmi',
      judul: 'UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara',
      keandalan: 'resmi',
      catatan:
        'Dasar sistem merit serta pengertian ASN, PNS, dan PPPK. Dikutip lewat riset dan Kepmen 674; dokumen aslinya belum diperiksa.',
    },
  ],
};
