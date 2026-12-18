# Perbandingan Asosiasi Akses Air Minum Layak dan Akses Sanitasi Layak dengan Laju DBD di Jawa Barat (2022–2024)

[English](../README.md) · **Bahasa Indonesia**

Analisis panel kabupaten/kota di Provinsi Jawa Barat untuk membandingkan apakah akses air minum layak atau akses sanitasi layak yang lebih kuat dan lebih konsisten berasosiasi dengan laju kasus Demam Berdarah Dengue (DBD) tercatat pada periode 2022–2024. Pemodelan menggunakan *Generalized Estimating Equations* (GEE) Poisson dengan estimasi Quasi-Newton Broyden yang dibangun langsung di R, lalu divalidasi terhadap `geepack::geeglm()` dan `stats::glm()` serta diuji konsistensinya dengan *bootstrap* klaster dan *jackknife*.

**Dasbor interaktif:** https://febrianggi.github.io/stat-comp/

**Dokumen & data utama:** [Laporan Lengkap (PDF)](laporan_script.pdf) · [Dokumentasi Skrip (PDF)](dokumentasi_script.pdf) · [Dataset CSV](../Data_Kelompok%207.csv) · [Kamus Data](../data/Kamus%20Data_Kelompok%207.csv) · [Catatan Perubahan](CHANGELOG.id.md)

---

## Temuan Utama

- **Arah asosiasi berlawanan pada model gabungan (M3).** Setelah kepadatan penduduk dan pola tahunan dikendalikan, kenaikan **akses sanitasi layak** sebesar 1 simpangan baku (+15,81 poin persen) berasosiasi dengan laju DBD **22,1% lebih rendah** (IRR = 0,779; IK 95% 0,679–0,894; *p* < 0,001). Sebaliknya, kenaikan **akses air minum layak** sebesar 1 simpangan baku (+5,22 poin persen) berasosiasi dengan laju DBD **39,5% lebih tinggi** (IRR = 1,395; IK 95% 1,046–1,861; *p* = 0,025).
- **Akses sanitasi layak jauh lebih konsisten.** Arah negatif sanitasi tetap signifikan pada ketiga metode inferensi—galat baku *sandwich* ($t_{26}$), *bootstrap* klaster 999 replikasi (98,8% negatif), dan *jackknife* hapus-satu-klaster (27/27 negatif). Sebaliknya, interval *jackknife* untuk akses air minum layak memuat nol ([−0,050; 0,643]) dan estimasinya sensitif terhadap penghapusan wilayah tertentu, terutama Kabupaten Garut.
- **Belum ada bukti perbedaan besar asosiasi, tetapi sanitasi memperbaiki kecocokan model lebih banyak.** Selisih nilai mutlak koefisien per 1 simpangan baku sebesar 0,083 tidak signifikan secara statistik (uji Wald *p* = 0,528; IK persentil *bootstrap* 95% [−0,150; 0,444]). Dibanding M0, sanitasi menurunkan QIC/φ₃ sebesar 5,24 dan air minum 1,30. Jarak yang tersisa terhadap M3 masing-masing 8,43 dan 12,37.
- **Estimasi Quasi-Newton Broyden tervalidasi akurat.** Keempat model konvergen dengan $\max|\mathbf{U}| < 10^{-8}$ (12 iterasi pada model gabungan), dengan selisih maksimum koefisien $1,18 \times 10^{-8}$ dan galat baku *sandwich* $1,24 \times 10^{-9}$ terhadap `geepack::geeglm()`.

---

## Konteks Penelitian

Demam berdarah dengue (DBD) di Jawa Barat mengalami fluktuasi tajam. Menurut Profil Kesehatan Provinsi Jawa Barat, laju DBD provinsi turun dari **74,10** per 100.000 penduduk pada 2022 (36.608 kasus) menjadi **38,76** pada 2023 (19.328 kasus), lalu melonjak menjadi **122,00** pada 2024 (**61.423 kasus** dalam satu tahun). Beban antarwilayah juga sangat timpang: rata-rata laju tiga tahun tertinggi tercatat di **Kota Sukabumi** (283,28 per 100.000 penduduk), sedangkan terendah di **Kabupaten Sukabumi** (15,81 per 100.000 penduduk).

Nyamuk *Aedes* berkembang biak di air tergenang yang relatif bersih pada wadah buatan manusia (bak mandi, ember, tempayan, dan wadah bekas). Karena itu, perbaikan akses air minum layak dan sanitasi layak sering dikaitkan dengan pencegahan DBD dan menyerap anggaran daerah. Namun, bukti empiris sebelumnya belum seragam:

- Rumah tangga dengan akses air minum layak tetap bisa menampung air di wadah bila pasokannya tidak teratur, dan di Jawa Barat wilayah dengan akses air terbaik umumnya adalah kota padat berisiko tinggi (korelasi akses air dengan log kepadatan $r = 0,620$).
- Sanitasi yang baik semestinya menekan genangan, tetapi fasilitas yang tidak terawat dapat menimbulkan dampak sebaliknya.
- Kajian terdahulu umumnya belum membandingkan besar asosiasi kedua indikator pada skala satuan yang setara, masih memakai regresi linear tanpa *offset* jumlah penduduk, dan belum menguji kestabilan inferensi pada jumlah klaster yang kecil.

Pertanyaan praktis yang mendasari penelitian ini: **ketika anggaran pencegahan terbatas, indikator lingkungan mana—akses air minum layak atau akses sanitasi layak—yang lebih kuat dan lebih konsisten berkaitan dengan laju DBD yang lebih rendah di Jawa Barat?**

---

## Rumusan Masalah dan Tujuan

### Rumusan Masalah

1. Bagaimana konvergensi estimasi GEE Poisson dengan Quasi-Newton Broyden ketika titik awal, toleransi, dan batas iterasi diubah, serta seberapa dekat hasilnya dengan `geeglm()`?
2. Bagaimana arah dan besar asosiasi akses air minum layak dan akses sanitasi layak dengan laju DBD setelah kepadatan penduduk dan tahun diperhitungkan?
3. Apakah besar asosiasi kedua indikator per satu simpangan baku berbeda secara statistik, dan bagaimana perbandingan kecocokan modelnya berdasarkan QIC?
4. Seberapa konsisten asosiasi kedua indikator ketika ketidakpastian dihitung dengan galat baku *sandwich*, *bootstrap* klaster, dan *jackknife*?

### Tujuan

Penelitian ini membandingkan asosiasi akses air minum layak dan akses sanitasi layak dengan laju kasus DBD tercatat pada 27 kabupaten/kota di Jawa Barat (2022–2024) menggunakan GEE Poisson, mencakup evaluasi konvergensi dan validasi numerik, pengukuran arah serta besar asosiasi pada skala terstandardisasi, perbandingan kecocokan model, dan pengujian konsistensi hasil pada tiga metode inferensi berbasis klaster.

---

## Data dan Cakupan

Dataset berupa **panel seimbang 81 observasi** (27 kabupaten/kota: 18 kabupaten dan 9 kota × 3 tahun: 2022, 2023, 2024) tanpa nilai hilang dan tanpa duplikat (`Data_Kelompok 7.csv`; rincian kolom di `data/Kamus Data_Kelompok 7.csv`).

| Variabel | Peran dalam Model | Sumber Data | Rentang (81 observasi) |
|---|---|---|---|
| Jumlah kasus DBD ($Y$) | Respons cacah | Profil Kesehatan Provinsi Jawa Barat 2022–2024 (Tabel 72, Dinkes Jabar) | 53 – 7.680 kasus |
| Jumlah penduduk ($N$) | Paparan, *offset* $\log(N)$ | BPS Provinsi Jawa Barat | 206.000 – 5.682.300 jiwa |
| Kepadatan penduduk ($X_1$) | Kontrol ($\log X_1$ distandardisasi, $Z_1$) | BPS Provinsi Jawa Barat | 382 – 15.176 jiwa/km² |
| Akses air minum layak ($X_2$) | Prediktor utama (distandardisasi, $Z_2$; 1 SD = 5,22%) | Susenas, *Provinsi Jawa Barat Dalam Angka 2025* (Tabel 4.3.9) | 78,15% – 99,85% |
| Akses sanitasi layak ($X_3$) | Prediktor utama (distandardisasi, $Z_3$; 1 SD = 15,81%) | Susenas, *Provinsi Jawa Barat Dalam Angka 2025* (Tabel 4.3.8) | 44,76% – 99,08% |
| Tahun | Kontrol efek tahun (acuan 2022) | — | 2022, 2023, 2024 |
| Kode kabupaten/kota | Identitas klaster ($G = 27$) | Kode wilayah 4 digit BPS | 27 wilayah unik |

### Ringkasan Tren Tahunan

| Tahun | Total Kasus | Total Penduduk | Laju per 100.000 | Rata-rata Air Layak (%) | Rata-rata Sanitasi Layak (%) |
|---|---:|---:|---:|---:|---:|
| 2022 | 36.608 | 49.404.000 | 74,10 | 93,71 | 73,58 |
| 2023 | 19.328 | 49.860.200 | 38,76 | 94,13 | 75,07 |
| 2024 | 61.423 | 50.345.200 | 122,00 | 95,10 | 75,70 |

Sebanyak **24 dari 27 wilayah** mengikuti pola turun pada 2023 lalu melonjak pada 2024. Ragam jumlah kasus mencapai 1.834.950 (sekitar 1.266 kali rata-ratanya sebesar 1.448,9), menunjukkan overdispersi besar. Pemeriksaan multikolinearitas menghasilkan VIF maksimum **2,17** (< 5), sehingga ketiga prediktor dapat dimasukkan bersama dalam satu model.

---

## Metodologi

1. **Spesifikasi Model GEE Poisson.** Laju DBD dimodelkan dengan *link* log dan *offset* $\log N_{it}$ serta korelasi kerja *independence*:
   $$\log\mu_{it} = \log N_{it} + \beta_0 + \beta_1 D_{2023,t} + \beta_2 D_{2024,t} + \beta_3 Z_{1,it} + \beta_4 Z_{2,it} + \beta_5 Z_{3,it}$$
   Empat model dipasang pada 81 baris yang sama: **M0** (dasar: tahun + kepadatan), **M1** (dasar + air), **M2** (dasar + sanitasi), dan **M3** (gabungan: air + sanitasi). Semua prediktor kontinu distandardisasi agar $\exp(\beta_j)$ dapat dibandingkan langsung sebagai *Incidence Rate Ratio* (IRR) per kenaikan 1 simpangan baku.
2. **Estimasi Quasi-Newton Broyden.** Persamaan estimasi $\mathbf{U}(\boldsymbol\beta) = \mathbf{0}$ diselesaikan secara iteratif menggunakan pembaruan invers Jacobian Broyden dengan *backtracking line search*, matriks awal $\mathbf{H}_0 = \mathbf{B}_0^{-1}$, batas 100 iterasi, dan toleransi $\max|\mathbf{U}| \le 10^{-8}$ (pada skala internal). Karena $\hat\phi \gg 1$ (426,9–505,6), inferensi tidak memakai galat baku Poisson murni, melainkan galat baku *sandwich* klaster.
3. **Inferensi untuk Jumlah Klaster Kecil ($G = 27$).** Ketidakpastian model M3 dibandingkan melalui tiga pendekatan: (a) uji Wald *sandwich* dengan distribusi $t_{26}$, (b) *bootstrap* klaster sebanyak 999 replikasi (`seed = 7007`), dan (c) *jackknife* hapus-satu-klaster (27 fit) berbasis *pseudo-value* sekaligus untuk mendeteksi wilayah paling berpengaruh.
4. **Perbandingan Formal dan Validasi.** Kesamaan besar asosiasi ($H_0: \beta_4 + \beta_5 = 0$) diuji dengan uji Wald dan interval persentil *bootstrap*. Kecocokan keempat model dibandingkan dengan QIC terkoreksi dispersi. Hasil estimasi, *resampling*, dan waktu komputasi divalidasi terhadap `geepack::geeglm()` dan `stats::glm()`.

---

## Ringkasan Hasil

### 1. Perbandingan Model Tunggal dan Model Gabungan

Saat dimasukkan terpisah, tidak satu pun indikator menunjukkan asosiasi yang kuat: pada **M1 (air saja)**, IRR = 1,114 (IK 95% 0,861–1,442; $p_{t_{26}} = 0,395$); pada **M2 (sanitasi saja)**, IRR = 0,874 (IK 95% 0,763–1,000; $p_{t_{26}} = 0,050$). Ketika keduanya masuk bersama pada **M3**, kedua asosiasi menguat dengan arah berlawanan:

| Koefisien (Model M3) | $\hat\beta$ | SE *Sandwich* | $p$ ($t_{26}$) | IRR | IK 95% IRR |
|---|---:|---:|---:|---:|---|
| Tahun 2023 (vs 2022) | −0,6618 | 0,1136 | < 0,001 | 0,516 | [0,409; 0,652] |
| Tahun 2024 (vs 2022) | 0,4431 | 0,1005 | < 0,001 | 1,558 | [1,267; 1,915] |
| log kepadatan ($Z_1$) | 0,2511 | 0,0989 | 0,017 | 1,285 | [1,049; 1,575] |
| Akses air minum layak ($Z_2$) | 0,3332 | 0,1402 | 0,025 | 1,395 | [1,046; 1,861] |
| Akses sanitasi layak ($Z_3$) | −0,2498 | 0,0670 | < 0,001 | 0,779 | [0,679; 0,894] |

Dalam satuan praktis, kenaikan akses sanitasi layak sebesar **10 poin persen** berasosiasi dengan laju DBD **0,854 kali** (sekitar **14,6% lebih rendah**).

### 2. Konsistensi Inferensi: *Sandwich*, *Bootstrap* Klaster, dan *Jackknife*

Seluruh **999/999** replikasi *bootstrap* dan **27/27** fit *jackknife* pada model M3 konvergen.

| Koefisien (skala $\hat\beta$) | Wald *Sandwich* ($t_{26}$) | *Bootstrap* Persentil 95% | *Jackknife* ($t_{26}$) |
|---|---|---|---|
| log kepadatan ($Z_1$) | [0,048; 0,454] | [0,015; 0,473] | [0,026; 0,493] |
| Akses air minum layak ($Z_2$) | [0,045; 0,621] | [0,062; 0,727] | **[−0,050; 0,643]** |
| Akses sanitasi layak ($Z_3$) | [−0,388; −0,112] | [−0,435; −0,058] | [−0,394; −0,072] |

- **Sanitasi layak** konsisten negatif pada ketiga metode (rentang *jackknife* −0,288 sampai −0,215; 98,8% replikasi *bootstrap* negatif).
- **Air minum layak** tidak lagi signifikan pada interval *jackknife* dan jauh lebih peka terhadap komposisi wilayah: menghapus **Kabupaten Garut** menaikkan $\hat\beta_{Z_2}$ dari 0,333 menjadi 0,428, sedangkan $\hat\beta_{Z_3}$ hampir tidak berubah (menjadi −0,255).

### 3. Perbandingan Besar Asosiasi dan Kecocokan Model (QIC)

- Uji perbedaan besar asosiasi ($|\hat\beta_{Z_2}| - |\hat\beta_{Z_3}| = 0,083$): *p* = 0,528 (uji Wald), IK persentil *bootstrap* 95% [−0,150; 0,444] → belum cukup bukti bahwa besaran keduanya berbeda.
| Model | Jarak ke M3 (QICⱼ − QIC₃)/φ₃ | Penurunan dari M0 (QIC₀ − QICⱼ)/φ₃ |
|---|---:|---:|
| M0 dasar | 13,67 | 0,00 |
| M1 air | 12,37 | 1,30 |
| M2 sanitasi | 8,43 | 5,24 |
| M3 gabungan | 0,00 | 13,67 |

**Kamus interval.** Kolom `rr_bawah_z95` dan `rr_atas_z95` di CSV Quasi-Newton memakai exp(β ± 1,96 SE). Untuk sanitasi, intervalnya 0,683–0,888. Tabel model dan dasbor memakai SE sandwich yang sama dengan nilai kritis t (26 db) sehingga intervalnya 0,679–0,894. Interval persentil bootstrap dan jackknife disajikan terpisah.

### 4. Eksperimen Konvergensi dan Validasi Numerik

- **Eksperimen algoritma (M3):** titik awal nol (28 iterasi) dan titik awal jauh (27 iterasi) tetap konvergen ke solusi yang sama dengan pengaturan bawaan (12 iterasi; selisih $\le 9,86 \times 10^{-9}$). Toleransi longgar $10^{-4}$ berhenti lebih cepat (8 iterasi) tetapi selisih koefisien masih $6,97 \times 10^{-5}$, sedangkan batas 3 iterasi berhenti sebelum konvergen.
- **Validasi paket R:** selisih maksimum koefisien terhadap `geepack::geeglm()` adalah $1,18 \times 10^{-8}$ (M3: $1,12 \times 10^{-8}$, identik dengan MLE `stats::glm()`); selisih maksimum SE *sandwich* $1,24 \times 10^{-9}$, SE *bootstrap* $6,44 \times 10^{-10}$, dan SE *jackknife* $2,02 \times 10^{-8}$.
- **Waktu komputasi (M3):** satu fit membutuhkan 25,9 ms (vs `geeglm()` 8,7 ms, rasio 3,0×), *bootstrap* 999 replikasi membutuhkan 30,30 detik (vs 9,79 detik, 3,1×), dan *jackknife* 27 replikasi membutuhkan 650 ms (vs 240 ms, 2,7×).

---

## Kesimpulan dan Keterbatasan

### Kesimpulan

1. Pada pengaturan bawaan, seluruh model GEE Poisson konvergen dengan Quasi-Newton Broyden dan cocok dengan `geepack::geeglm()` hingga selisih maksimum $1,18 \times 10^{-8}$. Titik awal yang lebih jauh menambah iterasi, toleransi longgar mengurangi ketelitian, dan batas 3 iterasi belum mencukupi.
2. Pada model gabungan setelah mengendalikan kepadatan penduduk dan tahun, kenaikan 1 simpangan baku akses air minum layak berasosiasi dengan laju DBD 1,395 kali lebih tinggi, sedangkan kenaikan 1 simpangan baku akses sanitasi layak berasosiasi dengan laju 0,779 kali (22,1% lebih rendah).
3. Bukti belum cukup untuk menyimpulkan bahwa besar asosiasi keduanya berbeda (*p* = 0,528; IK *bootstrap* memuat nol). Namun berdasarkan QIC, model gabungan paling cocok dan model sanitasi tunggal lebih baik daripada model air tunggal.
4. **Akses sanitasi layak merupakan indikator yang lebih konsisten** berkaitan dengan laju DBD yang lebih rendah pada ketiga metode inferensi, sedangkan asosiasi positif akses air minum layak lebih peka terhadap metode inferensi dan komposisi wilayah. Untuk pemantauan risiko DBD di tingkat daerah, indikator sanitasi lebih dapat diandalkan, sementara indikator air minum perlu dilengkapi ukuran keteraturan pasokan, perilaku menampung air, dan Angka Bebas Jentik.

### Keterbatasan

- Data menggunakan **kasus tercatat** dari Profil Kesehatan, sehingga perbedaan cakupan pelaporan antarwilayah ikut memengaruhi laju yang diamati.
- Panel mencakup **27 klaster × 3 tahun**, sehingga jumlah klaster untuk inferensi terbatas.
- Indikator Susenas mengukur jenis sumber air dan fasilitas sanitasi (serta mengandung galat sampling survei), bukan keteraturan pasokan air, kebiasaan menampung air, atau keberadaan jentik. Variabel iklim (curah hujan, suhu, kelembapan), kemiskinan, dan Angka Bebas Jentik belum disertakan.
- Analisis bersifat **agregat tingkat wilayah dan asosiatif**, sehingga tidak dapat ditafsirkan sebagai hubungan sebab-akibat atau diterapkan langsung ke tingkat rumah tangga. Ketergantungan spasial antarwilayah bertetangga juga belum dimodelkan.

---

## Cara Membaca Dasbor

Dari halaman awal, pilih **Buka dashboard** untuk membuka [dasbor lengkap](https://febrianggi.github.io/stat-comp/dashboard/). Pilih **Beranda** untuk kembali.

Pilih **Tahun** untuk membandingkan jumlah kasus dan laju per 100.000 penduduk. Pilih wilayah untuk melihat tren tiga tahun. Pilihan wilayah terbawa ke **Tren**. Tahun pada tampilan awal terpisah dari filter **Periode tahun**. Gunakan **Wilayah**, **Model GEE**, atau **Buka dashboard** untuk berpindah tampilan.

Gunakan tombol kontrol di pojok kanan atas (**ID / EN** dan tombol lingkaran bulan/matahari) untuk mengganti bahasa dan tema terang/gelap. Kartu model pada dasbor merangkum kontras utama Model Gabungan M3 (Sanitasi Layak IRR 0,779 vs Air Minum Layak IRR 1,395 per 1 SD), dan lima tab memisahkan fokus analisis:

1. **Ringkasan & Tren DBD:** saring menurut **Periode tahun** (`2022–2024` atau tahun tunggal), **Tipe wilayah** (Kabupaten/Kota), dan **Sorot kabupaten/kota** untuk meninjau profil 27 wilayah bersama grafik lintasan 2022–2024, sebaran WASH dan kepadatan, serta peringkat batang 27 wilayah yang dapat diklik.
2. **Model GEE & IRR:** lihat *forest plot* IRR terstandardisasi skala log (model tunggal M1/M2 vs gabungan M3), perbandingan QIC terkoreksi dispersi dan uji kesamaan besar pengaruh, **Kalkulator Implikasi Asosiatif Model M3 (Satuan Praktis)** lengkap dengan preset (`+10 pp Sanitasi`, `+5,22 pp Air (1 SD)`), serta tabel parameter interaktif `M0`–`M3`.
3. **Resampling & Sensitivitas:** jelajahi seluruh 999 replikasi *bootstrap* klaster (`Air vs Sanitasi`, `Selisih |b|`, `Kepadatan`), bandingkan IK 95% lintas tiga metode (*Sandwich* $t_{26}$, *Bootstrap*, *Jackknife*), dan tinjau sensitivitas 27 klaster *jackknife* yang dapat diurutkan menurut **Urut pengaruh terbesar** atau **Urut kode BPS**.
4. **Quasi-Newton & Validasi:** telusuri lintasan konvergensi `max |U(beta)|` iterasi 0–12 terhadap batas toleransi `1e-8`, tabel 5 eksperimen titik awal/toleransi/batas iterasi, validasi koefisien dan galat baku terhadap `geepack::geeglm()` serta `stats::glm()`, dan benchmark waktu komputasi.
5. **Penjelajah Data:** cari nama wilayah atau kode BPS, saring menurut tahun atau tipe, urutkan seluruh 81 baris panel, klik baris untuk melompat ke profil wilayah di tab Ringkasan, lalu tekan **Unduh tampilan sebagai CSV** untuk mengekspor tabel tersaring.

Parameter URL menyimpan pilihan bahasa, tab, model, dan wilayah terpilih.

---

## Cara Mereproduksi Analisis

### Menjalankan Dasbor di Lokal

Karena dasbor memuat `data/dashboard_data.json` dengan `fetch()`, jalankan server HTTP lokal dari root repositori dan hindari membuka HTML langsung lewat `file://`:

```bash
python -m http.server 8000
```

Buka http://localhost:8000/ untuk halaman awal dan http://localhost:8000/dashboard/ untuk dasbor. Hentikan server dengan `Ctrl+C`.

### Prasyarat

- **R** (versi 4.3 atau lebih baru).
- Paket `geepack` (hanya dipakai untuk validasi dan perbandingan waktu komputasi):
  ```r
  install.packages("geepack")
  ```

### Menjalankan dari Root Repositori

1. **Menjalankan fungsi estimasi, *resampling*, eksperimen numerik, dan validasi:**
   ```bash
   Rscript "kelompok 7_script.R"
   ```
   Keluaran tabel CSV dan grafik konvergensi tersimpan di folder `hasil/`, dengan contoh keluaran konsol tercatat pada `contoh_output.txt`.

2. **Menjalankan analisis lengkap perbandingan air vs sanitasi (menghasilkan seluruh tabel `.tex` dan gambar `.pdf` laporan):**
   ```bash
   Rscript analisis_air_vs_sanitasi.R . hasil
   ```
   Jika berhasil, baris terakhir konsol menampilkan `Selesai. Makro: 132` (contoh pada `output_analisis.txt`) dan seluruh keluaran diperbarui di `hasil/`.

3. **Kompilasi laporan PDF (opsional, membutuhkan XeLaTeX):**
   ```bash
   xelatex laporan_script.tex
   ```

### Versi Bahasa Inggris

Folder `en/` berisi versi bahasa Inggris kedua skrip dan kedua dokumen: `en/group7_script.R` (kode sama dengan `kelompok 7_script.R` pada nomor baris yang sama, dengan nama fungsi, komentar, dan pesan berbahasa Inggris), `en/analysis_water_vs_sanitation.R`, `en/report.pdf`, dan `en/script_documentation.pdf`. Hasil estimasinya sama dengan keluaran di `hasil/`. Di dasbor, tombol **Laporan Lengkap (PDF)** dan **Dokumentasi Skrip** membuka PDF bahasa Inggris saat halaman dalam mode **EN**.

---

## Struktur Repositori

| Berkas / Folder | Keterangan |
|---|---|
| `index.html` & `dashboard/` | Halaman awal interaktif dan dasbor interaktif dwibahasa (`dashboard/index.html`, `styles.css`, `app.js`) |
| `data/dashboard_data.json` | Berkas JSON terverifikasi yang dibangun dari `Data_Kelompok 7.csv` dan keluaran `hasil/` untuk dasbor |
| `Data_Kelompok 7.csv` | Dataset panel 81 baris (27 kabupaten/kota Jawa Barat, 2022–2024) |
| `data/Kamus Data_Kelompok 7.csv` | Definisi variabel, satuan, rentang, dan keterangan sumber data |
| `kelompok 7_script.R` | Implementasi inti GEE Quasi-Newton Broyden, *bootstrap* klaster, *jackknife*, dan validasi |
| `analisis_air_vs_sanitasi.R` | Skrip analisis lengkap (M0–M3, QIC, eksperimen, grafik, dan tabel laporan) |
| `docs/laporan_script.pdf` / `.tex` / `.docx` | Laporan penelitian lengkap beserta sumber LaTeX dan salinan Word |
| `docs/dokumentasi_script.pdf` / `.tex` | Dokumentasi teknis fungsi, parameter, keluaran, dan contoh pemakaian skrip |
| `hasil/` | Seluruh tabel CSV/TeX dan grafik PDF/PNG hasil analisis |
| `en/` | Versi bahasa Inggris: skrip (`group7_script.R`, `analysis_water_vs_sanitation.R`), laporan dan dokumentasi skrip (`.tex` + `.pdf`), hasil (`en/results/`), dan contoh keluaran konsol (`en/output/`) |
| `keluaran/` & `contoh_output.txt` & `output_analisis.txt` | Arsip keluaran konsol untuk pemeriksaan reproduksibilitas |
| [`docs/CHANGELOG.id.md`](CHANGELOG.id.md) ([English](CHANGELOG.md)) | Riwayat perubahan per commit dalam bahasa Indonesia dan Inggris |
| [`LICENSE`](../LICENSE) | Lisensi MIT untuk kode |

---

## Kontributor

- Febrianggi Caesar Immanuel ([Febrianggi](https://github.com/Febrianggi))
- Muhammad Fadhli Alfarizi ([Muhamad-Fadhli-Alfarizi](https://github.com/Muhamad-Fadhli-Alfarizi))
- Gregorius Adiyatma Pradana ([gregopradana-ship-it](https://github.com/gregopradana-ship-it))
- Bijan Ramadhan Aditri ([bijanaditri-dotcom](https://github.com/bijanaditri-dotcom))

## Lisensi

Kode di repositori ini dirilis dengan [Lisensi MIT](../LICENSE). Data, gambar, dan pustaka dari sumber lain tetap mengikuti lisensi dan ketentuan masing-masing.
