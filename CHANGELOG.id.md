# Catatan Perubahan

[English](CHANGELOG.md) · **Bahasa Indonesia**

Riwayat perubahan per commit beserta daftar berkas yang berubah di repositori ini (terbaru di atas).

Keterangan status: `A` Ditambahkan · `M` Diubah · `D` Dihapus · `R` Diganti nama

## Daftar Isi

- [2026-12-07 — Menambahkan dasbor interaktif dwibahasa GEE Poisson dan memperbarui dokumentasi](#2026-12-07-menambahkan-dasbor-interaktif-dwibahasa-gee-poisson-dan-memperbarui-dokumentasi)
- [`a5ac091` · 2026-12-07 — Memperbarui catatan perubahan dengan daftar isi dan penjelasan berkas](#a5ac091-2026-12-07-memperbarui-catatan-perubahan-dengan-daftar-isi-dan-penjelasan-berkas)
- [`4c2d454` · 2026-12-06 — Menambahkan catatan perubahan dwibahasa dan README bahasa Inggris](#4c2d454-2026-12-06-menambahkan-catatan-perubahan-dwibahasa-dan-readme-bahasa-inggris)
- [`d4e3095` · 2026-11-29 — Menambahkan README bahasa Indonesia dan daftar kontributor](#d4e3095-2026-11-29-menambahkan-readme-bahasa-indonesia-dan-daftar-kontributor)
- [`65d7eab` · 2026-11-29 — Mengganti nama berkas laporan dan skrip serta menyesuaikan analisis](#65d7eab-2026-11-29-mengganti-nama-berkas-laporan-dan-skrip-serta-menyesuaikan-analisis)
- [`6400079` · 2026-11-29 — Memulihkan sampul laporan dan daftar kontributor](#6400079-2026-11-29-memulihkan-sampul-laporan-dan-daftar-kontributor)
- [`43530ed` · 2026-11-29 — Memperbaiki narasi laporan dan menyelaraskan log keluaran](#43530ed-2026-11-29-memperbaiki-narasi-laporan-dan-menyelaraskan-log-keluaran)
- [`018dda4` · 2026-11-29 — Menambahkan tautan berkas GitHub pada laporan dan dokumentasi skrip](#018dda4-2026-11-29-menambahkan-tautan-berkas-github-pada-laporan-dan-dokumentasi-skrip)
- [`74c4c93` · 2026-11-29 — Unggahan awal skrip GEE Poisson DBD, dataset, keluaran, dan laporan](#74c4c93-2026-11-29-unggahan-awal-skrip-gee-poisson-dbd-dataset-keluaran-dan-laporan)

## 2026-12-07: Menambahkan dasbor interaktif dwibahasa GEE Poisson dan memperbarui dokumentasi

Membangun dasbor interaktif dwibahasa (Indonesia dan Inggris) bertema terang dan gelap yang dirancang khusus untuk epidemiologi WASH DBD Jawa Barat dan komputasi GEE Quasi-Newton dalam lima tab fokus analisis berbekal data JSON terverifikasi dari keluaran repositori, sekaligus mengisi hash commit `a5ac091` pada kedua catatan perubahan.

### Ringkasan perubahan

- **Dasbor interaktif 5 tab (`dashboard/index.html`, `dashboard/styles.css`, `dashboard/app.js`, `index.html`):** Menambahkan palet warna epidemiologi WASH (hijau sanitasi, biru air minum, merah vektor DBD, indigo Quasi-Newton), tajuk gelap dengan kartu fokus kontras IRR, tombol penukar bahasa/tema, serta lima tab analisis: Ringkasan & Tren DBD, Model GEE & IRR (termasuk kalkulator skenario praktis M3), Resampling & Sensitivitas (999 replikasi *bootstrap* dan 27 klaster *jackknife*), Quasi-Newton & Validasi, dan Penjelajah Data dengan ekspor CSV.
- **Data dasbor terverifikasi (`data/dashboard_data.json`):** Menyusun seluruh 81 observasi panel, estimasi M0–M3 dan galat baku *sandwich*, 999 replikasi *bootstrap*, 27 pergeseran *jackknife*, jejak iterasi Broyden, eksperimen numerik, dan benchmark waktu langsung dari `Data_Kelompok 7.csv` serta folder `hasil/`.
- **Pembaruan dokumentasi dan catatan perubahan (`README.md`, `README.id.md`, `CHANGELOG.md`, `CHANGELOG.id.md`):** Mendokumentasikan tautan dasbor, panduan membaca tiap tab, cara menjalankan server HTTP lokal, dan struktur repositori dalam dua bahasa, serta mengisi hash commit `a5ac091`.

<details>
<summary>Berkas berubah (9)</summary>

- `M` `CHANGELOG.id.md` — Mengisi hash commit `a5ac091` dan menambahkan entri rilis dasbor berbahasa Indonesia
- `M` `CHANGELOG.md` — Mengisi hash commit `a5ac091` dan menambahkan entri rilis dasbor berbahasa Inggris
- `M` `README.id.md` — Menambahkan tautan dasbor interaktif, panduan membaca, cara menjalankan server lokal, dan pembaruan struktur repositori
- `M` `README.md` — Menambahkan tautan dasbor interaktif, panduan membaca bahasa Inggris, perintah server lokal, dan pembaruan struktur repositori
- `A` `dashboard/app.js` — Mengimplementasikan antarmuka dwibahasa, sinkronisasi tema/URL, grafik SVG interaktif, kalkulator skenario M3, dan ekspor CSV
- `A` `dashboard/index.html` — Menambahkan struktur semantik dasbor 5 tab dengan kontrol aksesibel dan kartu fokus IRR
- `A` `dashboard/styles.css` — Menambahkan sistem desain epidemiologi WASH mode terang/gelap serta tata letak responsif
- `A` `data/dashboard_data.json` — Menambahkan payload JSON terverifikasi yang disusun dari `Data_Kelompok 7.csv` dan folder `hasil/`
- `A` `index.html` — Menambahkan halaman pengalihan root ke `dashboard/` untuk GitHub Pages dan server HTTP lokal

</details>

## `a5ac091` (2026-12-07): Memperbarui catatan perubahan dengan daftar isi dan penjelasan berkas

Merombak kedua catatan perubahan dwibahasa untuk mengisi commit `4c2d454` yang belum tercatat, menambahkan daftar isi yang dapat diklik, memperluas penjelasan setiap commit dengan ringkasan naratif dan poin perubahan, serta memberi keterangan pada tiap berkas.

### Ringkasan perubahan

- **Pengisian riwayat commit (`CHANGELOG.md`, `CHANGELOG.id.md`):** Menambahkan entri `4c2d454` dari `2026-12-06` di atas seluruh commit sebelumnya secara berurutan dari terbaru.
- **Navigasi dan anotasi terstruktur (`CHANGELOG.md`, `CHANGELOG.id.md`):** Menambahkan bagian `## Daftar Isi` dengan anchor bertanda hubung tunggal yang kompatibel dengan GitHub, paragraf pengantar, poin `### Ringkasan perubahan` untuk commit substantif, dan keterangan status `A`/`M`/`D`/`R` pada setiap berkas.

### Berkas berubah (2)

- `M` `CHANGELOG.id.md` — Menulis ulang catatan perubahan bahasa Indonesia dengan daftar isi, pengisian commit `4c2d454`, ringkasan naratif, dan penjelasan berkas
- `M` `CHANGELOG.md` — Menulis ulang catatan perubahan bahasa Inggris dengan daftar isi, pengisian commit `4c2d454`, ringkasan naratif, dan penjelasan berkas

## `4c2d454` (2026-12-06): Menambahkan catatan perubahan dwibahasa dan README bahasa Inggris

Menghadirkan dokumentasi repositori dwibahasa dengan menerjemahkan README utama ke bahasa Inggris, memisahkan README bahasa Indonesia ke berkas tersendiri, membuat catatan perubahan awal dalam dua bahasa, serta memperbarui log kompilasi LaTeX.

### Ringkasan perubahan

- **Pemisahan README dwibahasa (`README.md`, `README.id.md`):** Memindahkan dokumentasi analisis berbahasa Indonesia ke `README.id.md` dan menulis ulang `README.md` dalam bahasa Inggris lengkap dengan penukar bahasa dan tautan ke `CHANGELOG.md`.
- **Catatan perubahan awal (`CHANGELOG.md`, `CHANGELOG.id.md`):** Menambahkan riwayat perubahan per commit dari `74c4c93` hingga `d4e3095`.
- **Log bantu LaTeX (`Laporan_Kelompok 7.*`):** Memperbarui berkas `fdb_latexmk`, `fls`, dan `log` dari hasil kompilasi LaTeX lokal.

### Berkas berubah (7)

- `A` `CHANGELOG.id.md` — Menambahkan catatan perubahan awal per commit dalam bahasa Indonesia
- `A` `CHANGELOG.md` — Menambahkan catatan perubahan awal per commit dalam bahasa Inggris
- `M` `Laporan_Kelompok 7.fdb_latexmk` — Memperbarui basis data dependensi latexmk setelah kompilasi
- `M` `Laporan_Kelompok 7.fls` — Memperbarui log pencatat berkas LaTeX setelah kompilasi
- `M` `Laporan_Kelompok 7.log` — Memperbarui keluaran log kompilasi LaTeX
- `A` `README.id.md` — Menambahkan README bahasa Indonesia berisi temuan utama, metode GEE Poisson, dan langkah reproduksi
- `M` `README.md` — Menerjemahkan README utama ke bahasa Inggris serta menautkan versi dwibahasa dan catatan perubahan

## `d4e3095` (2026-11-29): Menambahkan README bahasa Indonesia dan daftar kontributor

Menambahkan `README.md` dalam bahasa Indonesia yang mendokumentasikan temuan utama, cakupan dataset, metodologi GEE Poisson, hasil validasi, langkah reproduksi lokal, struktur repositori, dan daftar kontributor.

### Berkas berubah (1)

- `A` `README.md` — Menambahkan README proyek bahasa Indonesia lengkap dengan metodologi, hasil, dan daftar kontributor

## `65d7eab` (2026-11-29): Mengganti nama berkas laporan dan skrip serta menyesuaikan analisis

Menyeragamkan nama berkas skrip estimasi R utama, laporan lengkap, dan dokumentasi skrip sambil memperbarui rujukan sumber agar skrip analisis dan berkas utama LaTeX tetap sinkron.

### Ringkasan perubahan

- **Penyeragaman nama berkas (`kelompok 7_script.R`, `laporan_script.*`, `dokumentasi_script.*`):** Mengganti nama `R_Kelompok 7.R` menjadi `kelompok 7_script.R`, `Laporan_Kelompok 7.*` (`.tex`, `.pdf`, `.docx`) menjadi `laporan_script.*`, dan `Dokumentasi Script_Kelompok 7.*` (`.tex`, `.pdf`) menjadi `dokumentasi_script.*`.
- **Pembaruan rujukan (`analisis_air_vs_sanitasi.R`, `main.tex`):** Memperbarui `analisis_air_vs_sanitasi.R` untuk memuat fungsi dari `kelompok 7_script.R` dan memperbarui `main.tex` agar mengarah ke `\input{laporan_script.tex}`.

### Berkas berubah (8)

- `M` `analisis_air_vs_sanitasi.R` — Memperbarui jalur rujukan skrip fungsi menjadi `kelompok 7_script.R`
- `R` `Dokumentasi Script_Kelompok 7.pdf` -> `dokumentasi_script.pdf` — Mengganti nama PDF dokumentasi skrip dan mengompilasi ulang keluaran
- `R` `Dokumentasi Script_Kelompok 7.tex` -> `dokumentasi_script.tex` — Mengganti nama sumber LaTeX dokumentasi skrip dan menyelaraskan isinya
- `R` `R_Kelompok 7.R` -> `kelompok 7_script.R` — Mengganti nama skrip utama estimasi GEE Poisson
- `R` `Laporan_Kelompok 7.docx` -> `laporan_script.docx` — Mengganti nama berkas Word laporan lengkap
- `R` `Laporan_Kelompok 7.pdf` -> `laporan_script.pdf` — Mengganti nama PDF laporan lengkap dan mengompilasi ulang keluaran
- `R` `Laporan_Kelompok 7.tex` -> `laporan_script.tex` — Mengganti nama sumber LaTeX laporan lengkap dan menyelaraskan isinya
- `M` `main.tex` — Memperbarui target `\input` menjadi `laporan_script.tex`

## `6400079` (2026-11-29): Memulihkan sampul laporan dan daftar kontributor

Memulihkan keterangan mata kuliah pada sampul laporan, nama dosen pengampu, serta NPM anggota kelompok di sumber laporan dan dokumentasi skrip beserta keluaran terkompilasinya.

### Ringkasan perubahan

- **Halaman sampul laporan (`Laporan_Kelompok 7.tex`, `.pdf`, `.docx`):** Memulihkan subjudul pengajuan mata kuliah, keterangan "Kelompok 7", NPM anggota, dan nama dosen pengampu pada halaman judul.
- **Tabel kontributor (`Dokumentasi Script_Kelompok 7.tex`, `.pdf`):** Menambahkan kolom `NPM` di antara nama dan uraian kontribusi fungsi setiap anggota.

### Berkas berubah (5)

- `M` `Dokumentasi Script_Kelompok 7.pdf` — Mengompilasi ulang PDF dokumentasi skrip dengan kolom NPM kontributor
- `M` `Dokumentasi Script_Kelompok 7.tex` — Menambahkan kolom NPM pada tabel kontributor
- `M` `Laporan_Kelompok 7.docx` — Menyelaraskan laporan Word dengan tata letak sampul dan NPM kontributor
- `M` `Laporan_Kelompok 7.pdf` — Mengompilasi ulang PDF laporan dengan sampul dan NPM kontributor yang dipulihkan
- `M` `Laporan_Kelompok 7.tex` — Memulihkan subjudul mata kuliah, keterangan kelompok, NPM, dan dosen pengampu pada sampul

## `43530ed` (2026-11-29): Memperbaiki narasi laporan dan menyelaraskan log keluaran

Merapikan penyebutan istilah pada skrip R, arsip keluaran konsol, dan dokumen laporan agar konsisten memakai istilah implementasi R alih-alih penyebutan kelompok.

### Ringkasan perubahan

- **Istilah skrip dan log (`R_Kelompok 7.R`, `analisis_air_vs_sanitasi.R`, `contoh_output.txt`, `keluaran/waktu.txt`):** Mengubah komentar tajuk dan label perbandingan waktu komputasi dari "fungsi kelompok" menjadi "implementasi R".
- **Narasi dokumen (`Laporan_Kelompok 7.*`, `Dokumentasi Script_Kelompok 7.*`):** Memperhalus kalimat narasi di sumber LaTeX serta mengompilasi ulang berkas PDF dan Word.

<details>
<summary>Berkas berubah (9)</summary>

- `M` `Dokumentasi Script_Kelompok 7.pdf` — Mengompilasi ulang PDF dokumentasi skrip dengan perbaikan narasi
- `M` `Dokumentasi Script_Kelompok 7.tex` — Merapikan kalimat narasi pada sumber LaTeX dokumentasi skrip
- `M` `Laporan_Kelompok 7.docx` — Menyelaraskan perbaikan kalimat pada laporan Word
- `M` `Laporan_Kelompok 7.pdf` — Mengompilasi ulang PDF laporan dengan perbaikan narasi
- `M` `Laporan_Kelompok 7.tex` — Merapikan kalimat narasi pada sumber LaTeX laporan utama
- `M` `R_Kelompok 7.R` — Memperbarui komentar tajuk skrip dan label perbandingan waktu menjadi "implementasi R"
- `M` `analisis_air_vs_sanitasi.R` — Memperbarui komentar perbandingan waktu menjadi "implementasi R"
- `M` `contoh_output.txt` — Menyelaraskan arsip keluaran konsol dengan label waktu terbaru
- `M` `keluaran/waktu.txt` — Menyelaraskan cuplikan keluaran waktu dengan label terbaru

</details>

## `018dda4` (2026-11-29): Menambahkan tautan berkas GitHub pada laporan dan dokumentasi skrip

Menambahkan tautan langsung ke berkas GitHub di seluruh sumber LaTeX laporan dan dokumentasi skrip agar pembaca dapat membuka dataset, baris kode R, berkas CSV hasil, cuplikan konsol, dan gambar PDF terkait.

### Ringkasan perubahan

- **Tautan kode dan keluaran (`Dokumentasi Script_Kelompok 7.tex`, `.pdf`):** Memperbarui makro `\kode`, `\keluaran`, serta tabel hasil agar bertaut ke repositori `Febrianggi/stat-comp` di GitHub.
- **Gambar dan lampiran (`Laporan_Kelompok 7.tex`, `.pdf`, `.docx`):** Membungkus gambar, rujukan dataset, daftar kode, dan lampiran konsol dengan `\href` ke GitHub lalu mengompilasi ulang dokumen.

### Berkas berubah (5)

- `M` `Dokumentasi Script_Kelompok 7.pdf` — Mengompilasi ulang PDF dokumentasi skrip dengan tautan GitHub tertanam
- `M` `Dokumentasi Script_Kelompok 7.tex` — Menambahkan tautan GitHub untuk rentang kode, berkas CSV, grafik PNG, dan log konsol
- `M` `Laporan_Kelompok 7.docx` — Menyelaraskan rujukan berkas GitHub pada laporan Word
- `M` `Laporan_Kelompok 7.pdf` — Mengompilasi ulang PDF laporan utama dengan tautan GitHub tertanam
- `M` `Laporan_Kelompok 7.tex` — Menambahkan tautan GitHub pada gambar, dataset, skrip, dan lampiran keluaran

## `74c4c93` (2026-11-29): Unggahan awal skrip GEE Poisson DBD, dataset, keluaran, dan laporan

Mengunggah dataset panel DBD Jawa Barat 2022–2024, skrip estimasi dan perbandingan GEE Poisson Quasi-Newton Broyden dalam R, tabel dan grafik hasil diagnostik, arsip log konsol, serta laporan terkompilasi dalam LaTeX dan Word.

### Ringkasan perubahan

- **Dataset dan kamus data (`Data_Kelompok 7.csv`, `Kamus Data_Kelompok 7.csv`):** Mengunggah data panel seimbang 81 baris dari 27 kabupaten/kota di Jawa Barat (2022–2024) beserta definisi variabelnya.
- **Estimasi dan analisis R (`R_Kelompok 7.R`, `analisis_air_vs_sanitasi.R`):** Menyertakan implementasi Quasi-Newton Broyden GEE, *bootstrap* klaster, *jackknife* hapus-satu-klaster, validasi terhadap `geepack::geeglm()`/`glm()`, serta pembuatan seluruh tabel dan grafik.
- **Keluaran dan laporan (`hasil/`, `keluaran/`, `Laporan_Kelompok 7.*`, `Dokumentasi Script_Kelompok 7.*`):** Mengunggah semua tabel CSV/TeX, grafik PDF/PNG, arsip keluaran konsol, berkas induk LaTeX (`main.tex`, `latexmkrc`), dan dokumen laporan terkompilasi.

<details>
<summary>Berkas berubah (61)</summary>

- `A` `Data_Kelompok 7.csv` — Menambahkan dataset panel seimbang 81 baris DBD Jawa Barat (2022–2024)
- `A` `Dokumentasi Script_Kelompok 7.pdf` — Menambahkan PDF terkompilasi dokumentasi skrip estimasi R
- `A` `Dokumentasi Script_Kelompok 7.tex` — Menambahkan sumber LaTeX dokumentasi skrip
- `A` `Kamus Data_Kelompok 7.csv` — Menambahkan kamus variabel dan satuan dataset
- `A` `Laporan_Kelompok 7.aux` — Menambahkan berkas bantu referensi silang LaTeX
- `A` `Laporan_Kelompok 7.docx` — Menambahkan salinan Word laporan analisis lengkap
- `A` `Laporan_Kelompok 7.fdb_latexmk` — Menambahkan basis data dependensi kompilasi latexmk
- `A` `Laporan_Kelompok 7.fls` — Menambahkan keluaran pencatat berkas LaTeX
- `A` `Laporan_Kelompok 7.log` — Menambahkan log kompilasi LaTeX
- `A` `Laporan_Kelompok 7.pdf` — Menambahkan PDF terkompilasi laporan analisis lengkap
- `A` `Laporan_Kelompok 7.tex` — Menambahkan sumber LaTeX laporan analisis lengkap
- `A` `R_Kelompok 7.R` — Menambahkan skrip R GEE Poisson Quasi-Newton Broyden, bootstrap, dan jackknife
- `A` `analisis_air_vs_sanitasi.R` — Menambahkan skrip analisis utama penghasil tabel dan grafik laporan
- `A` `contoh_output.txt` — Menambahkan contoh keluaran konsol saat menjalankan `R_Kelompok 7.R`
- `A` `hasil/air_sanitasi_laju.pdf` — Menambahkan grafik pencar laju DBD terhadap akses air minum dan sanitasi
- `A` `hasil/air_vs_sanitasi.pdf` — Menambahkan grafik pencar antara akses sanitasi, air minum, dan kepadatan penduduk
- `A` `hasil/angka.tex` — Menambahkan makro LaTeX berisi angka hasil analisis untuk teks laporan
- `A` `hasil/dataset.tex` — Menambahkan tabel LaTeX berisi seluruh 81 baris dataset
- `A` `hasil/deskriptif.tex` — Menambahkan tabel LaTeX statistik deskriptif
- `A` `hasil/diagnostik.tex` — Menambahkan tabel LaTeX diagnostik konvergensi dan dispersi
- `A` `hasil/distribusi_kasus.pdf` — Menambahkan grafik distribusi jumlah kasus dan laju DBD
- `A` `hasil/eksperimen.tex` — Menambahkan tabel LaTeX hasil eksperimen titik awal dan toleransi Quasi-Newton
- `A` `hasil/forest_irr.pdf` — Menambahkan forest plot IRR terstandardisasi pada model M1–M3
- `A` `hasil/hasil_bootstrap.csv` — Menambahkan ringkasan CSV hasil bootstrap klaster 999 replikasi
- `A` `hasil/hasil_eksperimen.csv` — Menambahkan CSV hasil eksperimen pengaturan Quasi-Newton
- `A` `hasil/hasil_jackknife.csv` — Menambahkan ringkasan CSV hasil jackknife 27 klaster
- `A` `hasil/hasil_perbandingan.csv` — Menambahkan perbandingan SE sandwich, bootstrap, dan jackknife
- `A` `hasil/hasil_quasi_newton_independence.csv` — Menambahkan hasil estimasi Quasi-Newton Broyden korelasi independence
- `A` `hasil/hasil_validasi_geeglm.csv` — Menambahkan selisih numerik terhadap `geepack::geeglm()` dan `glm()`
- `A` `hasil/hasil_waktu.csv` — Menambahkan CSV perbandingan waktu komputasi
- `A` `hasil/jack_pengaruh.tex` — Menambahkan tabel LaTeX wilayah paling berpengaruh pada jackknife
- `A` `hasil/jejak_iterasi_independence.csv` — Menambahkan CSV jejak norma dan panjang langkah tiap iterasi
- `A` `hasil/konvergensi_qn.pdf` — Menambahkan grafik PDF konvergensi model gabungan M3
- `A` `hasil/konvergensi_quasi_newton.png` — Menambahkan grafik PNG konvergensi `max|U|` per iterasi
- `A` `hasil/korelasi.tex` — Menambahkan tabel LaTeX matriks korelasi antarvariabel
- `A` `hasil/laju_wilayah.pdf` — Menambahkan grafik batang rata-rata laju DBD di 27 kabupaten/kota
- `A` `hasil/logo_unpad.png` — Menambahkan gambar logo Universitas Padjadjaran untuk sampul
- `A` `hasil/model_gabungan.tex` — Menambahkan tabel LaTeX hasil regresi model gabungan M3
- `A` `hasil/model_tunggal.tex` — Menambahkan tabel LaTeX model prediktor tunggal M1 dan M2
- `A` `hasil/per_tahun.tex` — Menambahkan tabel LaTeX ringkasan tahunan (2022–2024)
- `A` `hasil/qic.tex` — Menambahkan tabel LaTeX perbandingan QIC terkoreksi dispersi
- `A` `hasil/replikasi_bootstrap.csv` — Menambahkan seluruh 999 baris koefisien replikasi bootstrap klaster
- `A` `hasil/replikasi_jackknife.csv` — Menambahkan seluruh 27 estimasi jackknife hapus-satu-klaster
- `A` `hasil/resampling_ci.tex` — Menambahkan tabel LaTeX perbandingan interval kepercayaan 95%
- `A` `hasil/resampling_se.tex` — Menambahkan tabel LaTeX perbandingan galat baku antarmetode
- `A` `hasil/ringkasan_perbandingan.csv` — Menambahkan CSV ringkasan tingkat keberhasilan konvergensi replikasi
- `A` `hasil/sebaran_resampling.pdf` — Menambahkan grafik sebaran koefisien bootstrap dan jackknife
- `A` `hasil/tren_tahun.pdf` — Menambahkan grafik tren tahunan laju DBD per kabupaten/kota dan provinsi
- `A` `hasil/vif.tex` — Menambahkan tabel LaTeX uji multikolinearitas (VIF)
- `A` `hasil/waktu.tex` — Menambahkan tabel LaTeX ringkasan waktu komputasi
- `A` `hasil/wilayah.tex` — Menambahkan tabel LaTeX ringkasan laju dan indikator per wilayah
- `A` `keluaran/banding.txt` — Menambahkan cuplikan konsol perbandingan sandwich vs resampling
- `A` `keluaran/boot.txt` — Menambahkan cuplikan konsol keluaran bootstrap klaster
- `A` `keluaran/data.txt` — Menambahkan cuplikan konsol ringkasan pembacaan data
- `A` `keluaran/eks.txt` — Menambahkan cuplikan konsol keluaran eksperimen Quasi-Newton
- `A` `keluaran/jack.txt` — Menambahkan cuplikan konsol keluaran jackknife
- `A` `keluaran/qn.txt` — Menambahkan cuplikan konsol keluaran estimasi Quasi-Newton
- `A` `keluaran/waktu.txt` — Menambahkan cuplikan konsol perbandingan waktu komputasi
- `A` `latexmkrc` — Menambahkan berkas konfigurasi latexmk
- `A` `main.tex` — Menambahkan berkas pembungkus utama LaTeX
- `A` `output_analisis.txt` — Menambahkan log konsol lengkap dari eksekusi `analisis_air_vs_sanitasi.R`

</details>
