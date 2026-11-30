# Product Knowledge

Basis pengetahuan produk lintas platform: tahapan seleksi, subtes, materi,
mapping produksi konten, dan contoh soal beserta kunci dan pembahasannya.

**Datanya tinggal di folder `data/` sebagai TypeScript bersarang.** Tidak ada
database, tidak ada spreadsheet, tidak ada kredensial. Isinya ikut ter-bundle
saat build, sehingga halaman-halamannya pra-render jadi HTML statis.

Menambah isi = menulis kode, review lewat PR, commit. Riwayat git yang memegang
catatan siapa mengubah apa dan kenapa.

## Jalan di lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3100. Tidak perlu menyiapkan apa pun dulu.

## Kenapa data di kode, bukan di spreadsheet

| | Spreadsheet | File di repo |
| --- | --- | --- |
| Jejak perubahan | Nama yang dipilih sendiri dari dropdown | Author commit, diff, dan alasannya |
| Sebelum tayang | Langsung live, typo ikut live | Direview lewat PR |
| Relasi putus | Terdeteksi saat dibuka | Mustahil — tidak ada kolom penghubung |
| Salah nama field | Baris hilang diam-diam | Build gagal |
| Yang perlu dirawat | Service account, kuota API, cache, izin sheet | Tidak ada |

Yang dikorbankan: tim non-teknis tidak bisa menyunting sendiri. Itu diterima
karena isinya data referensi yang ditulis sekali per angkatan lalu jarang
berubah — bukan data operasional harian.

## Struktur data

Bersarang, tanpa `*_id` sama sekali:

```
Platform → Tes → Angkatan → Tahapan → Subtes → Kelompok → Soal
                     ↘ Info Seleksi
                     ↘ Sumber
```

Setiap soal tinggal di dalam **Kelompok**. Kelompok memegang satu stimulus
(narasi, passage, atau set gambar) dan soal-soal yang memakainya. Soal yang
berdiri sendiri cukup jadi kelompok tanpa stimulus — seragam begitu supaya tidak
perlu membedakan dua bentuk saat dirender.

Folder di bawah `data/` mengikuti hierarkinya, satu tahapan satu file:

```
data/
  index.ts                             daftar platform (`SEMUA_PLATFORM` dan `PLATFORM`)
  jadipcpm/
    index.ts                           platform
    pcpm-bi/
      index.ts                         tes
      a41/
        index.ts                       angkatan: info, sumber, urutan tahapan
        t1-seleksi-potensi-dasar.ts
        t2-seleksi-pengetahuan-teknis.ts
        …
  jadisekdin/
    skd/
      index.ts                         tes SKD, dipakai SEMUA sekolah kedinasan
      a2026/ index.ts, t2-skd.ts, contoh-skd.ts
    ipdn/
      index.ts                         tes seleksi lanjutan IPDN
      a2026/ index.ts, t3-tkbi.ts, …
    pkn-stan/
      index.ts                         tes seleksi lanjutan PKN STAN
      a2026/ index.ts, t3-lanjutan.ts
public/gambar/…                        gambar soal dan stimulus
```

Chip kode subtes di halaman platform dan angkatan diturunkan dari `nama` (singkatan dalam kurung di akhir nama seperti `Penalaran Umum (PU)`, kalau tidak ada inisial katanya, dan nomor urut 1, 2, 3 untuk seluruh tahapan bila ada chip yang bentrok, lebih dari 4 huruf, atau kosong), bukan dari field `kode` yang hanya dipakai di URL.

Tahapan yang subtesnya dikerjakan serentak dalam satu sesi (seperti SKD: TWK, TIU, dan TKP dalam 100 menit) diberi `waktuBersama: true`. Dengan begitu `waktuMenit` tiap subtes dibaca sebagai waktu sesi dan dihitung sekali, tidak dijumlah. Tanpa penanda itu, durasi SKD terbaca 300 menit.

### Tahapan yang dipakai bersama

SKD identik di seluruh sekolah kedinasan, jadi ia tes sendiri di
`data/jadisekdin/skd/` (SKD Sekolah Kedinasan). IPDN dan PKN STAN hanya memuat
seleksi lanjutannya; seleksi administrasi dan alur lengkapnya ditulis di `info`
tiap sekolah. Kalau ketentuan SKD berubah, satu file disunting. Tautan lama
`/jadisekdin/ipdn/2026/skd/…` dan `/jadisekdin/pkn-stan/2026/skd/…` dialihkan
permanen ke `/jadisekdin/skd/2026/skd/…` di `next.config.mjs`.

Satu objek tahapan atau subtes masih boleh dirujuk oleh lebih dari satu angkatan
(kartu platform, daftar kelengkapan, dan pencarian menghitungnya sekali, sedangkan
total di `/cek-data`, dashboard, dan beranda masih per jalur), tetapi saat ini
tidak ada yang dipakai begitu.

**Nomor tahap tidak ditanam di dalam `nama`.** Angkatan hanya menulis tahapan
yang punya isi, jadi nomor tahap pertamanya belum tentu 1: nomor tiap tahapan
adalah `nomorAwal` angkatan (bawaan 1) ditambah posisinya, dengan SKD memakai
`nomorAwal: 2` dan seleksi lanjutan IPDN dan PKN STAN memakai `nomorAwal: 3`,
mengikuti alur resmi (tahap 1 seleksi administrasi, tahap 2 SKD). Aplikasi
menomori tahapan lewat `nomorTahapan()` dan `labelTahapan()`, bukan dari indeks
array.

### Menambah angkatan baru

1. Buat folder di bawah tes-nya, mis. `data/jadipcpm/pcpm-bi/a42/`.
   Cara tercepat: salin folder angkatan sebelumnya, lalu revisi yang berubah.
2. Satu file per tahapan, lalu daftarkan di `index.ts` angkatan itu.
3. Daftarkan angkatan di `index.ts` tes, dan seterusnya sampai `data/index.ts`.
4. `npm run build` — compiler memeriksa bentuknya.
5. Buka `/cek-data` — memeriksa isinya.
6. Commit dan buka PR.

### Setoran lewat Excel

Untuk naskah dari orang non-teknis, Excel tetap bisa dipakai sebagai **format
setoran**. Template-nya ada di root proyek.

```bash
npm run impor -- "Template Spreadsheet Master - Product Knowledge.xlsx" \
  JADIPCPM.PCPMBI.41 data/jadipcpm/pcpm-bi/a41
```

Argumen terakhir adalah FOLDER angkatan. Skrip menulis `index.ts` plus satu
file per tahapan, lalu **diff-nya direview sebelum commit**. Naskah
masuk lewat jalur yang mereka bisa; yang tayang tetap lewat review.

### Menyembunyikan platform

Platform yang aplikasinya belum siap diberi `tampil: false` di objeknya (mis.
`data/jadibumn/index.ts`). Datanya tetap ada di repo dan tetap diperiksa
`/cek-data`, tetapi tidak muncul di halaman pembaca mana pun (beranda,
pencarian, banding, dashboard, kelengkapan) dan rutenya, mis.
`/jadibumn`, 404. Untuk menampilkannya lagi, hapus barisnya; yang sedang
disembunyikan terlihat lewat `grep -rn "tampil: false" data`. Di kode,
`data/index.ts` mengekspor `SEMUA_PLATFORM` (lengkap, dipakai pemeriksa isi) dan
`PLATFORM` (yang tampil, dipakai semua halaman pembaca).

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Daftar platform yang tampil, dengan penanda mana yang sudah terisi |
| `/<platform>` | Tes dan angkatan, mis. `/jadipcpm` |
| `/<platform>/<tes>/<angkatan>` | Tahapan, lalu info seleksi (tampil penuh di bawah tahapan), lalu sumber. Daftar isi menaut ke tiap bagian: lengket di samping di layar lebar, blok lipat di atas di layar sempit |
| `/<platform>/<tes>/<angkatan>/<tahapan>/<subtes>` | Spesifikasi, materi, mapping, contoh soal |
| `/cari?q=` | Pencarian lintas semua isi termasuk opsi dan pembahasan soal |
| `/dashboard` | Rekap kekurangan soal dan angkatan yang datanya belum lengkap |
| `/cek-data` | Kunci tak cocok, pembahasan kosong, nomor ganda, lesson tak lengkap, mapping janggal, jalur atau berkas audio yang salah, versi yang tak cocok dengan catatan pembaruan |
| `/pembaruan` | Catatan pembaruan: tiap versi aplikasi dengan tanggal dan poin perubahannya, terbaru di atas |
| `/unduh/<platform>` | Seluruh isi satu platform sebagai ZIP untuk bahan knowledge AI (tombol "Unduh semua" di halaman platform) |

### Unduh per platform (bahan knowledge AI)

Tombol **Unduh semua** di kepala halaman platform mengunduh `/unduh/<platform>`, yaitu ZIP
yang disusun `src/lib/ekspor.ts` (penulis ZIP-nya `src/lib/zip.ts`, tanpa dependensi). ZIP-nya
dibuat SEKALI saat build seperti halaman lain (`force-static`), jadi berkas di `public/` cukup
dibaca saat build. Isinya:

```
<platform>/
  README.md                     daftar isi, arti status, arti status review
  <platform>-lengkap.md         seluruh isi dalam satu berkas (untuk alat AI yang membatasi jumlah unggahan)
  data.json                     data mentah persis bentuk skema, untuk diolah jadi dataset
  <tes>/README.md               deskripsi tes dan daftar angkatan
  <tes>/<angkatan>/angkatan.md  ringkasan, susunan tahapan, informasi seleksi, sumber
  <tes>/<angkatan>/tahap-N-<nama>/NN-<subtes>.md   spesifikasi, materi, mapping, contoh soal + kunci + pembahasan
  aset/gambar/…, aset/audio/…   hanya yang dirujuk
```

Tiap berkas Markdown diawali frontmatter YAML (platform, tes, angkatan, tahapan, subtes, status)
supaya potongannya tetap tahu asalnya saat dipakai RAG. Di Markdown, penanda `⟦gambar:…⟧` jadi
`![gambar](…)` relatif ke `aset/` dan rumus `\( … \)` jadi `$…$` (atau `$$…$$` bila satu baris
sendiri); di `data.json` keduanya apa adanya. Platform tanpa tes tidak punya tombol dan rutenya
404. Seperti halaman lain, `/unduh` di balik PIN dan tidak pernah disimpan service worker.

### Audio soal

Soal Listening (kini TOEFL ITP, Toefl Academy) memakai field `audio` di `Soal`:

| Field | Isi |
|---|---|
| `audio` | Jalur di bawah `public/`, mis. `audio/toeflacademy/itp-lc-01.mp3`. Satu soal satu berkas `.mp3`. |

Berkasnya ada di `public/audio/<platform>/`. Pemutar `<audio controls>` tampil di atas
pertanyaan di halaman subtes; audio hanya diunduh saat diputar. Satu halaman hanya satu audio
berbunyi (memutar satu menjeda yang lain), dan pemutarnya bebas diulang karena ini latihan,
sedangkan di tes asli audio hanya diputar sekali. Transkrip ditulis di `pembahasan`, jadi tidak
terbaca sebelum jawaban dibuka. Jalur harus berpola `audio/…mp3` dan berkasnya harus ada,
kalau tidak muncul di `/cek-data`. `/audio/*` tetap di balik PIN seperti halaman lain.

Audio **tidak tersedia offline**: service worker tidak menyimpannya (dan tidak mencegat
permintaan Range-nya), jadi pemutar baru bisa dipakai saat tersambung. Audio TOEFL ITP adalah
suara sintetis (edge-tts) yang dibuat Toefl Generator.

### Index soal (field `lesson`)

Soal boleh diberi `lesson` berpola `"Category > Lesson"` (mis. `"Verbal > Silogisme"`), yaitu
jenis soalnya, bukan judul stimulus. Hanya dua tingkat yang dipakai; segmen ketiga dan seterusnya
(`"Verbal > Silogisme > 3 Premis"`) digabung ke lesson `Silogisme`, dan `"Verbal"` saja berarti
category tanpa lesson. Isi untuk semua soal satu subtes atau tidak sama sekali; soal tanpa label di
subtes yang sebagian berlabel masuk "Lainnya" dan `/cek-data` menandainya ("Lesson tak lengkap").
Bila satu subtes punya minimal 10 soal dan minimal 2 category, halaman subtes menampilkan index di
samping kanan (lengket) dengan jumlah soal per category dan lesson; klik melompat ke soalnya dan
semua soal tetap tampil, penanda mengikuti bagian yang sedang dibaca. Di layar sempit index jadi blok
lipat "Index soal" di atas soal. Bagian "Subtes" (pindah antarsubtes satu tahapan) tampil di kolom
yang sama bila tahapan punya lebih dari satu subtes.

### Versi dan catatan pembaruan

Nomor versi yang tampil (lencana `v…` di header, tautan "Pembaruan · v…" di dasar
tiap halaman, dan halaman `/pembaruan`) dibaca dari entri teratas
`src/lib/pembaruan.ts`, bukan diketik di tempat lain. Tiap rilis:

1. Tambahkan entri di **paling atas** `PEMBARUAN`: `versi`, `tanggal`
   (YYYY-MM-DD), dan `poin` yang ditulis untuk pembaca CS dan marketing.
2. Naikkan `version` di `package.json` ke angka yang sama.
3. Buka `/cek-data`. Ia menjadi temuan kalau versi `package.json` berbeda dari
   entri teratas, atau susunan catatannya salah (versi tidak menurun ke bawah,
   tanggal tidak sah, rilis tanpa poin).

## Akses

Satu PIN, semua pengunjung hanya melihat. Penyuntingan ada di git, bukan di
aplikasi, jadi tidak ada peran kedua.

```
VIEW_PIN=   # kosong = gerbang mati, hanya untuk lokal
PIN_SALT=   # teks acak minimal 16 karakter, untuk tanda tangan cookie
```

Perlu dicatat terbuka: PIN bersama tidak bisa dicabut per orang. Kalau ada yang
keluar dari tim, PIN harus diganti untuk semua.

**View-only bukan berarti boleh dilihat siapa saja.** Isinya contoh soal dan
riset kompetitif. Jangan kosongkan `VIEW_PIN` di produksi.

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Di Vercel: **Add New Project** → pilih repo-nya. Framework terdeteksi
   otomatis sebagai Next.js.
3. **Project Settings → Environment Variables**: isi `VIEW_PIN` dan `PIN_SALT`.
   Keduanya harus diisi bersamaan. Kalau `VIEW_PIN` diisi tapi `PIN_SALT`
   kosong, PIN yang benar pun ditolak — aplikasi akan mengatakannya, tapi
   lebih baik tidak sampai ke situ.
4. Deploy.

Sudah diuji: clone bersih dari repo ini, `npm install` tanpa lockfile, lalu
`npm run build` — berhasil. Itu persis urutan yang dijalankan Vercel.

Tidak ada kredensial Google, tidak ada spreadsheet yang perlu dibagikan.
Setiap perubahan isi = commit baru = deploy baru.

`package-lock.json` sengaja tidak di-commit, mengikuti keputusan yang sudah
diambil di `task-tracker-vercel`.

## Cara kerja pemeriksaan

Dua lapis, dan keduanya berjalan sebelum apa pun tayang:

1. **Compiler.** Salah nama field, tipe keliru, angkatan yang lupa didaftarkan —
   semuanya menggagalkan `npm run build`.
2. **`/cek-data`.** Yang tidak bisa dilihat compiler: kunci jawaban yang tidak
   menunjuk opsi mana pun, pembahasan kosong, nomor soal ganda dalam satu
   subtes, `paket × soalPerPaket` yang tidak sama dengan `dibutuhkan`, rumus
   LaTeX yang gagal diurai (di soal, penilaian subtes, dan info seleksi), dan
   versi `package.json` yang tidak sama dengan catatan pembaruan.

## Catatan angka

Kekurangan soal **dijumlahkan per subtes**, bukan per baris mapping. Angka
`tersedia` di sumber aslinya sering gabungan tryout dan latsol sekaligus;
menghitung per baris membuat TPK PCPM 41 terbaca kurang 175, padahal sebenarnya
225.

## Batas yang diketahui

- Gambar soal belum ada. Field `gambar` sudah disiapkan dan halaman sudah bisa
  merendernya; tinggal menaruh berkasnya di `public/gambar/`.
- Angka `tersedia` untuk Tahap 2 PCPM 41 masih gabungan, ditandai di field
  `catatan` pada mapping-nya.
- JadiBeasiswa, JadiPrajurit, dan JadiPolisi belum punya tes sama sekali. Bersama
  platform lain yang aplikasinya belum siap, ketiganya disembunyikan (`tampil: false`)
  dari halaman pembaca.
- Sekolah kedinasan yang belum ditulis: SIPENCATAR (Kemenhub), STIN (BIN),
  Poltek SSN (BSSN), STIS (BPS), STMKG (BMKG), Poltekim/Poltekip.
- Formasi CPNS 2026 (JadiASN) diisi ulang di rilis 1.13.0 dari riset "JadiASN - Riset
  Seleksi CPNS 2026" (tab New: Kisi-Kisi 2026) dan KEPMENPANRB No. 674 Tahun 2026;
  Formasi 2027 dihapus dan `/jadiasn/cpns/2027/...` dialihkan ke `/2026/...` di
  `next.config.mjs`. Jadwal seleksi di sana perkiraan dan PERMENPANRB No. 18 Tahun 2026
  belum dibaca (bobot nilai akhir sengaja tidak ditulis).
- Contoh soal SKD CPNS 2026 disusun tangan dari dua sumber, semuanya berstatus draft:
  (1) paket 110 soal (TWK 30, TIU 35, TKP 45) dari SKD Generator, ditulis sekali di
  `data/jadiasn/cpns/paket-skd-generator.ts` dan dipakai utuh oleh SKD Sekolah Kedinasan
  2026; JadiASN menampilkan turunannya (`a2026/contoh-paket.ts`: label 2026, tanpa TIU nomor
  6, 30, dan 31 yang tipenya dihapus dari kisi-kisi); (2) 40 contoh per materi kisi-kisi 2026
  dari presentasi internal "Product Knowledge Kisi-Kisi SKD 2026" (`a2026/contoh-kisi-2026.ts`,
  nomor melanjutkan paket: TWK 31 sampai 40, TIU 36 sampai 59, TKP 46 sampai 51), gambarnya di
  `public/gambar/jadiasn/skd2026-*.png`. Paket dibuat 2026-11-05 dari SKD Generator (HEAD
  `3d4e92e`, ada perubahan belum di-commit) dengan
  `npm run generate -- --profile tryout-2027 --twk accepted --tkp accepted --tiu accepted --paket 1 --seed PK-SKD-2027-PAKET-2`;
  gambar figuralnya `public/gambar/jadiasn/cpns2027-tiu-*.png`. Materi dan mapping memakai
  Mapping SKD generator (3 paket x 30, 35, dan 45 soal). Soal Kecukupan Data paket (TIU 15
  sampai 20) menunggu telaah karena bentuknya dirombak di kisi-kisi 2026. Berkas contoh JadiASN
  tidak punya target di `skrip/ke-data.mjs`, supaya tidak tertimpa data Markaz. Contoh lama
  (hasil Markaz, 125 contoh riset 2027) masih ada di riwayat git.
- Rilis 1.7.0 diisi dari dokumen riset di shared drive tim (diekspor lewat
  service account Agent Office): Riset Psikologi PT KAI, Pa PK - Riset, Riset dan
  Kurikulum PPPK Sekolah Rakyat 2026, dan Riset dan Kurikulum PPG 2026. Gambarnya
  ada di `public/gambar/<platform>/`.
- "Kumpulan Psikotes" JadiBUMN (`data/jadibumn/psikotes/index.ts`) memakai ulang
  tes dan angkatan PsikotesKerja lewat impor, bukan salinan; ubah isinya di
  `data/psikoteskerja/psikotes/a2026`. Subtes EPPS, Pauli, Wartegg, DAP, dan
  Baum di Tes Psikologi PT KAI juga diimpor dari sana, dengan waktu menurut riset KAI.
- Kunci dua soal Bangun Ruang PT KAI disusun dari membaca gambar (riset tidak
  memberi kunci) dan berstatus draft sampai dicek tim akademik.
- PPPK Sekolah Rakyat 2026 dan PPG 2026 belum punya contoh soal baru: dokumen
  contoh soal Mansoswan, Teknis, serta Panduan Soal Literasi, Numerasi, dan SJT
  belum bisa dibaca service account (di luar shared drive).
