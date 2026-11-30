import type { Tahapan } from '@/lib/skema';

/**
 * Seleksi Administrasi CPNS 2026.
 *
 * Dasar: KEPMENPANRB No. 674 Tahun 2026, Lampiran I huruf D (ketentuan dan persyaratan
 * pelamaran) dan huruf F angka 6 (penggunaan nilai SKD 2024); pelamaran lewat SSCASN dari
 * riset "JadiASN - Riset Seleksi CPNS 2026". Jadwal tahap ini ada di Informasi Seleksi
 * dan berstatus perkiraan. `mode` disalin dari data sebelumnya: Kepmen tidak membahasnya.
 */
export const tahapAdministrasi: Tahapan = {
  kode: 'administrasi',
  nama: 'Seleksi Administrasi',
  mode: 'online',
  deskripsi:
    'Pemeriksaan kesesuaian persyaratan dan dokumen pendaftaran dengan ketentuan yang berlaku. ' +
    'Pelamaran lewat portal SSCASN; satu pelamar hanya dapat melamar pada 1 jenis pengadaan, ' +
    '1 instansi, dan 1 jabatan dalam satu periode tahun anggaran. Persyaratan umum, batas usia, ' +
    'dan persyaratan kebutuhan khusus mengacu KEPMENPANRB No. 674 Tahun 2026 (lihat Informasi ' +
    'Seleksi). Dalam pengumuman hasil seleksi administrasi, instansi juga mengumumkan pelamar ' +
    'yang memakai nilai SKD 2024 dan pelamar yang mengikuti SKD 2026. Peserta yang lolos ' +
    'administrasi mengikuti SKD, atau memakai nilai SKD 2024 bila memenuhi ketentuannya. ' +
    'Jadwal tahap ini masih perkiraan.',
  status: 'terkonfirmasi',
  subtes: [],
};
