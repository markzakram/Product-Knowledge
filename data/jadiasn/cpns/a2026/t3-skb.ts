import type { Tahapan } from '@/lib/skema';

/**
 * Seleksi Kompetensi Bidang CPNS 2026.
 *
 * Dasar: KEPMENPANRB No. 674 Tahun 2026, Lampiran I huruf G (ketentuan SKB), dibaca langsung
 * dari dokumennya. Kepmen mengatur SKB dengan CAT BKN; ia tidak memuat daftar tes tambahan
 * ataupun bobot nilai akhir SKD dan SKB. Pengolahan hasil akhir mengikuti PERMENPANRB No. 18
 * Tahun 2026 (Lampiran I huruf H angka 1), yang belum dibaca, jadi bobotnya sengaja tidak
 * ditulis di sini. Ketentuan SKB 2024 (bobot 60 persen dan jenis SKB tambahan) tidak dibawa.
 */
export const tahapSkb: Tahapan = {
  kode: 'skb',
  nama: 'Seleksi Kompetensi Bidang (SKB)',
  deskripsi: `Menilai kesesuaian antara kompetensi bidang yang dimiliki pelamar dengan standar kompetensi bidang sesuai kebutuhan jabatan. Diikuti peserta yang memenuhi nilai ambang batas SKD dan berperingkat terbaik, paling banyak tiga kali jumlah kebutuhan jabatan.

Materi SKB jabatan fungsional disusun oleh instansi pembina jabatan fungsional. Materi SKB jabatan pelaksana disusun oleh instansi teknis jabatan pelaksana, atau dapat memakai soal SKB yang sesuai atau masih satu rumpun dengan jabatan fungsional terkait.

Bobot nilai akhir SKD dan SKB serta pengolahan hasil akhir mengikuti PERMENPANRB No. 18 Tahun 2026 yang dirujuk Kepmen 674. Peraturan itu belum dibaca tim, jadi bobotnya belum dicantumkan di sini.`,
  status: 'terkonfirmasi',
  subtes: [
    {
      kode: 'cat-bkn',
      nama: 'SKB dengan CAT BKN',
      waktuMenit: 90,
      formatKetentuan: `Dilaksanakan dengan sistem CAT BKN selama 90 menit, atau 120 menit bagi pelamar penyandang disabilitas sensorik netra yang melamar pada kebutuhan khusus penyandang disabilitas.

Jumlah soal: 80 butir untuk jabatan dengan materi SKB dominan memuat operasi perhitungan, atau 100 butir untuk jabatan dengan materi SKB tidak dominan memuat operasi perhitungan.`,
      penilaian: `Jawaban benar bernilai 5 poin; salah atau tidak menjawab bernilai 0 poin.

Pelamar yang merupakan peserta seleksi pengadaan Sumber Daya Manusia Koperasi Desa/Kelurahan Merah Putih (KDKMP) dan Kampung Nelayan Merah Putih (KNMP) dengan nilai Tes Potensi Kognitif (TPK) paling rendah 120 mendapat tambahan nilai sebesar 10 persen dari nilai maksimal SKB. Nilai akhir SKB setelah penambahan paling tinggi sebesar nilai maksimal SKB yang telah ditetapkan.`,
      catatan:
        'Materi berbeda untuk tiap jabatan, mengikuti instansi pembina jabatan fungsional atau instansi teknis jabatan pelaksana. Belum dirinci per formasi. ' +
        'Jadwal SKB di Informasi Seleksi (perkiraan) juga memuat pelaksanaan SKB non-CAT; lihat subtes SKB Non-CAT dan Tes Tambahan.',
    },
    {
      kode: 'tambahan',
      nama: 'SKB Non-CAT dan Tes Tambahan',
      bankSoal: false,
      formatKetentuan: `Kepmen 674 hanya mengatur SKB dengan CAT BKN. Ia tidak memuat SKB non-CAT, daftar tes tambahan, ataupun bobotnya. Jadwal perkiraan dari riset mencantumkan "Pelaksanaan SKB CPNS Non CAT" pada 3 s.d. 12 April 2027, tetapi bentuk tesnya belum punya sumber 2026.`,
      catatan:
        'Belum ada ketentuan 2026 yang dikutip. Daftar tes tambahan dan bobot pada seleksi 2024 (PERMENPANRB No. 6 Tahun 2024) tidak dibawa. ' +
        'Kemungkinan diatur PERMENPANRB No. 18 Tahun 2026 yang belum dibaca; isi subtes ini dari peraturan itu atau dari pengumuman instansi. ' +
        'Subtes ini dipertahankan supaya tautan lama ke SKB tambahan tetap tersambung.',
    },
  ],
};
