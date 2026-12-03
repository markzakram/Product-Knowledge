import type { Kelompok } from '@/lib/skema';

/**
 * Contoh soal PCAM 10 OJK, Tahap 2 (Tes Kemampuan Umum), dari satu paket buatan Tes OJK
 * Generator Tahap 2 (HEAD 3672beb, benih "pcam-10"): paket TO-01 dari lib/data/paket.json,
 * paket yang sudah melalui QC 1 dan QC 2 tim. Isinya 89 soal: Penalaran Induktif 15,
 * Penalaran Deduktif 12, Bahasa Inggris 12, dan Pengetahuan Sektor Jasa Keuangan 50.
 *
 * Soal bentukan generator, bukan soal ujian sungguhan. Tiap butir lolos validator generator
 * (solver independen menghitung ulang jawabannya), tetapi belum ditelaah tim akademik, jadi
 * semuanya berstatus 'draft'; jangan dinaikkan ke 'direview' atau 'final' sebelum ditelaah.
 *
 * Ditulis dengan skrip sekali pakai, BUKAN keluaran skrip/ke-data.mjs. Cara membangkitkan
 * ulang: bangunSlot(slot) dari lib/paket/hasil.ts menghasilkan soal, kunci, dan pembahasan
 * tiap slot TO-01; gambarPembahasan(soal) dari lib/visual menghasilkan SVG pembahasan.
 * Nomor soal mengikuti urutan paket:
 *   Induktif       1-7 Fill Shape (Six-pointed Star 1-2, Square 3-4, Inverted Pentagram 5-6,
 *                  Triangle 7); 8-15 Drag the Line (2 Character 8, 3 Character 9-11,
 *                  4 Character 12-13, Special Character 14-15)
 *   Deduktif       1-3 Calendar; 4-5 Room; 6-7 Timeline; 8-10 Badges; 11-12 Timeslot
 *   Bahasa Inggris 1-4 Sentence Completion; 5-6 Sentence Improvement; 7 Grammatically
 *                  Correct Sentence; 8 Sentence Arrangement; 9-12 Reading Comprehension
 *   PSJK           1-50 menurut 16 chapter Mapping (Pengenalan OJK 1-8 sampai Keuangan
 *                  Syariah 47-50)
 *
 * Gambar ada di public/gambar/jadiojk/ dengan nama pcam10-tku-gen-<ind|ded>-<nomor>-<bagian>.svg:
 *   -awal   keadaan awal soal interaktif tanpa jawaban. Fill Shape: Gambar 1 sampai 4 dan
 *           Gambar 5 yang belum diwarnai (bidangnya diberi nomor); Drag the Line: papan simpul
 *           dengan garis awalan; Room: denah ruangan. Digambar dari data soal dengan ukuran,
 *           warna, dan tebal garis yang sama dengan komponen soal generator.
 *   -kunci  Gambar 5 yang sudah diwarnai (hanya Fill Shape), dipasang di pembahasan.
 *   -bahas-<bagian>  visual pembahasan buatan generator.
 * Gambar kunci dan visual pembahasan hanya dipasang di pembahasan, bukan di soal, supaya mode
 * latihan tidak membocorkan jawaban. Orang pada soal hanya tampil sebagai nama (tanpa foto).
 *
 * Soal interaktif tidak bisa digeser atau diwarnai di sini, jadi jawabannya diketik sebagai
 * isian singkat yang pendek, dengan format jawaban tertulis di soal:
 *   Fill Shape     huruf warna tiap bidang tanpa spasi (W putih, H hijau, U ungu)
 *   Drag the Line  kode semua simpul berurutan, dipisah spasi (termasuk simpul awalan)
 *   Calendar       tanggal terpilih dari yang terkecil, dipisah spasi
 *   Room           nama ruangan tiap orang, dipisah titik koma
 *   Timeline       jam mulai blok pilihan (JJ.MM)
 *   Timeslot       jam mulai tiap kegiatan (JJ.MM) sesuai urutan daftar kegiatan
 *   Badges         nomor lencana tiap nama sesuai urutan nama
 * Tabel kalender memakai tabel array LaTeX; Timeline, Timeslot, dan Badges berupa daftar teks.
 * Bahasa Inggris dan PSJK pilihan ganda biasa; bagian kalimat yang diperiksa pada Sentence
 * Improvement ditandai kurung siku. Pembahasan mengikuti gaya Tahap 1 dan tanpa baris Sumber.
 *
 * Butir TO-01 yang bersinggungan dengan butir terbuka di bahan/Catatan Telaah Editor.md
 * generator (tetap dimuat supaya jumlah contoh 15/12/12/50 tidak berkurang; perlu keputusan tim):
 *   PSJK 4 (UU 4/2026, bursa mineral dan komoditas strategis), PSJK 29 (jam penagihan
 *   LPBBTI), PSJK 33 (co-payment POJK 36/2025): fakta yang hanya terverifikasi lewat e-book tim.
 *   PSJK 16, 34, 49: ejaan istilah syariah antarbab (wadiah, tabarru') belum diseragamkan.
 *   Bahasa Inggris 6: pengecoh "are needing" pada Sentence Improvement kentara.
 *   Bahasa Inggris 12: soal judul bacaan, jenis soal global Reading yang masih dapat ditebak
 *   tanpa bacaan.
 */

/** 15 soal Tes Penalaran Induktif: Fill Shape 7 (nomor 1-7) dan Drag the Line 8 (nomor 8-15). */
export const contohPenalaranInduktif: Kelompok[] = [
  {
    stimulus: {
      judul: `Fill Shape · Six-pointed Star`,
      isi: `Amati perubahan warna dari Gambar 1 sampai Gambar 4, lalu tentukan warna setiap bidang pada Gambar 5. Tiap bidang berwarna putih, hijau, atau ungu.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-01-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 1,
        lesson: 'Fill Shape > Six-pointed Star',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan warna setiap bidang pada Gambar 5 (di gambar, bidangnya diberi nomor 1 sampai 12).
Format jawaban: 12 huruf ditulis berurutan tanpa spasi menurut nomor bidang, dengan W = putih, H = hijau, U = ungu.`,
        kunci: 'WWWHWWHUWWWW',
        pembahasan: `Jenis soal: Fill Shape · Six-pointed Star (tes interaktif).
Nomor bidang pada Gambar 5: 1 ujung atas; 2 ujung kanan-atas; 3 ujung kanan-bawah; 4 ujung bawah; 5 ujung kiri-bawah; 6 ujung kiri-atas; 7 segitiga dalam atas; 8 segitiga dalam kanan-atas; 9 segitiga dalam kanan-bawah; 10 segitiga dalam bawah; 11 segitiga dalam kiri-bawah; 12 segitiga dalam kiri-atas.
Langkah:
1. Setiap bidang berwarna dilacak sebagai unsur yang bergerak sendiri; warna yang sama belum tentu bergerak bersama.
2. Hijau 1 (pada Gambar 1 di ujung kiri-atas) zig-zag: berganti lapisan (ujung ↔ segitiga dalam) sambil bergeser 1 posisi searah jarum jam setiap langkah: ujung kiri-atas → segitiga dalam atas → ujung kanan-atas → segitiga dalam kanan-bawah, sehingga pada Gambar 5 berada di ujung bawah.
3. Hijau 2 (pada Gambar 1 di segitiga dalam atas) bolak-balik antara segitiga dalam atas dan ujung atas: segitiga dalam atas → ujung atas → segitiga dalam atas → ujung atas, sehingga pada Gambar 5 berada di segitiga dalam atas.
4. Ungu (pada Gambar 1 di segitiga dalam bawah) bergeser 1 posisi searah jarum jam setiap langkah: segitiga dalam bawah → segitiga dalam kiri-bawah → segitiga dalam kiri-atas → segitiga dalam atas, sehingga pada Gambar 5 berada di segitiga dalam kanan-atas.
5. Gambar 5 (jawaban) — hijau: ujung bawah, segitiga dalam atas; ungu: segitiga dalam kanan-atas; bidang lain putih.
Cara cepat: Pisahkan aturan per unsur; telusuri identitas dua bidang berwarna sama dari lintasan yang paling konsisten.
Jawaban ringkas: WWWHWWHUWWWW (nomor bidang 1 sampai 12; W putih, H hijau, U ungu)
Jawaban: hijau: ujung bawah, segitiga dalam atas; ungu: segitiga dalam kanan-atas; bidang lain putih
Kondisi akhir (kunci):
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-01-kunci.svg⟧
Lintasan setiap unsur dari Gambar 1 sampai Gambar 5:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-01-bahas-lintasan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Fill Shape · Six-pointed Star`,
      isi: `Amati perubahan warna dari Gambar 1 sampai Gambar 4, lalu tentukan warna setiap bidang pada Gambar 5. Tiap bidang berwarna putih, hijau, atau ungu.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-02-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 2,
        lesson: 'Fill Shape > Six-pointed Star',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan warna setiap bidang pada Gambar 5 (di gambar, bidangnya diberi nomor 1 sampai 12).
Format jawaban: 12 huruf ditulis berurutan tanpa spasi menurut nomor bidang, dengan W = putih, H = hijau, U = ungu.`,
        kunci: 'UHUUUHUHUUHH',
        pembahasan: `Jenis soal: Fill Shape · Six-pointed Star (tes interaktif).
Nomor bidang pada Gambar 5: 1 ujung atas; 2 ujung kanan-atas; 3 ujung kanan-bawah; 4 ujung bawah; 5 ujung kiri-bawah; 6 ujung kiri-atas; 7 segitiga dalam atas; 8 segitiga dalam kanan-atas; 9 segitiga dalam kanan-bawah; 10 segitiga dalam bawah; 11 segitiga dalam kiri-bawah; 12 segitiga dalam kiri-atas.
Langkah:
1. Gambar 1 → 2 dan Gambar 3 → 4 memakai aturan pertama: putar 60° berlawanan arah jarum jam.
2. Gambar 2 → 3 memakai aturan kedua: tukar isi ujung dan segitiga dalam pada arah yang sama.
3. Kedua aturan berselang-seling, jadi Gambar 4 → 5 kembali memakai aturan kedua.
4. Gambar 5 (jawaban) — hijau: ujung kanan-atas, ujung kiri-atas, segitiga dalam kanan-atas, segitiga dalam kiri-bawah, segitiga dalam kiri-atas; ungu: ujung atas, ujung kanan-bawah, ujung bawah, ujung kiri-bawah, segitiga dalam atas, segitiga dalam kanan-bawah, segitiga dalam bawah; tidak ada bidang putih.
Jawaban ringkas: UHUUUHUHUUHH (nomor bidang 1 sampai 12; W putih, H hijau, U ungu)
Jawaban: hijau: ujung kanan-atas, ujung kiri-atas, segitiga dalam kanan-atas, segitiga dalam kiri-bawah, segitiga dalam kiri-atas; ungu: ujung atas, ujung kanan-bawah, ujung bawah, ujung kiri-bawah, segitiga dalam atas, segitiga dalam kanan-bawah, segitiga dalam bawah; tidak ada bidang putih
Kondisi akhir (kunci):
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-02-kunci.svg⟧
Perubahan seluruh gambar dan setiap kelompok bidang:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-02-bahas-lintasan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Fill Shape · Square`,
      isi: `Amati perubahan warna dari Gambar 1 sampai Gambar 4, lalu tentukan warna setiap bidang pada Gambar 5. Tiap bidang berwarna putih, hijau, atau ungu.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-03-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 3,
        lesson: 'Fill Shape > Square',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan warna setiap bidang pada Gambar 5 (di gambar, bidangnya diberi nomor 1 sampai 16).
Format jawaban: 16 huruf ditulis berurutan tanpa spasi menurut nomor bidang, dengan W = putih, H = hijau, U = ungu.`,
        kunci: 'UHUUUUHHHHUHUUHU',
        pembahasan: `Jenis soal: Fill Shape · Square (tes interaktif).
Nomor bidang pada Gambar 5: 1 sektor luar atas-kanan; 2 sektor luar kanan-atas; 3 sektor luar kanan-bawah; 4 sektor luar bawah-kanan; 5 sektor luar bawah-kiri; 6 sektor luar kiri-bawah; 7 sektor luar kiri-atas; 8 sektor luar atas-kiri; 9 sektor dalam atas-kanan; 10 sektor dalam kanan-atas; 11 sektor dalam kanan-bawah; 12 sektor dalam bawah-kanan; 13 sektor dalam bawah-kiri; 14 sektor dalam kiri-bawah; 15 sektor dalam kiri-atas; 16 sektor dalam atas-kiri.
Langkah:
1. Gambar 1 → 2 dan Gambar 3 → 4 memakai aturan pertama: tukar isi sektor luar dan dalam pada arah yang sama.
2. Gambar 2 → 3 memakai aturan kedua: cerminkan terhadap sumbu vertikal.
3. Kedua aturan berselang-seling, jadi Gambar 4 → 5 kembali memakai aturan kedua.
4. Gambar 5 (jawaban) — hijau: sektor luar kanan-atas, sektor luar kiri-atas, sektor luar atas-kiri, sektor dalam atas-kanan, sektor dalam kanan-atas, sektor dalam bawah-kanan, sektor dalam kiri-atas; ungu: sektor luar atas-kanan, sektor luar kanan-bawah, sektor luar bawah-kanan, sektor luar bawah-kiri, sektor luar kiri-bawah, sektor dalam kanan-bawah, sektor dalam bawah-kiri, sektor dalam kiri-bawah, sektor dalam atas-kiri; tidak ada bidang putih.
Cara cepat: Kedua operasi membatalkan dirinya setelah dua penerapan dan dapat dipertukarkan, sehingga Gambar 5 sama dengan Gambar 1.
Jawaban ringkas: UHUUUUHHHHUHUUHU (nomor bidang 1 sampai 16; W putih, H hijau, U ungu)
Jawaban: hijau: sektor luar kanan-atas, sektor luar kiri-atas, sektor luar atas-kiri, sektor dalam atas-kanan, sektor dalam kanan-atas, sektor dalam bawah-kanan, sektor dalam kiri-atas; ungu: sektor luar atas-kanan, sektor luar kanan-bawah, sektor luar bawah-kanan, sektor luar bawah-kiri, sektor luar kiri-bawah, sektor dalam kanan-bawah, sektor dalam bawah-kiri, sektor dalam kiri-bawah, sektor dalam atas-kiri; tidak ada bidang putih
Kondisi akhir (kunci):
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-03-kunci.svg⟧
Perubahan seluruh gambar dan setiap kelompok bidang:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-03-bahas-lintasan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Fill Shape · Square`,
      isi: `Amati perubahan warna dari Gambar 1 sampai Gambar 4, lalu tentukan warna setiap bidang pada Gambar 5. Tiap bidang berwarna putih, hijau, atau ungu.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-04-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 4,
        lesson: 'Fill Shape > Square',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan warna setiap bidang pada Gambar 5 (di gambar, bidangnya diberi nomor 1 sampai 16).
Format jawaban: 16 huruf ditulis berurutan tanpa spasi menurut nomor bidang, dengan W = putih, H = hijau, U = ungu.`,
        kunci: 'HWWWWWWWHWWWWWWW',
        pembahasan: `Jenis soal: Fill Shape · Square (tes interaktif).
Nomor bidang pada Gambar 5: 1 sektor luar atas-kanan; 2 sektor luar kanan-atas; 3 sektor luar kanan-bawah; 4 sektor luar bawah-kanan; 5 sektor luar bawah-kiri; 6 sektor luar kiri-bawah; 7 sektor luar kiri-atas; 8 sektor luar atas-kiri; 9 sektor dalam atas-kanan; 10 sektor dalam kanan-atas; 11 sektor dalam kanan-bawah; 12 sektor dalam bawah-kanan; 13 sektor dalam bawah-kiri; 14 sektor dalam kiri-bawah; 15 sektor dalam kiri-atas; 16 sektor dalam atas-kiri.
Langkah:
1. Setiap bidang berwarna dilacak sebagai unsur yang bergerak sendiri; warna yang sama belum tentu bergerak bersama.
2. Hijau 1 (pada Gambar 1 di sektor luar bawah-kiri) bergerak di sektor luar dengan langkah +2, +4, +6 sektor (positif = searah jarum jam); besar langkah berubah +2 setiap kali, jadi langkah berikutnya +8 sektor: sektor luar bawah-kiri → sektor luar kiri-atas → sektor luar kanan-bawah → sektor luar atas-kanan, sehingga pada Gambar 5 berada di sektor luar atas-kanan.
3. Hijau 2 (pada Gambar 1 di sektor dalam bawah-kiri) bergerak di sektor dalam dengan langkah +2, +4, +6 sektor (positif = searah jarum jam); besar langkah berubah +2 setiap kali, jadi langkah berikutnya +8 sektor: sektor dalam bawah-kiri → sektor dalam kiri-atas → sektor dalam kanan-bawah → sektor dalam atas-kanan, sehingga pada Gambar 5 berada di sektor dalam atas-kanan.
4. Gambar 5 (jawaban) — hijau: sektor luar atas-kanan, sektor dalam atas-kanan; bidang lain putih.
Cara cepat: Bedakan posisi dari perubahan posisi: hitung selisih sektor antargambar, lalu teruskan deret selisihnya.
Jawaban ringkas: HWWWWWWWHWWWWWWW (nomor bidang 1 sampai 16; W putih, H hijau, U ungu)
Jawaban: hijau: sektor luar atas-kanan, sektor dalam atas-kanan; bidang lain putih
Kondisi akhir (kunci):
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-04-kunci.svg⟧
Lintasan setiap unsur dari Gambar 1 sampai Gambar 5:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-04-bahas-lintasan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Fill Shape · Inverted Pentagram`,
      isi: `Amati perubahan warna dari Gambar 1 sampai Gambar 4, lalu tentukan warna setiap bidang pada Gambar 5. Tiap bidang berwarna putih, hijau, atau ungu.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-05-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 5,
        lesson: 'Fill Shape > Inverted Pentagram',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan warna setiap bidang pada Gambar 5 (di gambar, bidangnya diberi nomor 1 sampai 6).
Format jawaban: 6 huruf ditulis berurutan tanpa spasi menurut nomor bidang, dengan W = putih, H = hijau, U = ungu.`,
        kunci: 'UUWHUU',
        pembahasan: `Jenis soal: Fill Shape · Inverted Pentagram (tes interaktif).
Nomor bidang pada Gambar 5: 1 ujung kanan-atas; 2 ujung kanan; 3 ujung bawah; 4 ujung kiri; 5 ujung kiri-atas; 6 pusat.
Langkah:
1. Setiap gambar memiliki tepat satu bidang putih: Gambar 1 ujung kiri-atas, Gambar 2 ujung kanan, Gambar 3 ujung kiri, Gambar 4 ujung kanan-atas.
2. Bidang putih bergeser 2 ujung searah jarum jam setiap langkah; pada Gambar 5 putih berada di ujung bawah.
3. Ujung yang tidak sedang putih selalu kembali ke warna dasarnya: hijau untuk ujung bawah, ujung kiri; ungu untuk ujung kanan-atas, ujung kanan, ujung kiri-atas.
4. Pusat menampilkan warna dasar ujung yang dikosongkan pada gambar sebelumnya: Gambar 1 hijau, Gambar 2 ungu, Gambar 3 ungu, Gambar 4 hijau.
5. Ujung yang dikosongkan pada gambar sebelumnya pada Gambar 5 adalah ujung kanan-atas yang berwarna dasar ungu, jadi pusat Gambar 5 ungu.
6. Gambar 5 (jawaban) — hijau: ujung kiri; ungu: ujung kanan-atas, ujung kanan, ujung kiri-atas, pusat; bidang lain putih.
Jawaban ringkas: UUWHUU (nomor bidang 1 sampai 6; W putih, H hijau, U ungu)
Jawaban: hijau: ujung kiri; ungu: ujung kanan-atas, ujung kanan, ujung kiri-atas, pusat; bidang lain putih
Kondisi akhir (kunci):
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-05-kunci.svg⟧
Perpindahan bidang putih dan asal warna pusat:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-05-bahas-lintasan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Fill Shape · Inverted Pentagram`,
      isi: `Amati perubahan warna dari Gambar 1 sampai Gambar 4, lalu tentukan warna setiap bidang pada Gambar 5. Tiap bidang berwarna putih, hijau, atau ungu.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-06-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 6,
        lesson: 'Fill Shape > Inverted Pentagram',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan warna setiap bidang pada Gambar 5 (di gambar, bidangnya diberi nomor 1 sampai 6).
Format jawaban: 6 huruf ditulis berurutan tanpa spasi menurut nomor bidang, dengan W = putih, H = hijau, U = ungu.`,
        kunci: 'HWHHUH',
        pembahasan: `Jenis soal: Fill Shape · Inverted Pentagram (tes interaktif).
Nomor bidang pada Gambar 5: 1 ujung kanan-atas; 2 ujung kanan; 3 ujung bawah; 4 ujung kiri; 5 ujung kiri-atas; 6 pusat.
Langkah:
1. Setiap gambar memiliki tepat satu bidang putih: Gambar 1 ujung kanan-atas, Gambar 2 ujung kiri-atas, Gambar 3 ujung kiri, Gambar 4 ujung bawah.
2. Bidang putih bergeser 1 ujung berlawanan arah jarum jam setiap langkah; pada Gambar 5 putih berada di ujung kanan.
3. Ujung yang tidak sedang putih selalu kembali ke warna dasarnya: hijau untuk ujung kanan-atas, ujung kanan, ujung bawah, ujung kiri; ungu untuk ujung kiri-atas.
4. Pusat menampilkan warna dasar ujung yang sedang dikosongkan: Gambar 1 hijau, Gambar 2 ungu, Gambar 3 hijau, Gambar 4 hijau.
5. Ujung yang sedang dikosongkan pada Gambar 5 adalah ujung kanan yang berwarna dasar hijau, jadi pusat Gambar 5 hijau.
6. Gambar 5 (jawaban) — hijau: ujung kanan-atas, ujung bawah, ujung kiri, pusat; ungu: ujung kiri-atas; bidang lain putih.
Cara cepat: Lacak ruang kosong, lalu audit pusat: perubahan pusat berhubungan dengan ujung yang dikosongkan, bukan aturan bebas.
Jawaban ringkas: HWHHUH (nomor bidang 1 sampai 6; W putih, H hijau, U ungu)
Jawaban: hijau: ujung kanan-atas, ujung bawah, ujung kiri, pusat; ungu: ujung kiri-atas; bidang lain putih
Kondisi akhir (kunci):
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-06-kunci.svg⟧
Perpindahan bidang putih dan asal warna pusat:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-06-bahas-lintasan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Fill Shape · Triangle`,
      isi: `Amati perubahan warna dari Gambar 1 sampai Gambar 4, lalu tentukan warna setiap bidang pada Gambar 5. Tiap bidang berwarna putih, hijau, atau ungu.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-07-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 7,
        lesson: 'Fill Shape > Triangle',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan warna setiap bidang pada Gambar 5 (di gambar, bidangnya diberi nomor 1 sampai 4).
Format jawaban: 4 huruf ditulis berurutan tanpa spasi menurut nomor bidang, dengan W = putih, H = hijau, U = ungu.`,
        kunci: 'HHHW',
        pembahasan: `Jenis soal: Fill Shape · Triangle (tes interaktif).
Nomor bidang pada Gambar 5: 1 segitiga atas; 2 segitiga kanan-bawah; 3 segitiga kiri-bawah; 4 segitiga tengah.
Langkah:
1. Setiap gambar memiliki tepat satu bidang putih: Gambar 1 segitiga tengah, Gambar 2 segitiga kanan-bawah, Gambar 3 segitiga tengah, Gambar 4 segitiga atas.
2. Bidang putih memantul bolak-balik dengan segitiga tengah di tengah: segitiga tengah → segitiga kanan-bawah → segitiga tengah → segitiga atas → segitiga tengah; pada Gambar 5 putih berada di segitiga tengah.
3. Bidang yang tidak sedang putih selalu kembali ke warna dasarnya: hijau untuk segitiga atas, segitiga kanan-bawah, segitiga kiri-bawah; ungu untuk segitiga tengah.
4. Gambar 5 (jawaban) — hijau: segitiga atas, segitiga kanan-bawah, segitiga kiri-bawah; bidang lain putih.
Jawaban ringkas: HHHW (nomor bidang 1 sampai 4; W putih, H hijau, U ungu)
Jawaban: hijau: segitiga atas, segitiga kanan-bawah, segitiga kiri-bawah; bidang lain putih
Kondisi akhir (kunci):
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-07-kunci.svg⟧
Perpindahan bidang putih dan warna dasar:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-07-bahas-lintasan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Drag the Line · 2 Character`,
      isi: `Papan berikut berisi 7 simpul. Garis awalan sudah terkunci: KZ → Z8. Sambungkan simpul-simpul lain dari simpul terakhir yang tersambung, satu per satu, sampai semua simpul terpakai tepat sekali.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-08-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 8,
        lesson: 'Drag the Line > 2 Character',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan urutan semua simpul pada jalur yang benar.
Format jawaban: kode semua 7 simpul menurut urutan jalur, termasuk simpul awalan, dipisah spasi (contoh bentuk: LB CW Z8 ...).`,
        kunci: 'KZ Z8 M8 MC CW LW LB',
        pembahasan: `Jenis soal: Drag the Line · 2 Character (tes interaktif).
Langkah:
1. Awalan yang dikunci: KZ → Z8.
2. Dua kode bertetangga selalu memiliki tepat satu karakter yang sama; posisinya boleh berbeda.
3. Penghubungnya: KZ–Z8 (Z), Z8–M8 (8), M8–MC (M), MC–CW (C), CW–LW (W), LW–LB (L).
Cara cepat: Cari karakter yang sama dengan simpul terakhir; satu karakter penghubung hanya dimiliki dua simpul bertetangga.
Jawaban ringkas: KZ Z8 M8 MC CW LW LB
Jawaban: KZ → Z8 → M8 → MC → CW → LW → LB
Jalur jawaban pada papan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-08-bahas-jalur.svg⟧
Penghubung setiap sambungan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-08-bahas-sambungan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Drag the Line · 3 Character`,
      isi: `Papan berikut berisi 7 simpul. Garis awalan sudah terkunci: 9H8 → 6G4. Sambungkan simpul-simpul lain dari simpul terakhir yang tersambung, satu per satu, sampai semua simpul terpakai tepat sekali.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-09-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 9,
        lesson: 'Drag the Line > 3 Character',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan urutan semua simpul pada jalur yang benar.
Format jawaban: kode semua 7 simpul menurut urutan jalur, termasuk simpul awalan, dipisah spasi (contoh bentuk: 3D5 9M5 6G4 ...).`,
        kunci: '9H8 6G4 8E7 3D5 7F7 1F8 9M5',
        pembahasan: `Jenis soal: Drag the Line · 3 Character (tes interaktif).
Langkah:
1. Awalan yang dikunci: 9H8 → 6G4.
2. Selisih = angka kanan − angka kiri. Geser huruf tengah sebanyak selisih itu untuk mendapat huruf tengah kode berikutnya (positif maju, negatif mundur, nol tetap; setelah Z kembali ke A dan sebelum A adalah Z).
3. 9H8: 8 − 9 = −1, jadi H −1 = G (6G4).
4. 6G4: 4 − 6 = −2, jadi G −2 = E (8E7).
5. 8E7: 7 − 8 = −1, jadi E −1 = D (3D5).
6. 3D5: 5 − 3 = +2, jadi D +2 = F (7F7).
7. 7F7: 7 − 7 = 0, jadi huruf F tetap (1F8).
8. 1F8: 8 − 1 = +7, jadi F +7 = M (9M5).
9. Setelah 3D5, 1F8 juga cocok, tetapi memilihnya membuat rantai buntu sebelum semua simpul terpakai; pilih 7F7.
Cara cepat: Hitung huruf tengah berikutnya dari simpul saat ini, lalu cari simpul yang huruf tengahnya cocok.
Jawaban ringkas: 9H8 6G4 8E7 3D5 7F7 1F8 9M5
Jawaban: 9H8 → 6G4 → 8E7 → 3D5 → 7F7 → 1F8 → 9M5
Jalur jawaban pada papan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-09-bahas-jalur.svg⟧
Penghubung setiap sambungan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-09-bahas-sambungan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Drag the Line · 3 Character`,
      isi: `Papan berikut berisi 7 simpul. Garis awalan sudah terkunci: KUZ → U8G. Sambungkan simpul-simpul lain dari simpul terakhir yang tersambung, satu per satu, sampai semua simpul terpakai tepat sekali.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-10-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 10,
        lesson: 'Drag the Line > 3 Character',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan urutan semua simpul pada jalur yang benar.
Format jawaban: kode semua 7 simpul menurut urutan jalur, termasuk simpul awalan, dipisah spasi (contoh bentuk: KUZ H62 U8G ...).`,
        kunci: 'KUZ U8G RG4 D4H H62 2SL YLP',
        pembahasan: `Jenis soal: Drag the Line · 3 Character (tes interaktif).
Langkah:
1. Awalan yang dikunci: KUZ → U8G.
2. Dua kode bertetangga selalu memiliki tepat satu karakter yang sama; posisinya boleh berbeda.
3. Penghubungnya: KUZ–U8G (U), U8G–RG4 (G), RG4–D4H (4), D4H–H62 (H), H62–2SL (2), 2SL–YLP (L).
Cara cepat: Sebelum memilih, pastikan pilihan itu tidak membuat simpul lain tertinggal.
Jawaban ringkas: KUZ U8G RG4 D4H H62 2SL YLP
Jawaban: KUZ → U8G → RG4 → D4H → H62 → 2SL → YLP
Jalur jawaban pada papan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-10-bahas-jalur.svg⟧
Penghubung setiap sambungan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-10-bahas-sambungan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Drag the Line · 3 Character`,
      isi: `Papan berikut berisi 7 simpul. Garis awalan sudah terkunci: 1J5 → 6N5. Sambungkan simpul-simpul lain dari simpul terakhir yang tersambung, satu per satu, sampai semua simpul terpakai tepat sekali.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-11-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 11,
        lesson: 'Drag the Line > 3 Character',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan urutan semua simpul pada jalur yang benar.
Format jawaban: kode semua 7 simpul menurut urutan jalur, termasuk simpul awalan, dipisah spasi (contoh bentuk: 7L9 1J5 5Q8 ...).`,
        kunci: '1J5 6N5 4M3 7L7 7L9 4N7 5Q8',
        pembahasan: `Jenis soal: Drag the Line · 3 Character (tes interaktif).
Langkah:
1. Awalan yang dikunci: 1J5 → 6N5.
2. Selisih = angka kanan − angka kiri. Geser huruf tengah sebanyak selisih itu untuk mendapat huruf tengah kode berikutnya (positif maju, negatif mundur, nol tetap; setelah Z kembali ke A dan sebelum A adalah Z).
3. 1J5: 5 − 1 = +4, jadi J +4 = N (6N5).
4. 6N5: 5 − 6 = −1, jadi N −1 = M (4M3).
5. 4M3: 3 − 4 = −1, jadi M −1 = L (7L7).
6. 7L7: 7 − 7 = 0, jadi huruf L tetap (7L9).
7. 7L9: 9 − 7 = +2, jadi L +2 = N (4N7).
8. 4N7: 7 − 4 = +3, jadi N +3 = Q (5Q8).
9. Setelah 4M3, 7L9 juga cocok, tetapi memilihnya membuat rantai buntu sebelum semua simpul terpakai; pilih 7L7.
Cara cepat: Hitung huruf tengah berikutnya dari simpul saat ini, lalu cari simpul yang huruf tengahnya cocok.
Jawaban ringkas: 1J5 6N5 4M3 7L7 7L9 4N7 5Q8
Jawaban: 1J5 → 6N5 → 4M3 → 7L7 → 7L9 → 4N7 → 5Q8
Jalur jawaban pada papan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-11-bahas-jalur.svg⟧
Penghubung setiap sambungan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-11-bahas-sambungan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Drag the Line · 4 Character`,
      isi: `Papan berikut berisi 5 simpul. Garis awalan sudah terkunci: THZX → HTGQ. Sambungkan simpul-simpul lain dari simpul terakhir yang tersambung, satu per satu, sampai semua simpul terpakai tepat sekali.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-12-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 12,
        lesson: 'Drag the Line > 4 Character',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan urutan semua simpul pada jalur yang benar.
Format jawaban: kode semua 5 simpul menurut urutan jalur, termasuk simpul awalan, dipisah spasi (contoh bentuk: HTGQ THZX BPGO ...).`,
        kunci: 'THZX HTGQ OSFR SXBR BPGO',
        pembahasan: `Jenis soal: Drag the Line · 4 Character (tes interaktif).
Langkah:
1. Awalan yang dikunci: THZX → HTGQ.
2. Hitung ruang tertutup (lubang) pada bentuk huruf, bukan jumlah huruf yang berlubang: A, D, O, P, Q, R masing-masing 1; B 2; huruf lain 0.
3. THZX = 0 (tidak ada).
4. HTGQ = 1 (Q).
5. OSFR = 2 (O, R).
6. SXBR = 3 (B (2), R).
7. BPGO = 4 (B (2), P, O).
8. Jumlah ruang tertutup bertambah 1 pada setiap langkah: 0 → 1 → 2 → 3 → 4.
Cara cepat: Hitung lubang, bukan huruf yang berlubang atau jumlah vokal.
Jawaban ringkas: THZX HTGQ OSFR SXBR BPGO
Jawaban: THZX → HTGQ → OSFR → SXBR → BPGO
Jalur jawaban pada papan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-12-bahas-jalur.svg⟧
Penghubung setiap sambungan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-12-bahas-sambungan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Drag the Line · 4 Character`,
      isi: `Papan berikut berisi 4 simpul. Garis awalan sudah terkunci: ZPGR → RZPG. Sambungkan simpul-simpul lain dari simpul terakhir yang tersambung, satu per satu, sampai semua simpul terpakai tepat sekali.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-13-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 13,
        lesson: 'Drag the Line > 4 Character',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan urutan semua simpul pada jalur yang benar.
Format jawaban: kode semua 4 simpul menurut urutan jalur, termasuk simpul awalan, dipisah spasi (contoh bentuk: RZPG ZPGR PGRZ ...).`,
        kunci: 'ZPGR RZPG GRZP PGRZ',
        pembahasan: `Jenis soal: Drag the Line · 4 Character (tes interaktif).
Langkah:
1. Awalan yang dikunci: ZPGR → RZPG.
2. Karakternya tetap; yang berubah hanya posisinya. Setiap langkah: pindahkan karakter paling kanan ke ujung kiri.
3. Urutan: ZPGR → RZPG → GRZP → PGRZ.
Jawaban ringkas: ZPGR RZPG GRZP PGRZ
Jawaban: ZPGR → RZPG → GRZP → PGRZ
Jalur jawaban pada papan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-13-bahas-jalur.svg⟧
Penghubung setiap sambungan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-13-bahas-sambungan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Drag the Line · Special Character`,
      isi: `Papan berikut berisi 5 simpul. Garis awalan sudah terkunci: 5+2. Sambungkan simpul-simpul lain dari simpul terakhir yang tersambung, satu per satu, sampai semua simpul terpakai tepat sekali.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-14-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 14,
        lesson: 'Drag the Line > Special Character',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan urutan semua simpul pada jalur yang benar.
Format jawaban: kode semua 5 simpul menurut urutan jalur, termasuk simpul awalan, dipisah spasi (contoh bentuk: 7+3 10 2×5 ...).`,
        kunci: '5+2 7+3 10÷5 2×5 10',
        pembahasan: `Jenis soal: Drag the Line · Special Character (tes interaktif).
Langkah:
1. Awalan yang dikunci: 5+2.
2. Hasil operasi pada satu simpul menjadi angka awal simpul berikutnya.
3. Perhitungan: 5+2 = 7; 7+3 = 10; 10÷5 = 2; 2×5 = 10.
4. 10 menjadi simpul akhir.
5. Setelah 7+3, 10 juga cocok, tetapi memilihnya membuat rantai buntu sebelum semua simpul terpakai; pilih 10÷5.
Jawaban ringkas: 5+2 7+3 10÷5 2×5 10
Jawaban: 5+2 → 7+3 → 10÷5 → 2×5 → 10
Jalur jawaban pada papan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-14-bahas-jalur.svg⟧
Penghubung setiap sambungan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-14-bahas-sambungan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Drag the Line · Special Character`,
      isi: `Papan berikut berisi 5 simpul. Garis awalan sudah terkunci: 2×4. Sambungkan simpul-simpul lain dari simpul terakhir yang tersambung, satu per satu, sampai semua simpul terpakai tepat sekali.
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-15-awal.svg⟧`,
    },
    soal: [
      {
        nomor: 15,
        lesson: 'Drag the Line > Special Character',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan urutan semua simpul pada jalur yang benar.
Format jawaban: kode semua 5 simpul menurut urutan jalur, termasuk simpul awalan, dipisah spasi (contoh bentuk: 8×3 2×4 20 ...).`,
        kunci: '2×4 8×3 24÷6 4×5 20',
        pembahasan: `Jenis soal: Drag the Line · Special Character (tes interaktif).
Langkah:
1. Awalan yang dikunci: 2×4.
2. Hasil operasi pada satu simpul menjadi angka awal simpul berikutnya.
3. Perhitungan: 2×4 = 8; 8×3 = 24; 24÷6 = 4; 4×5 = 20.
4. 20 menjadi simpul akhir.
Jawaban ringkas: 2×4 8×3 24÷6 4×5 20
Jawaban: 2×4 → 8×3 → 24÷6 → 4×5 → 20
Jalur jawaban pada papan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-15-bahas-jalur.svg⟧
Penghubung setiap sambungan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ind-15-bahas-sambungan.svg⟧`,
        status: 'draft',
      },
    ],
  },
];

/** 12 soal Tes Penalaran Deduktif: Calendar 3, Room 2, Timeline 2, Badges 3, Timeslot 2. */
export const contohPenalaranDeduktif: Kelompok[] = [
  {
    stimulus: {
      judul: `Notulen Rapat · Calendar Date Selection`,
      isi: `Lima staf bergiliran mencatat notulen rapat harian pada bulan ini, satu orang setiap hari.
Setiap orang bertugas empat hari kerja (Senin–Jumat) berturut-turut; giliran pertama dimulai tanggal 2 dan giliran berikutnya langsung menyambung tanpa jeda sampai tanggal 27.
Kartu petunjuk:
• Laras: Tidak tersedia tanggal 2–5.
• Kevin: Bertugas sebelum Vania.
• Evan: Bertugas sesudah Laras.
• Surya: Hari terakhir tugasnya jatuh pada hari Jumat.
• Vania: Bertugas sebelum Laras.
Hari kerja: Senin sampai Jumat. Kalender bulan ini:
\\(\\begin{array}{|c|c|c|c|c|c|c|}\\hline \\text{Min} & \\text{Sen} & \\text{Sel} & \\text{Rab} & \\text{Kam} & \\text{Jum} & \\text{Sab} \\\\ \\hline 1 & 2 & 3 & 4 & 5 & 6 & 7 \\\\ \\hline 8 & 9 & 10 & 11 & 12 & 13 & 14 \\\\ \\hline 15 & 16 & 17 & 18 & 19 & 20 & 21 \\\\ \\hline 22 & 23 & 24 & 25 & 26 & 27 & 28 \\\\ \\hline 29 &  &  &  &  &  &  \\\\ \\hline \\end{array}\\)`,
    },
    soal: [
      {
        nomor: 1,
        lesson: 'Calendar Date Selection',
        tipe: 'isian_singkat',
        pertanyaan: `Pilih tanggal pertama dan terakhir tugas Evan.
Format jawaban: tanggal yang dipilih ditulis berurutan dari yang terkecil, dipisah spasi (bulan ini 29 hari; pada soal asli peserta dapat memilih paling banyak 5 tanggal).`,
        kunci: '18 23',
        pembahasan: `Jenis soal: Calendar Date Selection (tes interaktif).
Langkah:
1. Hari kerja dibagi lima giliran: giliran 1 (2, 3, 4, 5; berakhir Kamis); giliran 2 (6, 9, 10, 11; berakhir Rabu); giliran 3 (12, 13, 16, 17; berakhir Selasa); giliran 4 (18, 19, 20, 23; berakhir Senin); giliran 5 (24, 25, 26, 27; berakhir Jumat).
2. Laras tidak tersedia tanggal 2–5, sehingga tidak bisa di giliran 1.
3. Hari terakhir Surya jatuh pada Jumat; hanya giliran 5 yang berakhir hari Jumat, jadi Surya di giliran 5.
4. Kevin bertugas sebelum Vania, jadi Kevin hanya mungkin di giliran 1/2/3 dan Vania hanya mungkin di giliran 2/3/4.
5. Evan bertugas sesudah Laras, jadi Laras hanya mungkin di giliran 2/3 dan Evan hanya mungkin di giliran 3/4.
6. Vania bertugas sebelum Laras, jadi Vania di giliran 2 dan Laras di giliran 3.
7. Giliran 1 hanya dapat diisi Kevin.
8. Giliran 4 hanya dapat diisi Evan.
9. Urutan giliran: Kevin – Vania – Laras – Evan – Surya. Semua kartu terpenuhi.
10. Evan bertugas tanggal 18, 19, 20, dan 23.
Cara cepat: Tulis lima giliran beserta hari terakhirnya lebih dulu; kartu "hari terakhir" biasanya langsung mengunci satu orang.
Jawaban ringkas: 18 23
Jawaban: Tanggal 18 dan 23
Pembagian giliran pada kalender:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-01-bahas-giliran.svg⟧
Tabel penyaringan giliran:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-01-bahas-penyaringan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Rapat Evaluasi Tim · Calendar Date Selection`,
      isi: `Kartu petunjuk:
• Evan: Tidak tersedia pada hari Rabu; cuti tanggal 23–27.
• Arman: Hanya tersedia pada hari Selasa.
• Zahra: Cuti tanggal 1–6.
• Laras: Hanya tersedia pada hari Selasa dan Rabu.
Hari kerja: Senin sampai Jumat. Kalender bulan ini:
\\(\\begin{array}{|c|c|c|c|c|c|c|}\\hline \\text{Min} & \\text{Sen} & \\text{Sel} & \\text{Rab} & \\text{Kam} & \\text{Jum} & \\text{Sab} \\\\ \\hline 1 & 2 & 3 & 4 & 5 & 6 & 7 \\\\ \\hline 8 & 9 & 10 & 11 & 12 & 13 & 14 \\\\ \\hline 15 & 16 & 17 & 18 & 19 & 20 & 21 \\\\ \\hline 22 & 23 & 24 & 25 & 26 & 27 & 28 \\\\ \\hline 29 & 30 &  &  &  &  &  \\\\ \\hline \\end{array}\\)`,
    },
    soal: [
      {
        nomor: 2,
        lesson: 'Calendar Date Selection',
        tipe: 'isian_singkat',
        pertanyaan: `Pilih semua tanggal hari kerja pada bulan ini ketika seluruh anggota tim dapat bertemu.
Format jawaban: tanggal yang dipilih ditulis berurutan dari yang terkecil, dipisah spasi (bulan ini 30 hari; pada soal asli peserta dapat memilih paling banyak 5 tanggal).`,
        kunci: '10 17',
        pembahasan: `Jenis soal: Calendar Date Selection (tes interaktif).
Langkah:
1. Aturan mingguan: Evan tidak Rabu, Arman hanya Selasa, dan Laras hanya Selasa dan Rabu. Hari kerja yang cocok untuk semua anggota: Selasa.
2. Tanggal hari Selasa pada kalender: 3, 10, 17, dan 24.
3. Evan cuti tanggal 23–27, sehingga tanggal 24 gugur.
4. Zahra cuti tanggal 1–6, sehingga tanggal 3 gugur.
5. Tanggal yang tersisa: 10 dan 17.
6. Seluruh tanggal tersebut dipilih (2 tanggal).
Cara cepat: Tentukan dulu hari yang lolos semua aturan mingguan, lalu coret tanggal yang jatuh pada masa cuti.
Jawaban ringkas: 10 17
Jawaban: Tanggal 10 dan 17 (Selasa)
Kalender eliminasi: ketersediaan setiap orang:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-02-bahas-eliminasi.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Meja Layanan · Calendar Date Selection`,
      isi: `Lima staf bergiliran menjaga meja layanan pada bulan ini, satu orang setiap hari.
Setiap orang bertugas empat hari kerja (Senin–Jumat) berturut-turut; giliran pertama dimulai tanggal 2 dan giliran berikutnya langsung menyambung tanpa jeda sampai tanggal 27.
Kartu petunjuk:
• Ulfa: Hari terakhir tugasnya jatuh pada hari Rabu.
• Vania: Bertugas sebelum Dinda.
• Gita: Bertugas sesudah Vania.
• Jelita: Bertugas sebelum Ulfa.
• Dinda: Tidak tersedia tanggal 17–20.
Hari kerja: Senin sampai Jumat. Kalender bulan ini:
\\(\\begin{array}{|c|c|c|c|c|c|c|}\\hline \\text{Min} & \\text{Sen} & \\text{Sel} & \\text{Rab} & \\text{Kam} & \\text{Jum} & \\text{Sab} \\\\ \\hline 1 & 2 & 3 & 4 & 5 & 6 & 7 \\\\ \\hline 8 & 9 & 10 & 11 & 12 & 13 & 14 \\\\ \\hline 15 & 16 & 17 & 18 & 19 & 20 & 21 \\\\ \\hline 22 & 23 & 24 & 25 & 26 & 27 & 28 \\\\ \\hline 29 &  &  &  &  &  &  \\\\ \\hline \\end{array}\\)`,
    },
    soal: [
      {
        nomor: 3,
        lesson: 'Calendar Date Selection',
        tipe: 'isian_singkat',
        pertanyaan: `Pilih tanggal pertama dan terakhir tugas Jelita.
Format jawaban: tanggal yang dipilih ditulis berurutan dari yang terkecil, dipisah spasi (bulan ini 29 hari; pada soal asli peserta dapat memilih paling banyak 5 tanggal).`,
        kunci: '2 5',
        pembahasan: `Jenis soal: Calendar Date Selection (tes interaktif).
Langkah:
1. Hari kerja dibagi lima giliran: giliran 1 (2, 3, 4, 5; berakhir Kamis); giliran 2 (6, 9, 10, 11; berakhir Rabu); giliran 3 (12, 13, 16, 17; berakhir Selasa); giliran 4 (18, 19, 20, 23; berakhir Senin); giliran 5 (24, 25, 26, 27; berakhir Jumat).
2. Hari terakhir Ulfa jatuh pada Rabu; hanya giliran 2 yang berakhir hari Rabu, jadi Ulfa di giliran 2.
3. Dinda tidak tersedia tanggal 17–20, sehingga tidak bisa di giliran 3 maupun giliran 4.
4. Vania bertugas sebelum Dinda, jadi Vania hanya mungkin di giliran 1/3/4 dan Dinda di giliran 5.
5. Gita bertugas sesudah Vania, jadi Gita hanya mungkin di giliran 3/4/5.
6. Jelita bertugas sebelum Ulfa, jadi Jelita di giliran 1.
7. Gita bertugas sesudah Vania, jadi Vania di giliran 3 dan Gita di giliran 4.
8. Urutan giliran: Jelita – Ulfa – Vania – Gita – Dinda. Semua kartu terpenuhi.
9. Jelita bertugas tanggal 2, 3, 4, dan 5.
Cara cepat: Tulis lima giliran beserta hari terakhirnya lebih dulu; kartu "hari terakhir" biasanya langsung mengunci satu orang.
Jawaban ringkas: 2 5
Jawaban: Tanggal 2 dan 5
Pembagian giliran pada kalender:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-03-bahas-giliran.svg⟧
Tabel penyaringan giliran:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-03-bahas-penyaringan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Penataan Ruang Kantor · Room Allocations`,
      isi: `Tempatkan kelima karyawan ke ruangan sesuai denah dan keterangan pada kartu.
Karyawan dari divisi berbeda tidak boleh berbagi ruangan.
Ruang Pertemuan hanya boleh dipakai divisi Penjualan, dan hanya jika tidak ada Ruang 1–3 yang memenuhi seluruh ketentuan untuk orang tersebut.
Mesin Fotokopi dan Koridor bukan tempat penempatan.
Kartu petunjuk:
• Livia (Penjualan): Tidak memiliki ketentuan khusus.
• Gilang (SDM): Tidak memiliki ketentuan khusus.
• Prita (SDM): Harus di Ruang 2.
• Umar (TI): Harus sendirian di ruangannya.
• Satria (Penjualan): Harus sendirian di Ruang 1.
Denah ruangan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-04-awal.svg⟧
Ruangan yang bersebelahan: Ruang 1 dan Ruang 2; Ruang 2 dan Ruang 3; Ruang 3 dan Mesin Fotokopi.`,
    },
    soal: [
      {
        nomor: 4,
        lesson: 'Room Allocations',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan ruangan untuk setiap orang.
Format jawaban: nama ruangan tiap orang dipisah titik koma dan spasi, berurutan: Livia, Gilang, Prita, Umar, Satria.`,
        kunci: 'Ruang Pertemuan; Ruang 2; Ruang 2; Ruang 3; Ruang 1',
        pembahasan: `Jenis soal: Room Allocations (tes interaktif).
Langkah:
1. Prita harus berada di Ruang 2 (kartu Prita).
2. Satria harus sendirian di Ruang 1 (kartu Satria).
3. Umar (TI): Ruang Pertemuan hanya untuk divisi Penjualan; Ruang 2 berisi Prita dari divisi SDM; Ruang 1 sudah dipakai Satria yang harus sendirian. Jadi Umar di Ruang 3.
4. Livia (Penjualan): Ruang 2 berisi Prita dari divisi SDM; Ruang 1 sudah dipakai Satria yang harus sendirian; Ruang 3 sudah dipakai Umar yang harus sendirian. Jadi Livia di Ruang Pertemuan.
5. Gilang (SDM): Ruang Pertemuan hanya untuk divisi Penjualan; Ruang 1 sudah dipakai Satria yang harus sendirian; Ruang 3 sudah dipakai Umar yang harus sendirian. Jadi Gilang di Ruang 2.
6. Periksa: Ruang 1 Satria; Ruang 2 Gilang dan Prita; Ruang 3 Umar; Ruang Pertemuan Livia. Setiap orang ditempatkan tepat sekali, tidak ada divisi yang bercampur, seluruh petunjuk terpenuhi, dan Mesin Fotokopi serta Koridor tidak ditempati.
Cara cepat: Kunci dulu orang dengan ruangan tetap, lalu coret ruangan yang dipakai orang "sendirian" atau divisi lain. Ruang Pertemuan baru dipakai setelah semua ruang biasa gugur.
Jawaban ringkas: Ruang Pertemuan; Ruang 2; Ruang 2; Ruang 3; Ruang 1
Jawaban: Ruang 1: Satria; Ruang 2: Gilang dan Prita; Ruang 3: Umar; Ruang Pertemuan: Livia
Denah penempatan akhir:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-04-bahas-denah.svg⟧
Tabel penyaringan ruangan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-04-bahas-penyaringan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Ruang Pameran · Room Allocations`,
      isi: `Tempatkan setiap petugas pameran ke ruangan yang sesuai dengan keterangan pada kartunya.
Kartu petunjuk:
• Wahyu: Harus di Ruang Riset.
• Nabila: Berbeda ruangan dari Hana.
• Hana: Satu ruangan dengan Wahyu.
• Dewi: Berbeda ruangan dari Oka.
• Oka: Satu ruangan dengan Nabila.
Ruangan yang tersedia: Ruang Riset, Ruang Pemasaran.`,
    },
    soal: [
      {
        nomor: 5,
        lesson: 'Room Allocations',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan ruangan untuk setiap orang.
Format jawaban: nama ruangan tiap orang dipisah titik koma dan spasi, berurutan: Wahyu, Nabila, Hana, Dewi, Oka.`,
        kunci: 'Ruang Riset; Ruang Pemasaran; Ruang Riset; Ruang Riset; Ruang Pemasaran',
        pembahasan: `Jenis soal: Room Allocations (tes interaktif).
Langkah:
1. Wahyu harus di Ruang Riset (kartu Wahyu).
2. Kartu Hana: satu ruangan dengan Wahyu. Karena Wahyu di Ruang Riset, Hana di Ruang Riset.
3. Kartu Nabila: berbeda ruangan dari Hana. Karena Hana di Ruang Riset, dan hanya ada dua ruangan, Nabila di Ruang Pemasaran.
4. Kartu Oka: satu ruangan dengan Nabila. Karena Nabila di Ruang Pemasaran, Oka di Ruang Pemasaran.
5. Kartu Dewi: berbeda ruangan dari Oka. Karena Oka di Ruang Pemasaran, dan hanya ada dua ruangan, Dewi di Ruang Riset.
6. Periksa: Ruang Riset berisi Wahyu, Hana, dan Dewi; Ruang Pemasaran berisi Nabila dan Oka. Setiap orang ditempatkan tepat sekali dan kelima petunjuk terpenuhi.
Cara cepat: Mulai dari orang yang ruangannya sudah ditetapkan, lalu ikuti rantai "satu ruangan" dan "berbeda ruangan" satu per satu.
Jawaban ringkas: Ruang Riset; Ruang Pemasaran; Ruang Riset; Ruang Riset; Ruang Pemasaran
Jawaban: Ruang Riset: Wahyu, Hana, dan Dewi; Ruang Pemasaran: Nabila dan Oka
Denah penempatan akhir:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-05-bahas-denah.svg⟧
Tabel penyaringan ruangan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-05-bahas-penyaringan.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Tim Penjualan · Timeline Scheduling`,
      isi: `Rapat Tim Penjualan saat ini dijadwalkan pukul 14.30–15.00 ketika semua peserta kosong, tetapi perlu dimajukan ke waktu yang lebih awal.
Uli, Vino, dan Winda harus hadir; masing-masing boleh menggeser paling banyak satu kegiatannya sejauh 30 menit (lebih awal atau lebih lambat) sebagai satu blok utuh.
Demo Produk Klien dan semua janji di Kalender Anda tidak boleh dipindah.
Papan waktu berjalan pukul 09.00 sampai 18.00 dalam kotak 30 menit. Jadwal yang sudah terisi:
• Uli: 09.30–10.30 Rapat Strategi Pemasaran (boleh digeser 30 menit); 11.00–11.30 Tinjauan Prospek Klien (boleh digeser 30 menit); 11.30–12.00 Tindak Lanjut Penawaran (boleh digeser 30 menit); 13.00–14.30 Rapat Target Penjualan (boleh digeser 30 menit); 15.00–15.30 Koordinasi Akun Pelanggan (boleh digeser 30 menit).
• Vino: 09.00–10.00 Presentasi Proposal Klien (boleh digeser 30 menit); 10.00–11.00 Rapat Strategi Pemasaran (boleh digeser 30 menit); 11.00–12.00 Demo Produk Klien (tetap); 13.30–14.30 Rapat Target Penjualan (boleh digeser 30 menit); 15.00–16.00 Koordinasi Layanan Pelanggan (boleh digeser 30 menit); 16.30–18.00 Pembahasan Kontrak Penjualan (boleh digeser 30 menit).
• Winda: 10.30–11.00 Tinjauan Kinerja Penjualan (boleh digeser 30 menit); 11.00–12.30 Koordinasi Akun Pelanggan (boleh digeser 30 menit); 13.00–13.30 Presentasi Proposal Klien (boleh digeser 30 menit); 15.30–16.00 Tindak Lanjut Penawaran (boleh digeser 30 menit); 16.00–17.30 Tinjauan Prospek Klien (boleh digeser 30 menit).
• Kalender Anda: 09.00–10.30 Tinjauan Kinerja Pribadi (tetap); 10.30–11.00 Penyusunan Laporan Pribadi (tetap); 11.00–11.30 Konsultasi Hukum (tetap); 11.30–12.00 Pelatihan Daring (tetap); 12.30–13.00 Makan Siang dengan Mitra (tetap); 13.30–14.30 Wawancara Kandidat (tetap); 14.30–15.00 Rapat Tim Penjualan (jadwal semula, dilepas); 15.00–16.00 Rapat Lintas Divisi (tetap); 16.30–17.30 Panggilan dengan Atasan (tetap).
Keterangan: kegiatan pada daftar di atas berstatus "Kegiatan yang sudah terjadwal"; blok yang Anda pilih berarti "Waktu baru Rapat Tim Penjualan".`,
    },
    soal: [
      {
        nomor: 6,
        lesson: 'Timeline Scheduling',
        tipe: 'isian_singkat',
        pertanyaan: `Pilih waktu yang lebih awal untuk Rapat Tim Penjualan pada Kalender Anda.
Format jawaban: jam mulai blok pilihan (1 kotak berurutan, 30 menit) dengan format JJ.MM, contoh 09.30.`,
        kunci: '13.00',
        pembahasan: `Jenis soal: Timeline Scheduling (tes interaktif).
Langkah:
1. Pada Kalender Anda (Rapat Tim Penjualan semula 14.30–15.00 dilepas lebih dulu), blok 30 menit yang masih kosong sebelum waktu semula: 12.00–12.30; 13.00–13.30.
2. 12.00–12.30 gugur: Winda ada Koordinasi Akun Pelanggan 11.00–12.30; digeser 30 menit ke arah mana pun tetap bertabrakan.
3. 13.00–13.30 sah: Uli menggeser Rapat Target Penjualan dari 13.00–14.30 ke 13.30–15.00, Vino sudah kosong, dan Winda menggeser Presentasi Proposal Klien dari 13.00–13.30 ke 12.30–13.00.
Cara cepat: Cari dulu blok kosong di Kalender Anda, lalu periksa tiap orang: kosong, atau cukup satu kegiatan yang digeser 30 menit tanpa menabrak kegiatan lain.
Jawaban ringkas: 13.00 (blok 13.00–13.30)
Jawaban: Rapat Tim Penjualan 13.00–13.30
Garis waktu sebelum dan sesudah dipindahkan:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-06-bahas-sebelum-sesudah.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Reservasi Pelatihan TI · Timeline Scheduling`,
      isi: `Empat ruang kantor dipakai bersama oleh unit TI dan unit penjualan.
Unit TI akan mengadakan dua sesi Pelatihan TI di Ruang 4, masing-masing 60 menit, dan setiap pelatihan didahului persiapan 30 menit.
Setelah pelatihan kedua ada pembongkaran peralatan 60 menit; seluruh rangkaian berlangsung berurutan tanpa jeda dalam satu reservasi.
Selama kedua sesi pelatihan, tidak boleh ada Rapat Penjualan di ruangan mana pun.
Ruang 3 juga harus kosong sepanjang reservasi karena dipakai untuk menyiapkan peralatan.
Papan waktu berjalan pukul 09.00 sampai 18.00 dalam kotak 30 menit. Jadwal yang sudah terisi:
• Ruang 1: 09.30–10.00 Demo Internal Produk; 10.30–11.00 Peninjauan Keamanan Aplikasi; 11.30–12.00 Koordinasi Divisi TI; 12.30–13.30 Rapat Penjualan.
• Ruang 2: 09.00–10.00 Peninjauan Keamanan Aplikasi; 10.30–11.00 Sesi Tanya Jawab Pelatihan; 11.00–11.30 Rapat Penjualan; 11.30–12.00 Demo Internal Produk; 13.00–14.00 Orientasi Sistem Baru; 17.00–17.30 Rapat Implementasi Sistem.
• Ruang 3: 14.00–14.30 Rapat Anggaran Unit; 14.30–16.00 Pemeliharaan Perangkat; 16.00–16.30 Peninjauan Keamanan Aplikasi; 16.30–17.30 Koordinasi Fasilitas Ruang; 17.30–18.00 Uji Koneksi Peralatan.
• Ruang 4: 13.30–15.00 Orientasi Sistem Baru; 15.00–16.00 Uji Koneksi Peralatan; 16.00–17.30 Demo Internal Produk; 17.30–18.00 Koordinasi Divisi TI.
Keterangan: kegiatan pada daftar di atas berstatus "Ruangan sudah terpakai"; blok yang Anda pilih berarti "Reservasi Ruang 4".`,
    },
    soal: [
      {
        nomor: 7,
        lesson: 'Timeline Scheduling',
        tipe: 'isian_singkat',
        pertanyaan: `Pilih waktu reservasi Ruang 4 untuk seluruh rangkaian (240 menit).
Format jawaban: jam mulai blok pilihan (8 kotak berurutan, 240 menit) dengan format JJ.MM, contoh 09.30.`,
        kunci: '09.30',
        pembahasan: `Jenis soal: Timeline Scheduling (tes interaktif).
Langkah:
1. Satu reservasi = Persiapan Pelatihan Pertama 30 menit → Pelatihan TI Pertama 60 menit → Persiapan Pelatihan Kedua 30 menit → Pelatihan TI Kedua 60 menit → Pembongkaran Peralatan 60 menit = 240 menit (8 kotak berurutan).
2. Rapat Penjualan: Ruang 1 12.30–13.30; Ruang 2 11.00–11.30. Larangan hanya berlaku selama fase pelatihan, bukan saat persiapan atau pembongkaran.
3. Ruang 4 kosong cukup panjang untuk mulai pukul 09.00, 09.30.
4. Mulai 09.00 gugur: Pelatihan TI Kedua 11.00–12.00 bersamaan dengan Rapat Penjualan di Ruang 2 11.00–11.30.
5. Mulai 09.30 sah: Ruang 3 kosong 09.30–13.30 dan tidak ada Rapat Penjualan selama fase pelatihan.
6. Rincian reservasi: Persiapan Pelatihan Pertama 09.30–10.00; Pelatihan TI Pertama 10.00–11.00; Persiapan Pelatihan Kedua 11.00–11.30; Pelatihan TI Kedua 11.30–12.30; Pembongkaran Peralatan 12.30–13.30.
Cara cepat: Cari waktu ketika ruang tujuan dan ruang pendukung sama-sama kosong sepanjang reservasi, lalu cek Rapat Penjualan hanya terhadap dua fase pelatihan.
Jawaban ringkas: 09.30 (blok 09.30–13.30)
Jawaban: Ruang 4 09.30–13.30
Garis waktu reservasi dan pemeriksaannya:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-07-bahas-reservasi.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Urutan Kedatangan · Badges`,
      isi: `Enam pegawai tiba di kantor satu per satu pada pagi yang sama. Tidak ada dua orang yang tiba bersamaan.
Kartu petunjuk:
• Gilang: Berada di tiga urutan pertama.
• Raka: Tidak ada petunjuk tentang Raka.
• Umar: Tiba lebih awal daripada Ali.
• Ali: Tepat dua orang berada di antara dirinya dan Sinta dalam urutan kedatangan.
• Sinta: Berada di urutan ke-2.
• Cinta: Tiba lebih awal daripada Raka, dengan tepat dua orang di antara mereka.`,
    },
    soal: [
      {
        nomor: 8,
        lesson: 'Badges',
        tipe: 'isian_singkat',
        pertanyaan: `Pasangkan lencana 1 sampai 6 pada kartu setiap orang menurut urutan kedatangan: lencana 1 untuk orang yang tiba paling awal, lencana 6 untuk orang yang tiba paling akhir. Setiap lencana dipakai tepat satu kali.
Format jawaban: nomor lencana tiap nama dipisah spasi, sesuai urutan nama berikut: Gilang, Raka, Umar, Ali, Sinta, Cinta.`,
        kunci: '1 6 4 5 2 3',
        pembahasan: `Jenis soal: Badges (Logical Ranking) (tes interaktif).
Langkah:
1. Ada 6 orang dan 6 lencana yang masing-masing dipakai sekali, jadi setiap urutan 1–6 ditempati tepat satu orang. Catat urutan yang masih mungkin untuk setiap orang, lalu pakai petunjuk yang paling menentukan lebih dulu.
2. Kartu Sinta (“Berada di urutan ke-2.”): Sinta pasti di urutan 2.
3. Kartu Ali (“Tepat dua orang berada di antara dirinya dan Sinta dalam urutan kedatangan.”): karena Sinta pasti di urutan 2, Ali pasti di urutan 5.
4. Kartu Gilang (“Berada di tiga urutan pertama.”): karena urutan 2 sudah milik Sinta, Gilang hanya mungkin di urutan 1 atau 3.
5. Kartu Umar (“Tiba lebih awal daripada Ali.”): karena urutan 2 sudah milik Sinta dan Ali pasti di urutan 5, Umar hanya mungkin di urutan 1, 3, atau 4.
6. Kartu Cinta (“Tiba lebih awal daripada Raka, dengan tepat dua orang di antara mereka.”): karena urutan 5 sudah milik Ali, Cinta hanya mungkin di urutan 1 atau 3 dan Raka hanya mungkin di urutan 4 atau 6. Akibatnya, hanya Raka yang masih mungkin menempati urutan 6, jadi Raka pasti di urutan 6; hanya Umar yang masih mungkin menempati urutan 4, jadi Umar pasti di urutan 4. Dengan petunjuk yang sama, kini Cinta pasti di urutan 3. Akibatnya, urutan 3 sudah milik Cinta, jadi Gilang pasti di urutan 1.
7. Urutan akhir menurut urutan kedatangan: 1. Gilang; 2. Sinta; 3. Cinta; 4. Umar; 5. Ali; 6. Raka. Setiap orang mendapat satu lencana dan seluruh 5 petunjuk terpenuhi.
Cara cepat: Buat tabel nama × urutan 1–6; kerjakan dulu petunjuk urutan tertentu dan beberapa urutan pertama; pasangan berjarak tepat hanya punya sedikit letak yang mungkin, jadi cocokkan dengan posisi yang sudah diketahui; rangkai petunjuk “tiba lebih awal” dan “tiba lebih lambat” menjadi satu rantai.
Jawaban ringkas: 1 6 4 5 2 3
Jawaban: 1. Gilang; 2. Sinta; 3. Cinta; 4. Umar; 5. Ali; 6. Raka
Lajur urutan dan petunjuknya:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-08-bahas-lajur.svg⟧`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Peringkat Gaji · Badges`,
      isi: `Enam pegawai menerima gaji bulanan yang berbeda-beda. Tidak ada dua orang yang gajinya sama.
Kartu petunjuk:
• Haris: Bergaji lebih rendah daripada Farhan.
• Cinta: Berada di tiga peringkat teratas.
• Bagas: Berada di tiga peringkat teratas.
• Intan: Bergaji lebih rendah daripada Bagas, dengan tepat satu orang di antara mereka.
• Farhan: Jika ia berada di peringkat ke-4, Cinta bergaji lebih tinggi daripada Umar. Selisih peringkat Intan dengan Cinta lebih besar daripada selisih peringkatnya dengan Intan.
• Umar: Bergaji lebih tinggi daripada Bagas.`,
    },
    soal: [
      {
        nomor: 9,
        lesson: 'Badges',
        tipe: 'isian_singkat',
        pertanyaan: `Pasangkan lencana 1 sampai 6 pada kartu setiap orang menurut peringkat gaji: lencana 1 untuk orang yang bergaji paling tinggi, lencana 6 untuk orang yang bergaji paling rendah. Setiap lencana dipakai tepat satu kali.
Format jawaban: nomor lencana tiap nama dipisah spasi, sesuai urutan nama berikut: Haris, Cinta, Bagas, Intan, Farhan, Umar.`,
        kunci: '6 1 3 5 4 2',
        pembahasan: `Jenis soal: Badges (Logical Ranking) (tes interaktif).
Langkah:
1. Ada 6 orang dan 6 lencana yang masing-masing dipakai sekali, jadi setiap peringkat 1–6 ditempati tepat satu orang. Catat peringkat yang masih mungkin untuk setiap orang, lalu pakai petunjuk yang paling menentukan lebih dulu.
2. Gabungkan kartu Bagas (“Berada di tiga peringkat teratas.”) dan kartu Umar (“Bergaji lebih tinggi daripada Bagas.”): susunan (Bagas, Umar) yang memenuhi keduanya hanya (2, 1), (3, 1), atau (3, 2), jadi Bagas hanya mungkin di peringkat 2 atau 3 dan Umar hanya mungkin di peringkat 1 atau 2.
3. Kartu Intan (“Bergaji lebih rendah daripada Bagas, dengan tepat satu orang di antara mereka.”): karena Bagas hanya mungkin di peringkat 2 atau 3, Intan hanya mungkin di peringkat 4 atau 5.
4. Kartu Haris (“Bergaji lebih rendah daripada Farhan.”): Farhan hanya mungkin di peringkat 1–5 dan Haris hanya mungkin di peringkat 2–6.
5. Kartu Cinta (“Berada di tiga peringkat teratas.”): Cinta hanya mungkin di peringkat 1–3. Akibatnya, hanya Haris yang masih mungkin menempati peringkat 6, jadi Haris pasti di peringkat 6.
6. Kartu Farhan (“Jika ia berada di peringkat ke-4, Cinta bergaji lebih tinggi daripada Umar.”; “Selisih peringkat Intan dengan Cinta lebih besar daripada selisih peringkatnya dengan Intan.”): karena peringkat 6 sudah milik Haris dan Umar hanya mungkin di peringkat 1 atau 2, Farhan hanya mungkin di peringkat 3–5 dan Cinta hanya mungkin di peringkat 1 atau 2 (sebelumnya 1–3).
7. Gabungkan kartu Farhan (“Jika ia berada di peringkat ke-4, Cinta bergaji lebih tinggi daripada Umar.”) dan kartu Umar (“Bergaji lebih tinggi daripada Bagas.”): karena Cinta hanya mungkin di peringkat 1 atau 2, susunan (Farhan, Cinta, Umar, Bagas) yang memenuhi keduanya hanya (4, 1, 2, 3), (5, 1, 2, 3), atau (5, 2, 1, 3), jadi Farhan hanya mungkin di peringkat 4 atau 5 (sebelumnya 3–5) dan Bagas pasti di peringkat 3 (sebelumnya 2 atau 3).
8. Kartu Intan (“Bergaji lebih rendah daripada Bagas, dengan tepat satu orang di antara mereka.”): karena Bagas pasti di peringkat 3, Intan pasti di peringkat 5. Akibatnya, peringkat 5 sudah milik Intan, jadi Farhan pasti di peringkat 4.
9. Kartu Farhan (“Jika ia berada di peringkat ke-4, Cinta bergaji lebih tinggi daripada Umar.”): karena peringkat 3, 5, dan 6 sudah terisi (Bagas, Intan, Haris) dan Farhan pasti di peringkat 4, Cinta pasti di peringkat 1 dan Umar pasti di peringkat 2.
10. Urutan akhir menurut peringkat gaji: 1. Cinta; 2. Umar; 3. Bagas; 4. Farhan; 5. Intan; 6. Haris. Setiap orang mendapat satu lencana dan seluruh 7 petunjuk terpenuhi.
Cara cepat: Buat tabel nama × peringkat 1–6; kerjakan dulu petunjuk beberapa peringkat teratas; pasangan berjarak tepat hanya punya sedikit letak yang mungkin, jadi cocokkan dengan posisi yang sudah diketahui; rangkai petunjuk “bergaji lebih tinggi” dan “bergaji lebih rendah” menjadi satu rantai; petunjuk perbandingan selisih dan “jika” dipakai setelah sebagian posisi tersempit; bila satu petunjuk saja tidak cukup, gabungkan dua petunjuk yang menyebut orang yang sama.
Jawaban ringkas: 6 1 3 5 4 2
Jawaban: 1. Cinta; 2. Umar; 3. Bagas; 4. Farhan; 5. Intan; 6. Haris
Lajur urutan dan petunjuknya:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-09-bahas-lajur.svg⟧`,
        tingkat: 'sulit',
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Peringkat Skor Tes · Badges`,
      isi: `Enam peserta mengikuti tes keterampilan yang sama. Tidak ada dua orang yang skornya sama.
Kartu petunjuk:
• Dika: Tidak ada petunjuk tentang Dika.
• Joko: Tepat satu orang berada di antara dirinya dan Kirana dalam peringkat skor.
• Laras: Berada tepat satu peringkat di atas Kirana.
• Kirana: Berada di peringkat bernomor ganjil.
• Cinta: Memperoleh skor lebih tinggi daripada Tio.
• Tio: Tepat satu orang berada di antara dirinya dan Kirana dalam peringkat skor.`,
    },
    soal: [
      {
        nomor: 10,
        lesson: 'Badges',
        tipe: 'isian_singkat',
        pertanyaan: `Pasangkan lencana 1 sampai 6 pada kartu setiap orang menurut peringkat skor: lencana 1 untuk orang yang memperoleh skor paling tinggi, lencana 6 untuk orang yang memperoleh skor paling rendah. Setiap lencana dipakai tepat satu kali.
Format jawaban: nomor lencana tiap nama dipisah spasi, sesuai urutan nama berikut: Dika, Joko, Laras, Kirana, Cinta, Tio.`,
        kunci: '6 1 2 3 4 5',
        pembahasan: `Jenis soal: Badges (Logical Ranking) (tes interaktif).
Langkah:
1. Ada 6 orang dan 6 lencana yang masing-masing dipakai sekali, jadi setiap peringkat 1–6 ditempati tepat satu orang. Catat peringkat yang masih mungkin untuk setiap orang, lalu pakai petunjuk yang paling menentukan lebih dulu.
2. Kartu Kirana (“Berada di peringkat bernomor ganjil.”): Kirana hanya mungkin di peringkat 1, 3, atau 5.
3. Kartu Cinta (“Memperoleh skor lebih tinggi daripada Tio.”): Cinta hanya mungkin di peringkat 1–5 dan Tio hanya mungkin di peringkat 2–6.
4. Gabungkan kartu Joko (“Tepat satu orang berada di antara dirinya dan Kirana dalam peringkat skor.”) dan kartu Tio (“Tepat satu orang berada di antara dirinya dan Kirana dalam peringkat skor.”): susunan (Joko, Kirana, Tio) yang memenuhi keduanya hanya (1, 3, 5), jadi Joko pasti di peringkat 1, Kirana pasti di peringkat 3 (sebelumnya 1, 3, atau 5), dan Tio pasti di peringkat 5 (sebelumnya 2–6).
5. Kartu Laras (“Berada tepat satu peringkat di atas Kirana.”): karena Kirana pasti di peringkat 3, Laras pasti di peringkat 2. Akibatnya, peringkat 2 sudah milik Laras, jadi Cinta pasti di peringkat 4; peringkat 4 sudah milik Cinta, jadi Dika pasti di peringkat 6.
6. Urutan akhir menurut peringkat skor: 1. Joko; 2. Laras; 3. Kirana; 4. Cinta; 5. Tio; 6. Dika. Setiap orang mendapat satu lencana dan seluruh 5 petunjuk terpenuhi.
Cara cepat: Buat tabel nama × peringkat 1–6; kerjakan dulu petunjuk peringkat ganjil/genap; pasangan berjarak tepat hanya punya sedikit letak yang mungkin, jadi cocokkan dengan posisi yang sudah diketahui; rangkai petunjuk “memperoleh skor lebih tinggi” dan “memperoleh skor lebih rendah” menjadi satu rantai; bila satu petunjuk saja tidak cukup, gabungkan dua petunjuk yang menyebut orang yang sama.
Jawaban ringkas: 6 1 2 3 4 5
Jawaban: 1. Joko; 2. Laras; 3. Kirana; 4. Cinta; 5. Tio; 6. Dika
Lajur urutan dan petunjuknya:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-10-bahas-lajur.svg⟧`,
        tingkat: 'sulit',
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Penjualan dan Klien · Timeslot Scheduling`,
      isi: `Jadwalkan keempat kegiatan berikut pada jadwal hari ini.
Pemeriksaan Proposal harus selesai sebelum Rapat Strategi Klien dimulai, dan Rapat Strategi Klien harus selesai sebelum Presentasi Penawaran dimulai.
Tinjauan bersama Kepala Penjualan harus langsung dimulai setelah Koordinasi dengan Manajer Akun selesai.
Setelah semua syarat terpenuhi, jadwalkan Presentasi Penawaran sedini mungkin.
Papan jadwal berjalan pukul 09.00 sampai 18.00 dalam kotak 30 menit; kegiatan tidak boleh saling menumpuk, tidak boleh menimpa kegiatan tetap, dan tidak boleh melewati pukul 18.00.
Kegiatan yang harus dijadwalkan:
• Presentasi Penawaran (60 menit)
• Pemeriksaan Proposal (60 menit)
• Tinjauan bersama Kepala Penjualan (30 menit)
• Rapat Strategi Klien (60 menit)
Kegiatan tetap (sudah terisi):
• 09.00–09.30 Rapat Mingguan
• 10.30–11.30 Pengarahan Tim
• 12.30–13.30 Rapat Unit
• 14.30–15.00 Koordinasi dengan Manajer Akun`,
    },
    soal: [
      {
        nomor: 11,
        lesson: 'Timeslot Scheduling',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan jam mulai setiap kegiatan.
Format jawaban: jam mulai tiap kegiatan dengan format JJ.MM, dipisah spasi, berurutan: Presentasi Penawaran, Pemeriksaan Proposal, Tinjauan bersama Kepala Penjualan, Rapat Strategi Klien.`,
        kunci: '13.30 09.30 15.00 11.30',
        pembahasan: `Jenis soal: Timeslot Scheduling (tes interaktif).
Langkah:
1. Jadwal tetap (abu-abu): Rapat Mingguan 09.00–09.30; Pengarahan Tim 10.30–11.30; Rapat Unit 12.30–13.30; Koordinasi dengan Manajer Akun 14.30–15.00.
2. Celah kosong: 09.30–10.30 (60 menit); 11.30–12.30 (60 menit); 13.30–14.30 (60 menit); 15.00–18.00 (180 menit).
3. Tinjauan bersama Kepala Penjualan harus dimulai tepat saat Koordinasi dengan Manajer Akun selesai, jadi Tinjauan bersama Kepala Penjualan 15.00–15.30.
4. Susunan akhir: Pemeriksaan Proposal 09.30–10.30; Rapat Strategi Klien 11.30–12.30; Presentasi Penawaran 13.30–14.30; Tinjauan bersama Kepala Penjualan 15.00–15.30.
5. Pemeriksaan: Pemeriksaan Proposal selesai sebelum Rapat Strategi Klien dimulai; Rapat Strategi Klien selesai sebelum Presentasi Penawaran dimulai; Tinjauan bersama Kepala Penjualan dimulai tepat saat Koordinasi dengan Manajer Akun selesai — semua terpenuhi, dan tidak ada kegiatan yang menumpuk atau menimpa jadwal tetap.
6. Penelusuran seluruh penempatan: 22 susunan memenuhi semua syarat; Presentasi Penawaran paling awal dapat dimulai 13.30, dan hanya susunan ini yang mencapainya.
Cara cepat: Tinjauan bersama Kepala Penjualan menempel sesudah Koordinasi dengan Manajer Akun: 15.00–15.30. Lalu tempatkan Pemeriksaan Proposal (60 menit) di celah 09.30–10.30, Rapat Strategi Klien (60 menit) di celah 11.30–12.30, dan Presentasi Penawaran (60 menit) di celah 13.30–14.30 menurut urutannya.
Jawaban ringkas: 13.30 09.30 15.00 11.30
Jawaban: Pemeriksaan Proposal 09.30–10.30; Rapat Strategi Klien 11.30–12.30; Presentasi Penawaran 13.30–14.30; Tinjauan bersama Kepala Penjualan 15.00–15.30
Blok durasi, celah kosong, dan susunan akhir:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-11-bahas-blok-durasi.svg⟧`,
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Pemeriksaan Audit · Timeslot Scheduling`,
      isi: `Jadwalkan keempat kegiatan berikut pada jadwal hari ini.
Konfirmasi Temuan harus dimulai tepat 60 menit setelah Pemeriksaan Bukti Audit selesai.
Pengujian Sampel harus selesai sebelum Penyusunan Rekomendasi dimulai.
Semua kegiatan harus selesai paling lambat pukul 17.30.
Papan jadwal berjalan pukul 09.00 sampai 18.00 dalam kotak 30 menit; kegiatan tidak boleh saling menumpuk, tidak boleh menimpa kegiatan tetap, dan tidak boleh melewati pukul 18.00.
Kegiatan yang harus dijadwalkan:
• Pemeriksaan Bukti Audit (60 menit)
• Konfirmasi Temuan (30 menit)
• Pengujian Sampel (90 menit)
• Penyusunan Rekomendasi (90 menit)
Kegiatan tetap (sudah terisi):
• 09.30–10.00 Rapat Mingguan
• 11.30–12.00 Konsultasi Atasan
• 12.00–12.30 Rapat Koordinasi
• 13.30–14.00 Istirahat
• 14.00–14.30 Pengarahan Tim
• 15.00–15.30 Pemeriksaan Sistem
• 17.00–17.30 Panggilan Klien`,
    },
    soal: [
      {
        nomor: 12,
        lesson: 'Timeslot Scheduling',
        tipe: 'isian_singkat',
        pertanyaan: `Tentukan jam mulai setiap kegiatan.
Format jawaban: jam mulai tiap kegiatan dengan format JJ.MM, dipisah spasi, berurutan: Pemeriksaan Bukti Audit, Konfirmasi Temuan, Pengujian Sampel, Penyusunan Rekomendasi.`,
        kunci: '12.30 14.30 10.00 15.30',
        pembahasan: `Jenis soal: Timeslot Scheduling (tes interaktif).
Langkah:
1. Jadwal tetap (abu-abu): Rapat Mingguan 09.30–10.00; Konsultasi Atasan 11.30–12.00; Rapat Koordinasi 12.00–12.30; Istirahat 13.30–14.00; Pengarahan Tim 14.00–14.30; Pemeriksaan Sistem 15.00–15.30; Panggilan Klien 17.00–17.30.
2. Celah kosong sebelum 17.30: 09.00–09.30 (30 menit); 10.00–11.30 (90 menit); 12.30–13.30 (60 menit); 14.30–15.00 (30 menit); 15.30–17.00 (90 menit).
3. Total durasi keempat kegiatan 270 menit; total celah sebelum tenggat 300 menit.
4. Susunan akhir: Pengujian Sampel 10.00–11.30; Pemeriksaan Bukti Audit 12.30–13.30; Konfirmasi Temuan 14.30–15.00; Penyusunan Rekomendasi 15.30–17.00.
5. Pemeriksaan: Konfirmasi Temuan dimulai tepat 60 menit setelah Pemeriksaan Bukti Audit selesai; Pengujian Sampel selesai sebelum Penyusunan Rekomendasi dimulai; semua kegiatan selesai paling lambat 17.30 — semua terpenuhi, dan tidak ada kegiatan yang menumpuk atau menimpa jadwal tetap.
6. Penelusuran seluruh penempatan pada batas 30 menit hanya menyisakan susunan ini.
Cara cepat: Ada sisa 30 menit dari celah sebelum 17.30. Pasangan Pemeriksaan Bukti Audit–Konfirmasi Temuan membutuhkan 60 + 60 + 30 = 150 menit sebagai rentang; cocokkan dengan rentang 12.30–15.00. Lalu tempatkan Pengujian Sampel (90 menit) di celah 10.00–11.30, dan Penyusunan Rekomendasi (90 menit) di celah 15.30–17.00 menurut urutannya.
Jawaban ringkas: 12.30 14.30 10.00 15.30
Jawaban: Pengujian Sampel 10.00–11.30; Pemeriksaan Bukti Audit 12.30–13.30; Konfirmasi Temuan 14.30–15.00; Penyusunan Rekomendasi 15.30–17.00
Blok durasi, celah kosong, dan susunan akhir:
⟦gambar:gambar/jadiojk/pcam10-tku-gen-ded-12-bahas-blok-durasi.svg⟧`,
        status: 'draft',
      },
    ],
  },
];

/** 12 soal Tes Bahasa Inggris: Sentence Completion 4, Sentence Improvement 2, Grammatically Correct Sentence 1, Sentence Arrangement 1, Reading Comprehension 4 (satu bacaan). */
export const contohBahasaInggris: Kelompok[] = [
  {
    soal: [
      {
        nomor: 1,
        lesson: 'Grammar and Vocabulary > Sentence Completion',
        tipe: 'pg',
        pertanyaan: `Choose the word that best completes the sentence.
The committee will announce its final ______ on the new parking rules after the public meeting next Tuesday.`,
        opsi: [
          { label: 'A', teks: `decisive` },
          { label: 'B', teks: `decisively` },
          { label: 'C', teks: `decision` },
          { label: 'D', teks: `decide` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Sentence Completion - 4 Option (pilihan ganda).
Konsep: Bentuk kata: noun sebagai inti frasa
Kata kunci: its final ____ on
Langkah:
1. Decision adalah noun yang menamai benda atau gagasan (keputusan). Bagian kosong berada setelah final dan sebelum preposisi on, sehingga posisinya adalah inti frasa noun.
2. Kalimat lengkap: The committee will announce its final decision on the new parking rules after the public meeting next Tuesday.
Alasan opsi salah:
• A. Decisive adalah adjective; adjective menerangkan noun, sedangkan posisi ini membutuhkan noun untuk menjadi inti frasa final ____ on.
• B. Decisively adalah adverb; adverb menerangkan verb, adjective, atau adverb lain, sedangkan posisi ini membutuhkan noun untuk menjadi inti frasa final ____ on.
• D. Decide adalah verb; verb menyatakan tindakan, sedangkan posisi ini membutuhkan noun untuk menjadi inti frasa final ____ on.
Cara cepat: Determiner atau adjective + ____ + preposisi (the ____ of) hampir selalu menuntut noun.
Jawaban: C. decision`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 2,
        lesson: 'Grammar and Vocabulary > Sentence Completion',
        tipe: 'pg',
        pertanyaan: `Choose the word that best completes the sentence.
The new route is ______ shorter than the old one, saving drivers about twenty minutes on each trip.`,
        opsi: [
          { label: 'A', teks: `significantly` },
          { label: 'B', teks: `signify` },
          { label: 'C', teks: `significant` },
          { label: 'D', teks: `significance` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Sentence Completion - 4 Option (pilihan ganda).
Konsep: Bentuk kata: adverb yang menerangkan adjective
Kata kunci: is ____ shorter
Langkah:
1. Significantly adalah adverb yang menerangkan verb, adjective, atau adverb lain (secara signifikan). Bagian kosong menerangkan adjective shorter; kata yang menerangkan adjective adalah adverb.
2. Kalimat lengkap: The new route is significantly shorter than the old one, saving drivers about twenty minutes on each trip.
Alasan opsi salah:
• B. Signify adalah verb; verb menyatakan tindakan, sedangkan posisi ini membutuhkan adverb untuk menerangkan adjective shorter.
• C. Significant adalah adjective; adjective menerangkan noun, sedangkan posisi ini membutuhkan adverb untuk menerangkan adjective shorter.
• D. Significance adalah noun; noun menamai benda atau gagasan, sedangkan posisi ini membutuhkan adverb untuk menerangkan adjective shorter.
Cara cepat: Pada soal ini, bagian kosong menerangkan adjective shorter. Dari opsi yang tersedia, pilih adverb.
Jawaban: A. significantly`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 3,
        lesson: 'Grammar and Vocabulary > Sentence Completion',
        tipe: 'pg',
        pertanyaan: `Choose the word that best completes the sentence.
Energy costs ______ for nearly half of the factory's monthly expenses, so reducing them is the manager's main priority.`,
        opsi: [
          { label: 'A', teks: `apply` },
          { label: 'B', teks: `allow` },
          { label: 'C', teks: `account` },
          { label: 'D', teks: `care` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Sentence Completion - 4 Option (pilihan ganda).
Konsep: Kolokasi account for (menjadi porsi)
Kata kunci: for nearly half of
Langkah:
1. Account for berarti merupakan bagian sebesar; biaya energi merupakan hampir separuh pengeluaran bulanan pabrik.
2. Kalimat lengkap: Energy costs account for nearly half of the factory's monthly expenses, so reducing them is the manager's main priority.
Alasan opsi salah:
• A. Apply for berarti mengajukan permohonan; biaya tidak mengajukan permohonan.
• B. Allow for berarti memperhitungkan kemungkinan; kalimat menyatakan besar porsi biaya, bukan perhitungan kemungkinan.
• D. Care for berarti merawat atau menyukai; maknanya tidak sesuai dengan porsi pengeluaran.
Cara cepat: Jika bagian kosong diikuti for + besaran (half, a third, 40 percent), account for menyatakan porsi dari keseluruhan.
Jawaban: C. account`,
        tingkat: 'sulit',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 4,
        lesson: 'Grammar and Vocabulary > Sentence Completion',
        tipe: 'pg',
        pertanyaan: `Choose the word that best completes the sentence.
Attendance at the safety briefing is ______ for all new staff, and anyone who misses it cannot start work on the production floor.`,
        opsi: [
          { label: 'A', teks: `strict` },
          { label: 'B', teks: `controversial` },
          { label: 'C', teks: `recommended` },
          { label: 'D', teks: `compulsory` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Sentence Completion - 4 Option (pilihan ganda).
Konsep: Adjective dan akibat aturan
Kata kunci: anyone who misses it cannot start work
Langkah:
1. Compulsory (adjective, B2 pada daftar Oxford) berarti wajib. Orang yang tidak hadir tidak boleh mulai bekerja, jadi kehadiran pada briefing itu diwajibkan.
2. Kalimat lengkap: Attendance at the safety briefing is compulsory for all new staff, and anyone who misses it cannot start work on the production floor.
Alasan opsi salah:
• A. Strict berarti ketat dan menerangkan aturan atau orang (strict rules, a strict teacher); kehadiran tidak disebut strict, melainkan diwajibkan.
• B. Controversial berarti memicu perdebatan; makna ini tidak menyatakan kewajiban.
• C. Recommended berarti dianjurkan, tetapi tidak diwajibkan; arahnya berlawanan dengan petunjuk "anyone who misses it cannot start work".
Cara cepat: Temukan petunjuk makna di kalimat (cakupan, akibat, pertentangan), tentukan gagasan yang dibutuhkan, lalu pilih adjective yang menyatakan gagasan itu.
Jawaban: D. compulsory`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 5,
        lesson: 'Grammar and Vocabulary > Sentence Improvement',
        tipe: 'pg',
        pertanyaan: `Choose the best replacement for the italicised part (the italicised part is shown in square brackets). If it needs no change, choose E.
There is no point in [ask the supplier for a discount] after the contract has been signed.`,
        opsi: [
          { label: 'A', teks: `asked the supplier for a discount` },
          { label: 'B', teks: `asking the supplier for a discount` },
          { label: 'C', teks: `asks the supplier for a discount` },
          { label: 'D', teks: `to ask the supplier for a discount` },
          { label: 'E', teks: `No improvement needed` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Sentence Improvement (pilihan ganda).
Konsep: Gerund setelah preposisi
Kata kunci: no point in
Langkah:
1. Pada "no point in", in adalah preposisi sehingga kegiatan sesudahnya dinyatakan dengan V-ing (gerund).
2. Kalimat lengkap: There is no point in asking the supplier for a discount after the contract has been signed. Bagian di luar rentang miring tetap.
Alasan opsi salah:
• A. Asked adalah V2/V3, bukan gerund yang dapat menjadi objek preposisi in.
• C. Asks adalah verb finite berakhiran -s yang memerlukan subjek sendiri, sehingga tidak dapat menjadi objek preposisi in.
• D. To ask memakai to, padahal setelah preposisi in tidak dapat muncul infinitive; diperlukan V-ing (gerund).
• E. Bentuk awal "ask the supplier for a discount" perlu diganti. Ask adalah V1; setelah preposisi in diperlukan V-ing (gerund).
Cara cepat: Periksa kata tepat sebelum rentang. Bila kata itu preposisi (for, in, of, about, before, without, by …), kegiatan sesudahnya ditulis dalam bentuk V-ing.
Jawaban: B. asking the supplier for a discount`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 6,
        lesson: 'Grammar and Vocabulary > Sentence Improvement',
        tipe: 'pg',
        pertanyaan: `Choose the best replacement for the italicised part (the italicised part is shown in square brackets). If it needs no change, choose E.
One of the new printers on the third floor [need a replacement cartridge].`,
        opsi: [
          { label: 'A', teks: `to need a replacement cartridge` },
          { label: 'B', teks: `needs a replacement cartridge` },
          { label: 'C', teks: `are needing a replacement cartridge` },
          { label: 'D', teks: `have needed a replacement cartridge` },
          { label: 'E', teks: `No improvement needed` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Sentence Improvement (pilihan ganda).
Konsep: Subject–verb agreement dengan expression of quantity
Kata kunci: One of the new printers
Langkah:
1. Inti subjek "one of the new printers" tunggal sehingga cocok dengan needs.
2. Kalimat lengkap: One of the new printers on the third floor needs a replacement cartridge. Bagian di luar rentang miring tetap.
Alasan opsi salah:
• A. To need adalah to-infinitive, bukan verb finite, sehingga kalimat tidak memiliki predikat.
• C. Are needing: are dipakai untuk subjek jamak, sedangkan inti subjek "one of the new printers" tunggal.
• D. Have needed: have dipakai untuk subjek jamak, sedangkan inti subjek "one of the new printers" tunggal.
• E. Bentuk awal "need a replacement cartridge" perlu diganti. Need dipakai untuk subjek jamak, sedangkan inti subjek "one of the new printers" tunggal.
Cara cepat: Each, every, one of, dan the number of memakai verb singular; a number of + noun jamak memakai verb plural. Setelah itu periksa bentuk verb sesudah auxiliary.
Jawaban: B. needs a replacement cartridge`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 7,
        lesson: 'Grammar and Vocabulary > Grammatically Correct Sentence',
        tipe: 'pg',
        pertanyaan: `Identify the sentence that is grammatically correct.`,
        opsi: [
          { label: 'A', teks: `The officer who checked the documents told my manager and myself that one form was missing.` },
          { label: 'B', teks: `The officer who checked the documents told my manager and I that one form was missing.` },
          { label: 'C', teks: `The officer whom checked the documents told my manager and myself that one form was missing.` },
          { label: 'D', teks: `The officer whom checked the documents told my manager and me that one form was missing.` },
          { label: 'E', teks: `The officer who checked the documents told my manager and me that one form was missing.` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Grammatically Correct Sentence (pilihan ganda).
Konsep: Bentuk pronoun (subject, object, possessive, reflexive, relative)
Kata kunci: checked, told my manager and
Langkah:
1. Who adalah subject pronoun dan tepat sebagai pronoun relatif sebagai subjek checked.
2. Me adalah object pronoun dan tepat sebagai bagian objek majemuk told my manager and ….
Alasan opsi salah:
• A. Myself adalah reflexive pronoun; posisi bagian objek majemuk told my manager and … memerlukan me.
• B. I adalah subject pronoun; posisi bagian objek majemuk told my manager and … memerlukan me.
• C. Whom adalah object pronoun; posisi pronoun relatif sebagai subjek checked memerlukan who. Myself adalah reflexive pronoun; posisi bagian objek majemuk told my manager and … memerlukan me.
• D. Whom adalah object pronoun; posisi pronoun relatif sebagai subjek checked memerlukan who.
Cara cepat: Tentukan fungsi tiap pronoun dari kata di sekitarnya (tutup sementara kata lain pada frasa majemuk), lalu pilih bentuknya: checked → who; told my manager and → me.
Jawaban: E. The officer who checked the documents told my manager and me that one form was missing.`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 8,
        lesson: 'Grammar and Vocabulary > Sentence Arrangement',
        tipe: 'pg',
        pertanyaan: `Arrange the fragments to form a complete sentence.
(A) describes how
(B) report a
(C) staff members should
(D) broken device
(E) The new user guide`,
        opsi: [
          { label: 'A', teks: `E – A – C – B – D` },
          { label: 'B', teks: `E – A – D – C – B` },
          { label: 'C', teks: `E – A – C – D – B` },
          { label: 'D', teks: `E – C – B – A – D` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Sentence Arrangement - 4 Option (pilihan ganda).
Konsep: Noun clause dengan how dan modal
Kata kunci: describes how, staff members should, report a
Langkah:
1. Urutan E – A – C – B – D menghasilkan kalimat: The new user guide describes how staff members should report a broken device.
2. Fungsi fragmen: E (The new user guide) subjek klausa utama; A (describes how) verb utama + penghubung how; C (staff members should) subjek noun clause + modal; B (report a) verb dasar + determiner; D (broken device) noun phrase objek.
3. Sambungannya: E–A: subjek tunggal The new user guide cocok dengan describes; A–C: how memperkenalkan noun clause yang diawali subjek staff members; C–B: modal should memerlukan bentuk dasar report; B–D: determiner a memerlukan noun tunggal broken device.
Alasan opsi salah:
• B. A (describes how) langsung diikuti D (broken device). Padahal, how memperkenalkan noun clause yang diawali subjek staff members, sehingga A harus langsung diikuti C.
• C. Urutan B (report a) dan D (broken device) tertukar. Padahal, modal should memerlukan bentuk dasar report, dan determiner a memerlukan noun tunggal broken device.
• D. E (The new user guide) langsung diikuti C (staff members should). Padahal, subjek tunggal The new user guide cocok dengan describes, sehingga E harus langsung diikuti A.
Cara cepat: Setelah how, cari subjek + modal, lalu bentuk dasar verb dan objeknya.
Jawaban: A. E – A – C – B – D`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    stimulus: {
      judul: `Reading Passage`,
      isi: `Cities are often several degrees warmer than the countryside around them, a pattern known as the urban heat island effect. Dark roofs, asphalt roads and a lack of trees absorb sunlight during the day and release the stored heat slowly at night. As a result, residents of crowded neighbourhoods may get little relief even after sunset, and demand for air conditioning rises sharply during heatwaves.

In response, several city governments have launched programmes that encourage building owners to coat their roofs with reflective paint. A white or pale surface can reflect most of the sunlight that strikes it, keeping the rooms below noticeably cooler. In one pilot project, the city offered to cover half the cost of the coating for apartment blocks built before 1990, which tend to have poor insulation. Officials reported that indoor temperatures on the top floors of participating buildings fell by up to three degrees on the hottest afternoons.

Not everyone is convinced that reflective roofs are the best use of public money. Some urban planners argue that planting street trees offers greater long-term benefits, since trees provide shade, absorb rainwater and improve air quality at the same time. Others point out that reflective coatings lose part of their effect as dirt builds up, so they must be cleaned or reapplied every few years.

Most experts agree, however, that no single measure will be enough. The cities that have made the most progress tend to combine several approaches, from cooler roofs and pavements to new parks, rather than relying on one solution.`,
    },
    soal: [
      {
        nomor: 9,
        lesson: 'Reading Comprehension > 4 Option',
        tipe: 'pg',
        pertanyaan: `Read the following passage and answer the question.
According to the passage, why do some urban planners prefer planting street trees?`,
        opsi: [
          { label: 'A', teks: `Trees lower the demand for air conditioning in heatwaves` },
          { label: 'B', teks: `Trees cost much less to plant than coating every roof` },
          { label: 'C', teks: `Trees cool the top floors of buildings faster than paint` },
          { label: 'D', teks: `Trees give shade, soak up rain and clean the air together` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Reading Comprehension - 4 Option (pilihan ganda).
Konsep: Hubungan antaride (sebab-akibat/urutan). Pertanyaan menanyakan hubungan antaride: sebab-akibat, urutan langkah, atau masalah dan tanggapannya.
Kata kunci: "since trees provide shade, absorb rainwater and improve air quality at the same time" (paragraf 3, kalimat 2)
Langkah:
1. Since di paragraf 3 memberi alasan para perencana: pohon jalan memberi keteduhan, menyerap air hujan, dan memperbaiki mutu udara sekaligus, sehingga manfaat jangka panjangnya dinilai lebih besar.
2. Bukti paragraf 3, kalimat 2: "Some urban planners argue that planting street trees offers greater long-term benefits, since trees provide shade, absorb rainwater and improve air quality at the same time."
3. Padanan opsi–bacaan: "give shade" = "trees provide shade"; "soak up rain" = "absorb rainwater"; "clean the air" = "improve air quality"; "together" = "at the same time".
Alasan opsi salah:
• A. Detail keliru. Kebutuhan pendingin udara disebut di paragraf 1 sebagai akibat panas kota, bukan alasan para perencana memilih pohon. (paragraf 1, kalimat 3: "demand for air conditioning rises sharply during heatwaves")
• B. Tidak disebut dalam bacaan. Biaya menanam pohon tidak dibandingkan dengan biaya melapisi atap; jawaban ini hanya terdengar masuk akal.
• C. Tidak disebut dalam bacaan. Penurunan suhu lantai teratas disebut sebagai hasil cat reflektif, bukan hasil pohon; kecepatan keduanya tidak dibandingkan.
Cara cepat: Tandai penanda sebab-akibat dan urutan (because, as a result, led to, first, then, after) di bacaan, lalu ikuti rantainya sampai ke yang ditanyakan.
Jawaban: D. Trees give shade, soak up rain and clean the air together`,
        tingkat: 'sedang',
        status: 'draft',
      },
      {
        nomor: 10,
        lesson: 'Reading Comprehension > 4 Option',
        tipe: 'pg',
        pertanyaan: `Read the following passage and answer the question.
Which buildings were eligible for the city's offer in the pilot project?`,
        opsi: [
          { label: 'A', teks: `Office towers with large glass windows` },
          { label: 'B', teks: `Schools and hospitals in the oldest districts` },
          { label: 'C', teks: `Apartment blocks fitted with new insulation` },
          { label: 'D', teks: `Apartment blocks constructed before 1990` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Reading Comprehension - 4 Option (pilihan ganda).
Konsep: Detail eksplisit. Jawaban dinyatakan langsung dalam bacaan, biasanya dengan kata lain (parafrase).
Kata kunci: "apartment blocks built before 1990" (paragraf 2, kalimat 3)
Langkah:
1. Kota menawarkan menanggung separuh biaya pelapisan untuk blok apartemen yang dibangun sebelum 1990.
2. Bukti paragraf 2, kalimat 3: "In one pilot project, the city offered to cover half the cost of the coating for apartment blocks built before 1990, which tend to have poor insulation."
3. Padanan opsi–bacaan: "constructed before 1990" = "built before 1990".
Alasan opsi salah:
• A. Tidak disebut dalam bacaan. Bacaan tidak menyebut gedung perkantoran atau jendela kaca.
• B. Tidak disebut dalam bacaan. Sekolah dan rumah sakit tidak disebut sebagai sasaran program.
• C. Detail keliru. Blok apartemen memang disebut, tetapi yang memenuhi syarat adalah bangunan sebelum 1990 yang insulasinya cenderung buruk, bukan yang berinsulasi baru. (paragraf 2, kalimat 3: "apartment blocks built before 1990")
Cara cepat: Pindai bacaan untuk kata kunci pertanyaan, baca utuh kalimat tempat kata itu muncul, lalu pilih opsi yang menyatakan isi kalimat tersebut dengan kata lain.
Jawaban: D. Apartment blocks constructed before 1990`,
        tingkat: 'mudah',
        status: 'draft',
      },
      {
        nomor: 11,
        lesson: 'Reading Comprehension > 4 Option',
        tipe: 'pg',
        pertanyaan: `Read the following passage and answer the question.
What is the meaning of the following sentence from the passage?
[Others point out that reflective coatings lose part of their effect as dirt builds up, so they must be cleaned or reapplied every few years.]`,
        opsi: [
          { label: 'A', teks: `The coatings must be washed or renewed at times, since dirt weakens them` },
          { label: 'B', teks: `Critics want the coatings cleaned every year because they attract dirt` },
          { label: 'C', teks: `The coatings work fully for a few years and then must be replaced` },
          { label: 'D', teks: `Dirt helps the coatings reflect more light, so they need cleaning less often` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Reading Comprehension - 4 Option (pilihan ganda).
Konsep: Makna kalimat dalam konteks. Makna kalimat ditentukan oleh hubungan klausa utama dan klausa pendukungnya; parafrase yang benar mempertahankan hubungan itu.
Kata kunci: "reflective coatings lose part of their effect as dirt builds up" (paragraf 3, kalimat 3)
Langkah:
1. Kalimat menyatakan sebab (kotoran menumpuk sehingga sebagian efek lapisan hilang) dan akibatnya (lapisan harus dibersihkan atau dilapis ulang setiap beberapa tahun). Opsi ini menyatakan hal yang sama dengan urutan terbalik: akibat lebih dulu, lalu sebabnya.
2. Bukti paragraf 3, kalimat 3: "Others point out that reflective coatings lose part of their effect as dirt builds up, so they must be cleaned or reapplied every few years."
3. Padanan opsi–bacaan: "must be washed or renewed at times" = "must be cleaned or reapplied every few years"; "dirt weakens them" = "lose part of their effect as dirt builds up".
Alasan opsi salah:
• B. Salah tafsir. Every few years berarti setiap beberapa tahun, bukan setiap tahun; kalimat juga tidak menyebut lapisan menarik kotoran. (paragraf 3, kalimat 3: "so they must be cleaned or reapplied every few years")
• C. Salah tafsir. Efek lapisan berkurang sedikit demi sedikit seiring kotoran menumpuk, bukan utuh selama beberapa tahun lalu habis; lapisan pun dapat dibersihkan, tidak harus diganti. (paragraf 3, kalimat 3: "reflective coatings lose part of their effect as dirt builds up")
• D. Bertentangan dengan bacaan. Strukturnya sama (sebab, lalu akibat), tetapi maknanya terbalik: kotoran mengurangi efek lapisan, bukan menambahnya. (paragraf 3, kalimat 3: "reflective coatings lose part of their effect as dirt builds up")
Cara cepat: Pisahkan kalimat menjadi klausa utama dan klausa pendukung (although, because, so), pahami hubungan keduanya, lalu pilih parafrase yang mempertahankan hubungan itu.
Jawaban: A. The coatings must be washed or renewed at times, since dirt weakens them`,
        tingkat: 'sulit',
        status: 'draft',
      },
      {
        nomor: 12,
        lesson: 'Reading Comprehension > 4 Option',
        tipe: 'pg',
        pertanyaan: `Read the following passage and answer the question.
Which of the following would be the most suitable title for the passage?`,
        opsi: [
          { label: 'A', teks: `Reflective Roofs Cool Homes, but Raise Winter Heating Bills` },
          { label: 'B', teks: `Roofs Help a Little, but Street Trees Do Far More` },
          { label: 'C', teks: `Cool Roofs Work, but Mainly on Newer Buildings` },
          { label: 'D', teks: `Reflective Roofs Help, but Cities Need Several Measures` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Reading Comprehension - 4 Option (pilihan ganda).
Konsep: Judul terbaik. Judul terbaik merangkum seluruh bacaan; judul yang hanya memuat satu paragraf terlalu sempit, sedangkan judul umum yang melampaui bacaan terlalu luas.
Kata kunci: "Officials reported that indoor temperatures on the top floors" (paragraf 2, kalimat 4); "Not everyone is convinced that reflective roofs are the best use" (paragraf 3, kalimat 1); "combine several approaches" (paragraf 4, kalimat 2)
Langkah:
1. Bacaan bergerak dari masalah kota yang lebih panas (paragraf 1), atap reflektif yang terbukti menurunkan suhu lantai teratas (paragraf 2), keberatan dan pilihan lain (paragraf 3), sampai kesimpulan bahwa kota yang paling maju memadukan beberapa cara (paragraf 4). Bentuk dua sisi judul ini sesuai isi: atap reflektif membantu, tetapi tidak cukup sendirian.
2. Bukti paragraf 2, kalimat 4: "Officials reported that indoor temperatures on the top floors"
3. Bukti paragraf 3, kalimat 1: "Not everyone is convinced that reflective roofs are the best use"
4. Bukti paragraf 4, kalimat 2: "combine several approaches"
5. Unsur opsi dan kalimat pendukungnya: "Reflective Roofs Help" ← "indoor temperatures on the top floors of participating buildings fell"; "Several Measures" ← "combine several approaches".
Alasan opsi salah:
• A. Tidak disebut dalam bacaan. Kelemahan ini dikenal dari pengetahuan umum tentang atap reflektif, tetapi bacaan tidak menyebut musim dingin atau biaya pemanas; keberatan yang disebut adalah pohon jalan dan kotoran pada lapisan.
• B. Salah tafsir. Pendapat bahwa pohon jalan lebih bermanfaat hanya milik sebagian perencana kota (paragraf 3). Kesimpulan bacaan adalah bahwa satu langkah saja tidak cukup dan cara-cara itu dipadukan, bukan bahwa pohon lebih unggul. (paragraf 3, kalimat 2: "Some urban planners argue that planting street trees offers greater long-term benefits")
• C. Bertentangan dengan bacaan. Bacaan tidak menyebut atap reflektif lebih cocok untuk gedung baru; uji coba justru menyasar blok apartemen sebelum 1990 yang insulasinya buruk, dan suhu lantai teratasnya turun hingga tiga derajat. (paragraf 2, kalimat 3: "apartment blocks built before 1990"; paragraf 2, kalimat 4: "indoor temperatures on the top floors of participating buildings fell")
Cara cepat: Uji setiap judul: apakah ia cocok untuk semua paragraf? Coret judul yang hanya cocok untuk satu paragraf, yang terlalu umum, dan yang berlawanan dengan nada bacaan.
Jawaban: D. Reflective Roofs Help, but Cities Need Several Measures`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
];

/** 50 soal Tes Pengetahuan Sektor Jasa Keuangan menurut 16 chapter Mapping. */
export const contohPengetahuanSjk: Kelompok[] = [
  {
    soal: [
      {
        nomor: 1,
        lesson: 'OJK dan Dasar Keuangan > Pengenalan OJK dan Waspada Investasi',
        tipe: 'pg',
        pertanyaan: `Setelah konsumen mengalami masalah dengan produk keuangan, pelindungan yang paling langsung dibutuhkan adalah ....`,
        opsi: [
          { label: 'A', teks: `jaminan bahwa produk tidak pernah rugi` },
          { label: 'B', teks: `brosur promosi produk yang lain` },
          { label: 'C', teks: `penghapusan seluruh kewajiban konsumen` },
          { label: 'D', teks: `kanal pengaduan dan penyelesaian sengketa` },
          { label: 'E', teks: `pengumuman identitas konsumen di media` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Pengenalan OJK dan Waspada Investasi (pilihan ganda).
Konsep: Prinsip pelindungan sepanjang daur hubungan konsumen
Kata kunci: setelah masalah
Langkah:
1. Setelah terjadi masalah, kanal pengaduan dan penyelesaian sengketa harus tersedia.
Alasan opsi salah:
• A. Pelindungan konsumen tidak menjamin semua produk menguntungkan.
• B. Promosi tidak menyelesaikan masalah konsumen.
• C. Kewajiban konsumen mengikuti perjanjian dan ketentuan.
• E. Identitas konsumen harus dilindungi.
Cara cepat: Ada masalah → pengaduan dan sengketa.
Jawaban: D. kanal pengaduan dan penyelesaian sengketa`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 2,
        lesson: 'OJK dan Dasar Keuangan > Pengenalan OJK dan Waspada Investasi',
        tipe: 'pg',
        pertanyaan: `Kejadian berikut paling langsung mencerminkan prinsip pelindungan konsumen dalam POJK 22/2023: PUJK tidak memberikan data pribadi konsumen kepada pihak lain tanpa persetujuannya. Prinsip tersebut adalah ....`,
        opsi: [
          { label: 'A', teks: `pelindungan aset, privasi, dan data konsumen` },
          { label: 'B', teks: `persaingan yang sehat` },
          { label: 'C', teks: `penanganan pengaduan dan penyelesaian sengketa yang efektif dan efisien` },
          { label: 'D', teks: `penegakan kepatuhan` },
          { label: 'E', teks: `edukasi yang memadai` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Pengenalan OJK dan Waspada Investasi (pilihan ganda).
Konsep: Tujuh prinsip POJK 22/2023 bekerja sepanjang daur hubungan konsumen: sebelum membeli (edukasi, transparansi), saat memakai (perlakuan adil, pelindungan data), setelah masalah (pengaduan), didukung penegakan kepatuhan dan persaingan sehat.
Kata kunci: PUJK tidak memberikan data pribadi konsumen kepada pihak lain tanpa persetujuannya
Langkah:
1. Kejadian "PUJK tidak memberikan data pribadi konsumen kepada pihak lain tanpa persetujuannya" paling langsung mencerminkan prinsip pelindungan aset, privasi, dan data konsumen.
Alasan opsi salah:
• B. Prinsip "persaingan yang sehat" paling langsung tecermin pada contoh lain: PUJK tidak bersekongkol dengan pesaing untuk menetapkan harga produk bersama-sama.
• C. Prinsip "penanganan pengaduan dan penyelesaian sengketa yang efektif dan efisien" paling langsung tecermin pada contoh lain: PUJK menyediakan kanal pengaduan dan menindaklanjuti keluhan dalam waktu yang ditetapkan.
• D. Prinsip "penegakan kepatuhan" paling langsung tecermin pada contoh lain: pelanggaran ketentuan pelindungan konsumen oleh PUJK ditindak dengan sanksi sesuai peraturan.
• E. Prinsip "edukasi yang memadai" paling langsung tecermin pada contoh lain: PUJK menyelenggarakan kegiatan untuk meningkatkan pemahaman konsumen tentang produk keuangan.
Cara cepat: Cari prinsip yang paling langsung menjawab kejadian, bukan yang sekadar berkaitan.
Jawaban: A. pelindungan aset, privasi, dan data konsumen`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 3,
        lesson: 'OJK dan Dasar Keuangan > Pengenalan OJK dan Waspada Investasi',
        tipe: 'pg',
        pertanyaan: `Perhatikan pernyataan berikut: (1) LPS menjamin simpanan yang memenuhi syarat; (2) produk pasar modal yang dibeli melalui bank otomatis dijamin LPS; (3) Bank Indonesia memiliki mandat sistem pembayaran dan makroprudensial; (4) OJK mengganti kerugian investasi masyarakat. Pernyataan yang benar adalah ....`,
        opsi: [
          { label: 'A', teks: `(3) dan (4)` },
          { label: 'B', teks: `(1) dan (4)` },
          { label: 'C', teks: `(1) dan (2)` },
          { label: 'D', teks: `(1) dan (3)` },
          { label: 'E', teks: `(1), (2), dan (3)` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Pengenalan OJK dan Waspada Investasi (pilihan ganda).
Konsep: OJK: pengaturan dan pengawasan SJK; BI: moneter, stabilitas rupiah, sistem pembayaran, makroprudensial; LPS: penjaminan simpanan bersyarat dan resolusi bank.
Kata kunci: pembagian mandat OJK, BI, LPS
Langkah:
1. Pernyataan (1) dan (3) sesuai mandat LPS dan BI.
2. Pernyataan (2) dan (4) salah karena investasi tidak dijamin LPS maupun OJK.
Alasan opsi salah:
• A. Pernyataan (4) salah, dan pernyataan (1) yang benar tidak dimasukkan.
• B. Pernyataan (4) salah: OJK bukan penjamin investasi.
• C. Pernyataan (2) salah: produk pasar modal tidak otomatis dijamin LPS.
• E. Pernyataan (2) salah: penjaminan simpanan tidak mencakup produk pasar modal.
Cara cepat: Simpanan ≠ investasi; pengawas ≠ penjamin.
Jawaban: D. (1) dan (3)`,
        tingkat: 'sulit',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 4,
        lesson: 'OJK dan Dasar Keuangan > Pengenalan OJK dan Waspada Investasi',
        tipe: 'pg',
        pertanyaan: `Perubahan UU P2SK melalui UU Nomor 4 Tahun 2026 antara lain menambahkan tugas dan kewenangan OJK dalam pengaturan dan pengawasan ....`,
        opsi: [
          { label: 'A', teks: `kebijakan moneter dan stabilitas nilai rupiah` },
          { label: 'B', teks: `bursa mineral dan komoditas strategis` },
          { label: 'C', teks: `aset keuangan digital termasuk aset kripto` },
          { label: 'D', teks: `penjaminan simpanan nasabah bank` },
          { label: 'E', teks: `penyusunan anggaran negara` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Pengenalan OJK dan Waspada Investasi (pilihan ganda).
Konsep: UU 4/2026 (perubahan UU P2SK) menambah tugas OJK di bidang bursa mineral dan komoditas strategis, dengan Kepala Eksekutif tersendiri; bursa karbon serta aset keuangan digital dan aset kripto sudah masuk tugas OJK sejak UU 4/2023.
Kata kunci: UU 4/2026, tugas baru OJK
Langkah:
1. Perubahan UU P2SK mencakup penambahan tugas dan kewenangan OJK dalam pengaturan dan pengawasan bursa mineral dan komoditas strategis.
Alasan opsi salah:
• A. Kebijakan moneter dan stabilitas nilai rupiah merupakan mandat Bank Indonesia.
• C. Kewenangan atas aset keuangan digital dan aset kripto berasal dari UU 4/2023 (P2SK) dan beralih dari Bappebti pada Januari 2025, bukan tambahan UU 4/2026.
• D. Penjaminan simpanan merupakan fungsi Lembaga Penjamin Simpanan.
• E. Penyusunan anggaran negara termasuk kebijakan fiskal pemerintah (Kementerian Keuangan).
Cara cepat: Gugurkan mandat BI, LPS, atau pemerintah; dari bidang OJK, pilih yang baru ditambahkan pada 2026 (bursa mineral), bukan yang sudah ada sejak 2023.
Jawaban: B. bursa mineral dan komoditas strategis`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 5,
        lesson: 'OJK dan Dasar Keuangan > Pengenalan OJK dan Waspada Investasi',
        tipe: 'pg',
        pertanyaan: `Perhatikan pernyataan berikut: (1) OJK dibentuk berdasarkan UU 21/2011; (2) setiap investasi melalui entitas berizin pasti untung; (3) seluruh simpanan dan investasi dijamin LPS; (4) POJK 22/2023 memuat tujuh prinsip pelindungan konsumen. Pernyataan yang benar adalah ....`,
        opsi: [
          { label: 'A', teks: `(1) dan (4)` },
          { label: 'B', teks: `(2) dan (4)` },
          { label: 'C', teks: `(1) dan (3)` },
          { label: 'D', teks: `(3) dan (4)` },
          { label: 'E', teks: `(1), (3), dan (4)` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Pengenalan OJK dan Waspada Investasi (pilihan ganda).
Konsep: Kesalahan konseptual umum: berizin dianggap pasti untung; semua simpanan dan investasi dianggap dijamin LPS; prinsip pelindungan konsumen dianggap masih lima.
Kata kunci: kesalahan konseptual
Langkah:
1. Pernyataan (1) dan (4) benar.
2. Pernyataan (2) dan (3) termasuk kesalahan konseptual.
Alasan opsi salah:
• B. Pernyataan (2) salah, dan pernyataan (1) yang benar tidak dimasukkan.
• C. Pernyataan (3) salah: jaminan simpanan mempunyai syarat dan lingkup khusus.
• D. Pernyataan (3) salah, dan pernyataan (1) yang benar tidak dimasukkan.
• E. Pernyataan (3) salah: investasi tidak dijamin LPS.
Cara cepat: Pernyataan bermuatan "setiap ... pasti" atau "seluruh ..." biasanya salah.
Jawaban: A. (1) dan (4)`,
        tingkat: 'sulit',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 6,
        lesson: 'OJK dan Dasar Keuangan > Pengenalan OJK dan Waspada Investasi',
        tipe: 'pg',
        pertanyaan: `Dalam UU OJK, rumusan bahwa keseluruhan kegiatan sektor jasa keuangan "terselenggara secara teratur, adil, transparan, dan akuntabel" merupakan bagian dari ....`,
        opsi: [
          { label: 'A', teks: `struktur Dewan Komisioner OJK` },
          { label: 'B', teks: `wewenang OJK` },
          { label: 'C', teks: `tujuan pembentukan OJK` },
          { label: 'D', teks: `asas kepastian hukum OJK` },
          { label: 'E', teks: `fungsi OJK` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Pengenalan OJK dan Waspada Investasi (pilihan ganda).
Konsep: Tujuan menjelaskan hasil yang ingin dicapai; fungsi menunjukkan sistem yang diselenggarakan; wewenang menjelaskan tindakan yang dapat dilakukan.
Kata kunci: teratur, adil, transparan, dan akuntabel
Langkah:
1. Pasal 4 UU 21/2011 merumuskan tujuan OJK agar kegiatan SJK terselenggara secara teratur, adil, transparan, dan akuntabel.
Alasan opsi salah:
• A. Struktur DK berisi jabatan anggota, bukan hasil yang ingin dicapai.
• B. Wewenang berupa tindakan hukum atau administratif, seperti izin dan sanksi, bukan hasil yang ingin dicapai.
• D. Asas kepastian hukum mengutamakan landasan peraturan dan keadilan, bukan rumusan tujuan Pasal 4.
• E. Fungsi OJK (pengaturan dan pengawasan terintegrasi, memelihara stabilitas sistem keuangan, pelindungan konsumen) menunjukkan sistem yang diselenggarakan; rumusan soal adalah hasil yang ingin dicapai (tujuan).
Cara cepat: Kalimat berbentuk "agar ... mampu ..." menunjukkan tujuan.
Jawaban: C. tujuan pembentukan OJK`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 7,
        lesson: 'OJK dan Dasar Keuangan > Pengenalan OJK dan Waspada Investasi',
        tipe: 'pg',
        pertanyaan: `Sari menerima pesan berisi tautan "verifikasi akun" yang mengarah ke situs mirip situs resmi lembaga jasa keuangan. Tindakan yang tepat adalah ....`,
        opsi: [
          { label: 'A', teks: `tidak membuka tautan dan mengakses kanal resmi secara mandiri` },
          { label: 'B', teks: `meneruskan tautan itu ke grup keluarga agar orang lain ikut mengecek` },
          { label: 'C', teks: `mengunduh aplikasi yang disarankan dalam tautan` },
          { label: 'D', teks: `memasukkan PIN untuk mencoba apakah situsnya asli` },
          { label: 'E', teks: `mengisi data karena logo di situs tampak sama` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Pengenalan OJK dan Waspada Investasi (pilihan ganda).
Konsep: Modus penipuan memakai penyamaran identitas, logo palsu, dan tautan tiruan; pemeriksaan harus memakai kanal resmi yang diakses secara mandiri.
Kata kunci: tautan mirip situs resmi
Langkah:
1. Pemeriksaan harus menggunakan kanal resmi yang diakses secara mandiri, bukan tautan dalam pesan.
Alasan opsi salah:
• B. Meneruskan tautan mencurigakan memperluas risiko kepada orang lain.
• C. Aplikasi tidak resmi dapat menyalahgunakan data atau perangkat.
• D. PIN tidak boleh dimasukkan pada situs yang belum terverifikasi.
• E. Pemalsuan logo dan tautan tiruan adalah modus penipuan yang umum.
Cara cepat: Ragu pada tautan → ketik sendiri alamat resmi.
Jawaban: A. tidak membuka tautan dan mengakses kanal resmi secara mandiri`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 8,
        lesson: 'OJK dan Dasar Keuangan > Pengenalan OJK dan Waspada Investasi',
        tipe: 'pg',
        pertanyaan: `Kejadian berikut paling langsung mencerminkan prinsip pelindungan konsumen dalam POJK 22/2023: pelanggaran ketentuan pelindungan konsumen oleh PUJK ditindak dengan sanksi sesuai peraturan. Prinsip tersebut adalah ....`,
        opsi: [
          { label: 'A', teks: `penanganan pengaduan dan penyelesaian sengketa yang efektif dan efisien` },
          { label: 'B', teks: `penegakan kepatuhan` },
          { label: 'C', teks: `perlakuan yang adil dan perilaku bisnis yang bertanggung jawab` },
          { label: 'D', teks: `keterbukaan dan transparansi informasi produk/layanan` },
          { label: 'E', teks: `edukasi yang memadai` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Pengenalan OJK dan Waspada Investasi (pilihan ganda).
Konsep: Tujuh prinsip POJK 22/2023 bekerja sepanjang daur hubungan konsumen: sebelum membeli (edukasi, transparansi), saat memakai (perlakuan adil, pelindungan data), setelah masalah (pengaduan), didukung penegakan kepatuhan dan persaingan sehat.
Kata kunci: pelanggaran ketentuan pelindungan konsumen oleh PUJK ditindak dengan sanksi sesuai peraturan
Langkah:
1. Kejadian "pelanggaran ketentuan pelindungan konsumen oleh PUJK ditindak dengan sanksi sesuai peraturan" paling langsung mencerminkan prinsip penegakan kepatuhan.
Alasan opsi salah:
• A. Prinsip "penanganan pengaduan dan penyelesaian sengketa yang efektif dan efisien" paling langsung tecermin pada contoh lain: PUJK menyediakan kanal pengaduan dan menindaklanjuti keluhan dalam waktu yang ditetapkan.
• C. Prinsip "perlakuan yang adil dan perilaku bisnis yang bertanggung jawab" paling langsung tecermin pada contoh lain: PUJK tidak membeda-bedakan konsumen dan tidak memaksakan produk yang tidak sesuai kebutuhan.
• D. Prinsip "keterbukaan dan transparansi informasi produk/layanan" paling langsung tecermin pada contoh lain: PUJK menjelaskan manfaat, biaya, dan risiko produk sebelum perjanjian ditandatangani.
• E. Prinsip "edukasi yang memadai" paling langsung tecermin pada contoh lain: PUJK menyelenggarakan kegiatan untuk meningkatkan pemahaman konsumen tentang produk keuangan.
Cara cepat: Cari prinsip yang paling langsung menjawab kejadian, bukan yang sekadar berkaitan.
Jawaban: B. penegakan kepatuhan`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 9,
        lesson: 'OJK dan Dasar Keuangan > Perencanaan Keuangan',
        tipe: 'pg',
        pertanyaan: `Biaya pernikahan yang direncanakan Dina saat ini Rp5.000.000. Dengan asumsi biaya naik 10% per tahun secara majemuk, proyeksi biaya tersebut 2 tahun lagi adalah ....`,
        opsi: [
          { label: 'A', teks: `Rp6.655.000` },
          { label: 'B', teks: `Rp6.000.000` },
          { label: 'C', teks: `Rp5.500.000` },
          { label: 'D', teks: `Rp1.050.000` },
          { label: 'E', teks: `Rp6.050.000` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Perencanaan Keuangan (pilihan ganda).
Konsep: Proyeksi biaya masa depan: FV = PV × (1 + i)^n, dengan i tingkat kenaikan per periode dan n jumlah periode; asumsi tetap, bukan ramalan pasti.
Kata kunci: kenaikan majemuk
Langkah:
1. Tahun 1: Rp5.000.000 × 1,10 = Rp5.500.000.
2. Tahun 2: Rp5.500.000 × 1,10 = Rp6.050.000.
3. Jadi FV = Rp5.000.000 × (1 + 10%)^2 = Rp6.050.000.
Alasan opsi salah:
• A. Rp6.655.000 menghitung 3 tahun, bukan 2 tahun.
• B. Rp6.000.000 memakai kenaikan sederhana (2 × 10%), bukan majemuk.
• C. Rp5.500.000 hanya kenaikan satu tahun.
• D. Rp1.050.000 hanya besar kenaikannya, bukan nilai biaya pada akhir periode.
Cara cepat: Kalikan (1 + i) sebanyak n kali; jangan sekadar menjumlahkan persen.
Jawaban: E. Rp6.050.000`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 10,
        lesson: 'OJK dan Dasar Keuangan > Perencanaan Keuangan',
        tipe: 'pg',
        pertanyaan: `Pendapatan bulanan Bima Rp6.200.000. Pengeluarannya setiap bulan: kebutuhan pokok Rp2.700.000, cicilan Rp1.200.000, dan biaya lain-lain Rp1.100.000. Arus kas bersih bulanan Bima adalah ....`,
        opsi: [
          { label: 'A', teks: `Rp5.000.000` },
          { label: 'B', teks: `Rp3.900.000` },
          { label: 'C', teks: `Rp1.200.000` },
          { label: 'D', teks: `Rp2.300.000` },
          { label: 'E', teks: `Rp2.400.000` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Perencanaan Keuangan (pilihan ganda).
Konsep: Arus kas bersih periode tertentu = total pemasukan − total pengeluaran; hasil positif berarti surplus.
Kata kunci: arus kas bersih
Langkah:
1. Total pengeluaran = Rp2.700.000 + Rp1.200.000 + Rp1.100.000 = Rp5.000.000.
2. Arus kas bersih = Rp6.200.000 − Rp5.000.000 = Rp1.200.000 (surplus).
Alasan opsi salah:
• A. Rp5.000.000 adalah total pengeluaran, bukan arus kas bersih.
• B. Rp3.900.000 diperoleh bila pos kebutuhan pokok (Rp2.700.000) lupa dikurangkan.
• D. Rp2.300.000 diperoleh bila pos biaya lain-lain (Rp1.100.000) lupa dikurangkan.
• E. Rp2.400.000 diperoleh bila pos cicilan (Rp1.200.000) lupa dikurangkan.
Cara cepat: Jumlahkan semua pengeluaran dahulu, baru kurangkan dari pendapatan.
Jawaban: C. Rp1.200.000`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 11,
        lesson: 'OJK dan Dasar Keuangan > Perencanaan Keuangan',
        tipe: 'pg',
        pertanyaan: `Lestari memakai sepeda motor untuk bekerja, tetapi tidak memiliki dana cadangan bila motornya rusak. Langkah pengelolaan risiko yang paling tepat adalah ....`,
        opsi: [
          { label: 'A', teks: `berutang setiap kali motor rusak` },
          { label: 'B', teks: `membeli semua produk asuransi yang ditawarkan` },
          { label: 'C', teks: `tidak melakukan apa pun karena kerusakan motor belum tentu terjadi` },
          { label: 'D', teks: `merawat motor, menyiapkan cadangan, dan menilai proteksi` },
          { label: 'E', teks: `menjual motor dan berhenti bekerja` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Perencanaan Keuangan (pilihan ganda).
Konsep: Pengelolaan risiko: menghindari risiko yang tak perlu, mengurangi peluang dan dampak, mempertahankan cadangan, serta mengalihkan sebagian risiko melalui asuransi sesuai kebutuhan.
Kata kunci: kendaraan kerja tanpa cadangan
Langkah:
1. Perawatan berkala, cadangan perbaikan, dan evaluasi perlindungan merupakan langkah yang sesuai untuk kendaraan kerja.
Alasan opsi salah:
• A. Mengandalkan utang menambah beban arus kas.
• B. Fokusnya mengidentifikasi kebutuhan dan keterjangkauan, bukan membeli seluruh produk.
• C. Risiko yang dapat diantisipasi perlu dikelola sebelum terjadi.
• E. Langkah itu menghilangkan sumber penghasilan.
Cara cepat: Kurangi peluang + siapkan cadangan + alihkan bila perlu.
Jawaban: D. merawat motor, menyiapkan cadangan, dan menilai proteksi`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 12,
        lesson: 'Perbankan dan Pembiayaan > Perbankan',
        tipe: 'pg',
        pertanyaan: `Dalam struktur perbankan Indonesia, bank yang memakai perjanjian berbasis bunga dan dapat menerima simpanan giro disebut ...`,
        opsi: [
          { label: 'A', teks: `Bank Perekonomian Rakyat (BPR)` },
          { label: 'B', teks: `Unit Usaha Syariah (UUS)` },
          { label: 'C', teks: `Bank Umum Konvensional (BUK)` },
          { label: 'D', teks: `Bank Perekonomian Rakyat Syariah (BPRS)` },
          { label: 'E', teks: `Bank Umum Syariah (BUS)` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Perbankan (pilihan ganda).
Konsep: Jenis bank dibedakan dari cara usaha (konvensional/syariah) dan layanan giral: bank umum melayani giral, BPR dan BPRS tidak; UUS adalah unit kerja, bukan bank tersendiri.
Kata kunci: bank yang memakai perjanjian berbasis bunga dan dapat menerima simpanan giro
Langkah:
1. Bank Umum Konvensional (BUK) adalah bank yang memakai perjanjian berbasis bunga dan dapat menerima simpanan giro.
Alasan opsi salah:
• A. Bank Perekonomian Rakyat (BPR) adalah bank berlingkup lebih terbatas yang tidak menerima giro dan memakai perjanjian berbasis bunga.
• B. Unit Usaha Syariah (UUS) adalah unit kerja bank umum konvensional yang menjadi induk kantor berprinsip syariah.
• D. Bank Perekonomian Rakyat Syariah (BPRS) adalah bank yang berusaha menurut prinsip syariah tanpa layanan giral secara langsung.
• E. Bank Umum Syariah (BUS) adalah bank yang berusaha menurut prinsip syariah dan menyediakan layanan lalu lintas pembayaran.
Cara cepat: Tanyakan dua hal: konvensional atau syariah, lalu menyediakan layanan giral atau tidak. Unit di dalam bank konvensional → UUS.
Jawaban: C. Bank Umum Konvensional (BUK)`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 13,
        lesson: 'Perbankan dan Pembiayaan > Perbankan',
        tipe: 'pg',
        pertanyaan: `Pembiayaan multijasa dalam layanan perbankan adalah ...`,
        opsi: [
          { label: 'A', teks: `penyaluran dana yang menunjang kegiatan usaha, investasi, atau modal kerja` },
          { label: 'B', teks: `penyaluran dana yang dipakai untuk kebutuhan konsumsi` },
          { label: 'C', teks: `pendanaan syariah untuk kebutuhan jasa tertentu dengan pembayaran ujrah yang disepakati` },
          { label: 'D', teks: `simpanan untuk lalu lintas pembayaran usaha melalui sarana yang ditentukan bank` },
          { label: 'E', teks: `simpanan yang penarikannya relatif fleksibel melalui kanal seperti ATM dan mobile banking` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Perbankan (pilihan ganda).
Konsep: Simpanan bank: tabungan, giro, dan deposito. Penyaluran dana: kredit konsumtif, kredit produktif, dan pembiayaan sesuai akad.
Kata kunci: Pembiayaan multijasa
Langkah:
1. Pembiayaan multijasa adalah pendanaan syariah untuk kebutuhan jasa tertentu dengan pembayaran ujrah yang disepakati.
Alasan opsi salah:
• A. Uraian itu menggambarkan Kredit produktif, bukan Pembiayaan multijasa.
• B. Uraian itu menggambarkan Kredit konsumtif, bukan Pembiayaan multijasa.
• D. Uraian itu menggambarkan Giro, bukan Pembiayaan multijasa.
• E. Uraian itu menggambarkan Tabungan, bukan Pembiayaan multijasa.
Cara cepat: Tarik fleksibel → tabungan; lalu lintas pembayaran usaha → giro; berjangka → deposito; dana untuk konsumsi → konsumtif; dana untuk usaha → produktif; jasa dengan ujrah → multijasa.
Jawaban: C. pendanaan syariah untuk kebutuhan jasa tertentu dengan pembayaran ujrah yang disepakati`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 14,
        lesson: 'Perbankan dan Pembiayaan > Perbankan',
        tipe: 'pg',
        pertanyaan: `Sebuah bank umum konvensional memiliki satuan kerja di kantor pusatnya yang menjadi kantor induk bagi kantor-kantor yang beroperasi berdasarkan prinsip syariah. Satuan kerja itu disebut ...`,
        opsi: [
          { label: 'A', teks: `BPR Syariah` },
          { label: 'B', teks: `Unit Usaha Syariah (UUS)` },
          { label: 'C', teks: `Lembaga Keuangan Mikro Syariah` },
          { label: 'D', teks: `Bank Umum Syariah (BUS)` },
          { label: 'E', teks: `Perusahaan Modal Ventura Syariah` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Perbankan (pilihan ganda).
Konsep: Perbedaan BUS, UUS, dan BPR Syariah
Kata kunci: unit kerja kantor pusat bank umum konvensional
Langkah:
1. UUS adalah unit kerja dari kantor pusat bank umum konvensional yang berfungsi sebagai kantor induk kegiatan berdasarkan prinsip syariah; UUS bukan bank yang berdiri sendiri.
Alasan opsi salah:
• A. BPR Syariah adalah bank syariah tersendiri yang tidak memberikan jasa lalu lintas giral secara langsung.
• C. LKM Syariah adalah lembaga berizin usaha LKM, bukan unit kerja bank.
• D. BUS adalah bank syariah tersendiri, bukan unit kerja di dalam bank umum konvensional.
• E. PMV Syariah adalah perusahaan modal ventura, bukan unit kerja bank umum.
Cara cepat: Unit di dalam bank konvensional → UUS; bank syariah tersendiri → BUS/BPRS.
Jawaban: B. Unit Usaha Syariah (UUS)`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 15,
        lesson: 'Perbankan dan Pembiayaan > Perbankan',
        tipe: 'pg',
        pertanyaan: `Dalam sistem keuangan Indonesia, LPS terutama berperan dalam ...`,
        opsi: [
          { label: 'A', teks: `kebijakan moneter, makroprudensial, dan sistem pembayaran` },
          { label: 'B', teks: `pemberantasan aktivitas keuangan ilegal` },
          { label: 'C', teks: `penyelesaian sengketa sektor jasa keuangan di luar pengadilan` },
          { label: 'D', teks: `penjaminan simpanan nasabah bank dan resolusi bank` },
          { label: 'E', teks: `pengaturan dan pengawasan mikroprudensial perbankan` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Perbankan (pilihan ganda).
Konsep: Pembagian mandat: OJK (pengaturan dan pengawasan mikroprudensial), BI (moneter, makroprudensial, sistem pembayaran), LPS (penjaminan simpanan dan resolusi bank); LAPS SJK dan Satgas PASTI untuk sengketa dan aktivitas ilegal.
Kata kunci: LPS
Langkah:
1. LPS terutama berperan dalam penjaminan simpanan nasabah bank dan resolusi bank.
Alasan opsi salah:
• A. Uraian itu menggambarkan Bank Indonesia, bukan LPS.
• B. Uraian itu menggambarkan Satgas PASTI, bukan LPS.
• C. Uraian itu menggambarkan LAPS SJK, bukan LPS.
• E. Uraian itu menggambarkan OJK, bukan LPS.
Cara cepat: Bedakan tiga kata kunci: mengawasi bank → OJK; moneter dan pembayaran → BI; menjamin simpanan → LPS.
Jawaban: D. penjaminan simpanan nasabah bank dan resolusi bank`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 16,
        lesson: 'Perbankan dan Pembiayaan > Perbankan',
        tipe: 'pg',
        pertanyaan: `Dalam perbankan syariah, akad yang pada intinya merupakan jual beli dengan harga perolehan dan margin yang disepakati adalah akad ...`,
        opsi: [
          { label: 'A', teks: `mudharabah` },
          { label: 'B', teks: `musyarakah` },
          { label: 'C', teks: `murabahah` },
          { label: 'D', teks: `ijarah` },
          { label: 'E', teks: `wadiah` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Perbankan (pilihan ganda).
Konsep: Akad bank syariah: titipan (wadiah), bagi hasil (mudharabah, musyarakah), jual beli (murabahah), dan sewa jasa atau manfaat (ijarah).
Kata kunci: jual beli dengan harga perolehan dan margin yang disepakati
Langkah:
1. Akad murabahah merupakan jual beli dengan harga perolehan dan margin yang disepakati.
Alasan opsi salah:
• A. Akad mudharabah merupakan kerja sama pemilik dana dan pengelola dengan pembagian keuntungan sesuai nisbah.
• B. Akad musyarakah merupakan kerja sama usaha dengan penyertaan modal dari para pihak.
• D. Akad ijarah merupakan pemanfaatan jasa atau aset dengan imbalan sewa (ujrah).
• E. Akad wadiah merupakan titipan dana atau barang dari nasabah.
Cara cepat: Titip → wadiah; pemilik dana + pengelola → mudharabah; sama-sama menyetor modal → musyarakah; jual beli dengan margin → murabahah; sewa/ujrah → ijarah.
Jawaban: C. murabahah`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 17,
        lesson: 'Perbankan dan Pembiayaan > Perbankan',
        tipe: 'pg',
        pertanyaan: `Di sektor perbankan, kewenangan OJK berupa sanksi administratif tampak ketika OJK ...`,
        opsi: [
          { label: 'A', teks: `menindak bank yang melanggar ketentuan` },
          { label: 'B', teks: `menganalisis laporan berkala, profil risiko, dan indikator kesehatan bank` },
          { label: 'C', teks: `memastikan nasabah memperoleh informasi dan kanal pengaduan yang patut` },
          { label: 'D', teks: `menetapkan ketentuan yang wajib dipatuhi bank` },
          { label: 'E', teks: `memeriksa catatan dan praktik operasional di lokasi bank` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Perbankan (pilihan ganda).
Konsep: Enam kelompok kewenangan OJK di perbankan: perizinan, pengaturan, pengawasan (langsung dan tidak langsung), sanksi administratif, penyidikan, dan pelindungan konsumen.
Kata kunci: sanksi administratif
Langkah:
1. Ketika OJK menindak bank yang melanggar ketentuan, kewenangan yang dijalankan adalah sanksi administratif.
Alasan opsi salah:
• B. Tindakan itu termasuk kewenangan pengawasan tidak langsung, bukan sanksi administratif.
• C. Tindakan itu termasuk kewenangan pelindungan konsumen, bukan sanksi administratif.
• D. Tindakan itu termasuk kewenangan pengaturan (right to regulate), bukan sanksi administratif.
• E. Tindakan itu termasuk kewenangan pengawasan langsung, bukan sanksi administratif.
Cara cepat: Izin → perizinan; membuat aturan → pengaturan; datang ke lokasi → pengawasan langsung; membaca laporan → tidak langsung; menghukum pelanggaran → sanksi; dugaan tindak pidana → penyidikan; hak nasabah → pelindungan konsumen.
Jawaban: A. menindak bank yang melanggar ketentuan`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 18,
        lesson: 'Perbankan dan Pembiayaan > Perbankan',
        tipe: 'pg',
        pertanyaan: `Dalam analisis kredit 5C, aspek Capacity menilai ...`,
        opsi: [
          { label: 'A', teks: `agunan yang diserahkan calon debitur bila dipersyaratkan` },
          { label: 'B', teks: `keadaan sektor usaha dan perekonomian yang memengaruhi kegiatan calon debitur` },
          { label: 'C', teks: `besarnya dana milik sendiri yang ditanamkan calon debitur dalam usahanya` },
          { label: 'D', teks: `kemampuan calon debitur membayar dari penghasilan atau arus kas usahanya` },
          { label: 'E', teks: `watak, riwayat, dan integritas calon debitur` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Perbankan (pilihan ganda).
Konsep: Kerangka 5C (character, capacity, capital, collateral, condition of economy) untuk menilai kelayakan calon debitur; agunan tidak menggantikan kemampuan bayar.
Kata kunci: Capacity
Langkah:
1. Capacity menilai kemampuan calon debitur membayar dari penghasilan atau arus kas usahanya.
Alasan opsi salah:
• A. Uraian itu menggambarkan Collateral, bukan Capacity.
• B. Uraian itu menggambarkan Condition of economy, bukan Capacity.
• C. Uraian itu menggambarkan Capital, bukan Capacity.
• E. Uraian itu menggambarkan Character, bukan Capacity.
Cara cepat: Watak/riwayat → character; arus kas untuk membayar → capacity; modal sendiri → capital; agunan → collateral; kondisi usaha/ekonomi → condition.
Jawaban: D. kemampuan calon debitur membayar dari penghasilan atau arus kas usahanya`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 19,
        lesson: 'Perbankan dan Pembiayaan > Perusahaan Pembiayaan',
        tipe: 'pg',
        pertanyaan: `Seorang konsumen terlambat membayar cicilan kendaraan pada perusahaan pembiayaan. Pernyataan yang paling tepat mengenai penanganan tunggakan tersebut adalah ...`,
        opsi: [
          { label: 'A', teks: `Barang dapat langsung ditarik perusahaan begitu cicilan terlambat.` },
          { label: 'B', teks: `Penagihan ditentukan oleh nilai pasar kendaraan.` },
          { label: 'C', teks: `Tunggakan dihapus bila konsumen terlambat tiga bulan.` },
          { label: 'D', teks: `Penagihan cukup mengikuti keputusan petugas.` },
          { label: 'E', teks: `Penagihan dan penanganan jaminan mengikuti prosedur hukum.` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Perusahaan Pembiayaan (pilihan ganda).
Konsep: Penanganan wanprestasi dan penagihan
Kata kunci: terlambat, penagihan
Langkah:
1. Penagihan atas tunggakan dan penanganan jaminan wajib mengikuti prosedur hukum, perjanjian yang sah, dan ketentuan pelindungan konsumen.
Alasan opsi salah:
• A. Keterlambatan tidak berarti barang langsung ditarik tanpa prosedur hukum.
• B. Nilai pasar kendaraan bukan dasar prosedur penagihan.
• C. Kewajiban konsumen tidak hapus karena keterlambatan.
• D. Keputusan petugas tidak dapat menggantikan ketentuan hukum dan perjanjian.
Cara cepat: Penagihan/eksekusi jaminan → harus sesuai hukum dan perjanjian.
Jawaban: E. Penagihan dan penanganan jaminan mengikuti prosedur hukum.`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 20,
        lesson: 'Perbankan dan Pembiayaan > Perusahaan Pembiayaan',
        tipe: 'pg',
        pertanyaan: `Dalam sistem keuangan, badan usaha yang dibentuk khusus untuk membiayai proyek seperti jalan, air, dan energi disebut ...`,
        opsi: [
          { label: 'A', teks: `lembaga pembiayaan` },
          { label: 'B', teks: `perusahaan pembiayaan infrastruktur` },
          { label: 'C', teks: `UUS perusahaan pembiayaan` },
          { label: 'D', teks: `perusahaan pembiayaan syariah` },
          { label: 'E', teks: `bank` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Perusahaan Pembiayaan (pilihan ganda).
Konsep: Lembaga pembiayaan menyediakan dana atau barang modal dan mencakup perusahaan pembiayaan serta perusahaan pembiayaan infrastruktur; keduanya bukan penghimpun giro dan tabungan seperti bank.
Kata kunci: badan usaha yang dibentuk khusus untuk membiayai proyek seperti jalan, air, dan energi
Langkah:
1. Perusahaan pembiayaan infrastruktur adalah badan usaha yang dibentuk khusus untuk membiayai proyek seperti jalan, air, dan energi.
Alasan opsi salah:
• A. Lembaga pembiayaan adalah kelompok badan usaha yang menyediakan dana atau barang modal untuk kebutuhan pembiayaan.
• C. UUS perusahaan pembiayaan adalah unit kerja di dalam perusahaan induk konvensional yang mengelola pembiayaan syariah.
• D. Perusahaan pembiayaan syariah adalah badan usaha pembiayaan yang seluruh kegiatannya berdasarkan prinsip syariah.
• E. Bank adalah badan usaha yang menghimpun simpanan masyarakat dan menyalurkan kredit atau pembiayaan.
Cara cepat: Menghimpun simpanan → bank; barang/jasa tanpa simpanan → perusahaan pembiayaan; proyek infrastruktur → PPI; seluruhnya syariah → perusahaan pembiayaan syariah; unit di dalam perusahaan → UUS.
Jawaban: B. perusahaan pembiayaan infrastruktur`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 21,
        lesson: 'Perbankan dan Pembiayaan > Perusahaan Pembiayaan',
        tipe: 'pg',
        pertanyaan: `Dalam sistem keuangan, lembaga pembiayaan adalah ...`,
        opsi: [
          { label: 'A', teks: `kelompok badan usaha yang menyediakan dana atau barang modal untuk kebutuhan pembiayaan` },
          { label: 'B', teks: `badan usaha yang menghimpun simpanan masyarakat dan menyalurkan kredit atau pembiayaan` },
          { label: 'C', teks: `unit kerja di dalam perusahaan induk konvensional yang mengelola pembiayaan syariah` },
          { label: 'D', teks: `badan usaha pembiayaan yang seluruh kegiatannya berdasarkan prinsip syariah` },
          { label: 'E', teks: `badan usaha yang membiayai barang dan/atau jasa tanpa menghimpun giro atau tabungan` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Perusahaan Pembiayaan (pilihan ganda).
Konsep: Lembaga pembiayaan menyediakan dana atau barang modal dan mencakup perusahaan pembiayaan serta perusahaan pembiayaan infrastruktur; keduanya bukan penghimpun giro dan tabungan seperti bank.
Kata kunci: lembaga pembiayaan
Langkah:
1. Lembaga pembiayaan adalah kelompok badan usaha yang menyediakan dana atau barang modal untuk kebutuhan pembiayaan.
Alasan opsi salah:
• B. Uraian itu menggambarkan bank, bukan lembaga pembiayaan.
• C. Uraian itu menggambarkan UUS perusahaan pembiayaan, bukan lembaga pembiayaan.
• D. Uraian itu menggambarkan perusahaan pembiayaan syariah, bukan lembaga pembiayaan.
• E. Uraian itu menggambarkan perusahaan pembiayaan, bukan lembaga pembiayaan.
Cara cepat: Menghimpun simpanan → bank; barang/jasa tanpa simpanan → perusahaan pembiayaan; proyek infrastruktur → PPI; seluruhnya syariah → perusahaan pembiayaan syariah; unit di dalam perusahaan → UUS.
Jawaban: A. kelompok badan usaha yang menyediakan dana atau barang modal untuk kebutuhan pembiayaan`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 22,
        lesson: 'Perbankan dan Pembiayaan > Pergadaian',
        tipe: 'pg',
        pertanyaan: `Dalam transaksi gadai, surat bukti gadai adalah ...`,
        opsi: [
          { label: 'A', teks: `pembayaran pokok dan biaya yang sah dikurangi pembayaran yang telah dilakukan untuk menebus barang` },
          { label: 'B', teks: `batas waktu pemenuhan kewajiban nasabah menurut perjanjian` },
          { label: 'C', teks: `dokumen yang mencatat perjanjian, pinjaman, dan barang jaminan nasabah` },
          { label: 'D', teks: `sisa uang penjualan barang jaminan setelah kewajiban dan biaya yang sah dikurangkan` },
          { label: 'E', teks: `perkiraan nilai barang menurut metode penaksiran yang menjadi dasar batas pinjaman` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Pergadaian (pilihan ganda).
Konsep: Alur gadai: barang ditaksir, batas pinjaman ditetapkan, surat bukti gadai disepakati, dana dicairkan, lalu kewajiban dilunasi sebelum jatuh tempo. Nilai taksiran tidak sama dengan jumlah pinjaman.
Kata kunci: surat bukti gadai
Langkah:
1. Surat bukti gadai adalah dokumen yang mencatat perjanjian, pinjaman, dan barang jaminan nasabah.
Alasan opsi salah:
• A. Uraian itu menggambarkan pelunasan, bukan surat bukti gadai.
• B. Uraian itu menggambarkan jatuh tempo, bukan surat bukti gadai.
• D. Uraian itu menggambarkan kelebihan hasil lelang, bukan surat bukti gadai.
• E. Uraian itu menggambarkan nilai taksiran, bukan surat bukti gadai.
Cara cepat: Perkiraan nilai → taksiran; batas dana → plafon; bukti kontrak → surat bukti gadai; bayar pokok dan biaya → pelunasan; batas waktu → jatuh tempo; sisa hasil jual → kelebihan.
Jawaban: C. dokumen yang mencatat perjanjian, pinjaman, dan barang jaminan nasabah`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 23,
        lesson: 'Perbankan dan Pembiayaan > Pergadaian',
        tipe: 'pg',
        pertanyaan: `Dalam layanan perusahaan pergadaian, gadai syariah adalah ...`,
        opsi: [
          { label: 'A', teks: `layanan untuk mengetahui perkiraan harga barang tanpa harus meminjam` },
          { label: 'B', teks: `penyimpanan barang berharga menurut kontrak yang bukan otomatis pinjaman` },
          { label: 'C', teks: `pendanaan beragunan yang penguasaan fisik barangnya lazim tetap pada pemberi jaminan` },
          { label: 'D', teks: `pendanaan beragunan yang memakai akad rahn untuk jaminan dan ujrah untuk jasa` },
          { label: 'E', teks: `pendanaan dengan benda bergerak yang diserahkan dalam penguasaan penerima gadai` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Pergadaian (pilihan ganda).
Konsep: Kegiatan utama pergadaian adalah pinjaman berdasarkan hukum gadai; kegiatan lain sesuai izin antara lain pinjaman fidusia, jasa titipan, dan jasa taksiran; produk dapat berbentuk syariah.
Kata kunci: gadai syariah
Langkah:
1. Gadai syariah adalah pendanaan beragunan yang memakai akad rahn untuk jaminan dan ujrah untuk jasa.
Alasan opsi salah:
• A. Uraian itu menggambarkan jasa taksiran, bukan gadai syariah.
• B. Uraian itu menggambarkan jasa titipan, bukan gadai syariah.
• C. Uraian itu menggambarkan pinjaman fidusia, bukan gadai syariah.
• E. Uraian itu menggambarkan pinjaman gadai, bukan gadai syariah.
Cara cepat: Barang dikuasai penerima gadai → gadai; barang tetap dipakai pemilik → fidusia; hanya menilai → taksiran; hanya menyimpan → titipan; akad rahn dan ujrah → gadai syariah.
Jawaban: D. pendanaan beragunan yang memakai akad rahn untuk jaminan dan ujrah untuk jasa`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 24,
        lesson: 'Perbankan dan Pembiayaan > Lembaga Keuangan Mikro',
        tipe: 'pg',
        pertanyaan: `Dalam menilai kesehatan LKM, aspek yang melihat kemampuan kegiatan LKM menghasilkan laba atau hasil usaha yang memadai adalah ...`,
        opsi: [
          { label: 'A', teks: `permodalan dan solvabilitas` },
          { label: 'B', teks: `rentabilitas` },
          { label: 'C', teks: `likuiditas` },
          { label: 'D', teks: `kualitas aset` },
          { label: 'E', teks: `manajemen` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Lembaga Keuangan Mikro (pilihan ganda).
Konsep: Kesehatan LKM dinilai dari permodalan dan solvabilitas, kualitas aset, rentabilitas, likuiditas, dan manajemen; berbeda dari kualitas satu pinjaman.
Kata kunci: kemampuan kegiatan LKM menghasilkan laba atau hasil usaha yang memadai
Langkah:
1. Rentabilitas melihat kemampuan kegiatan LKM menghasilkan laba atau hasil usaha yang memadai.
Alasan opsi salah:
• A. Permodalan dan solvabilitas melihat kecukupan modal untuk menghadapi risiko dan mendukung pemenuhan kewajiban jangka panjang.
• C. Likuiditas melihat ketersediaan dana untuk memenuhi kewajiban yang segera jatuh tempo.
• D. Kualitas aset melihat baik-buruknya aset LKM, termasuk pinjaman atau pembiayaan yang disalurkan.
• E. Manajemen melihat cara pengurus mengelola kegiatan, risiko, dan kepatuhan.
Cara cepat: Modal → permodalan; mutu pinjaman → kualitas aset; laba → rentabilitas; kewajiban segera → likuiditas; pengurus → manajemen.
Jawaban: B. rentabilitas`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 25,
        lesson: 'Perbankan dan Pembiayaan > Lembaga Penjaminan',
        tipe: 'pg',
        pertanyaan: `Dalam usaha penjaminan, istilah untuk akad pemberian jaminan atas kewajiban pihak yang dijamin dalam penjaminan syariah adalah ...`,
        opsi: [
          { label: 'A', teks: `penjaminan ulang` },
          { label: 'B', teks: `terjamin` },
          { label: 'C', teks: `kafalah` },
          { label: 'D', teks: `klaim` },
          { label: 'E', teks: `retensi sendiri` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Lembaga Penjaminan (pilihan ganda).
Konsep: Penjaminan melibatkan terjamin (pihak yang kewajibannya dijamin), penerima jaminan (pihak yang dilindungi), dan penjamin; klaim, subrogasi, IJP, dan penjaminan ulang menjelaskan arus pembayaran dan risiko.
Kata kunci: akad pemberian jaminan atas kewajiban pihak yang dijamin dalam penjaminan syariah
Langkah:
1. Kafalah adalah akad pemberian jaminan atas kewajiban pihak yang dijamin dalam penjaminan syariah.
Alasan opsi salah:
• A. Penjaminan ulang adalah perlindungan bagi perusahaan penjaminan atas risiko yang telah diterimanya.
• B. Terjamin adalah pihak yang kewajibannya dijamin.
• D. Klaim adalah permintaan pembayaran dari penerima jaminan kepada penjamin atas kewajiban yang dijamin.
• E. Retensi sendiri adalah bagian risiko yang tetap ditanggung penjamin setelah sebagian risikonya dijamin ulang.
Cara cepat: Petakan tiga pihak dulu: siapa wajib membayar (terjamin), siapa dilindungi (penerima jaminan), siapa memberi jaminan (penjamin).
Jawaban: C. kafalah`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 26,
        lesson: 'Perbankan dan Pembiayaan > Perusahaan Modal Ventura',
        tipe: 'pg',
        pertanyaan: `PMV membeli obligasi konversi yang diterbitkan pasangan usaha, tetapi syarat konversinya belum terpenuhi. Yang menentukan hak PMV saat ini adalah ...`,
        opsi: [
          { label: 'A', teks: `Sertifikat polis asuransi` },
          { label: 'B', teks: `Jaminan simpanan LPS` },
          { label: 'C', teks: `Jadwal divestasi saham yang belum ada` },
          { label: 'D', teks: `Persentase saham yang diasumsikan` },
          { label: 'E', teks: `Ketentuan dalam obligasi konversi` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Perusahaan Modal Ventura (pilihan ganda).
Konsep: Hak sebelum dan sesudah konversi
Kata kunci: syarat konversi belum terpenuhi
Langkah:
1. Sebelum konversi, hak PMV mengikuti ketentuan instrumen; hak sebagai pemegang saham baru timbul setelah konversi dilaksanakan sesuai syarat.
Alasan opsi salah:
• A. Polis tidak berkaitan dengan instrumen konversi.
• B. LPS menjamin simpanan bank.
• C. Divestasi baru relevan setelah saham diperoleh.
• D. PMV belum menjadi pemegang saham sebelum konversi dilaksanakan.
Cara cepat: Tentukan tahap transaksi sebelum menilai haknya.
Jawaban: E. Ketentuan dalam obligasi konversi`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 27,
        lesson: 'Perbankan dan Pembiayaan > Digital Financial Literacy',
        tipe: 'pg',
        pertanyaan: `Kanal yang berfungsi sebagai kanal koordinasi penanganan penipuan transaksi keuangan, termasuk upaya pemblokiran rekening adalah ...`,
        opsi: [
          { label: 'A', teks: `IASC` },
          { label: 'B', teks: `SIPASTI` },
          { label: 'C', teks: `APPK` },
          { label: 'D', teks: `LAPS SJK` },
          { label: 'E', teks: `FIND OJK` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Digital Financial Literacy (pilihan ganda).
Konsep: Pilih kanal sesuai kejadian: cek legalitas (FIND), keluhan layanan (penyedia lalu APPK), sengketa (LAPS SJK), aktivitas ilegal (SIPASTI), penipuan transaksi (IASC).
Kata kunci: kanal koordinasi penanganan penipuan transaksi keuangan, termasuk upaya pemblokiran rekening
Langkah:
1. IASC berfungsi sebagai kanal koordinasi penanganan penipuan transaksi keuangan, termasuk upaya pemblokiran rekening.
Alasan opsi salah:
• B. SIPASTI berfungsi sebagai kanal pelaporan dugaan aktivitas keuangan ilegal, seperti investasi ilegal atau pinjaman daring tanpa izin.
• C. APPK berfungsi sebagai portal OJK untuk menyampaikan pengaduan konsumen.
• D. LAPS SJK berfungsi sebagai lembaga yang membantu menyelesaikan sengketa sektor jasa keuangan di luar pengadilan.
• E. FIND OJK berfungsi sebagai direktori untuk memeriksa identitas dan status pelaku usaha jasa keuangan.
Cara cepat: Belum transfer dan diduga ilegal → SIPASTI; sudah transfer karena penipuan → IASC; sengketa kontrak → LAPS SJK.
Jawaban: A. IASC`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 28,
        lesson: 'Perbankan dan Pembiayaan > Digital Financial Literacy',
        tipe: 'pg',
        pertanyaan: `Sebuah pinjaman digital tercatat dengan pokok Rp2.000.000, tetapi penyedia memotong biaya Rp100.000 saat pencairan. Dana bersih yang benar-benar diterima pengguna adalah ...`,
        opsi: [
          { label: 'A', teks: `Rp100.000` },
          { label: 'B', teks: `Rp1.800.000` },
          { label: 'C', teks: `Rp1.900.000` },
          { label: 'D', teks: `Rp2.000.000` },
          { label: 'E', teks: `Rp2.100.000` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Digital Financial Literacy (pilihan ganda).
Konsep: Dana bersih vs pokok kontrak
Kata kunci: dipotong saat pencairan
Langkah:
1. Dana bersih = Rp2.000.000 − Rp100.000 = Rp1.900.000.
2. Biaya yang dipotong saat pencairan mengurangi dana yang bisa digunakan.
Alasan opsi salah:
• A. Itu besar potongan, bukan dana yang diterima.
• B. Potongan terhitung dua kali.
• D. Itu pokok dalam perjanjian; potongan saat pencairan belum dikurangkan.
• E. Potongan justru ditambahkan.
Cara cepat: Pokok − potongan di muka.
Jawaban: C. Rp1.900.000`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 29,
        lesson: 'Perbankan dan Pembiayaan > Fintech',
        tipe: 'pg',
        pertanyaan: `Petugas penagih sebuah platform LPBBTI menelepon penerima dana pada hari Rabu pukul 21.30 waktu setempat tanpa persetujuan sebelumnya. Penilaian yang tepat adalah ...`,
        opsi: [
          { label: 'A', teks: `Sesuai aturan karena penagihan boleh 24 jam` },
          { label: 'B', teks: `Sesuai aturan karena hari Rabu adalah hari kerja` },
          { label: 'C', teks: `Menjadi tanggung jawab petugas, bukan penyelenggara` },
          { label: 'D', teks: `Di luar waktu penagihan umum tanpa persetujuan` },
          { label: 'E', teks: `Sesuai aturan asalkan tidak ada ancaman` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Fintech (pilihan ganda).
Konsep: Aturan penagihan LPBBTI
Kata kunci: pukul 21.30, tanpa persetujuan
Langkah:
1. Penagihan umumnya dilakukan Senin–Sabtu di luar libur nasional pukul 08.00–20.00 waktu setempat; penagihan di luar waktu atau tempat itu memerlukan persetujuan atau perjanjian lebih dahulu dengan konsumen.
Alasan opsi salah:
• A. Penagihan dibatasi pukul 08.00–20.00 waktu setempat.
• B. Selain hari, ada batas jam penagihan 08.00–20.00 waktu setempat.
• C. Penyelenggara tetap bertanggung jawab atas penagihan oleh pihak yang ditunjuknya.
• E. Waktu penagihan juga diatur, selain larangan ancaman.
Cara cepat: Ingat jendela 08.00–20.00, Senin–Sabtu.
Jawaban: D. Di luar waktu penagihan umum tanpa persetujuan`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 30,
        lesson: 'Perbankan dan Pembiayaan > Fintech',
        tipe: 'pg',
        pertanyaan: `Dalam layanan pendanaan bersama berbasis teknologi informasi (LPBBTI), istilah untuk jangka waktu pendanaan adalah ...`,
        opsi: [
          { label: 'A', teks: `manfaat ekonomi` },
          { label: 'B', teks: `tenor` },
          { label: 'C', teks: `wanprestasi` },
          { label: 'D', teks: `penerima dana` },
          { label: 'E', teks: `pemberi dana` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Fintech (pilihan ganda).
Konsep: LPBBTI melibatkan tiga pihak: pemberi dana menyediakan uang, penerima dana memakai dan membayar kembali, penyelenggara mengelola platform; biaya diukur dengan manfaat ekonomi dari pokok dan tenor.
Kata kunci: jangka waktu pendanaan
Langkah:
1. Tenor adalah jangka waktu pendanaan.
Alasan opsi salah:
• A. Manfaat ekonomi adalah komponen imbal hasil dan biaya pendanaan yang dibatasi OJK, seperti bunga dan biaya administrasi.
• C. Wanprestasi adalah tidak dipenuhinya kewajiban dalam perjanjian oleh salah satu pihak.
• D. Penerima dana adalah pihak yang menggunakan dana dan membayar kembali sesuai perjanjian.
• E. Pemberi dana adalah pihak yang menyediakan uang untuk disalurkan kepada penerima melalui platform.
Cara cepat: Ikuti arah dana: dari pemberi dana ke penerima dana; penyelenggara hanya mempertemukan.
Jawaban: B. tenor`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 31,
        lesson: 'Perbankan dan Pembiayaan > Fintech',
        tipe: 'pg',
        pertanyaan: `Seseorang mendapat tawaran pinjaman daring dari aplikasi yang tidak tercantum sebagai penyelenggara berizin OJK. Kanal pelaporan yang paling sesuai untuk dugaan aktivitas ilegal ini adalah ...`,
        opsi: [
          { label: 'A', teks: `Direktori LPBBTI` },
          { label: 'B', teks: `Bank Indonesia` },
          { label: 'C', teks: `LAPS SJK` },
          { label: 'D', teks: `Lembaga Penjamin Simpanan` },
          { label: 'E', teks: `SIPASTI (Satgas PASTI)` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Fintech (pilihan ganda).
Konsep: Pinjaman daring tanpa izin
Kata kunci: tidak berizin OJK
Langkah:
1. SIPASTI adalah kanal pelaporan dugaan aktivitas keuangan ilegal, termasuk pinjaman daring tanpa izin; laporan dapat dibuat meskipun belum mengirim uang.
Alasan opsi salah:
• A. Direktori dipakai untuk memeriksa izin, bukan menerima laporan.
• B. BI berwenang atas sistem pembayaran, bukan pelaporan pinjaman daring ilegal.
• C. LAPS SJK menyelesaikan sengketa dengan pelaku usaha jasa keuangan, bukan laporan aktivitas ilegal.
• D. LPS menjamin simpanan bank.
Cara cepat: Tidak berizin → laporkan ke Satgas PASTI.
Jawaban: E. SIPASTI (Satgas PASTI)`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 32,
        lesson: 'Investasi dan Proteksi > Asuransi',
        tipe: 'pg',
        pertanyaan: `Bagian risiko yang tetap ditanggung perusahaan asuransi setelah sebagian risikonya dialihkan kepada perusahaan reasuransi disebut ....`,
        opsi: [
          { label: 'A', teks: `retensi sendiri` },
          { label: 'B', teks: `kontribusi` },
          { label: 'C', teks: `masa tunggu` },
          { label: 'D', teks: `pertanggungan ulang` },
          { label: 'E', teks: `pembagian risiko` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Asuransi (pilihan ganda).
Konsep: Reasuransi dan retensi
Kata kunci: bagian risiko yang tetap ditanggung perusahaan asuransi
Langkah:
1. Bagian risiko yang tetap ditanggung perusahaan asuransi setelah reasuransi disebut retensi sendiri.
Alasan opsi salah:
• B. Kontribusi adalah pembagian ganti rugi di antara beberapa penanggung.
• C. Masa tunggu adalah periode sebelum manfaat tertentu dapat digunakan.
• D. Pertanggungan ulang (reasuransi) adalah bagian risiko yang dialihkan kepada reasuradur, bukan bagian yang ditahan.
• E. Pembagian risiko (misalnya co-payment) adalah bagian biaya yang ditanggung tertanggung pada polis kesehatan.
Cara cepat: Retensi = milik perusahaan asuransi; risiko sendiri = milik tertanggung.
Jawaban: A. retensi sendiri`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 33,
        lesson: 'Investasi dan Proteksi > Asuransi',
        tipe: 'pg',
        pertanyaan: `Polis kesehatan Sinta memiliki fitur co-payment sesuai POJK 36/2025: bagian tertanggung 5% dari total pengajuan klaim, dengan batas Rp300.000 untuk rawat jalan dan Rp3.000.000 untuk rawat inap per pengajuan klaim. Sinta mengajukan klaim rawat jalan sebesar Rp4.000.000. Bagian co-payment yang ditanggung Sinta adalah ....`,
        opsi: [
          { label: 'A', teks: `Rp3.800.000` },
          { label: 'B', teks: `Rp20.000` },
          { label: 'C', teks: `Rp300.000` },
          { label: 'D', teks: `Rp400.000` },
          { label: 'E', teks: `Rp200.000` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Asuransi (pilihan ganda).
Konsep: Co-payment asuransi kesehatan
Kata kunci: 5% dari total pengajuan klaim, dengan batas per jenis rawat
Langkah:
1. 5% × Rp4.000.000 = Rp200.000.
2. Batas rawat jalan Rp300.000; bagian Sinta adalah nilai yang lebih kecil, yaitu Rp200.000.
Alasan opsi salah:
• A. Itu bagian yang dibayar perusahaan, bukan co-payment tertanggung.
• B. Persentase terbaca 0,5%, bukan 5%.
• C. Batas maksimum dipakai padahal 5% dari klaim lebih kecil daripada batas itu.
• D. Persentase co-payment adalah 5%, bukan 10%.
Cara cepat: Hitung 5% klaim, lalu bandingkan dengan batas jenis rawatnya; ambil yang lebih kecil.
Jawaban: E. Rp200.000`,
        tingkat: 'sulit',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 34,
        lesson: 'Investasi dan Proteksi > Asuransi',
        tipe: 'pg',
        pertanyaan: `Dalam asuransi syariah, dana tabarru' adalah ....`,
        opsi: [
          { label: 'A', teks: `organ yang menasihati pengurus dan mengawasi kesesuaian kegiatan dengan prinsip syariah` },
          { label: 'B', teks: `imbalan yang diterima perusahaan atas jasa pengelolaan dana` },
          { label: 'C', teks: `dana peserta untuk investasi yang dikelola terpisah dari dana tolong-menolong` },
          { label: 'D', teks: `dana bersama dari kontribusi peserta yang dihibahkan untuk membantu peserta lain` },
          { label: 'E', teks: `akad pemberian kuasa kepada perusahaan untuk mengelola dana peserta dengan imbalan` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Asuransi (pilihan ganda).
Konsep: Cara kerja asuransi syariah
Kata kunci: dana tabarru'
Langkah:
1. Dana tabarru': dana bersama dari kontribusi peserta yang dihibahkan untuk membantu peserta lain.
Alasan opsi salah:
• A. Uraian itu adalah ciri Dewan Pengawas Syariah, bukan dana tabarru'.
• B. Uraian itu adalah ciri ujrah, bukan dana tabarru'.
• C. Uraian itu adalah ciri Dana Investasi Peserta, bukan dana tabarru'.
• E. Uraian itu adalah ciri wakalah bil ujrah, bukan dana tabarru'.
Cara cepat: Tabarru' = dana tolong-menolong; wakalah bil ujrah = akad kuasa berimbalan; ujrah = imbalannya; DPS = pengawas kepatuhan syariah.
Jawaban: D. dana bersama dari kontribusi peserta yang dihibahkan untuk membantu peserta lain`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 35,
        lesson: 'Investasi dan Proteksi > Asuransi',
        tipe: 'pg',
        pertanyaan: `Setelah masa tunggu lewat, seorang tertanggung dirawat inap 5 malam dengan tarif kamar Rp1.000.000 per malam. Polis mengganti biaya kamar paling banyak Rp650.000 per malam, dan klaim memenuhi syarat tanpa pengurang lain. Biaya kamar yang harus dibayar sendiri adalah ....`,
        opsi: [
          { label: 'A', teks: `Rp1.400.000` },
          { label: 'B', teks: `Rp3.250.000` },
          { label: 'C', teks: `Rp350.000` },
          { label: 'D', teks: `Rp5.000.000` },
          { label: 'E', teks: `Rp1.750.000` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Asuransi (pilihan ganda).
Konsep: Batas manfaat per malam
Kata kunci: tarif kamar melebihi batas manfaat
Langkah:
1. Selisih per malam = Rp1.000.000 − Rp650.000 = Rp350.000.
2. Untuk 5 malam: Rp350.000 × 5 = Rp1.750.000.
Alasan opsi salah:
• A. Jumlah malam terhitung kurang satu.
• B. Itu manfaat kamar yang dibayar perusahaan, bukan bagian tertanggung.
• C. Itu selisih untuk satu malam; belum dikalikan jumlah malam.
• D. Itu seluruh biaya kamar sebelum dikurangi manfaat polis.
Cara cepat: Kalikan selisih tarif dan batas per malam dengan jumlah malam.
Jawaban: E. Rp1.750.000`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 36,
        lesson: 'Investasi dan Proteksi > Dana Pensiun',
        tipe: 'pg',
        pertanyaan: `Dalam penyelenggaraan dana pensiun, Peraturan Dana Pensiun (PDP) adalah ....`,
        opsi: [
          { label: 'A', teks: `setoran kepada program yang berasal dari pemberi kerja, peserta, atau keduanya` },
          { label: 'B', teks: `pengaturan atau skema yang mengupayakan manfaat pensiun bagi peserta` },
          { label: 'C', teks: `badan hukum yang mengelola dan menjalankan program yang menjanjikan manfaat pensiun` },
          { label: 'D', teks: `aturan penyelenggaraan program pada suatu dana pensiun tertentu, misalnya kepesertaan dan usia pensiun` },
          { label: 'E', teks: `hak atau pembayaran yang diterima peserta atau pihak yang berhak ketika syarat terpenuhi` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Dana Pensiun (pilihan ganda).
Konsep: Istilah dasar dana pensiun
Kata kunci: Peraturan Dana Pensiun (PDP)
Langkah:
1. Peraturan Dana Pensiun (PDP): aturan penyelenggaraan program pada suatu dana pensiun tertentu, misalnya kepesertaan dan usia pensiun.
Alasan opsi salah:
• A. Uraian itu adalah ciri iuran pensiun, bukan Peraturan Dana Pensiun (PDP).
• B. Uraian itu adalah ciri program pensiun, bukan Peraturan Dana Pensiun (PDP).
• C. Uraian itu adalah ciri dana pensiun, bukan Peraturan Dana Pensiun (PDP).
• E. Uraian itu adalah ciri manfaat pensiun, bukan Peraturan Dana Pensiun (PDP).
Cara cepat: Dana pensiun = lembaga; program = skema; iuran = setoran; manfaat = yang diterima; PDP = aturan programnya.
Jawaban: D. aturan penyelenggaraan program pada suatu dana pensiun tertentu, misalnya kepesertaan dan usia pensiun`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 37,
        lesson: 'Investasi dan Proteksi > Dana Pensiun',
        tipe: 'pg',
        pertanyaan: `Seseorang ditawari program dana pensiun yang menjanjikan keuntungan pasti sangat tinggi tanpa penjelasan risiko. Tindakan yang paling tepat adalah ....`,
        opsi: [
          { label: 'A', teks: `menyetor dana ke rekening pribadi petugas agar pendaftaran cepat diproses` },
          { label: 'B', teks: `menganggap janji keuntungan pasti itu sebagai jaminan dari OJK` },
          { label: 'C', teks: `memilih program itu karena hasil yang tinggi berarti lebih aman` },
          { label: 'D', teks: `segera mendaftar karena semua program dana pensiun bebas risiko investasi` },
          { label: 'E', teks: `memeriksa izin penyelenggara, skema program, risiko, dan biayanya` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Dana Pensiun (pilihan ganda).
Konsep: Pelindungan peserta
Kata kunci: keuntungan pasti sangat tinggi
Langkah:
1. Peserta perlu memeriksa identitas dan izin penyelenggara, PDP, skema, risiko, dan biaya; hasil tinggi tidak boleh dianggap dijamin.
Alasan opsi salah:
• A. Setoran ke rekening pribadi adalah tanda bahaya; ikuti saluran resmi.
• B. Hasil investasi tinggi tidak boleh dipahami sebagai hasil yang dijamin.
• C. Hasil tinggi tidak berarti lebih aman.
• D. Dana pensiun menghadapi risiko pasar, kredit, likuiditas, dan lainnya.
Cara cepat: Janji pasti untung → cek legalitas dan risikonya dulu.
Jawaban: E. memeriksa izin penyelenggara, skema program, risiko, dan biayanya`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 38,
        lesson: 'Investasi dan Proteksi > Pasar Modal',
        tipe: 'pg',
        pertanyaan: `Dalam ekosistem pasar modal Indonesia, pihak yang berperan sebagai penyalur penjualan produk reksa dana kepada investor adalah ....`,
        opsi: [
          { label: 'A', teks: `emiten` },
          { label: 'B', teks: `Bursa Efek Indonesia (BEI)` },
          { label: 'C', teks: `Agen Penjual Efek Reksa Dana (APERD)` },
          { label: 'D', teks: `perantara pedagang efek` },
          { label: 'E', teks: `bank kustodian` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Pasar Modal (pilihan ganda).
Konsep: Pengawas (OJK), infrastruktur (BEI, KPEI, KSEI), dan pihak penunjang pasar modal
Kata kunci: penyalur penjualan produk reksa dana kepada investor
Langkah:
1. Agen Penjual Efek Reksa Dana (APERD) berperan sebagai penyalur penjualan produk reksa dana kepada investor.
Alasan opsi salah:
• A. Emiten berperan sebagai pihak yang melakukan penawaran umum efek.
• B. Bursa Efek Indonesia (BEI) berperan sebagai penyelenggara sistem dan sarana perdagangan efek.
• D. Perantara pedagang efek berperan sebagai pelaku perdagangan efek untuk kepentingan sendiri atau nasabah.
• E. Bank kustodian berperan sebagai pelaksana penyimpanan dan administrasi aset investasi yang dititipkan.
Cara cepat: Ingat satu fungsi inti per pihak: OJK mengawasi, BEI mempertemukan pesanan, KPEI kliring dan penjaminan, KSEI penyimpanan dan penyelesaian, MI mengelola, bank kustodian menyimpan, APERD menjual.
Jawaban: C. Agen Penjual Efek Reksa Dana (APERD)`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 39,
        lesson: 'Investasi dan Proteksi > Pasar Modal',
        tipe: 'pg',
        pertanyaan: `Dalam kegiatan pasar modal, dokumen informasi material penawaran, termasuk risiko usaha dan penggunaan dana disebut ....`,
        opsi: [
          { label: 'A', teks: `dividen` },
          { label: 'B', teks: `RUPS` },
          { label: 'C', teks: `pasar sekunder` },
          { label: 'D', teks: `stock split` },
          { label: 'E', teks: `prospektus` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Pasar Modal (pilihan ganda).
Konsep: Istilah penawaran, perdagangan, dan imbal hasil
Kata kunci: dokumen informasi material penawaran, termasuk risiko usaha dan penggunaan dana
Langkah:
1. Prospektus: dokumen informasi material penawaran, termasuk risiko usaha dan penggunaan dana.
Alasan opsi salah:
• A. Dividen berarti bagian laba yang dibagikan kepada pemegang saham sesuai keputusan yang sah; uraian pada soal menunjuk prospektus.
• B. RUPS berarti rapat tempat pemegang saham hadir dan memberikan suara; uraian pada soal menunjuk prospektus.
• C. Pasar sekunder berarti tempat efek yang telah beredar diperdagangkan antarinvestor; uraian pada soal menunjuk prospektus.
• D. Stock split berarti pemecahan nilai nominal saham sebagai aksi korporasi; uraian pada soal menunjuk prospektus.
Cara cepat: Pisahkan istilah pasar (perdana/sekunder), penawaran (prospektus, e-IPO), saham (dividen, gain/loss, RUPS, stock split), obligasi (kupon, nominal, jatuh tempo), reksa dana (NAB), dan pelindungan (SIPF).
Jawaban: E. prospektus`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 40,
        lesson: 'Investasi dan Proteksi > Pasar Modal',
        tipe: 'pg',
        pertanyaan: `Pada suatu hari bursa, nilai pasar wajar seluruh efek dan kekayaan sebuah reksa dana Rp228.000.000.000, seluruh kewajibannya Rp3.000.000.000, dan unit penyertaan yang beredar 150.000.000 unit. NAB per unit penyertaan reksa dana tersebut adalah ....`,
        opsi: [
          { label: 'A', teks: `Rp1.500` },
          { label: 'B', teks: `Rp1.520` },
          { label: 'C', teks: `Rp1.540` },
          { label: 'D', teks: `Rp225.000.000.000` },
          { label: 'E', teks: `Rp20` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Pasar Modal (pilihan ganda).
Konsep: NAB per unit penyertaan
Kata kunci: kekayaan, kewajiban, unit beredar
Langkah:
1. NAB = Rp228.000.000.000 − Rp3.000.000.000 = Rp225.000.000.000.
2. NAB/UP = Rp225.000.000.000 ÷ 150.000.000 unit = Rp1.500.
Alasan opsi salah:
• B. Kewajiban belum dikurangkan dari nilai kekayaan.
• C. Kewajiban justru ditambahkan.
• D. Itu NAB total, belum dibagi jumlah unit beredar.
• E. Itu kewajiban per unit, bukan NAB per unit.
Cara cepat: (Kekayaan − kewajiban) ÷ unit beredar.
Jawaban: A. Rp1.500`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 41,
        lesson: 'Investasi dan Proteksi > Pasar Modal',
        tipe: 'pg',
        pertanyaan: `Dalam ekosistem pasar modal Indonesia, pihak yang berperan sebagai penyelenggara sistem dan sarana perdagangan efek adalah ....`,
        opsi: [
          { label: 'A', teks: `perantara pedagang efek` },
          { label: 'B', teks: `Otoritas Jasa Keuangan (OJK)` },
          { label: 'C', teks: `Bursa Efek Indonesia (BEI)` },
          { label: 'D', teks: `penjamin emisi efek` },
          { label: 'E', teks: `bank kustodian` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Pasar Modal (pilihan ganda).
Konsep: Pengawas (OJK), infrastruktur (BEI, KPEI, KSEI), dan pihak penunjang pasar modal
Kata kunci: penyelenggara sistem dan sarana perdagangan efek
Langkah:
1. Bursa Efek Indonesia (BEI) berperan sebagai penyelenggara sistem dan sarana perdagangan efek.
Alasan opsi salah:
• A. Perantara pedagang efek berperan sebagai pelaku perdagangan efek untuk kepentingan sendiri atau nasabah.
• B. Otoritas Jasa Keuangan (OJK) berperan sebagai regulator dan pengawas kegiatan pasar modal.
• D. Penjamin emisi efek berperan sebagai pembantu proses penawaran efek emiten berdasarkan perjanjian.
• E. Bank kustodian berperan sebagai pelaksana penyimpanan dan administrasi aset investasi yang dititipkan.
Cara cepat: Ingat satu fungsi inti per pihak: OJK mengawasi, BEI mempertemukan pesanan, KPEI kliring dan penjaminan, KSEI penyimpanan dan penyelesaian, MI mengelola, bank kustodian menyimpan, APERD menjual.
Jawaban: C. Bursa Efek Indonesia (BEI)`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 42,
        lesson: 'Investasi dan Proteksi > Pasar Modal',
        tipe: 'pg',
        pertanyaan: `Lembaga yang termasuk Self-Regulatory Organization (SRO) di pasar modal Indonesia adalah ....`,
        opsi: [
          { label: 'A', teks: `BEI, bank kustodian, dan manajer investasi` },
          { label: 'B', teks: `OJK, BEI, dan KSEI` },
          { label: 'C', teks: `BEI, KPEI, dan emiten` },
          { label: 'D', teks: `BEI, KPEI, dan KSEI` },
          { label: 'E', teks: `KPEI, KSEI, dan agen penjual efek reksa dana` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Pasar Modal (pilihan ganda).
Konsep: Self-Regulatory Organization
Kata kunci: SRO
Langkah:
1. SRO melaksanakan kewenangan penerapan aturan di industri pasar modal; SRO terdiri atas Bursa Efek (BEI), Lembaga Kliring dan Penjaminan (KPEI), dan Lembaga Penyimpanan dan Penyelesaian (KSEI).
Alasan opsi salah:
• A. Bank kustodian dan manajer investasi bukan SRO.
• B. OJK adalah regulator, bukan SRO.
• C. Emiten adalah pihak yang menawarkan efek kepada masyarakat, bukan SRO.
• E. APERD bukan SRO.
Cara cepat: SRO = BEI + KPEI + KSEI.
Jawaban: D. BEI, KPEI, dan KSEI`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 43,
        lesson: 'Investasi dan Proteksi > Pasar Modal',
        tipe: 'pg',
        pertanyaan: `Dalam ekosistem pasar modal Indonesia, Kliring Penjaminan Efek Indonesia (KPEI) berperan sebagai ....`,
        opsi: [
          { label: 'A', teks: `penyedia layanan penyimpanan dan penyelesaian efek secara terpusat` },
          { label: 'B', teks: `pelaksana kliring dan penjaminan penyelesaian transaksi bursa` },
          { label: 'C', teks: `pembantu proses penawaran efek emiten berdasarkan perjanjian` },
          { label: 'D', teks: `penyelenggara sistem dan sarana perdagangan efek` },
          { label: 'E', teks: `pihak yang melakukan penawaran umum efek` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Pasar Modal (pilihan ganda).
Konsep: Pengawas (OJK), infrastruktur (BEI, KPEI, KSEI), dan pihak penunjang pasar modal
Kata kunci: Kliring Penjaminan Efek Indonesia (KPEI)
Langkah:
1. Kliring Penjaminan Efek Indonesia (KPEI) berperan sebagai pelaksana kliring dan penjaminan penyelesaian transaksi bursa.
Alasan opsi salah:
• A. Uraian itu adalah peran Kustodian Sentral Efek Indonesia (KSEI), bukan Kliring Penjaminan Efek Indonesia (KPEI).
• C. Uraian itu adalah peran penjamin emisi efek, bukan Kliring Penjaminan Efek Indonesia (KPEI).
• D. Uraian itu adalah peran Bursa Efek Indonesia (BEI), bukan Kliring Penjaminan Efek Indonesia (KPEI).
• E. Uraian itu adalah peran emiten, bukan Kliring Penjaminan Efek Indonesia (KPEI).
Cara cepat: Ingat satu fungsi inti per pihak: OJK mengawasi, BEI mempertemukan pesanan, KPEI kliring dan penjaminan, KSEI penyimpanan dan penyelesaian, MI mengelola, bank kustodian menyimpan, APERD menjual.
Jawaban: B. pelaksana kliring dan penjaminan penyelesaian transaksi bursa`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 44,
        lesson: 'Investasi dan Proteksi > Bulion',
        tipe: 'pg',
        pertanyaan: `Sebuah LJK menyiapkan batangan emas 250 gram per keping untuk transaksi Perdagangan Emas bulion. Agar memenuhi batas minimum 500 gram dalam satu transaksi, jumlah keping paling sedikit adalah ....`,
        opsi: [
          { label: 'A', teks: `1 keping` },
          { label: 'B', teks: `3 keping` },
          { label: 'C', teks: `4 keping` },
          { label: 'D', teks: `5 keping` },
          { label: 'E', teks: `2 keping` },
        ],
        kunci: 'E',
        pembahasan: `Jenis soal: Bulion (pilihan ganda).
Konsep: Penerapan batas minimum gramasi
Kata kunci: minimum 500 gram per transaksi
Langkah:
1. 500 ÷ 250 = 2; dibulatkan ke atas menjadi 2 keping (500 gram).
Alasan opsi salah:
• A. Jumlah itu belum mencapai 500 gram.
• B. Jumlah itu melebihi jumlah minimum yang diperlukan.
• C. Jumlah itu melebihi jumlah minimum yang diperlukan.
• D. Jumlah itu melebihi jumlah minimum yang diperlukan.
Cara cepat: Minimum keping = 500 ÷ berat per keping, bulatkan ke atas.
Jawaban: E. 2 keping`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 45,
        lesson: 'Investasi dan Proteksi > Aset Kripto',
        tipe: 'pg',
        pertanyaan: `Seorang peserta menyimpulkan bahwa aset kripto yang diperdagangkan melalui pedagang berizin pasti tidak dapat turun nilainya. Penilaian terbaik adalah ....`,
        opsi: [
          { label: 'A', teks: `izin penyelenggara tidak menjamin harga aset selalu naik` },
          { label: 'B', teks: `pencantuman di DAKD memastikan hasil investasi pasti` },
          { label: 'C', teks: `status berizin membuat analisis risiko tidak diperlukan lagi` },
          { label: 'D', teks: `izin berarti semua produk memiliki imbal hasil tetap` },
          { label: 'E', teks: `OJK menanggung kerugian investasi pada pedagang berizin` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Aset Kripto (pilihan ganda).
Konsep: Perizinan dan risiko pasar
Kata kunci: pedagang berizin, pasti tidak turun
Langkah:
1. Perizinan dan pengawasan mendukung tata kelola dan pelindungan konsumen, bukan jaminan terhadap perubahan nilai pasar aset.
Alasan opsi salah:
• B. DAKD bukan jaminan harga.
• C. Risiko pasar tetap harus dianalisis.
• D. Izin tidak menetapkan imbal hasil.
• E. Pengawasan bukan jaminan atas nilai aset.
Cara cepat: Pisahkan legalitas lembaga dari risiko harga.
Jawaban: A. izin penyelenggara tidak menjamin harga aset selalu naik`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 46,
        lesson: 'Investasi dan Proteksi > Aset Kripto',
        tipe: 'pg',
        pertanyaan: `Dalam ekosistem aset kripto, kontrak yang nilainya merujuk pada AKD dasar tanpa pemegangnya otomatis memiliki aset itu disebut ....`,
        opsi: [
          { label: 'A', teks: `kunci publik (public key)` },
          { label: 'B', teks: `kunci privat (private key)` },
          { label: 'C', teks: `derivatif AKD` },
          { label: 'D', teks: `stablecoin` },
          { label: 'E', teks: `non-fungible token (NFT)` },
        ],
        kunci: 'C',
        pembahasan: `Jenis soal: Aset Kripto (pilihan ganda).
Konsep: Istilah teknologi dan regulasi aset kripto
Kata kunci: kontrak yang nilainya merujuk pada AKD dasar tanpa pemegangnya otomatis memiliki aset itu
Langkah:
1. Derivatif AKD: kontrak yang nilainya merujuk pada AKD dasar tanpa pemegangnya otomatis memiliki aset itu.
Alasan opsi salah:
• A. Kunci publik (public key) berarti identitas yang dapat digunakan untuk verifikasi; uraian pada soal menunjuk derivatif AKD.
• B. Kunci privat (private key) berarti informasi rahasia yang dipakai untuk otorisasi; uraian pada soal menunjuk derivatif AKD.
• D. Stablecoin berarti token yang dirancang mempertahankan hubungan nilai dengan acuan tertentu; uraian pada soal menunjuk derivatif AKD.
• E. Non-fungible token (NFT) berarti token yang memiliki keunikan identitas digital; uraian pada soal menunjuk derivatif AKD.
Cara cepat: Pisahkan istilah teknologi (blockchain, kunci), jenis token (stablecoin, NFT), kontrak (derivatif), dan regulasi (DAKD, whitelist, knowledge test).
Jawaban: C. derivatif AKD`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 47,
        lesson: 'Investasi dan Proteksi > Keuangan Syariah',
        tipe: 'pg',
        pertanyaan: `Dalam sistem keuangan syariah Indonesia, Dewan Pengawas Syariah (DPS) adalah ....`,
        opsi: [
          { label: 'A', teks: `otoritas yang mengatur dan mengawasi lembaga jasa keuangan, termasuk perbankan syariah` },
          { label: 'B', teks: `organ di lembaga keuangan syariah yang menasihati direksi dan mengawasi kepatuhan syariah` },
          { label: 'C', teks: `unit dalam bank umum konvensional yang menjalankan kegiatan usaha berdasarkan prinsip syariah` },
          { label: 'D', teks: `bank perekonomian rakyat yang berkegiatan berdasarkan prinsip syariah dengan lingkup izin tersendiri` },
          { label: 'E', teks: `kumpulan efek yang memenuhi kriteria syariah sebagai rujukan portofolio syariah` },
        ],
        kunci: 'B',
        pembahasan: `Jenis soal: Keuangan Syariah (pilihan ganda).
Konsep: Kelembagaan dan pengawasan keuangan syariah
Kata kunci: Dewan Pengawas Syariah (DPS)
Langkah:
1. Dewan Pengawas Syariah (DPS): organ di lembaga keuangan syariah yang menasihati direksi dan mengawasi kepatuhan syariah.
Alasan opsi salah:
• A. Uraian itu adalah ciri Otoritas Jasa Keuangan (OJK), bukan Dewan Pengawas Syariah (DPS).
• C. Uraian itu adalah ciri Unit Usaha Syariah (UUS), bukan Dewan Pengawas Syariah (DPS).
• D. Uraian itu adalah ciri Bank Perekonomian Rakyat Syariah (BPRS), bukan Dewan Pengawas Syariah (DPS).
• E. Uraian itu adalah ciri Daftar Efek Syariah (DES), bukan Dewan Pengawas Syariah (DPS).
Cara cepat: BUS = bank tersendiri; UUS = unit di bank konvensional; BPRS = bank perekonomian rakyat syariah; DSN-MUI = fatwa; DPS = pengawas kepatuhan di lembaga; OJK = regulator; DES = daftar efek syariah.
Jawaban: B. organ di lembaga keuangan syariah yang menasihati direksi dan mengawasi kepatuhan syariah`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 48,
        lesson: 'Investasi dan Proteksi > Keuangan Syariah',
        tipe: 'pg',
        pertanyaan: `Manajer investasi menyusun portofolio saham syariah dan memerlukan rujukan efek yang memenuhi kriteria syariah. Dokumen acuan yang paling relevan adalah ....`,
        opsi: [
          { label: 'A', teks: `Peraturan Dana Pensiun (PDP)` },
          { label: 'B', teks: `Daftar Aset Keuangan Digital (DAKD)` },
          { label: 'C', teks: `laporan keuangan tahunan bank syariah` },
          { label: 'D', teks: `Daftar Efek Syariah (DES)` },
          { label: 'E', teks: `polis asuransi syariah` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Keuangan Syariah (pilihan ganda).
Konsep: Daftar Efek Syariah
Kata kunci: rujukan efek yang memenuhi kriteria syariah
Langkah:
1. DES adalah kumpulan efek yang memenuhi kriteria syariah dan ditetapkan OJK atau pihak penerbit DES yang disetujui; penerbitannya diatur antara lain POJK 8/2025.
Alasan opsi salah:
• A. PDP adalah aturan program pada suatu dana pensiun.
• B. DAKD adalah daftar aset keuangan digital yang dapat diperdagangkan.
• C. Laporan keuangan bank bukan rujukan kriteria efek syariah.
• E. Polis adalah perjanjian asuransi.
Cara cepat: Rujukan efek syariah = DES.
Jawaban: D. Daftar Efek Syariah (DES)`,
        tingkat: 'mudah',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 49,
        lesson: 'Investasi dan Proteksi > Keuangan Syariah',
        tipe: 'pg',
        pertanyaan: `Pernyataan yang tepat mengenai bonus pada giro atau tabungan wadiah adalah ....`,
        opsi: [
          { label: 'A', teks: `bonus merupakan kebijakan bank dan tidak diperjanjikan sejak awal akad` },
          { label: 'B', teks: `bonus dihitung menurut nisbah bagi hasil yang disepakati` },
          { label: 'C', teks: `bonus menjadi kewajiban bank meskipun dana tidak dimanfaatkan` },
          { label: 'D', teks: `bonus adalah margin jual beli yang diungkapkan kepada nasabah` },
          { label: 'E', teks: `bonus wajib dijanjikan dalam persentase tetap sejak pembukaan rekening` },
        ],
        kunci: 'A',
        pembahasan: `Jenis soal: Keuangan Syariah (pilihan ganda).
Konsep: Bonus wadiah
Kata kunci: bonus giro/tabungan wadiah
Langkah:
1. Bonus wadiah merupakan kebijakan penyimpan dan tidak disyaratkan atau diperjanjikan sebelumnya.
Alasan opsi salah:
• B. Nisbah adalah ciri mudharabah, bukan wadiah.
• C. Bonus bukan kewajiban bank; pemberiannya tidak diperjanjikan.
• D. Margin adalah komponen harga pada murabahah.
• E. Bonus tidak boleh disyaratkan atau diperjanjikan sebelumnya.
Cara cepat: Bonus wadiah = tidak dijanjikan.
Jawaban: A. bonus merupakan kebijakan bank dan tidak diperjanjikan sejak awal akad`,
        tingkat: 'sedang',
        status: 'draft',
      },
    ],
  },
  {
    soal: [
      {
        nomor: 50,
        lesson: 'Investasi dan Proteksi > Keuangan Syariah',
        tipe: 'pg',
        pertanyaan: `Mitra A menyertakan modal Rp120.000.000 dan mitra B Rp80.000.000 dalam akad musyarakah, dengan nisbah keuntungan A:B = 70:30. Usaha mengalami kerugian usaha normal Rp30.000.000 tanpa pelanggaran akad. Bagian kerugian yang ditanggung mitra B adalah ....`,
        opsi: [
          { label: 'A', teks: `Rp20.000.000` },
          { label: 'B', teks: `Rp15.000.000` },
          { label: 'C', teks: `Rp30.000.000` },
          { label: 'D', teks: `Rp12.000.000` },
          { label: 'E', teks: `Rp18.000.000` },
        ],
        kunci: 'D',
        pembahasan: `Jenis soal: Keuangan Syariah (pilihan ganda).
Konsep: Pembagian kerugian musyarakah
Kata kunci: kerugian usaha normal, porsi modal
Langkah:
1. Porsi modal mitra B = Rp80.000.000 ÷ Rp200.000.000.
2. Bagian kerugian = porsi modal × Rp30.000.000 = Rp12.000.000; nisbah hanya untuk membagi keuntungan.
Alasan opsi salah:
• A. Pembagi seharusnya total modal kedua mitra.
• B. Kerugian dibagi rata tanpa memperhatikan porsi modal.
• C. Seluruh kerugian dibebankan kepada satu mitra.
• E. Itu bagian kerugian mitra A.
Cara cepat: Musyarakah: untung menurut nisbah, rugi menurut porsi modal.
Jawaban: D. Rp12.000.000`,
        tingkat: 'sulit',
        status: 'draft',
      },
    ],
  },
];
