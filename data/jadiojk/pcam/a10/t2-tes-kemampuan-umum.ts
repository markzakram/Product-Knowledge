import type { Tahapan } from '@/lib/skema';
import {
  contohBahasaInggris,
  contohPengetahuanSjk,
  contohPenalaranDeduktif,
  contohPenalaranInduktif,
} from './contoh-tku-generator';

/**
 * Tes Kemampuan Umum PCAM 10 (Tahap 2).
 *
 * Disusun dari bahan internal tim, bukan dari pengumuman resmi OJK:
 *   - nama subtes, chapter, bentuk soal, navigasi, urutan soal, sistem penilaian, dan
 *     kebutuhan soal dari Mapping Tahap 2 PCAM 10 OJK (10 paket tryout dan 5 paket latsol
 *     per kelompok);
 *   - jumlah soal dan waktu dari Mapping yang sama: Induktif 15 soal 18 menit, Deduktif
 *     12 soal 18 menit, Bahasa Inggris 12 soal 15 menit, Pengetahuan SJK 50 soal 60 menit.
 *     Tabel Materi Pembelajaran di dokumen riset sebelumnya menulis Bahasa Inggris 30 soal
 *     25 menit; angka itu diganti dengan angka Mapping;
 *   - bentuk interaktif dari Blueprint Penalaran Induktif, Blueprint Penalaran Deduktif,
 *     Blueprint Bahasa Inggris, dan Rancangan Fitur TKU;
 *   - contoh soal dari satu paket Tes OJK Generator Tahap 2 (contoh-tku-generator.ts).
 *
 * Tanpa waktuBersama: tidak ada sumber yang menyebut keempat subtes dikerjakan dalam satu
 * sesi, jadi waktu tiap subtes dijumlahkan. Mapping tidak menyebut navigasi dan urutan soal
 * Penalaran Deduktif; hal itu ditulis "belum ditentukan". Jumlah soal tersedia (tersedia)
 * sengaja tidak diisi, seperti Tahap 1.
 */
export const tahapTku: Tahapan = {
  kode: 'tku',
  nama: 'Tes Kemampuan Umum (TKU)',
  deskripsi:
    'Empat subtes: Penalaran Induktif (tes interaktif: Fill Shape dan Drag the Line) 15 soal 18 menit; ' +
    'Penalaran Deduktif (tes interaktif: Calendar, Room, Timeline, Badges, Timeslot) 12 soal 18 menit; ' +
    'Bahasa Inggris (pilihan ganda) 12 soal 15 menit; Pengetahuan Sektor Jasa Keuangan (pilihan ganda) ' +
    '50 soal 60 menit. Jumlah soal, waktu, dan sistem penilaian mengikuti Mapping Tahap 2 PCAM 10 OJK ' +
    'yang disusun tim, bukan pengumuman resmi. Tabel riset awal menulis Bahasa Inggris 30 soal 25 menit; ' +
    'angka itu diganti dengan 12 soal 15 menit dari Mapping. Khusus jalur MLE, bisa ada tambahan tes ' +
    'kemampuan bidang tergantung kebijakan penyelenggara.',
  status: 'indikasi',
  subtes: [
    {
      kode: 'induktif',
      nama: 'Tes Penalaran Induktif',
      jumlahSoal: 15,
      waktuMenit: 18,
      formatKetentuan:
        'Tes interaktif (SHL Induktif Interaktif), bukan pilihan ganda. Fill Shape: peserta mengamati perubahan warna dari Gambar 1 sampai Gambar 4 lalu mewarnai tiap bidang Gambar 5 (putih, hijau, atau ungu). Drag the Line (Node Arrow Navigation): peserta menarik garis dari simpul terakhir ke simpul berikutnya sampai semua simpul terpakai tepat sekali; garis awalan sudah terkunci. Navigasi: Disable; urutan soal: Random Full (acak penuh).',
      penilaian:
        'Nilai subtes = (jumlah soal benar) / (jumlah seluruh soal) × 100. Nilai Tahap 2 (TKU) = rata-rata nilai keempat subtes. Tanpa skor parsial: tiap soal benar atau salah, soal interaktif benar hanya bila jawabannya tepat seluruhnya. Ini rancangan tim dari Mapping Tahap 2 PCAM 10 OJK, bukan ketentuan resmi OJK.',
      catatan:
        'Contoh soal: 15 soal bentukan Tes OJK Generator Tahap 2 (paket TO-01, benih pcam-10), sebanyak tes sesungguhnya: Fill Shape 7 dan Drag the Line 8. Soal tampil lewat gambar keadaan awal dan jawabannya ditulis sebagai isian singkat; kondisi akhir dan visual pembahasan ada di pembahasan. Bukan soal ujian sungguhan. Validator generator menghitung ulang tiap butir dan semuanya lulus, tetapi kunci dan pembahasan berstatus draft sampai diperiksa tim akademik.',
      materi: [
        { nama: 'Fill Shape - Six-pointed Star', catatan: '2 soal per paket tryout, 3 soal per paket latsol' },
        { nama: 'Fill Shape - Square', catatan: '2 soal per paket tryout, 3 soal per paket latsol' },
        { nama: 'Fill Shape - Inverted Pentagram', catatan: '2 soal per paket tryout, 2 soal per paket latsol' },
        { nama: 'Fill Shape - Triangle', catatan: '1 soal per paket tryout, 2 soal per paket latsol' },
        { nama: 'Drag the Line - 2 Character', catatan: '1 soal per paket tryout, 2 soal per paket latsol' },
        { nama: 'Drag the Line - 3 Character', catatan: '3 soal per paket tryout, 3 soal per paket latsol' },
        { nama: 'Drag the Line - 4 Character', catatan: '2 soal per paket tryout, 3 soal per paket latsol' },
        { nama: 'Drag the Line - Special Character', catatan: '2 soal per paket tryout, 2 soal per paket latsol' },
      ],
      mapping: [
        {
          tipe: 'tryout',
          paket: 10,
          soalPerPaket: 15,
          dibutuhkan: 150,
          catatan: 'Mapping Tahap 2 PCAM 10 OJK: 10 paket tryout, tiap paket 15 soal menurut rincian per chapter di daftar materi. Jumlah soal yang sudah tersedia belum dihitung.',
        },
        {
          tipe: 'latsol',
          paket: 10,
          soalPerPaket: 10,
          dibutuhkan: 100,
          catatan: 'Mapping Tahap 2 PCAM 10 OJK: 5 paket latsol untuk tiap kelompok Soal Induktif - Fill Shape dan Soal Induktif - Drag the Line; tiap paket latsol 10 soal 10 menit. Jumlah soal yang sudah tersedia belum dihitung.',
        },
      ],
      contoh: contohPenalaranInduktif,
    },
    {
      kode: 'deduktif',
      nama: 'Tes Penalaran Deduktif',
      jumlahSoal: 12,
      waktuMenit: 18,
      formatKetentuan:
        'Tes interaktif (SHL Deduktif Interaktif), bukan pilihan ganda: Calendar Date Selection (memilih tanggal pada kalender), Place and Room Allocations (menempatkan orang ke ruangan), Timeline Scheduling (memilih waktu pada garis waktu), Logical Ranking atau Badges (memasangkan nomor lencana ke tiap nama), dan Timeslot Scheduling (menempatkan kegiatan pada papan jadwal). Navigasi dan urutan soal untuk subtes ini belum ditentukan di Mapping.',
      penilaian:
        'Nilai subtes = (jumlah soal benar) / (jumlah seluruh soal) × 100. Nilai Tahap 2 (TKU) = rata-rata nilai keempat subtes. Tanpa skor parsial: tiap soal benar atau salah, soal interaktif benar hanya bila jawabannya tepat seluruhnya. Ini rancangan tim dari Mapping Tahap 2 PCAM 10 OJK, bukan ketentuan resmi OJK.',
      catatan:
        'Contoh soal: 12 soal bentukan Tes OJK Generator Tahap 2 (paket TO-01, benih pcam-10), sebanyak tes sesungguhnya: Calendar 3, Room 2, Timeline 2, Badges 3, Timeslot 2. Datanya ditulis sebagai teks dan tabel (denah untuk satu soal Room); orang tampil sebagai nama tanpa foto. Jawaban ditulis sebagai isian singkat. Bukan soal ujian sungguhan. Validator generator menghitung ulang tiap butir dan semuanya lulus, tetapi kunci dan pembahasan berstatus draft sampai diperiksa tim akademik.',
      materi: [
        { nama: 'Calendar Date Selection', catatan: '3 soal per paket tryout, 10 soal per paket latsol' },
        { nama: 'Room Allocations', catatan: '2 soal per paket tryout, 10 soal per paket latsol' },
        { nama: 'Timeline Scheduling', catatan: '2 soal per paket tryout, 10 soal per paket latsol' },
        { nama: 'Badges', catatan: '3 soal per paket tryout, 10 soal per paket latsol' },
        { nama: 'Timeslot Scheduling', catatan: '2 soal per paket tryout, 10 soal per paket latsol' },
      ],
      mapping: [
        {
          tipe: 'tryout',
          paket: 10,
          soalPerPaket: 12,
          dibutuhkan: 120,
          catatan: 'Mapping Tahap 2 PCAM 10 OJK: 10 paket tryout, tiap paket 12 soal menurut rincian per chapter di daftar materi. Jumlah soal yang sudah tersedia belum dihitung.',
        },
        {
          tipe: 'latsol',
          paket: 25,
          soalPerPaket: 10,
          dibutuhkan: 250,
          catatan: 'Mapping Tahap 2 PCAM 10 OJK: 5 paket latsol untuk tiap kelompok dari lima bentuk soal (Calendar Date Selection, Room Allocations, Timeline Scheduling, Badges, Timeslot Scheduling); tiap paket latsol 10 soal 10 menit. Jumlah soal yang sudah tersedia belum dihitung.',
        },
      ],
      contoh: contohPenalaranDeduktif,
    },
    {
      kode: 'bahasa-inggris',
      nama: 'Tes Bahasa Inggris',
      jumlahSoal: 12,
      waktuMenit: 15,
      formatKetentuan:
        'Pilihan ganda (bentuk SIADU Option New): Sentence Completion (4 opsi), Sentence Improvement (5 opsi, opsi E "No improvement needed"), Grammatically Correct Sentence (5 opsi), Sentence Arrangement (fragmen A sampai E, 4 opsi urutan), dan Reading Comprehension (4 opsi; soal satu bacaan berurutan). Navigasi: Disable; urutan soal: urutan chapter harus sesuai tetapi soal yang diambil acak, kecuali Reading.',
      penilaian:
        'Nilai subtes = (jumlah soal benar) / (jumlah seluruh soal) × 100. Nilai Tahap 2 (TKU) = rata-rata nilai keempat subtes. Tanpa skor parsial: tiap soal benar atau salah. Ini rancangan tim dari Mapping Tahap 2 PCAM 10 OJK, bukan ketentuan resmi OJK.',
      catatan:
        'Contoh soal: 12 soal bentukan Tes OJK Generator Tahap 2 (paket TO-01, benih pcam-10), sebanyak tes sesungguhnya: Sentence Completion 4, Sentence Improvement 2, Grammatically Correct Sentence 1, Sentence Arrangement 1, Reading Comprehension 4 (satu bacaan). Perubahan angka: tabel riset awal menulis subtes ini 30 soal 25 menit; Mapping Tahap 2 menulis 12 soal 15 menit, dan angka Mapping yang dipakai. Bukan soal ujian sungguhan. Kunci dan pembahasan berstatus draft sampai diperiksa tim akademik; bank soalnya sebaiknya ditelaah sampel oleh pengajar atau penutur asli.',
      materi: [
        { nama: 'Sentence Completion - 4 Option', catatan: '4 soal per paket tryout, 3 soal per paket latsol' },
        { nama: 'Sentence Improvement', catatan: '2 soal per paket tryout, 2 soal per paket latsol' },
        { nama: 'Grammatically Correct Sentence', catatan: '1 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Sentence Arrangement - 4 Option', catatan: '1 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Reading Comprehension - 4 Option', catatan: '4 soal per paket tryout, 3 soal per paket latsol' },
      ],
      mapping: [
        {
          tipe: 'tryout',
          paket: 10,
          soalPerPaket: 12,
          dibutuhkan: 120,
          catatan: 'Mapping Tahap 2 PCAM 10 OJK: 10 paket tryout, tiap paket 12 soal menurut rincian per chapter di daftar materi. Jumlah soal yang sudah tersedia belum dihitung.',
        },
        {
          tipe: 'latsol',
          paket: 5,
          soalPerPaket: 10,
          dibutuhkan: 50,
          catatan: 'Mapping Tahap 2 PCAM 10 OJK: 5 paket latsol untuk kelompok Soal Bahasa Inggris; tiap paket latsol 10 soal 10 menit. Jumlah soal yang sudah tersedia belum dihitung.',
        },
      ],
      contoh: contohBahasaInggris,
    },
    {
      kode: 'pengetahuan-sjk',
      nama: 'Tes Pengetahuan Sektor Jasa Keuangan',
      jumlahSoal: 50,
      waktuMenit: 60,
      formatKetentuan:
        'Pilihan ganda (bentuk SIADU Option New), lima opsi, menurut 16 chapter yang dikelompokkan menjadi tiga kelompok latihan: OJK dan Dasar Keuangan, Perbankan dan Pembiayaan, serta Investasi dan Proteksi. Navigasi: Disable; urutan soal: Random Full (acak penuh).',
      penilaian:
        'Nilai subtes = (jumlah soal benar) / (jumlah seluruh soal) × 100. Nilai Tahap 2 (TKU) = rata-rata nilai keempat subtes. Tanpa skor parsial: tiap soal benar atau salah. Ini rancangan tim dari Mapping Tahap 2 PCAM 10 OJK, bukan ketentuan resmi OJK.',
      catatan:
        'Contoh soal: 50 soal bentukan Tes OJK Generator Tahap 2 (paket TO-01, benih pcam-10), sebanyak tes sesungguhnya dan menurut kuota tiap chapter. Bukan soal ujian sungguhan dan bukan salinan buku. Kunci dan pembahasan berstatus draft sampai diperiksa tim akademik. Beberapa butir memakai fakta yang hanya bersumber dari e-book tim (aturan 2025 dan 2026) dan perlu dicek ulang oleh tim.',
      materi: [
        { nama: 'Pengenalan OJK dan Waspada Investasi', catatan: '8 soal per paket tryout, 7 soal per paket latsol' },
        { nama: 'Perencanaan Keuangan', catatan: '3 soal per paket tryout, 3 soal per paket latsol' },
        { nama: 'Perbankan', catatan: '7 soal per paket tryout, 3 soal per paket latsol' },
        { nama: 'Perusahaan Pembiayaan', catatan: '3 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Pergadaian', catatan: '2 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Lembaga Keuangan Mikro', catatan: '1 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Lembaga Penjaminan', catatan: '1 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Perusahaan Modal Ventura', catatan: '1 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Digital Financial Literacy', catatan: '2 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Fintech', catatan: '3 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Asuransi', catatan: '4 soal per paket tryout, 2 soal per paket latsol' },
        { nama: 'Dana Pensiun', catatan: '2 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Pasar Modal', catatan: '6 soal per paket tryout, 3 soal per paket latsol' },
        { nama: 'Bulion', catatan: '1 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Aset Kripto', catatan: '2 soal per paket tryout, 1 soal per paket latsol' },
        { nama: 'Keuangan Syariah', catatan: '4 soal per paket tryout, 2 soal per paket latsol' },
      ],
      mapping: [
        {
          tipe: 'tryout',
          paket: 10,
          soalPerPaket: 50,
          dibutuhkan: 500,
          catatan: 'Mapping Tahap 2 PCAM 10 OJK: 10 paket tryout, tiap paket 50 soal menurut rincian per chapter di daftar materi. Jumlah soal yang sudah tersedia belum dihitung.',
        },
        {
          tipe: 'latsol',
          paket: 15,
          soalPerPaket: 10,
          dibutuhkan: 150,
          catatan: 'Mapping Tahap 2 PCAM 10 OJK: 5 paket latsol untuk tiap kelompok Soal Ke-OJK-an (OJK dan Dasar Keuangan; Perbankan dan Pembiayaan; Investasi dan Proteksi); tiap paket latsol 10 soal 10 menit. Jumlah soal yang sudah tersedia belum dihitung.',
        },
      ],
      contoh: contohPengetahuanSjk,
    },
  ],
};
