# Changelog

**English** · [Bahasa Indonesia](CHANGELOG.id.md)

Commit-by-commit change history and modified files in this repository (newest first).

Status legend: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## `d4e3095` · 2026-11-29 — Add Indonesian README and contributor credits

- **Summary:** Added `README.md` documenting key findings, dataset, Poisson GEE methodology, validation metrics, reproduction commands, repository structure, and contributor credits.
- **Changed files (1):**
  - `A` `README.md`

## `65d7eab` · 2026-11-29 — Rename report/script files and adjust analysis and report content

- **Summary:** Updated `analisis_air_vs_sanitasi.R` and `main.tex`, and renamed source/compiled report and documentation files (`R_Kelompok 7.R` → `kelompok 7_script.R`, `Laporan_Kelompok 7.*` → `laporan_script.*`, `Dokumentasi Script_Kelompok 7.*` → `dokumentasi_script.*`).
- **Changed files (8):**
  - `M` `analisis_air_vs_sanitasi.R`
  - `R` `Dokumentasi Script_Kelompok 7.pdf` -> `dokumentasi_script.pdf`
  - `R` `Dokumentasi Script_Kelompok 7.tex` -> `dokumentasi_script.tex`
  - `R` `R_Kelompok 7.R` -> `kelompok 7_script.R`
  - `R` `Laporan_Kelompok 7.docx` -> `laporan_script.docx`
  - `R` `Laporan_Kelompok 7.pdf` -> `laporan_script.pdf`
  - `R` `Laporan_Kelompok 7.tex` -> `laporan_script.tex`
  - `M` `main.tex`

## `6400079` · 2026-11-29 — Restore report cover layout and contributor credits

- **Summary:** Restored the cover page layout and contributor listings in the LaTeX, Word, and PDF report and script documentation files.
- **Changed files (5):**
  - `M` `Dokumentasi Script_Kelompok 7.pdf`
  - `M` `Dokumentasi Script_Kelompok 7.tex`
  - `M` `Laporan_Kelompok 7.docx`
  - `M` `Laporan_Kelompok 7.pdf`
  - `M` `Laporan_Kelompok 7.tex`

## `43530ed` · 2026-11-29 — Fix narrative wording and sync output files

- **Summary:** Refined report and documentation narrative text and updated `R_Kelompok 7.R`, `analisis_air_vs_sanitasi.R`, `contoh_output.txt`, and `keluaran/waktu.txt`.
- **Changed files (9):**
  - `M` `Dokumentasi Script_Kelompok 7.pdf`
  - `M` `Dokumentasi Script_Kelompok 7.tex`
  - `M` `Laporan_Kelompok 7.docx`
  - `M` `Laporan_Kelompok 7.pdf`
  - `M` `Laporan_Kelompok 7.tex`
  - `M` `R_Kelompok 7.R`
  - `M` `analisis_air_vs_sanitasi.R`
  - `M` `contoh_output.txt`
  - `M` `keluaran/waktu.txt`

## `018dda4` · 2026-11-29 — Add GitHub file hyperlinks to report and script documentation

- **Summary:** Added hyperlinks to repository files inside the LaTeX, Word, and PDF report and documentation documents.
- **Changed files (5):**
  - `M` `Dokumentasi Script_Kelompok 7.pdf`
  - `M` `Dokumentasi Script_Kelompok 7.tex`
  - `M` `Laporan_Kelompok 7.docx`
  - `M` `Laporan_Kelompok 7.pdf`
  - `M` `Laporan_Kelompok 7.tex`

## `74c4c93` · 2026-11-29 — Initial upload of West Java dengue Poisson GEE scripts, dataset, outputs, and reports

- **Summary:** Uploaded the West Java 2022–2024 dataset (`Data_Kelompok 7.csv`) and data dictionary (`Kamus Data_Kelompok 7.csv`), R estimation and analysis scripts (`R_Kelompok 7.R`, `analisis_air_vs_sanitasi.R`), generated CSV/TeX/PDF tables and figures (`hasil/`, `keluaran/`), LaTeX sources (`main.tex`, `latexmkrc`), compiled reports, and console archives.
<details>
<summary>Changed files (61)</summary>

- `A` `Data_Kelompok 7.csv`
- `A` `Dokumentasi Script_Kelompok 7.pdf`
- `A` `Dokumentasi Script_Kelompok 7.tex`
- `A` `Kamus Data_Kelompok 7.csv`
- `A` `Laporan_Kelompok 7.aux`
- `A` `Laporan_Kelompok 7.docx`
- `A` `Laporan_Kelompok 7.fdb_latexmk`
- `A` `Laporan_Kelompok 7.fls`
- `A` `Laporan_Kelompok 7.log`
- `A` `Laporan_Kelompok 7.pdf`
- `A` `Laporan_Kelompok 7.tex`
- `A` `R_Kelompok 7.R`
- `A` `analisis_air_vs_sanitasi.R`
- `A` `contoh_output.txt`
- `A` `hasil/air_sanitasi_laju.pdf`
- `A` `hasil/air_vs_sanitasi.pdf`
- `A` `hasil/angka.tex`
- `A` `hasil/dataset.tex`
- `A` `hasil/deskriptif.tex`
- `A` `hasil/diagnostik.tex`
- `A` `hasil/distribusi_kasus.pdf`
- `A` `hasil/eksperimen.tex`
- `A` `hasil/forest_irr.pdf`
- `A` `hasil/hasil_bootstrap.csv`
- `A` `hasil/hasil_eksperimen.csv`
- `A` `hasil/hasil_jackknife.csv`
- `A` `hasil/hasil_perbandingan.csv`
- `A` `hasil/hasil_quasi_newton_independence.csv`
- `A` `hasil/hasil_validasi_geeglm.csv`
- `A` `hasil/hasil_waktu.csv`
- `A` `hasil/jack_pengaruh.tex`
- `A` `hasil/jejak_iterasi_independence.csv`
- `A` `hasil/konvergensi_qn.pdf`
- `A` `hasil/konvergensi_quasi_newton.png`
- `A` `hasil/korelasi.tex`
- `A` `hasil/laju_wilayah.pdf`
- `A` `hasil/logo_unpad.png`
- `A` `hasil/model_gabungan.tex`
- `A` `hasil/model_tunggal.tex`
- `A` `hasil/per_tahun.tex`
- `A` `hasil/qic.tex`
- `A` `hasil/replikasi_bootstrap.csv`
- `A` `hasil/replikasi_jackknife.csv`
- `A` `hasil/resampling_ci.tex`
- `A` `hasil/resampling_se.tex`
- `A` `hasil/ringkasan_perbandingan.csv`
- `A` `hasil/sebaran_resampling.pdf`
- `A` `hasil/tren_tahun.pdf`
- `A` `hasil/vif.tex`
- `A` `hasil/waktu.tex`
- `A` `hasil/wilayah.tex`
- `A` `keluaran/banding.txt`
- `A` `keluaran/boot.txt`
- `A` `keluaran/data.txt`
- `A` `keluaran/eks.txt`
- `A` `keluaran/jack.txt`
- `A` `keluaran/qn.txt`
- `A` `keluaran/waktu.txt`
- `A` `latexmkrc`
- `A` `main.tex`
- `A` `output_analisis.txt`

</details>
