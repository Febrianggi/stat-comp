# Comparison of Clean Drinking Water and Proper Sanitation Access Associations with Dengue Fever Incidence in West Java (2022–2024)

**English** · [Bahasa Indonesia](docs/README.id.md)

A regency/city panel analysis in West Java Province comparing whether access to proper drinking water or access to proper sanitation is more strongly and consistently associated with recorded Dengue Hemorrhagic Fever (DHF) case rates over 2022–2024. Modeling uses Poisson Generalized Estimating Equations (GEE) with a custom Quasi-Newton Broyden estimator implemented directly in R, validated against `geepack::geeglm()` and `stats::glm()`, and checked for inference consistency with cluster bootstrap and jackknife resampling.

**Interactive dashboard:** https://febrianggi.github.io/stat-comp/

**Key documents & data:** [Full Report (PDF)](en/report.pdf) · [Script Documentation (PDF)](en/script_documentation.pdf) · Indonesian originals: [Laporan](docs/laporan_script.pdf), [Dokumentasi Skrip](docs/dokumentasi_script.pdf) · [Dataset CSV](Data_Kelompok%207.csv) · [Data Dictionary](data/Kamus%20Data_Kelompok%207.csv) · [Changelog](docs/CHANGELOG.md)

---

## Key Findings

- **Opposite association directions in the combined model (M3).** After controlling for population density and annual patterns, a 1-standard-deviation increase in **proper sanitation access** (+15.81 percentage points) is associated with a **22.1% lower** dengue rate (IRR = 0.779; 95% CI 0.679–0.894; *p* < 0.001). Conversely, a 1-standard-deviation increase in **proper drinking water access** (+5.22 percentage points) is associated with a **39.5% higher** dengue rate (IRR = 1.395; 95% CI 1.046–1.861; *p* = 0.025).
- **Proper sanitation access is much more consistent.** The negative association for sanitation remains significant across all three inference methods—sandwich standard errors ($t_{26}$), 999-replication cluster bootstrap (98.8% negative), and leave-one-cluster-out jackknife (27/27 negative). In contrast, the jackknife interval for proper drinking water access includes zero ([−0.050, 0.643]) and its estimate is sensitive to dropping specific regions, especially Garut Regency.
- **No statistical evidence of a difference in association magnitude, but sanitation improves model fit more.** The difference between absolute coefficients per 1 standard deviation of 0.083 is not statistically significant (Wald *p* = 0.528; 95% bootstrap percentile CI [−0.150, 0.444]). Sanitation reduces QIC/φ₃ by 5.24 relative to M0, compared with 1.30 for water. The remaining distances to M3 are 8.43 and 12.37 respectively.
- **The Quasi-Newton Broyden estimator validates accurately.** All four models converge with $\max|\mathbf{U}| < 10^{-8}$ (12 iterations in the combined model), with maximum coefficient difference $1.18 \times 10^{-8}$ and sandwich standard error difference $1.24 \times 10^{-9}$ against `geepack::geeglm()`.

---

## Research Context

Dengue hemorrhagic fever (DHF) in West Java has fluctuated sharply. According to the West Java Province Health Profile, the provincial dengue rate fell from **74.10** per 100,000 population in 2022 (36,608 cases) to **38.76** in 2023 (19,328 cases), then surged to **122.00** in 2024 (**61,423 cases** in a single year). The burden across regions is also highly uneven: the highest three-year mean rate was recorded in **Sukabumi City** (283.28 per 100,000 population), whereas the lowest was in **Sukabumi Regency** (15.81 per 100,000 population).

*Aedes* mosquitoes breed in relatively clean standing water inside human-made containers (bathtubs, buckets, jars, and discarded containers). Improvements in proper drinking water and proper sanitation access are therefore frequently linked to dengue prevention and draw regional budget allocations. However, earlier empirical evidence is mixed:

- Households with proper drinking water access may still store water in containers when supply is intermittent, and in West Java the areas with the highest water access are generally dense high-risk cities (correlation between water access and log density $r = 0.620$).
- Proper sanitation is expected to reduce standing wastewater, though poorly maintained facilities can have the opposite effect.
- Earlier studies generally did not compare both indicators on an equivalent unit scale, relied on linear regression without a population *offset*, and did not test inference stability under a small number of clusters.

The practical question guiding this study: **when prevention budgets are constrained, which environmental indicator—proper drinking water access or proper sanitation access—is more strongly and consistently associated with lower dengue rates in West Java?**

---

## Problem Statement and Objectives

### Problem Statement

1. How does Poisson GEE estimation with Quasi-Newton Broyden behave when the starting point, tolerance, and iteration limit are varied, and how closely do the estimates match `geeglm()`?
2. What are the direction and magnitude of the associations between proper drinking water access, proper sanitation access, and dengue rates after accounting for population density and year?
3. Do the standardized association magnitudes of the two indicators differ statistically, and how do model fits compare under QIC?
4. How consistent are the associations of both indicators when uncertainty is computed using sandwich standard errors, cluster bootstrap, and jackknife resampling?

### Objectives

This study compares the associations of proper drinking water access and proper sanitation access with recorded dengue case rates across 27 regencies/cities in West Java (2022–2024) using Poisson GEE, covering convergence testing and numerical validation, measuring association direction and magnitude on a standardized scale, comparing model fit, and testing inference consistency across three cluster-based methods.

---

## Data and Scope

The dataset is a **balanced panel of 81 observations** (27 regencies/cities: 18 regencies and 9 cities × 3 years: 2022, 2023, 2024) with no missing values and no duplicates (`Data_Kelompok 7.csv`; column details in `data/Kamus Data_Kelompok 7.csv`).

| Variable | Role in Model | Data Source | Range (81 observations) |
|---|---|---|---|
| Dengue case count ($Y$) | Count response | West Java Province Health Profile 2022–2024 (Table 72, West Java Health Office) | 53 – 7,680 cases |
| Population ($N$) | Exposure, *offset* $\log(N)$ | BPS Statistics West Java | 206,000 – 5,682,300 people |
| Population density ($X_1$) | Control (standardized $\log X_1$, $Z_1$) | BPS Statistics West Java | 382 – 15,176 people/km² |
| Proper drinking water access ($X_2$) | Main predictor (standardized, $Z_2$; 1 SD = 5.22%) | Susenas, *West Java Province in Figures 2025* (Table 4.3.9) | 78.15% – 99.85% |
| Proper sanitation access ($X_3$) | Main predictor (standardized, $Z_3$; 1 SD = 15.81%) | Susenas, *West Java Province in Figures 2025* (Table 4.3.8) | 44.76% – 99.08% |
| Year | Year effect control (reference 2022) | — | 2022, 2023, 2024 |
| Regency/city code | Cluster identifier ($G = 27$) | BPS 4-digit regional code | 27 unique regions |

### Annual Trend Summary

| Year | Total Cases | Total Population | Rate per 100,000 | Mean Proper Water (%) | Mean Proper Sanitation (%) |
|---|---:|---:|---:|---:|---:|
| 2022 | 36,608 | 49,404,000 | 74.10 | 93.71 | 73.58 |
| 2023 | 19,328 | 49,860,200 | 38.76 | 94.13 | 75.07 |
| 2024 | 61,423 | 50,345,200 | 122.00 | 95.10 | 75.70 |

In total, **24 of 27 regions** follow the pattern of declining in 2023 and surging in 2024. Case variance reaches 1,834,950 (about 1,266 times the mean of 1,448.9), indicating substantial overdispersion. Multicollinearity checks yield a maximum VIF of **2.17** (< 5), allowing all three predictors to enter the same model simultaneously.

---

## Methodology

1. **Poisson GEE Model Specification.** Dengue incidence rate is modeled with a log *link*, *offset* $\log N_{it}$, and *independence* working correlation:
   $$\log\mu_{it} = \log N_{it} + \beta_0 + \beta_1 D_{2023,t} + \beta_2 D_{2024,t} + \beta_3 Z_{1,it} + \beta_4 Z_{2,it} + \beta_5 Z_{3,it}$$
   Four models are fitted on the exact same 81 rows: **M0** (baseline: year + density), **M1** (baseline + water), **M2** (baseline + sanitation), and **M3** (combined: water + sanitation). All continuous predictors are standardized so $\exp(\beta_j)$ is directly comparable as an *Incidence Rate Ratio* (IRR) per 1-standard-deviation increase.
2. **Quasi-Newton Broyden Estimation.** The estimating equation $\mathbf{U}(\boldsymbol\beta) = \mathbf{0}$ is solved iteratively using Broyden's inverse Jacobian update with *backtracking line search*, initial matrix $\mathbf{H}_0 = \mathbf{B}_0^{-1}$, a 100-iteration cap, and tolerance $\max|\mathbf{U}| \le 10^{-8}$ (on the internal scale). Because $\hat\phi \gg 1$ (426.9–505.6), inference relies on cluster *sandwich* standard errors rather than unadjusted Poisson standard errors.
3. **Small-Cluster Inference ($G = 27$).** Uncertainty in model M3 is compared across three approaches: (a) *sandwich* Wald test using a $t_{26}$ distribution, (b) 999-replication cluster *bootstrap* (`seed = 7007`), and (c) leave-one-cluster-out *jackknife* (27 fits) based on *pseudo-values* to simultaneously identify the most influential regions.
4. **Formal Comparison and Validation.** Equality of association magnitudes ($H_0: \beta_4 + \beta_5 = 0$) is tested with a Wald test and *bootstrap* percentile interval. Fit across the four models is compared using dispersion-adjusted QIC. Parameter estimates, *resampling* intervals, and runtimes are validated against `geepack::geeglm()` and `stats::glm()`.

---

## Summary of Results

### 1. Single-Predictor vs Combined Models

When entered separately, neither indicator shows a strong association: in **M1 (water only)**, IRR = 1.114 (95% CI 0.861–1.442; $p_{t_{26}} = 0.395$); in **M2 (sanitation only)**, IRR = 0.874 (95% CI 0.763–1.000; $p_{t_{26}} = 0.050$). When both enter together in **M3**, both associations sharpen in opposite directions:

| Coefficient (Model M3) | $\hat\beta$ | *Sandwich* SE | $p$ ($t_{26}$) | IRR | 95% IRR CI |
|---|---:|---:|---:|---:|---|
| Year 2023 (vs 2022) | −0.6618 | 0.1136 | < 0.001 | 0.516 | [0.409, 0.652] |
| Year 2024 (vs 2022) | 0.4431 | 0.1005 | < 0.001 | 1.558 | [1.267, 1.915] |
| log density ($Z_1$) | 0.2511 | 0.0989 | 0.017 | 1.285 | [1.049, 1.575] |
| Proper drinking water access ($Z_2$) | 0.3332 | 0.1402 | 0.025 | 1.395 | [1.046, 1.861] |
| Proper sanitation access ($Z_3$) | −0.2498 | 0.0670 | < 0.001 | 0.779 | [0.679, 0.894] |

In practical units, a **10-percentage-point** increase in proper sanitation access is associated with a dengue rate **0.854 times** as high (about **14.6% lower**).

### 2. Inference Consistency: *Sandwich*, Cluster *Bootstrap*, and *Jackknife*

All **999/999** *bootstrap* replications and **27/27** *jackknife* fits of model M3 converged.

| Coefficient ($\hat\beta$ scale) | Wald *Sandwich* ($t_{26}$) | 95% Percentile *Bootstrap* | *Jackknife* ($t_{26}$) |
|---|---|---|---|
| log density ($Z_1$) | [0.048, 0.454] | [0.015, 0.473] | [0.026, 0.493] |
| Proper drinking water access ($Z_2$) | [0.045, 0.621] | [0.062, 0.727] | **[−0.050, 0.643]** |
| Proper sanitation access ($Z_3$) | [−0.388, −0.112] | [−0.435, −0.058] | [−0.394, −0.072] |

- **Proper sanitation** remains consistently negative across all three methods (*jackknife* range −0.288 to −0.215; 98.8% of *bootstrap* replications negative).
- **Proper drinking water** loses significance under the *jackknife* interval and is far more sensitive to regional composition: dropping **Garut Regency** raises $\hat\beta_{Z_2}$ from 0.333 to 0.428, whereas $\hat\beta_{Z_3}$ barely moves (to −0.255).

### 3. Magnitude Comparison and Model Fit (QIC)

- Magnitude difference test ($|\hat\beta_{Z_2}| - |\hat\beta_{Z_3}| = 0.083$): *p* = 0.528 (Wald test), 95% *bootstrap* percentile CI [−0.150, 0.444] → insufficient evidence that the two magnitudes differ.
| Model | Distance to M3 (QICⱼ − QIC₃)/φ₃ | Gain over M0 (QIC₀ − QICⱼ)/φ₃ |
|---|---:|---:|
| M0 baseline | 13.67 | 0.00 |
| M1 water | 12.37 | 1.30 |
| M2 sanitation | 8.43 | 5.24 |
| M3 combined | 0.00 | 13.67 |

**Interval dictionary.** In the Quasi-Newton CSV, `rr_lower_z95` and `rr_upper_z95` use exp(β ± 1.96 SE). For sanitation the interval is 0.683–0.888. The model tables and dashboard use the same sandwich SE with a t critical value (26 df), giving 0.679–0.894. Bootstrap percentiles and jackknife intervals are separate.

### 4. Convergence Experiments and Numerical Validation

- **Algorithm experiments (M3):** zero starting values (28 iterations) and distant starting values (27 iterations) converge to the same solution as the default setting (12 iterations; difference $\le 9.86 \times 10^{-9}$). A loose tolerance of $10^{-4}$ stops earlier (8 iterations) with coefficient differences up to $6.97 \times 10^{-5}$, whereas a 3-iteration cap stops prior to convergence.
- **R package validation:** maximum coefficient difference against `geepack::geeglm()` is $1.18 \times 10^{-8}$ (M3: $1.12 \times 10^{-8}$, identical to `stats::glm()` MLE); maximum differences are $1.24 \times 10^{-9}$ for *sandwich* SE, $6.44 \times 10^{-10}$ for *bootstrap* SE, and $2.02 \times 10^{-8}$ for *jackknife* SE.
- **Computation time (M3):** single fit takes 25.9 ms (vs `geeglm()` 8.7 ms, ratio 3.0×), 999 *bootstrap* replications take 30.30 s (vs 9.79 s, 3.1×), and 27 *jackknife* replications take 650 ms (vs 240 ms, 2.7×).

---

## Conclusions and Limitations

### Conclusions

1. Under default settings, all Poisson GEE models converge with Quasi-Newton Broyden and match `geepack::geeglm()` within a maximum difference of $1.18 \times 10^{-8}$. Distant starting points increase iteration counts, loose tolerances reduce numerical precision, and a 3-iteration cap is insufficient.
2. In the combined model controlling for population density and year, a 1-SD increase in proper drinking water access is associated with a 1.395× higher dengue rate, while a 1-SD increase in proper sanitation access is associated with a 0.779× rate (22.1% lower).
3. Evidence is insufficient to conclude that the magnitudes of the two associations differ (*p* = 0.528; *bootstrap* CI includes zero). However, under QIC, the combined model fits best and the sanitation-only model outperforms the water-only model.
4. **Proper sanitation access is the more consistent indicator** linked to lower dengue rates across all three inference methods, whereas the positive association of drinking water access is sensitive to the inference method and regional composition. For regional dengue risk monitoring, sanitation is the more reliable indicator, while drinking water indicators should be paired with supply regularity, water-storage behavior, and larva-free indices (*Angka Bebas Jentik*).

### Limitations

- The data reflect **recorded cases** from Health Profiles, so regional differences in reporting completeness influence observed rates.
- The panel covers **27 clusters × 3 years**, meaning the cluster count for asymptotic inference is modest.
- Susenas indicators measure water source and sanitation facility types (and carry survey sampling error), not supply continuity, household water storage habits, or mosquito larvae presence. Climate variables (rainfall, temperature, humidity), poverty, and larva-free indices are not included.
- The analysis is **regional-aggregate and associative**, so results cannot be interpreted causally or transferred directly to the household level. Spatial dependence between neighboring regions is also not modeled here.

---

## How to Read the Dashboard

Select **Open dashboard** on the landing page for the [full dashboard](https://febrianggi.github.io/stat-comp/dashboard/). Select **Home** to return.

Choose a **Year** to compare provincial cases and rates per 100,000 residents. Select a region to follow its trend across the three years. The highlighted region carries over to **Trends**. The year in this opening view is independent of the **Year scope** filter. Use **Regions**, **GEE models** or **Open dashboard** to move between views.

Use the control pill in the top right (**ID / EN** and the circular moon/sun theme toggle) to switch language and theme. On the dashboard, the model card summarizes the core Combined Model M3 contrast (Proper Sanitation IRR 0.779 vs Proper Drinking Water IRR 1.395 per 1 SD), and five analytical tabs organize the exploration:

1. **Overview & Dengue Trends:** filter by **Year scope** (`2022–2024` or single year), **Region type** (Regencies or Cities), and **Highlight regency/city** to inspect any of the 27 regions alongside the 2022–2024 incidence trajectory chart, WASH and density scatter explorer, and clickable 27-region ranking bar chart.
2. **GEE Models & IRR:** inspect the standardized log-scale IRR forest plot (single-predictor M1/M2 vs combined M3), dispersion-adjusted QIC comparison and formal magnitude equality test, the **Model M3 Associative Scenario Calculator (Practical Units)** with sliders and quick presets (`+10 pp Sanitation`, `+5.22 pp Water (1 SD)`), and the interactive `M0`–`M3` parameter table.
3. **Resampling & Sensitivity:** explore all 999 cluster bootstrap replications (`Water vs Sanitation`, `|b| Difference`, `Density`), compare 95% confidence intervals across Sandwich ($t_{26}$), Bootstrap, and Jackknife, and inspect all 27 leave-one-cluster-out jackknife shifts sorted by **Sort by largest shift** or **Sort by BPS code**.
4. **Quasi-Newton & Validation:** trace `max |U(beta)|` convergence across iterations 0–12 against the `1e-8` tolerance line, review the 5 starting-value/tolerance/iteration experiments, verify coefficient and standard error parity against `geepack::geeglm()` and `stats::glm()`, and compare runtimes.
5. **Data Explorer:** search by region name or BPS code, filter by year or region type, sort all 81 panel observations, click any row to jump to its regional spotlight, and press **Download view as CSV** to export the filtered table.

URL query parameters preserve the active language, tab, model, and selected region.

---

## How to Reproduce the Analysis

### Local Dashboard Server

Because the dashboard loads `data/dashboard_data.json` via `fetch()`, serve the repository root over HTTP rather than opening HTML files directly (`file://`):

```bash
python -m http.server 8000
```

Open http://localhost:8000/ for the landing page and http://localhost:8000/dashboard/ for the dashboard. Stop the server with `Ctrl+C`.

### Prerequisites

- **R** (version 4.3 or later).
- Package `geepack` (used solely for validation and runtime benchmarking):
  ```r
  install.packages("geepack")
  ```

### Running from the Repository Root

1. **Run estimation, *resampling*, numerical experiments, and validation:**
   ```bash
   Rscript "kelompok 7_script.R"
   ```
   Output CSV tables and convergence plots are saved under `hasil/`, with sample console output recorded in `contoh_output.txt`.

2. **Run the full water vs sanitation comparison analysis (generates all `.tex` tables and report `.pdf` figures):**
   ```bash
   Rscript analisis_air_vs_sanitasi.R . hasil
   ```
   On success, the last console line prints `Selesai. Makro: 132` (example in `output_analisis.txt`) and all outputs are updated under `hasil/`.

3. **Compile the PDF report (optional, requires XeLaTeX):**
   ```bash
   xelatex laporan_script.tex
   ```

### English Versions of the Scripts and Documents

The folder `en/` holds English versions of both scripts and both documents. `en/group7_script.R` keeps the code of `kelompok 7_script.R` on the same line numbers, with English function names (`estimate_quasi_newton()`, `estimate_bootstrap()`, `estimate_jackknife()`, `compare_estimates()`, `read_data()`), comments, and messages. Its estimates match the Indonesian outputs in `hasil/`.

```bash
Rscript -e 'source("en/group7_script.R")'                 # writes CSV files and the convergence plot to en/results/
Rscript en/analysis_water_vs_sanitation.R . en/results    # English tables, figures, and numbers.tex
(cd en && latexmk -xelatex report.tex)                    # en/report.pdf
(cd en && latexmk -xelatex script_documentation.tex)      # en/script_documentation.pdf
```

On the dashboard, **Full Report (PDF)** and **Script Documentation** open the English PDFs when the page is in **EN** and the Indonesian PDFs in **ID**.

---

## Repository Structure

| File / Folder | Description |
|---|---|
| `index.html` & `dashboard/` | Interactive landing page and interactive bilingual dashboard (`dashboard/index.html`, `styles.css`, `app.js`) |
| `data/dashboard_data.json` | Verified JSON payload generated from `Data_Kelompok 7.csv` and `hasil/` outputs for the dashboard |
| `Data_Kelompok 7.csv` | Balanced 81-row panel dataset (27 West Java regencies/cities, 2022–2024) |
| `data/Kamus Data_Kelompok 7.csv` | Variable definitions, units, ranges, and data source notes |
| `kelompok 7_script.R` | Core Quasi-Newton Broyden Poisson GEE implementation, cluster *bootstrap*, *jackknife*, and validation |
| `analisis_air_vs_sanitasi.R` | Complete comparative analysis script (M0–M3, QIC, experiments, plots, and report tables) |
| `docs/laporan_script.pdf` / `.tex` / `.docx` | Full research report with LaTeX source and Word copy |
| `docs/dokumentasi_script.pdf` / `.tex` | Technical script documentation (functions, parameters, outputs, and examples) |
| `hasil/` | All generated CSV/TeX tables and PDF/PNG analysis figures |
| `en/` | English scripts (`group7_script.R`, `analysis_water_vs_sanitation.R`), report and script documentation (`.tex` + `.pdf`), results (`en/results/`), and example console output (`en/output/`) |
| `keluaran/` & `contoh_output.txt` & `output_analisis.txt` | Archived console outputs for reproducibility verification |
| [`docs/CHANGELOG.md`](docs/CHANGELOG.md) ([Bahasa Indonesia](docs/CHANGELOG.id.md)) | Commit-by-commit change history in English and Indonesian |
| [`LICENSE`](LICENSE) | MIT License for the code |

---

## Contributors

- Febrianggi Caesar Immanuel ([Febrianggi](https://github.com/Febrianggi))
- Muhammad Fadhli Alfarizi ([Muhamad-Fadhli-Alfarizi](https://github.com/Muhamad-Fadhli-Alfarizi))
- Gregorius Adiyatma Pradana ([gregopradana-ship-it](https://github.com/gregopradana-ship-it))
- Bijan Ramadhan Aditri ([bijanaditri-dotcom](https://github.com/bijanaditri-dotcom))

## License

The code in this repository is released under the [MIT License](LICENSE). Data, images, and libraries from other sources keep their own licenses and terms.
