import type { Kelompok } from '@/lib/skema';
import {
  contohGeneratorTwk,
  contohGeneratorTiu,
  contohGeneratorTkp,
} from '../paket-skd-generator';

/**
 * Versi tampilan JadiASN (SKD CPNS 2026) dari paket 110 soal SKD Generator.
 *
 * Paketnya ditulis sekali di ../paket-skd-generator.ts dan dipakai utuh oleh JadiSekdin.
 * Di sini paket itu hanya diturunkan (filter dan map), tidak disunting:
 *  - label `lesson` dan judul stimulus diganti ke nama kisi-kisi 2026 (Kepmen PANRB No. 674
 *    Tahun 2026): Pilar Negara menjadi Empat Konsensus Kebangsaan, Bahasa Negara menjadi
 *    Bahasa Indonesia, Memperkuat/Memperlemah Argumen masuk Penalaran Induktif, Kecukupan
 *    Data dipindah ke Perbandingan Kuantitatif dan Soal Cerita, Deret Bilangan menjadi Deret
 *    Angka, dan figural ditulis Figural > Serial, Analogi, Penalaran Matriks;
 *  - TIU nomor 6 (Analogi 2 Kata), 30 dan 31 (Figural Ketidaksamaan) tidak ditampilkan
 *    karena tipenya tidak ada di kisi-kisi 2026. Nomor soal lain tetap seperti di paket,
 *    supaya sama dengan yang tampil di JadiSekdin.
 * Isi soal, kunci, pembahasan, dan status ('draft') tidak diubah.
 */

/** Nomor TIU yang tidak ditampilkan: tipenya dihapus dari kisi-kisi 2026. */
const TIU_TIDAK_TAMPIL = new Set([6, 30, 31]);

/** Label paket (nama 2027 di generator) menjadi label 2026. Yang tak terdaftar dipakai apa adanya. */
const LABEL_2026: Record<string, string> = {
  'Pilar Negara': 'Empat Konsensus Kebangsaan',
  'Verbal > Analitis > Memperkuat/Memperlemah Argumen': 'Verbal > Penalaran Induktif > Memperkuat/Memperlemah Argumen',
  'Numerik > Berhitung > Operasi Hitung - Dasar': 'Numerik > Berhitung > Operasi Hitung - Pecahan Sederhana',
  'Numerik > Kecukupan Data > Aljabar - Operasi Aljabar': 'Numerik > Perbandingan Kuantitatif > Kecukupan Data - Aljabar',
  'Numerik > Kecukupan Data > Bilangan - Jenis dan Sifat Bilangan': 'Numerik > Perbandingan Kuantitatif > Kecukupan Data - Bilangan',
  'Numerik > Kecukupan Data > Soal Cerita - Aljabar': 'Numerik > Soal Cerita > Kecukupan Data - Soal Cerita',
  'Numerik > Deret Bilangan > Deret Angka - 1 Towew': 'Numerik > Deret Angka > Deret Angka - 1 Towew',
  'Numerik > Deret Bilangan > Deret Angka - 3 Towew': 'Numerik > Deret Angka > Deret Angka - 3 Towew',
  'Numerik > Deret Bilangan > Matriks Deret': 'Numerik > Deret Angka > Matriks Deret',
  'Numerik > Deret Bilangan > Pola Bilangan Tabel': 'Numerik > Deret Angka > Pola Bilangan Tabel',
  'Figural > Bangun Datar > Figural Analogi': 'Figural > Analogi',
  'Figural > Bangun Datar > Figural Serial': 'Figural > Serial',
  'Figural > Bangun Datar > Figural Matriks (Kotak 3x3)': 'Figural > Penalaran Matriks',
};

const label2026 = (teks: string): string =>
  LABEL_2026[teks] ??
  (teks.startsWith('Bahasa Negara > ') ? teks.replace('Bahasa Negara > ', 'Bahasa Indonesia > ') : teks);

function turunkan(paket: Kelompok[], tidakTampil: Set<number> = new Set()): Kelompok[] {
  return paket
    .map((k) => ({
      ...k,
      stimulus: k.stimulus && {
        ...k.stimulus,
        judul: k.stimulus.judul === undefined ? undefined : label2026(k.stimulus.judul),
      },
      soal: k.soal
        .filter((s) => !tidakTampil.has(s.nomor))
        .map((s) => ({ ...s, lesson: s.lesson === undefined ? undefined : label2026(s.lesson) })),
    }))
    .filter((k) => k.soal.length > 0);
}

/** 30 soal TWK paket (nomor 1 sampai 30). */
export const paketTwk2026: Kelompok[] = turunkan(contohGeneratorTwk);

/** 32 soal TIU paket (nomor 1 sampai 35, tanpa 6, 30, dan 31). */
export const paketTiu2026: Kelompok[] = turunkan(contohGeneratorTiu, TIU_TIDAK_TAMPIL);

/** 45 soal TKP paket (nomor 1 sampai 45). */
export const paketTkp2026: Kelompok[] = turunkan(contohGeneratorTkp);
