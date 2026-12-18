# Changelog

**English** · [Bahasa Indonesia](CHANGELOG.id.md)

Commit-by-commit change history and modified files in this repository (newest first).

Status legend: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## Contents

- [2026-12-18: Explore annual dengue rates and localize dashboard values](#2026-12-18-explore-annual-dengue-rates-and-localize-dashboard-values)
- [`bdb501b` (2026-12-18): Render dengue analysis tabs on demand](#bdb501b-2026-12-18-render-dengue-analysis-tabs-on-demand)
- [`4322c47` (2026-12-16): Manage files location](#4322c47-2026-12-16-manage-files-location)
- [`04291a8` (2026-12-14): Add MIT License](#04291a8-2026-12-14-add-mit-license)
- [`2b35f2b` (2026-12-13): Remove LaTeX build files and unused dashboard styles](#2b35f2b-2026-12-13-remove-latex-build-files-and-unused-dashboard-styles)
- [`da2edc5` (2026-12-12): Separate QIC gains from model gaps and label intervals](#da2edc5-2026-12-12-separate-qic-gains-from-model-gaps-and-label-intervals)
- [`ac2c864` · 2026-12-08 — English scripts and documents, language-aware links, chart fixes, calmer KPI colours](#ac2c864-2026-12-08-english-scripts-and-documents-language-aware-links-chart-fixes-calmer-kpi-colours)
- [`de7a627` · 2026-12-07 — Add interactive bilingual Poisson GEE dashboard and update docs](#de7a627-2026-12-07-add-interactive-bilingual-poisson-gee-dashboard-and-update-docs)
- [`a5ac091` · 2026-12-07 — Overhaul changelogs with Table of Contents and annotated file lists](#a5ac091-2026-12-07-overhaul-changelogs-with-table-of-contents-and-annotated-file-lists)
- [`4c2d454` · 2026-12-06 — Add bilingual changelogs and English README](#4c2d454-2026-12-06-add-bilingual-changelogs-and-english-readme)
- [`d4e3095` · 2026-11-29 — Add Indonesian README and contributor credits](#d4e3095-2026-11-29-add-indonesian-readme-and-contributor-credits)
- [`65d7eab` · 2026-11-29 — Rename report and script files and adjust analysis](#65d7eab-2026-11-29-rename-report-and-script-files-and-adjust-analysis)
- [`6400079` · 2026-11-29 — Restore report cover layout and contributor credits](#6400079-2026-11-29-restore-report-cover-layout-and-contributor-credits)
- [`43530ed` · 2026-11-29 — Fix narrative wording and sync output logs](#43530ed-2026-11-29-fix-narrative-wording-and-sync-output-logs)
- [`018dda4` · 2026-11-29 — Add GitHub file hyperlinks to report and script documentation](#018dda4-2026-11-29-add-github-file-hyperlinks-to-report-and-script-documentation)
- [`74c4c93` · 2026-11-29 — Initial upload of dengue Poisson GEE scripts, dataset, outputs, and reports](#74c4c93-2026-11-29-initial-upload-of-dengue-poisson-gee-scripts-dataset-outputs-and-reports)

## 2026-12-18: Explore annual dengue rates and localize dashboard values

Compare provincial and local rates before opening the full analysis. Display numbers in the selected language and preserve numeric inputs and CSV output.

### What changed

- **`index.html`** Serve the interactive landing page with shortcuts to the full dashboard.
- **`dashboard/app.js`** Carry the selected region across pages and localize charts, tooltips and tables.
- **`dashboard/index.html`** Match the landing palette, retain the model summary and add a Home link.
- **`dashboard/styles.css`** Adapt the blue comparison view and controls for narrow screens and both themes.

### Changed files (8)

- `M` `index.html` — Serve the interactive landing page with shortcuts to the full dashboard.
- `M` `dashboard/app.js` — Carry the selected region across pages and localize charts, tooltips and tables.
- `M` `dashboard/index.html` — Match the landing palette, retain the model summary and add a Home link.
- `M` `dashboard/styles.css` — Adapt the blue comparison view and controls for narrow screens and both themes.
- `M` `README.md` — Explain the opening controls in English.
- `M` `docs/README.id.md` — Explain the opening controls in Indonesian.
- `M` `docs/CHANGELOG.md` — Record this change and link the previous commit.
- `M` `docs/CHANGELOG.id.md` — Record this change and link the previous commit.

## `bdb501b` (2026-12-18): Render dengue analysis tabs on demand

The dashboard builds the active view first and keeps previously visited panels available.

### What changed

- **`dashboard/app.js`** Invalidate cached panels after language and theme changes. Refresh the overview when a region is selected from the data table.

### Changed files (3)

- `M` `dashboard/app.js` — Invalidate cached panels after language and theme changes. Refresh the overview when a region is selected from the data table.
- `M` `docs/CHANGELOG.md` — Record the changes and link the previous commit.
- `M` `docs/CHANGELOG.id.md` — Record the changes and link the previous commit.

## `4322c47` (2026-12-16): Manage files location

Moved `README.id.md`, changelogs, and compiled report/documentation deliverables (`laporan_script.pdf`, `laporan_script.docx`, `dokumentasi_script.pdf`) into `docs/` and `Kamus Data_Kelompok 7.csv` into `data/`, updating links in `dashboard/index.html` and READMEs while keeping LaTeX/R source paths intact.

<details><summary>Changed files (11)</summary>

- `M` `README.md` — Updated relative links and repository structure
- `M` `dashboard/index.html` — Updated asset and document paths to match the new locations
- `R` `Kamus Data_Kelompok 7.csv` -> `data/Kamus Data_Kelompok 7.csv` — Moved from `Kamus Data_Kelompok 7.csv` to `data/Kamus Data_Kelompok 7.csv`
- `R` `CHANGELOG.id.md` -> `docs/CHANGELOG.id.md` — Moved from `CHANGELOG.id.md` to `docs/CHANGELOG.id.md`
- `M` `docs/CHANGELOG.id.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `CHANGELOG.md` -> `docs/CHANGELOG.md` — Moved from `CHANGELOG.md` to `docs/CHANGELOG.md`
- `M` `docs/CHANGELOG.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `README.id.md` -> `docs/README.id.md` — Moved from `README.id.md` to `docs/README.id.md`
- `R` `dokumentasi_script.pdf` -> `docs/dokumentasi_script.pdf` — Moved from `dokumentasi_script.pdf` to `docs/dokumentasi_script.pdf`
- `R` `laporan_script.docx` -> `docs/laporan_script.docx` — Moved from `laporan_script.docx` to `docs/laporan_script.docx`
- `R` `laporan_script.pdf` -> `docs/laporan_script.pdf` — Moved from `laporan_script.pdf` to `docs/laporan_script.pdf`

</details>

---

## `04291a8` (2026-12-14): Add MIT License

Added an MIT License for the code, so others may reuse it as long as the copyright notice stays with it. Both READMEs now have a License section, which also says that data, images, and libraries from other sources keep their own terms.

### Changed files (5)

- `A` `LICENSE` — MIT License text with the copyright holders
- `M` `README.md` — Added the License section and listed `LICENSE` in the repository structure
- `M` `README.id.md` — Same changes in Indonesian
- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Same changes in Indonesian

---

## `2b35f2b` (2026-12-13): Remove LaTeX build files and unused dashboard styles

An audit for unused files and code found four LaTeX build by-products from the report before it was renamed to `laporan_script.tex`, and dashboard styles that no element uses. No result, report or chart changes.

### What changed

- **Build files (`Laporan_Kelompok 7.*`):** the `.aux`, `.fdb_latexmk`, `.fls` and `.log` files came from compiling a `Laporan_Kelompok 7.tex` that is no longer in the repository, so they are removed and a new `.gitignore` keeps LaTeX by-products out.
- **Dashboard styles (`dashboard/styles.css`):** removed `.dot-cmp`, `.dot-ink`, `.sw-san` and `.badge-cmp`, and the `--cmp-soft` colour only `.badge-cmp` used.

### Changed files (8)

- `A` `.gitignore` — Ignore LaTeX build by-products.
- `M` `CHANGELOG.id.md` — Recorded this cleanup and the previous commit hash in Indonesian.
- `M` `CHANGELOG.md` — Recorded this cleanup and the previous commit hash.
- `D` `Laporan_Kelompok 7.aux` — LaTeX build file of a report source that no longer exists.
- `D` `Laporan_Kelompok 7.fdb_latexmk` — latexmk database of the same old build.
- `D` `Laporan_Kelompok 7.fls` — File list of the same old build.
- `D` `Laporan_Kelompok 7.log` — XeLaTeX log of the same old build.
- `M` `dashboard/styles.css` — Removed the unused .dot-cmp, .dot-ink, .sw-san and .badge-cmp rules and --cmp-soft.

## `da2edc5` (2026-12-12): Separate QIC gains from model gaps and label intervals

The water and sanitation gains over M0 are 1.30 and 5.24. Distances to M3 answer a different question.

### What changed

- **Method (`en/analysis_water_vs_sanitation.R`)** Expose both comparisons in reports, the chart and the model summary.
- **Interpretation (`en/group7_script.R`)** Distinguish normal intervals in raw exports from the t intervals with 26 degrees of freedom.

<details><summary>Changed files (24)</summary>

- `M` `CHANGELOG.id.md` — Record this revision and link the preceding commit.
- `M` `CHANGELOG.md` — Record this revision and link the preceding commit.
- `M` `README.id.md` — Expose both comparisons in reports, the chart and the model summary. Distinguish normal intervals in raw exports from the t intervals with 26 degrees of freedom.
- `M` `README.md` — Expose both comparisons in reports, the chart and the model summary. Distinguish normal intervals in raw exports from the t intervals with 26 degrees of freedom.
- `M` `analisis_air_vs_sanitasi.R` — Distinguish the M3 gap from the M0 gain on a common scale.
- `M` `contoh_output.txt` — Label the normal 95% rate ratio limits in the column names.
- `M` `dashboard/app.js` — Distinguish the M3 gap from the M0 gain on a common scale.
- `M` `dashboard/index.html` — Distinguish the M3 gap from the M0 gain on a common scale.
- `M` `data/dashboard_data.json` — Distinguish the M3 gap from the M0 gain on a common scale.
- `M` `en/analysis_water_vs_sanitation.R` — Distinguish the M3 gap from the M0 gain on a common scale.
- `M` `en/group7_script.R` — Label the normal 95% rate ratio limits in the column names.
- `M` `en/output/example_output.txt` — Label the normal 95% rate ratio limits in the column names.
- `M` `en/output/qn.txt` — Label the normal 95% rate ratio limits in the column names.
- `M` `en/report.pdf` — Append the comparison table and the two sanitation intervals.
- `M` `en/report.tex` — Name both QIC contrasts and explain the two intervals.
- `M` `en/results/README.md` — Distinguish normal intervals in raw exports from the t intervals with 26 degrees of freedom.
- `M` `en/results/qic.tex` — Distinguish the M3 gap from the M0 gain on a common scale.
- `M` `en/results/quasi_newton_results_independence.csv` — Label the normal 95% rate ratio limits in the column names.
- `M` `hasil/hasil_quasi_newton_independence.csv` — Label the normal 95% rate ratio limits in the column names.
- `M` `hasil/qic.tex` — Distinguish the M3 gap from the M0 gain on a common scale.
- `M` `kelompok 7_script.R` — Label the normal 95% rate ratio limits in the column names.
- `M` `keluaran/qn.txt` — Label the normal 95% rate ratio limits in the column names.
- `M` `laporan_script.pdf` — Append the comparison table and the two sanitation intervals.
- `M` `laporan_script.tex` — Name both QIC contrasts and explain the two intervals.

</details>

## `ac2c864` (2026-12-08): English scripts and documents, language-aware links, chart fixes, calmer KPI colours

Added English versions of both R scripts, the report, and the script documentation, with English tables and figures generated by the English scripts; the dashboard now opens the English PDFs in EN mode. Also fixed a clipped trajectory chart and colliding labels, removed the rainbow of coloured borders and tab dots, replaced the violet computation colour with ochre, and added a water-drop cursor.

### What changed

- **English scripts (`en/group7_script.R`, `en/analysis_water_vs_sanitation.R`):** the same code as `kelompok 7_script.R` on the same line numbers (so the documentation's line ranges hold), with English function and argument names (`estimate_quasi_newton()`, `estimate_bootstrap()`, `estimate_jackknife()`, `compare_estimates()`, `read_data()`, `save`, `verbose`), comments, messages, table and file names, English number format, and English region names. Outputs go to `en/results/`. All estimates, bootstrap replicates, jackknife results, and the 132 number macros match the Indonesian run (differences below 1e-13); only machine timings differ.
- **English results (`en/results/`, `en/output/`):** tables, figures, CSV files, and `numbers.tex` from the English scripts, plus example console output used by the documentation. The timing table and timing macros carry the measurements of the Indonesian run so both reports state the same times (explained in `en/results/README.md`).
- **English documents (`en/report.tex`/`.pdf`, `en/script_documentation.tex`/`.pdf`):** full translations of the 57-page report and the 21-page script documentation, compiled with XeLaTeX from the English tables, figures, and scripts.
- **Language-aware links (`dashboard/index.html`, `dashboard/app.js`):** **Full Report (PDF)** and **Script Documentation** open `en/report.pdf` and `en/script_documentation.pdf` in EN mode and the Indonesian PDFs in ID mode.
- **Trajectory chart (`dashboard/app.js`):** the y-axis was fixed at 460 while yearly rates reach about 473, so the top of a selected line was cut off; the axis now rounds the data maximum up to the next 100. The 2022 and 2024 labels anchor left and right so they no longer sit on the axis ticks.
- **KPI and spotlight cards (`dashboard/styles.css`, `dashboard/index.html`):** coloured top borders and the one-sided spotlight border became a small key dot on each KPI label; the five coloured tab dots were removed. `--cmp` moved from violet to ochre.
- **Custom cursor (`dashboard/styles.css`, `dashboard/app.js`):** SVG data-URI cursor with a hover variant for links and buttons; text fields keep the text cursor and touch screens never show it.
- **Docs (`README.md`, `README.id.md`):** the English README links the English PDFs first and explains how to run the English scripts; both list the `en/` folder.

<details><summary>Changed files (59)</summary>

- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Backfilled the previous commit hash and added this entry (Indonesian)
- `M` `README.id.md` — English versions section and en/ folder row
- `M` `README.md` — Links to the English PDFs, how to run the English scripts, en/ folder row
- `M` `dashboard/app.js` — Language-aware PDF links, data-driven y-axis, edge-anchored labels, pointer cursor variable
- `M` `dashboard/index.html` — ID and EN targets for the report and documentation buttons; removed coloured tab dots
- `M` `dashboard/styles.css` — Cursor, KPI key dots, no one-sided borders, ochre computation colour
- `A` `en/group7_script.R` — English version of kelompok 7_script.R (same line numbers)
- `A` `en/analysis_water_vs_sanitation.R` — English version of analisis_air_vs_sanitasi.R
- `A` `en/report.tex` — English report source
- `A` `en/report.pdf` — English report (57 pages)
- `A` `en/script_documentation.tex` — English script documentation source
- `A` `en/script_documentation.pdf` — English script documentation (21 pages)
- `A` `en/results/README.md` — What en/results holds and where the timings come from
- `A` `en/results/bootstrap_replicates.csv` — CSV output of en/group7_script.R
- `A` `en/results/bootstrap_results.csv` — CSV output of en/group7_script.R
- `A` `en/results/case_distribution.pdf` — English figure for the report
- `A` `en/results/combined_model.tex` — English table for the report
- `A` `en/results/comparison_results.csv` — CSV output of en/group7_script.R
- `A` `en/results/comparison_summary.csv` — CSV output of en/group7_script.R
- `A` `en/results/correlation.tex` — English table for the report
- `A` `en/results/dataset.tex` — English table for the report
- `A` `en/results/descriptive.tex` — English table for the report
- `A` `en/results/diagnostics.tex` — English table for the report
- `A` `en/results/experiment_results.csv` — CSV output of en/group7_script.R
- `A` `en/results/experiments.tex` — English table for the report
- `A` `en/results/forest_irr.pdf` — English figure for the report
- `A` `en/results/geeglm_validation_results.csv` — CSV output of en/group7_script.R
- `A` `en/results/iteration_trace_independence.csv` — CSV output of en/group7_script.R
- `A` `en/results/jack_influence.tex` — English table for the report
- `A` `en/results/jackknife_replicates.csv` — CSV output of en/group7_script.R
- `A` `en/results/jackknife_results.csv` — CSV output of en/group7_script.R
- `A` `en/results/numbers.tex` — Number macros used by the English report
- `A` `en/results/per_year.tex` — English table for the report
- `A` `en/results/qic.tex` — English table for the report
- `A` `en/results/qn_convergence.pdf` — English figure for the report
- `A` `en/results/quasi_newton_convergence.png` — Convergence plot from en/group7_script.R
- `A` `en/results/quasi_newton_results_independence.csv` — CSV output of en/group7_script.R
- `A` `en/results/regional_rates.pdf` — English figure for the report
- `A` `en/results/regions.tex` — English table for the report
- `A` `en/results/resampling_ci.tex` — English table for the report
- `A` `en/results/resampling_se.tex` — English table for the report
- `A` `en/results/resampling_spread.pdf` — English figure for the report
- `A` `en/results/single_models.tex` — English table for the report
- `A` `en/results/timing.tex` — English table for the report
- `A` `en/results/timing_results.csv` — CSV output of en/group7_script.R
- `A` `en/results/vif.tex` — English table for the report
- `A` `en/results/water_sanitation_rate.pdf` — English figure for the report
- `A` `en/results/water_vs_sanitation.pdf` — English figure for the report
- `A` `en/results/yearly_trend.pdf` — English figure for the report
- `A` `en/output/analysis_output.txt` — Example console output of the English scripts
- `A` `en/output/boot.txt` — Example console output of the English scripts
- `A` `en/output/comparison.txt` — Example console output of the English scripts
- `A` `en/output/data.txt` — Example console output of the English scripts
- `A` `en/output/example_output.txt` — Example console output of the English scripts
- `A` `en/output/experiments.txt` — Example console output of the English scripts
- `A` `en/output/jack.txt` — Example console output of the English scripts
- `A` `en/output/qn.txt` — Example console output of the English scripts
- `A` `en/output/timing.txt` — Example console output of the English scripts

</details>

---

## `de7a627` (2026-12-07): Add interactive bilingual Poisson GEE dashboard and update docs

Built a standalone interactive bilingual (Indonesian and English) dashboard with light and dark themes tailored to West Java dengue WASH epidemiology and Quasi-Newton GEE statistical computing, structured into five analytical tabs backed by verified JSON data extracted from the repository outputs, and backfilled commit `a5ac091` into both changelogs.

### What changed

- **Interactive 5-tab dashboard (`dashboard/index.html`, `dashboard/styles.css`, `dashboard/app.js`, `index.html`):** Added an epidemiological WASH color system (Sanitary Pine, Piped Cerulean, Vector Crimson, Broyden Indigo), nocturnal masthead with an IRR contrast focal card, language/theme toggle pill, and five focused tabs: Overview & Dengue Trends (27-region trajectory, scatter explorer, ranking bars, regional spotlight), GEE Models & IRR (log-scale forest plot, dispersion-adjusted QIC, M3 practical-unit scenario calculator, M0–M3 table), Resampling & Sensitivity (999-replication bootstrap histograms, 3-method CI comparison, 27-cluster jackknife influence plot), Quasi-Newton & Validation (log-scale convergence trace, experiment table, `geeglm`/`glm` validation, runtime benchmark), and Data Explorer (searchable/sortable 81-row panel with CSV export).
- **Verified dashboard data (`data/dashboard_data.json`):** Compiled all 81 panel observations, exact M0–M3 Poisson GEE estimates and sandwich SEs, 999 bootstrap replications, 27 jackknife cluster shifts, Broyden iteration trace, experiment scenarios, and runtime benchmarks directly from `Data_Kelompok 7.csv` and `hasil/`.
- **Documentation and changelog updates (`README.md`, `README.id.md`, `CHANGELOG.md`, `CHANGELOG.id.md`):** Documented the dashboard URL, tab-by-tab reading guide, local HTTP server command, and repository structure in both languages, and backfilled commit `a5ac091` in both changelogs.

<details>
<summary>Changed files (9)</summary>

- `M` `CHANGELOG.id.md` — Backfilled commit `a5ac091` hash and added dashboard release entry in Indonesian
- `M` `CHANGELOG.md` — Backfilled commit `a5ac091` hash and added dashboard release entry in English
- `M` `README.id.md` — Added interactive dashboard link, Indonesian reading guide, local server instructions, and updated repository table
- `M` `README.md` — Added interactive dashboard link, English reading guide, local server instructions, and updated repository table
- `A` `dashboard/app.js` — Implemented bilingual UI, theme/URL state sync, interactive SVG visualizations, M3 scenario calculator, and CSV export
- `A` `dashboard/index.html` — Added semantic 5-tab dashboard markup with accessible controls and focal IRR summary card
- `A` `dashboard/styles.css` — Added domain-tailored clinical WASH light/dark design system and responsive layouts
- `A` `data/dashboard_data.json` — Added verified JSON dataset compiled from `Data_Kelompok 7.csv` and `hasil/` outputs
- `A` `index.html` — Added root redirect to `dashboard/` for GitHub Pages and local HTTP serving

</details>

## `a5ac091` (2026-12-07): Overhaul changelogs with Table of Contents and annotated file lists

Restructured both bilingual changelogs to back-fill commit `4c2d454`, add a clickable Table of Contents, expand commit entries with narrative overviews and structured change bullets, and annotate every modified file.

### What changed

- **Commit backfill (`CHANGELOG.md`, `CHANGELOG.id.md`):** Added the `4c2d454` entry from `2026-12-06` alongside all earlier commits in newest-first order.
- **Structured navigation and annotations (`CHANGELOG.md`, `CHANGELOG.id.md`):** Added a `## Contents` / `## Daftar Isi` section with GitHub-safe single-hyphen anchors, narrative summaries, `### What changed` / `### Ringkasan perubahan` highlights for substantive commits, and per-file `A`/`M`/`D`/`R` explanations.

### Changed files (2)

- `M` `CHANGELOG.id.md` — Rebuilt Indonesian changelog with Table of Contents, backfilled commit `4c2d454`, narrative overviews, and annotated file lists
- `M` `CHANGELOG.md` — Rebuilt English changelog with Table of Contents, backfilled commit `4c2d454`, narrative overviews, and annotated file lists

## `4c2d454` (2026-12-06): Add bilingual changelogs and English README

Introduced bilingual repository documentation by translating the main README into English, adding the Indonesian README alongside it, creating both initial changelogs, and updating the LaTeX build tracking logs.

### What changed

- **Bilingual README split (`README.md`, `README.id.md`):** Moved the Indonesian analysis documentation into `README.id.md` and rewrote `README.md` in English with language-switcher links and a link to `CHANGELOG.md`.
- **Initial changelogs (`CHANGELOG.md`, `CHANGELOG.id.md`):** Added commit-by-commit change logs covering repository history from `74c4c93` through `d4e3095`.
- **LaTeX auxiliary tracking (`Laporan_Kelompok 7.*`):** Updated `fdb_latexmk`, `fls`, and `log` files from local LaTeX compilation.

### Changed files (7)

- `A` `CHANGELOG.id.md` — Added initial Indonesian commit-by-commit changelog
- `A` `CHANGELOG.md` — Added initial English commit-by-commit changelog
- `M` `Laporan_Kelompok 7.fdb_latexmk` — Updated latexmk dependency database after build
- `M` `Laporan_Kelompok 7.fls` — Updated LaTeX file-recorder log after build
- `M` `Laporan_Kelompok 7.log` — Updated LaTeX compiler log output
- `A` `README.id.md` — Added Indonesian README with key findings, Poisson GEE methods, and reproduction steps
- `M` `README.md` — Translated primary README to English and linked bilingual docs and changelog

## `d4e3095` (2026-11-29): Add Indonesian README and contributor credits

Added `README.md` in Indonesian to document key findings, dataset scope, Poisson GEE methodology, validation results, local reproduction steps, repository structure, and contributor credits.

### Changed files (1)

- `A` `README.md` — Added Indonesian project README with full methodology, results, and contributor credits

## `65d7eab` (2026-11-29): Rename report and script files and adjust analysis

Standardized the filenames of the main R estimation script, written report, and script documentation while updating source references so the analysis script and LaTeX entry point remain aligned.

### What changed

- **Filename standardization (`kelompok 7_script.R`, `laporan_script.*`, `dokumentasi_script.*`):** Renamed `R_Kelompok 7.R` to `kelompok 7_script.R`, `Laporan_Kelompok 7.*` (`.tex`, `.pdf`, `.docx`) to `laporan_script.*`, and `Dokumentasi Script_Kelompok 7.*` (`.tex`, `.pdf`) to `dokumentasi_script.*`.
- **Reference updates (`analisis_air_vs_sanitasi.R`, `main.tex`):** Updated `analisis_air_vs_sanitasi.R` to load helper functions from `kelompok 7_script.R` and updated `main.tex` to `\input{laporan_script.tex}`.

### Changed files (8)

- `M` `analisis_air_vs_sanitasi.R` — Updated sourced script path reference to `kelompok 7_script.R`
- `R` `Dokumentasi Script_Kelompok 7.pdf` -> `dokumentasi_script.pdf` — Renamed compiled script documentation PDF and rebuilt output
- `R` `Dokumentasi Script_Kelompok 7.tex` -> `dokumentasi_script.tex` — Renamed script documentation LaTeX source and synced content
- `R` `R_Kelompok 7.R` -> `kelompok 7_script.R` — Renamed main Poisson GEE estimation script
- `R` `Laporan_Kelompok 7.docx` -> `laporan_script.docx` — Renamed Word version of the full report
- `R` `Laporan_Kelompok 7.pdf` -> `laporan_script.pdf` — Renamed compiled full report PDF and rebuilt output
- `R` `Laporan_Kelompok 7.tex` -> `laporan_script.tex` — Renamed full report LaTeX source and synced content
- `M` `main.tex` — Updated `\input` target to `laporan_script.tex`

## `6400079` (2026-11-29): Restore report cover layout and contributor credits

Restored the academic cover metadata, lecturer credit, and student ID numbers (NPM) across the report and script documentation sources and recompiled their deliverables.

### What changed

- **Report title page (`Laporan_Kelompok 7.tex`, `.pdf`, `.docx`):** Restored the course submission subtitle, group label ("Kelompok 7"), member NPMs, and supervising lecturer credit on the cover page.
- **Contributor table (`Dokumentasi Script_Kelompok 7.tex`, `.pdf`):** Added the `NPM` column alongside each contributor's name and function responsibilities.

### Changed files (5)

- `M` `Dokumentasi Script_Kelompok 7.pdf` — Rebuilt script documentation PDF with updated contributor NPM table
- `M` `Dokumentasi Script_Kelompok 7.tex` — Added NPM column to contributor table
- `M` `Laporan_Kelompok 7.docx` — Synced Word report with restored cover layout and contributor IDs
- `M` `Laporan_Kelompok 7.pdf` — Rebuilt report PDF with restored cover layout and contributor IDs
- `M` `Laporan_Kelompok 7.tex` — Restored course subtitle, group credit, NPMs, and lecturer name on title page

## `43530ed` (2026-11-29): Fix narrative wording and sync output logs

Refined wording across the R scripts, console output archives, and report documents to refer consistently to the custom R implementation rather than group-specific labels.

### What changed

- **Script and log wording (`R_Kelompok 7.R`, `analisis_air_vs_sanitasi.R`, `contoh_output.txt`, `keluaran/waktu.txt`):** Updated header comments and benchmark output labels from "fungsi kelompok" to "implementasi R".
- **Document prose (`Laporan_Kelompok 7.*`, `Dokumentasi Script_Kelompok 7.*`):** Polished narrative phrasing in the LaTeX sources and rebuilt the PDF and Word deliverables.

<details>
<summary>Changed files (9)</summary>

- `M` `Dokumentasi Script_Kelompok 7.pdf` — Rebuilt script documentation PDF with revised narrative wording
- `M` `Dokumentasi Script_Kelompok 7.tex` — Refined narrative text in script documentation source
- `M` `Laporan_Kelompok 7.docx` — Updated Word report wording to match LaTeX source
- `M` `Laporan_Kelompok 7.pdf` — Rebuilt report PDF with revised narrative wording
- `M` `Laporan_Kelompok 7.tex` — Refined narrative wording in full report LaTeX source
- `M` `R_Kelompok 7.R` — Updated script header comment and timing comparison label to "implementasi R"
- `M` `analisis_air_vs_sanitasi.R` — Updated timing comparison comment to "implementasi R"
- `M` `contoh_output.txt` — Synced console output snapshot with updated timing label
- `M` `keluaran/waktu.txt` — Synced timing output snippet with updated label

</details>

## `018dda4` (2026-11-29): Add GitHub file hyperlinks to report and script documentation

Added direct GitHub hyperlinks throughout the LaTeX report and script documentation so readers can jump straight to referenced datasets, R code line ranges, output CSVs, console snippets, and PDF figures.

### What changed

- **Code and output links (`Dokumentasi Script_Kelompok 7.tex`, `.pdf`):** Updated `\kode`, `\keluaran`, and result table entries to link directly to `Febrianggi/stat-comp` on GitHub.
- **Figures and appendices (`Laporan_Kelompok 7.tex`, `.pdf`, `.docx`):** Wrapped figures, data references, script listings, and console output references in GitHub `\href` links and rebuilt outputs.

### Changed files (5)

- `M` `Dokumentasi Script_Kelompok 7.pdf` — Rebuilt script documentation PDF with embedded GitHub hyperlinks
- `M` `Dokumentasi Script_Kelompok 7.tex` — Added GitHub links to code ranges, output CSVs, PNG plot, and console logs
- `M` `Laporan_Kelompok 7.docx` — Synced Word report with GitHub file references
- `M` `Laporan_Kelompok 7.pdf` — Rebuilt full report PDF with embedded GitHub hyperlinks
- `M` `Laporan_Kelompok 7.tex` — Added GitHub hyperlinks to figures, dataset, scripts, and appendix listings

## `74c4c93` (2026-11-29): Initial upload of dengue Poisson GEE scripts, dataset, outputs, and reports

Uploaded the complete West Java 2022–2024 dengue panel dataset, custom Quasi-Newton Broyden Poisson GEE estimation and comparison scripts in R, generated diagnostic tables and figures, console output logs, and compiled LaTeX and Word reports.

### What changed

- **Dataset and dictionary (`Data_Kelompok 7.csv`, `Kamus Data_Kelompok 7.csv`):** Uploaded the balanced 81-row panel across 27 West Java regencies and cities (2022–2024) along with variable definitions.
- **R estimation and analysis (`R_Kelompok 7.R`, `analisis_air_vs_sanitasi.R`):** Added the custom Quasi-Newton Broyden GEE solver, cluster bootstrap, leave-one-cluster-out jackknife, `geepack::geeglm()`/`glm()` validation, and full figure/table generation script.
- **Generated results and reports (`hasil/`, `keluaran/`, `Laporan_Kelompok 7.*`, `Dokumentasi Script_Kelompok 7.*`):** Uploaded all CSV/TeX tables, PDF/PNG plots, console text archives, LaTeX entry files (`main.tex`, `latexmkrc`), and compiled reports.

<details>
<summary>Changed files (61)</summary>

- `A` `Data_Kelompok 7.csv` — Added balanced 81-row West Java dengue panel dataset (2022–2024)
- `A` `Dokumentasi Script_Kelompok 7.pdf` — Added compiled PDF documentation of the R estimation script
- `A` `Dokumentasi Script_Kelompok 7.tex` — Added LaTeX source for script documentation
- `A` `Kamus Data_Kelompok 7.csv` — Added variable definitions and units for the dataset
- `A` `Laporan_Kelompok 7.aux` — Added LaTeX auxiliary cross-reference file
- `A` `Laporan_Kelompok 7.docx` — Added Word copy of the full analysis report
- `A` `Laporan_Kelompok 7.fdb_latexmk` — Added latexmk build dependency database
- `A` `Laporan_Kelompok 7.fls` — Added LaTeX file recorder output
- `A` `Laporan_Kelompok 7.log` — Added LaTeX compilation log
- `A` `Laporan_Kelompok 7.pdf` — Added compiled PDF of the full analysis report
- `A` `Laporan_Kelompok 7.tex` — Added LaTeX source of the full analysis report
- `A` `R_Kelompok 7.R` — Added custom Poisson GEE Quasi-Newton Broyden, bootstrap, and jackknife R script
- `A` `analisis_air_vs_sanitasi.R` — Added main analysis script generating report tables and figures
- `A` `contoh_output.txt` — Added sample console output from running `R_Kelompok 7.R`
- `A` `hasil/air_sanitasi_laju.pdf` — Added scatter plot of dengue rates vs drinking water and sanitation access
- `A` `hasil/air_vs_sanitasi.pdf` — Added scatter plot comparing sanitation, drinking water, and density
- `A` `hasil/angka.tex` — Added generated LaTeX macros for inline report numbers
- `A` `hasil/dataset.tex` — Added generated LaTeX table of the 81-row dataset
- `A` `hasil/deskriptif.tex` — Added generated LaTeX descriptive statistics table
- `A` `hasil/diagnostik.tex` — Added generated LaTeX convergence and dispersion diagnostics table
- `A` `hasil/distribusi_kasus.pdf` — Added histogram/distribution plot of dengue cases and rates
- `A` `hasil/eksperimen.tex` — Added generated LaTeX table of Quasi-Newton tuning experiments
- `A` `hasil/forest_irr.pdf` — Added forest plot of standardized IRRs across models M1–M3
- `A` `hasil/hasil_bootstrap.csv` — Added 999-replication cluster bootstrap summary CSV
- `A` `hasil/hasil_eksperimen.csv` — Added Quasi-Newton starting-point and tolerance experiment CSV
- `A` `hasil/hasil_jackknife.csv` — Added 27-cluster jackknife summary CSV
- `A` `hasil/hasil_perbandingan.csv` — Added side-by-side comparison of sandwich, bootstrap, and jackknife SEs
- `A` `hasil/hasil_quasi_newton_independence.csv` — Added Quasi-Newton Broyden estimates under independence correlation
- `A` `hasil/hasil_validasi_geeglm.csv` — Added numerical validation deltas against `geepack::geeglm()` and `glm()`
- `A` `hasil/hasil_waktu.csv` — Added runtime benchmark comparison CSV
- `A` `hasil/jack_pengaruh.tex` — Added generated LaTeX table of influential regions from jackknife fits
- `A` `hasil/jejak_iterasi_independence.csv` — Added per-iteration norm and step trace CSV
- `A` `hasil/konvergensi_qn.pdf` — Added PDF convergence plot for combined model M3
- `A` `hasil/konvergensi_quasi_newton.png` — Added PNG convergence plot of `max|U|` per iteration
- `A` `hasil/korelasi.tex` — Added generated LaTeX correlation matrix table
- `A` `hasil/laju_wilayah.pdf` — Added regional mean dengue rate bar plot across 27 areas
- `A` `hasil/logo_unpad.png` — Added Universitas Padjadjaran cover logo image
- `A` `hasil/model_gabungan.tex` — Added generated LaTeX regression table for combined model M3
- `A` `hasil/model_tunggal.tex` — Added generated LaTeX table for single-predictor models M1 and M2
- `A` `hasil/per_tahun.tex` — Added generated LaTeX annual summary table (2022–2024)
- `A` `hasil/qic.tex` — Added generated LaTeX dispersion-adjusted QIC comparison table
- `A` `hasil/replikasi_bootstrap.csv` — Added all 999 cluster bootstrap coefficient replications
- `A` `hasil/replikasi_jackknife.csv` — Added all 27 leave-one-cluster-out jackknife estimates
- `A` `hasil/resampling_ci.tex` — Added generated LaTeX table comparing 95% confidence intervals
- `A` `hasil/resampling_se.tex` — Added generated LaTeX table comparing standard errors across methods
- `A` `hasil/ringkasan_perbandingan.csv` — Added replication convergence summary CSV
- `A` `hasil/sebaran_resampling.pdf` — Added bootstrap and jackknife coefficient distribution plots
- `A` `hasil/tren_tahun.pdf` — Added annual dengue rate trend plot by regency/city and province
- `A` `hasil/vif.tex` — Added generated LaTeX multicollinearity (VIF) table
- `A` `hasil/waktu.tex` — Added generated LaTeX runtime benchmark table
- `A` `hasil/wilayah.tex` — Added generated LaTeX regional summary table
- `A` `keluaran/banding.txt` — Added console excerpt of sandwich vs resampling comparison
- `A` `keluaran/boot.txt` — Added console excerpt of cluster bootstrap output
- `A` `keluaran/data.txt` — Added console excerpt of data loading summary
- `A` `keluaran/eks.txt` — Added console excerpt of Quasi-Newton experiment output
- `A` `keluaran/jack.txt` — Added console excerpt of jackknife output
- `A` `keluaran/qn.txt` — Added console excerpt of Quasi-Newton estimation output
- `A` `keluaran/waktu.txt` — Added console excerpt of runtime benchmark output
- `A` `latexmkrc` — Added latexmk configuration file
- `A` `main.tex` — Added top-level LaTeX wrapper file
- `A` `output_analisis.txt` — Added full console log from `analisis_air_vs_sanitasi.R`

</details>
