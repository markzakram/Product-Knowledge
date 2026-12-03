import type { Angkatan } from '@/lib/skema';
import { tahapTpd } from './t1-tes-potensi-dasar';
import { tahapTku } from './t2-tes-kemampuan-umum';
import { tahapKepribadian } from './t3-tes-kepribadian';
import { tahapKesehatan } from './t4-tes-kesehatan';
import { tahapWawancaraPanel } from './t5-wawancara-panel';

/**
 * PCAM 10.
 *
 * Disusun dari dokumen riset internal "JadiOJK - Riset PCAM dan MLE OJK 2026"
 * (Product Management, Oktober 2026), bukan dari paket tryout Markaz:
 *   Tahap 1  Tes Potensi Dasar: lengkap (subtes, jumlah soal, waktu dari dokumen
 *            riset; 22 contoh soal dari satu paket Tes OJK Generator)
 *   Tahap 2  Tes Kemampuan Umum: empat subtes menurut Mapping Tahap 2 PCAM 10 OJK
 *            (bahan internal tim); 89 contoh soal dari satu paket Tes OJK Generator
 *            Tahap 2 (TO-01)
 *   Tahap 3-5  hanya nama dan ringkasan dari urutan seleksi (bagian 2.2)
 *
 * Nomor tahap mengikuti dokumen riset ("Tahap 1: Tes Potensi Dasar"), jadi
 * Seleksi Administrasi (sebelum Tahap 1) dan Penetapan dan Pemberkasan (sesudah
 * Tahap 5) tidak dijadikan tahapan; keduanya hanya disebut di info urutan seleksi.
 *
 * Jadwal dan persyaratan pendaftaran di dokumen riset (bagian 2.3 dan 2.4)
 * adalah milik seleksi PCAM 9 dan MLE 2025, jadi tidak dimasukkan.
 *
 * Jalur MLE: dokumen riset memakai satu tabel materi untuk PCAM dan MLE, jadi
 * Tahap 1 MLE sama dengan PCAM 10 dan tidak dibuat tes terpisah.
 */
export const pcam10: Angkatan = {
  kode: '10',
  nama: 'PCAM 10',
  tahun: 2026,
  status: 'indikasi',
  ringkasan:
    'Lima tahap tes menurut dokumen riset: Tes Potensi Dasar, Tes Kemampuan Umum, Tes ' +
    'Kepribadian dan Wawancara Psikologi, Tes Kesehatan, lalu Wawancara Panel. Tahap 1 ' +
    '(Tes Potensi Dasar) dan Tahap 2 (Tes Kemampuan Umum) sudah terisi, lengkap dengan contoh soal; ' +
    'Tahap 3 sampai 5 masih dalam proses riset. Isi Tahap 2 mengikuti rancangan tim (Mapping Tahap 2), ' +
    'bukan pengumuman resmi. Jalur MLE memakai materi Tahap 1 yang sama.',
  diperbarui: '2026-12-03',
  info: [
    {
      tipe: 'lainnya',
      judul: 'Urutan seleksi (mengacu pada PCAM 9 dan MLE 2025)',
      isi:
        'Seleksi Administrasi\n' +
        'Tahap 1: Tes Potensi Dasar (TPD)\n' +
        'Tahap 2: Tes Kemampuan Umum (TKU)\n' +
        'Tahap 3: Tes Kepribadian dan Wawancara Psikologi\n' +
        'Tahap 4: Tes Kesehatan\n' +
        'Tahap 5: Wawancara Panel\n' +
        'Penetapan dan Pemberkasan\n\n' +
        'Setiap peserta mengikuti tahapan sesuai hasil seleksi dan undangan yang diterima. ' +
        'Menurut dokumen riset, alur ini mengacu pada seleksi PCAM 9 dan MLE 2025 dan akan ' +
        'disesuaikan dengan ketentuan resmi penerimaan berikutnya. Seleksi Administrasi dan ' +
        'Penetapan dan Pemberkasan tidak dijadikan tahapan di halaman ini, supaya nomor tahap ' +
        'sama dengan dokumen riset (Tahap 1 = Tes Potensi Dasar).',
    },
    {
      tipe: 'lainnya',
      judul: 'Jalur MLE (Multi Level Entry)',
      isi:
        'Dokumen riset menyusun satu tabel materi untuk PCAM dan MLE, jadi Tahap 1 (Tes ' +
        'Potensi Dasar) MLE sama dengan PCAM 10: Kemampuan Umum 12 soal 10 menit dan ' +
        'Penalaran Numerik 10 soal 18 menit. Satu-satunya perbedaan jalur yang disebut di ' +
        'tabel itu ada di Tahap 2: khusus MLE bisa ada tambahan tes kemampuan bidang, ' +
        'tergantung kebijakan penyelenggara. Persyaratan MLE (usia, program studi, ' +
        'pengalaman kerja minimal 3 atau 6 tahun) berbeda dari PCAM dan belum dimasukkan ' +
        'ke data ini.',
    },
  ],
  tahapan: [tahapTpd, tahapTku, tahapKepribadian, tahapKesehatan, tahapWawancaraPanel],
  sumber: [
    {
      jenis: 'internal',
      judul: 'JadiOJK - Riset PCAM dan MLE OJK 2026 (Product Management, Oktober 2026)',
      tanggalAkses: '2026-10-15',
      keandalan: 'asumsi',
      catatan:
        'Jumlah soal, waktu, dan jenis soal Tahap 1 dari tabel Materi Pembelajaran (3.1) dan ' +
        'contoh soal BAB V. Alur seleksi mengacu pada PCAM 9 dan MLE 2025, bukan pengumuman ' +
        'resmi PCAM 10. Contoh soal BAB V tidak lagi ditampilkan; contoh soal Tahap 1 kini ' +
        'berasal dari Tes OJK Generator (sumber berikut).',
    },
    {
      jenis: 'internal',
      judul: 'Tes OJK Generator Tahap 1 (bank v23, benih 2026, paket 1)',
      tanggalAkses: '2026-11-05',
      keandalan: 'asumsi',
      catatan:
        'Sumber 12 contoh soal Kemampuan Umum dan 10 contoh soal Penalaran Numerik Tahap 1. ' +
        'Snapshot 2026-11-05 dari generator dengan perubahan yang belum di-commit. Soal ' +
        'bentukan generator, bukan soal ujian sungguhan; validator internal generator lulus ' +
        '(22 dari 22 butir, tanpa butir kembar). Berstatus draft sampai ditelaah tim akademik.',
    },
    {
      jenis: 'internal',
      judul: 'Mapping Tahap 2 PCAM 10 OJK dan bahan Tes OJK Generator Tahap 2 (Blueprint, Rancangan Fitur TKU)',
      tanggalAkses: '2026-12-03',
      keandalan: 'asumsi',
      catatan:
        'Sumber nama subtes, chapter, bentuk soal, jumlah soal, waktu, navigasi, dan sistem ' +
        'penilaian Tahap 2. Rancangan tim, bukan pengumuman resmi OJK. Berbeda dari tabel riset ' +
        'awal: Bahasa Inggris 12 soal 15 menit (tabel riset: 30 soal 25 menit).',
    },
    {
      jenis: 'internal',
      judul: 'Tes OJK Generator Tahap 2 (HEAD 3672beb, benih pcam-10, paket TO-01)',
      tanggalAkses: '2026-12-03',
      keandalan: 'asumsi',
      catatan:
        'Sumber 89 contoh soal Tahap 2: Penalaran Induktif 15, Penalaran Deduktif 12, Bahasa ' +
        'Inggris 12, dan Pengetahuan Sektor Jasa Keuangan 50. Paket TO-01 sudah melalui QC 1 dan ' +
        'QC 2 tim; validator internal generator lulus. Soal bentukan generator, bukan soal ujian ' +
        'sungguhan. Berstatus draft sampai ditelaah tim akademik.',
    },
  ],
};
