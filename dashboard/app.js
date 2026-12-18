(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ------------------------------------------------------------------------
     Bilingual Dictionary (ID & EN) — zero em dashes
     ------------------------------------------------------------------------ */
  const I18N = {
    id: {
      page_title: "GEE Poisson DBD Jawa Barat (2022–2024) | Air Minum vs Sanitasi",
      skip_link: "Loncat ke konten utama",
      brand_title: "GEE Poisson DBD Jawa Barat",
      brand_sub: "27 Kabupaten/Kota (2022–2024) · Quasi-Newton Broyden",
      hero_title: "Air Minum Layak vs Sanitasi Layak pada Laju DBD Jawa Barat",
      hero_lead: "Analisis panel 27 kabupaten/kota (2022–2024, 81 observasi) menggunakan GEE Poisson dengan estimasi Quasi-Newton Broyden, bootstrap klaster 999 replikasi, dan jackknife hapus-satu-klaster.",
      link_report: "Laporan Lengkap (PDF)",
      link_repo: "Repositori GitHub",
      link_docs: "Dokumentasi Skrip",
      focal_title: "Model Gabungan M3: IRR per 1 SD",
      focal_tag: "IK 95% (t26)",
      lbl_sanitation: "Sanitasi Layak (Z3)",
      lbl_water: "Air Minum Layak (Z2)",
      focal_san_sub: "p < 0,001 · Konsisten di 3 metode",
      focal_wat_sub: "p = 0,025 · Sensitif pada jackknife",
      focal_foot: "Per +10 poin persen sanitasi layak berasosiasi dengan laju DBD 0,854x (-14,6%). Validasi terhadap geeglm: selisih maks 1,18e-8.",
      tab_overview: "Ringkasan & Tren DBD",
      tab_models: "Model GEE & IRR",
      tab_resampling: "Resampling & Sensitivitas",
      tab_computation: "Quasi-Newton & Validasi",
      tab_data: "Penjelajah Data",
      loading_text: "Memuat data analisis GEE Poisson Jawa Barat...",
      error_text: "Gagal memuat data dasbor (data/dashboard_data.json). Pastikan Anda membuka dasbor melalui server HTTP lokal (python -m http.server 8000), bukan langsung dari file://.",
      retry_btn: "Coba lagi",
      ctrl_year: "Periode tahun",
      ctrl_type: "Tipe wilayah",
      ctrl_region: "Sorot kabupaten/kota",
      opt_all_years: "Semua (2022–2024)",
      opt_all_types: "Semua (27 wilayah)",
      opt_kab: "Kabupaten (18)",
      opt_kota: "Kota (9)",
      chart_trend_title: "Lintasan Laju DBD 2022–2024",
      chart_trend_sub: "24 dari 27 wilayah mengikuti pola turun di 2023 lalu melonjak pada 2024. Klik garis wilayah untuk menyorot.",
      leg_prov: "Jawa Barat",
      leg_sel: "Wilayah terpilih",
      chart_scatter_title: "Hubungan Indikator WASH, Kepadatan, dan Laju DBD",
      chart_scatter_sub: "81 observasi panel diberi warna per tahun. Korelasi air dengan log kepadatan mencapai r = 0,620 (VIF maks 2,17).",
      sc_san: "Sanitasi vs Laju",
      sc_wat: "Air vs Laju",
      sc_den: "Kepadatan vs Air",
      sc_ws: "Air vs Sanitasi",
      chart_rank_title: "Peringkat 27 Kabupaten/Kota Jawa Barat",
      chart_rank_sub: "Klik batang wilayah untuk membuka profil lengkap dan sensitivitas jackknife di kartu sorotan atas.",
      rk_rate: "Laju / 100rb",
      rk_cases: "Total Kasus",
      rk_san: "Sanitasi (%)",
      rk_wat: "Air Minum (%)",
      forest_title: "Forest Plot IRR per 1 Simpangan Baku (Skala Log)",
      forest_sub: "Saat masuk terpisah (M1, M2) asosiasi lemah; saat digabung (M3) kedua indikator menguat ke arah berlawanan.",
      qic_title: "Kecocokan Model (QIC Terkoreksi Dispersi) & Uji Besaran",
      qic_sub: "Dibanding M0, sanitasi menurunkan QIC/φ₃ sebesar 5,24 dan air minum 1,30. Jarak yang tersisa terhadap M3 masing-masing 8,43 dan 12,37.",
      sim_title: "Kalkulator Implikasi Asosiatif Model M3 (Satuan Praktis)",
      sim_sub: "Hitung perubahan laju DBD relatif yang tersirat oleh koefisien M3 untuk perubahan akses sanitasi, akses air minum, dan kepadatan penduduk. Bersifat asosiatif, bukan prediksi kausal.",
      pre_san10: "+10 pp Sanitasi",
      pre_wat5: "+5,22 pp Air (1 SD)",
      pre_reset: "Reset",
      sl_san_lbl: "Perubahan akses sanitasi layak",
      sl_san_hint: "1 SD = 15,81 poin persen (beta = -0,2498)",
      sl_wat_lbl: "Perubahan akses air minum layak",
      sl_wat_hint: "1 SD = 5,22 poin persen (beta = +0,3332)",
      sl_den_lbl: "Faktor kepadatan penduduk",
      sl_den_hint: "1 SD log kepadatan = 3,03x lipat (beta = +0,2511)",
      coef_table_title: "Tabel Koefisien Estimasi GEE Poisson",
      boot_title: "Distribusi 999 Replikasi Bootstrap Klaster",
      boot_sub: "Seluruh 999/999 replikasi (seed = 7007) konvergen. Sanitasi negatif pada 98,8% sampel ulang; air positif pada 99,3%.",
      bt_both: "Air vs Sanitasi",
      bt_diff: "Selisih |b|",
      bt_kep: "Kepadatan",
      ci_title: "Perbandingan Interval Kepercayaan 95% (3 Metode)",
      ci_sub: "Sanitasi tetap signifikan di ketiga metode. Interval jackknife untuk air minum [-0,050, 0,643] memotong nol.",
      jack_title: "Sensitivitas Jackknife Hapus-Satu-Klaster (27 Kabupaten/Kota)",
      jack_sub: "Setiap titik menunjukkan estimasi beta saat satu kabupaten/kota dikeluarkan. Sanitasi rapat di bawah nol (-0,288 s.d. -0,215); air melonjak saat Kab. Garut dihapus.",
      jk_inf: "Urut pengaruh terbesar",
      jk_code: "Urut kode BPS",
      se_table_title: "Galat Baku & Bias: Sandwich, Bootstrap, Jackknife",
      se_table_sub: "Perbandingan kestabilan inferensi klaster kecil (G = 27) pada Model M3.",
      top_inf_title: "5 Wilayah Paling Berpengaruh (Jackknife)",
      top_inf_sub: "Perubahan estimasi koefisien (delta) relatif terhadap estimasi penuh M3.",
      conv_title: "Jejak Konvergensi Quasi-Newton Broyden (Model M3)",
      conv_sub: "Norma gradien terskala max|U(beta)| turun cepat dari 0,394 ke 2,94e-9 dalam 12 iterasi (batas toleransi 10^-8).",
      runtime_title: "Benchmark Waktu Komputasi (M3)",
      runtime_sub: "Implementasi R murni sekitar 2,7x hingga 3,1x waktu paket C/C++ geepack::geeglm() dengan akurasi identik hingga 10^-8.",
      exp_title: "Eksperimen Titik Awal, Toleransi, dan Batas Iterasi",
      exp_sub: "Pengujian sensitivitas solver Broyden pada Model M3 dibandingkan solusi bawaan.",
      val_title: "Validasi Numerik: Quasi-Newton Broyden vs geepack::geeglm() & stats::glm()",
      val_sub: "Seluruh estimasi koefisien dan galat baku sandwich pada Model M3 cocok hingga ketelitian 1,12e-8 dan 4,08e-10.",
      data_title: "Tabel Panel 81 Observasi (27 Kabupaten/Kota x 3 Tahun)",
      data_sub: "Klik judul kolom untuk mengurutkan. Klik baris wilayah untuk melompat ke profil wilayah di tab Ringkasan.",
      btn_csv: "Unduh tampilan sebagai CSV",
      dt_search_lbl: "Cari wilayah atau kode BPS",
      dict_title: "Kamus Variabel & Sumber Data",
      lim_title: "Keterbatasan & Catatan Interpretasi",
      footer_src: "Sumber data: Profil Kesehatan Provinsi Jawa Barat 2022–2024 (Tabel 72, Dinkes Jabar) & BPS Provinsi Jawa Barat Dalam Angka 2025 (Susenas Tabel 4.3.8 & 4.3.9).",
      ft_readme_id: "README (ID)",
      ft_readme_en: "README (EN)",
      ft_csv: "Dataset CSV",
      // Dynamic labels
      kpi_cases_all: "Total kasus DBD (2022–2024)",
      kpi_cases_yr: "Total kasus DBD",
      kpi_rate_lbl: "Laju provinsi per 100.000",
      kpi_range_lbl: "Rentang laju wilayah",
      kpi_disp_lbl: "Overdispersi & pola tahunan",
      kpi_disp_sub: "Rasio ragam/rata-rata kasus 1.266x; 24/27 wilayah turun 2023 lalu naik 2024.",
      dip_yes: "Pola turun 2023 -> lonjak 2024",
      dip_no: "Pola tahunan berbeda",
      spot_rate_k: "Rata-rata laju (3 thn)",
      spot_wash_k: "Air minum / Sanitasi",
      spot_den_k: "Kepadatan rata-rata",
      spot_jk_k: "Pengaruh Jackknife (delta)",
      spot_note_tpl: "Kode BPS {code} ({type}). Kasus tercatat: {c22} (2022), {c23} (2023), {c24} (2024). Jika wilayah ini dihapus dari M3, koefisien air bergeser {da} dan sanitasi {ds}.",
      mag_head: "Uji kesamaan besar asosiasi (H0: |beta_air| = |beta_sanitasi|)",
      mag_body: "Selisih besar koefisien per 1 SD = 0,083 (SE = 0,130, t = 0,64, p = 0,528; IK persentil bootstrap 95%: [-0,150, 0,444], air lebih besar di 71,4% replikasi). Belum cukup bukti statistik bahwa besaran keduanya berbeda, tetapi sanitasi jauh lebih konsisten dan menurunkan QIC lebih banyak.",
      sim_irr_lbl: "Rasio laju gabungan tersirat (IRR)",
      sim_caveat: "Dihitung langsung dari beta M3 (sanitasi -0,2498 / 15,81 pp, air +0,3332 / 5,22 pp, log kepadatan +0,2511 / 1,107). Angka ini menggambarkan asosiasi antarwilayah, bukan efek kausal intervensi.",
      sim_s_part: "Faktor Sanitasi",
      sim_w_part: "Faktor Air Minum",
      sim_d_part: "Faktor Kepadatan",
      mod_names: {
        M0: "M0 Dasar (Tahun + log Kepadatan)",
        M1: "M1 Air Minum (M0 + Z2 Air)",
        M2: "M2 Sanitasi (M0 + Z3 Sanitasi)",
        M3: "M3 Gabungan (M0 + Z2 Air + Z3 Sanitasi)",
      },
      terms: {
        "(Intercept)": "Intersep",
        tahun2023: "Tahun 2023 (vs 2022)",
        tahun2024: "Tahun 2024 (vs 2022)",
        z_kep: "log Kepadatan (Z1)",
        z_air: "Air Minum Layak (Z2)",
        z_san: "Sanitasi Layak (Z3)",
      },
      exp_names: {
        bawaan: "Bawaan (tol 1e-8, maxit 100)",
        awal_nol: "Titik awal nol (beta0 = 0)",
        awal_jauh: "Titik awal jauh (-5, 1, ..., 1)",
        tol_longgar: "Toleransi longgar (tol = 1e-4)",
        maxit_3: "Batas iterasi 3 (maxit = 3)",
      },
      exp_status: {
        konvergen: "Konvergen",
        "batas iterasi tercapai": "Batas iterasi tercapai",
      },
      rt_names: {
        single: "Satu fit independence (ms)",
        bootstrap: "Bootstrap 999 replikasi (detik)",
        jackknife: "Jackknife 27 replikasi (ms)",
      },
      col_term: "Koefisien",
      col_region: "Kabupaten / Kota",
      col_year: "Tahun",
      col_cases: "Kasus",
      col_pop: "Penduduk",
      col_rate: "Laju / 100rb",
      col_den: "Kepadatan",
      col_wat: "Air (%)",
      col_san: "Sanitasi (%)",
      showing_rows: "Menampilkan {n} dari 81 observasi panel",
      empty_rows: "Tidak ada observasi yang cocok dengan filter saat ini.",
      reset_filters: "Reset filter",
      dict_rows: [
        ["jumlah_kasus (Y)", "Respons cacah", "Jumlah kasus DBD tercatat (Tabel 72 Profil Kesehatan Jabar 2022–2024). Rentang 53–7.680."],
        ["jumlah_penduduk (N)", "Offset log(N)", "Jumlah penduduk BPS Jawa Barat (jiwa). Rentang 206.000–5.682.300."],
        ["kepadatan_penduduk (X1)", "Kontrol (Z1)", "Kepadatan penduduk (jiwa/km2), ditransformasi log lalu distandardisasi (1 SD = 1,107 atau 3,03x)."],
        ["persen_air_minum_layak (X2)", "Prediktor (Z2)", "Persentase rumah tangga berakses air minum layak (Susenas Tabel 4.3.9; 1 SD = 5,22 pp)."],
        ["persen_sanitasi_layak (X3)", "Prediktor (Z3)", "Persentase rumah tangga berakses sanitasi layak (Susenas Tabel 4.3.8; 1 SD = 15,81 pp)."],
        ["kode_kabupaten_kota", "ID Klaster (G=27)", "Kode wilayah BPS 4 digit (18 kabupaten dan 9 kota, masing-masing 3 tahun)."],
      ],
      lims: [
        "<strong>Kasus tercatat (surveilans):</strong> Data berasal dari Profil Kesehatan Dinkes, sehingga perbedaan kelengkapan pelaporan antarwilayah dapat memengaruhi laju yang teramati.",
        "<strong>Jumlah klaster kecil (G = 27):</strong> Inferensi asimtotik memerlukan kehati-hatian; karena itu studi ini memakai t26, bootstrap klaster 999 replikasi, dan jackknife.",
        "<strong>Indikator akses fisik:</strong> Susenas mencatat jenis sumber air dan fasilitas sanitasi, belum menangkap kontinuitas pasokan air, kebiasaan menampung air di wadah, iklim, maupun Angka Bebas Jentik (ABJ).",
        "<strong>Agregat dan asosiatif:</strong> Hasil menggambarkan asosiasi tingkat kabupaten/kota dan tidak dapat ditafsirkan sebagai hubungan sebab-akibat atau langsung diturunkan ke tingkat rumah tangga.",
      ],
      rs_kpis: [
        { k: "Konvergensi Resampling", v: "999 / 27", s: "100% bootstrap (999/999) dan jackknife (27/27) berhasil konvergen.", t: "cmp" },
        { k: "Konsistensi Sanitasi (Z3)", v: "98,8% negatif", s: "Signifikan di sandwich, bootstrap [-0,435, -0,058], dan jackknife (27/27 negatif).", t: "san" },
        { k: "Sensitivitas Air Minum (Z2)", v: "[-0,050, 0,643]", s: "IK 95% jackknife memotong nol; sangat peka terhadap penghapusan Kab. Garut.", t: "wat" },
        { k: "Wilayah Paling Berpengaruh", v: "Kab. Garut", s: "Menghapus Garut menaikkan beta air dari 0,333 ke 0,428 (+0,095); sanitasi hanya bergeser -0.005.", t: "dng" },
      ],
      cp_kpis: [
        { k: "Iterasi Broyden (M3)", v: "12 iterasi", s: "Norma akhir max|U| = 2,94e-9 (< toleransi 1e-8).", t: "cmp" },
        { k: "Selisih Koefisien vs geeglm", v: "1,18e-8", s: "Maksimum di seluruh M0–M3 (M3: 1,12e-8, identik dengan MLE glm).", t: "san" },
        { k: "Selisih SE Sandwich vs geeglm", v: "1,24e-9", s: "M3: 4,08e-10; SE bootstrap 6,44e-10; SE jackknife 2,02e-8.", t: "wat" },
        { k: "Rasio Waktu Komputasi", v: "2,7x – 3,1x", s: "Implementasi R murni 25,9 ms vs geeglm 8,7 ms per fit (median 100 ulangan).", t: "dng" },
      ],
    },
    en: {
      page_title: "West Java Dengue Poisson GEE (2022–2024) | Drinking Water vs Sanitation",
      skip_link: "Skip to main content",
      brand_title: "West Java Dengue Poisson GEE",
      brand_sub: "27 Regencies/Cities (2022–2024) · Quasi-Newton Broyden",
      hero_title: "Proper Drinking Water vs Proper Sanitation on West Java Dengue Rates",
      hero_lead: "A balanced panel analysis of 27 West Java regencies and cities (2022–2024, 81 observations) using custom Quasi-Newton Broyden Poisson GEE, 999-replication cluster bootstrap, and leave-one-cluster-out jackknife.",
      link_report: "Full Report (PDF)",
      link_repo: "GitHub Repository",
      link_docs: "Script Documentation",
      focal_title: "Combined Model M3: IRR per 1 SD",
      focal_tag: "95% CI (t26)",
      lbl_sanitation: "Proper Sanitation (Z3)",
      lbl_water: "Proper Drinking Water (Z2)",
      focal_san_sub: "p < 0.001 · Consistent across all 3 methods",
      focal_wat_sub: "p = 0.025 · Sensitive under jackknife",
      focal_foot: "Each +10 percentage points in proper sanitation associates with a 0.854x dengue rate (-14.6%). Max delta vs geeglm: 1.18e-8.",
      tab_overview: "Overview & Dengue Trends",
      tab_models: "GEE Models & IRR",
      tab_resampling: "Resampling & Sensitivity",
      tab_computation: "Quasi-Newton & Validation",
      tab_data: "Data Explorer",
      loading_text: "Loading West Java Poisson GEE analysis data...",
      error_text: "Could not load dashboard data (data/dashboard_data.json). Please serve the repository over HTTP (python -m http.server 8000) rather than opening file:// directly.",
      retry_btn: "Retry",
      ctrl_year: "Year scope",
      ctrl_type: "Region type",
      ctrl_region: "Highlight regency/city",
      opt_all_years: "All (2022–2024)",
      opt_all_types: "All (27 regions)",
      opt_kab: "Regencies (18)",
      opt_kota: "Cities (9)",
      chart_trend_title: "Dengue Incidence Trajectory 2022–2024",
      chart_trend_sub: "24 of 27 regions follow the dip in 2023 and sharp surge in 2024. Click any regional line to spotlight it.",
      leg_prov: "West Java overall",
      leg_sel: "Selected region",
      chart_scatter_title: "WASH Indicators, Population Density, and Dengue Rate",
      chart_scatter_sub: "All 81 panel observations colored by year. Drinking water correlates strongly with log density (r = 0.620; max VIF = 2.17).",
      sc_san: "Sanitation vs Rate",
      sc_wat: "Water vs Rate",
      sc_den: "Density vs Water",
      sc_ws: "Water vs Sanitation",
      chart_rank_title: "Ranking of 27 West Java Regencies and Cities",
      chart_rank_sub: "Click any regional bar to inspect its full 3-year profile and jackknife influence in the spotlight card above.",
      rk_rate: "Rate / 100k",
      rk_cases: "Total Cases",
      rk_san: "Sanitation (%)",
      rk_wat: "Water (%)",
      forest_title: "Standardized IRR Forest Plot per 1 SD (Log Scale)",
      forest_sub: "Entered separately (M1, M2) both indicators appear weak; combined in M3 they sharpen in opposite directions.",
      qic_title: "Model Fit (Dispersion-Adjusted QIC) & Magnitude Test",
      qic_sub: "Sanitation reduces QIC/φ₃ by 5.24 relative to M0, compared with 1.30 for water. The remaining distances to M3 are 8.43 and 12.37 respectively.",
      sim_title: "Model M3 Associative Scenario Calculator (Practical Units)",
      sim_sub: "Compute the model-implied relative dengue rate multiplier for practical shifts in sanitation, drinking water, and population density. Associative only, not a causal forecast.",
      pre_san10: "+10 pp Sanitation",
      pre_wat5: "+5.22 pp Water (1 SD)",
      pre_reset: "Reset",
      sl_san_lbl: "Proper sanitation access change",
      sl_san_hint: "1 SD = 15.81 percentage points (beta = -0.2498)",
      sl_wat_lbl: "Proper drinking water access change",
      sl_wat_hint: "1 SD = 5.22 percentage points (beta = +0.3332)",
      sl_den_lbl: "Population density multiplier",
      sl_den_hint: "1 SD log density = 3.03x factor (beta = +0.2511)",
      coef_table_title: "Poisson GEE Parameter Estimates Table",
      boot_title: "999 Cluster Bootstrap Replications Distribution",
      boot_sub: "All 999/999 replications (seed = 7007) converged. Sanitation is negative in 98.8% of resamples; drinking water is positive in 99.3%.",
      bt_both: "Water vs Sanitation",
      bt_diff: "|b| Difference",
      bt_kep: "Density",
      ci_title: "95% Confidence Interval Comparison (3 Inference Methods)",
      ci_sub: "Sanitation stays strictly below zero across all three methods. Drinking water jackknife CI [-0.050, 0.643] crosses zero.",
      jack_title: "Leave-One-Cluster-Out Jackknife Sensitivity (27 Regions)",
      jack_sub: "Each dot shows the re-estimated beta when one regency/city is omitted. Sanitation stays tightly negative (-0.288 to -0.215); water jumps when Garut Regency is dropped.",
      jk_inf: "Sort by largest shift",
      jk_code: "Sort by BPS code",
      se_table_title: "Standard Errors & Bias: Sandwich, Bootstrap, Jackknife",
      se_table_sub: "Small-cluster (G = 27) inference comparison on Combined Model M3.",
      top_inf_title: "Top 5 Most Influential Regions (Jackknife)",
      top_inf_sub: "Coefficient shift (delta) relative to the full-sample M3 estimate.",
      conv_title: "Quasi-Newton Broyden Convergence Trace (Model M3)",
      conv_sub: "Scaled estimating-equation norm max|U(beta)| drops from 0.394 to 2.94e-9 in 12 iterations (tolerance 10^-8).",
      runtime_title: "Computation Runtime Benchmark (M3)",
      runtime_sub: "Pure R implementation runs 2.7x to 3.1x slower than compiled geepack::geeglm() while matching estimates to 10^-8.",
      exp_title: "Starting Value, Tolerance, and Iteration Limit Experiments",
      exp_sub: "Numerical sensitivity tests of the Broyden solver on Model M3 relative to the default solution.",
      val_title: "Numerical Validation: Quasi-Newton Broyden vs geepack::geeglm() & stats::glm()",
      val_sub: "Every coefficient and sandwich standard error in Model M3 matches within 1.12e-8 and 4.08e-10.",
      data_title: "Balanced 81-Observation Panel Table (27 Regions x 3 Years)",
      data_sub: "Click column headers to sort. Click any row to jump to that region's spotlight profile in Overview.",
      btn_csv: "Download view as CSV",
      dt_search_lbl: "Search region name or BPS code",
      dict_title: "Variable Dictionary & Data Sources",
      lim_title: "Methodological Limitations & Caveats",
      footer_src: "Data sources: West Java Province Health Profile 2022–2024 (Table 72, West Java Health Office) & BPS West Java in Figures 2025 (Susenas Tables 4.3.8 & 4.3.9).",
      ft_readme_id: "README (ID)",
      ft_readme_en: "README (EN)",
      ft_csv: "Dataset CSV",
      kpi_cases_all: "Total dengue cases (2022–2024)",
      kpi_cases_yr: "Total dengue cases",
      kpi_rate_lbl: "Provincial rate per 100,000",
      kpi_range_lbl: "Regional rate span",
      kpi_disp_lbl: "Overdispersion & annual pattern",
      kpi_disp_sub: "Case variance-to-mean ratio is 1,266x; 24/27 regions dip in 2023 and surge in 2024.",
      dip_yes: "2023 dip -> 2024 surge",
      dip_no: "Different annual path",
      spot_rate_k: "3-year mean rate",
      spot_wash_k: "Water / Sanitation",
      spot_den_k: "Mean density",
      spot_jk_k: "Jackknife shift (delta)",
      spot_note_tpl: "BPS code {code} ({type}). Recorded cases: {c22} (2022), {c23} (2023), {c24} (2024). Dropping this cluster from M3 shifts water beta by {da} and sanitation by {ds}.",
      mag_head: "Magnitude equality test (H0: |beta_water| = |beta_sanitation|)",
      mag_body: "Absolute 1-SD magnitude gap = 0.083 (SE = 0.130, t = 0.64, p = 0.528; 95% bootstrap percentile CI: [-0.150, 0.444], water larger in 71.4% of resamples). Evidence is insufficient to claim different magnitudes, yet sanitation is far more consistent and improves QIC more.",
      sim_irr_lbl: "Implied combined rate ratio (IRR)",
      sim_caveat: "Computed directly from M3 coefficients (sanitation -0.2498 per 15.81 pp, water +0.3332 per 5.22 pp, log density +0.2511 per 1.107). Represents cross-regional association, not a causal intervention effect.",
      sim_s_part: "Sanitation Factor",
      sim_w_part: "Water Factor",
      sim_d_part: "Density Factor",
      mod_names: {
        M0: "M0 Baseline (Year + log Density)",
        M1: "M1 Drinking Water (M0 + Z2 Water)",
        M2: "M2 Sanitation (M0 + Z3 Sanitation)",
        M3: "M3 Combined (M0 + Z2 Water + Z3 Sanitation)",
      },
      terms: {
        "(Intercept)": "Intercept",
        tahun2023: "Year 2023 (vs 2022)",
        tahun2024: "Year 2024 (vs 2022)",
        z_kep: "log Density (Z1)",
        z_air: "Proper Drinking Water (Z2)",
        z_san: "Proper Sanitation (Z3)",
      },
      exp_names: {
        bawaan: "Default (tol 1e-8, maxit 100)",
        awal_nol: "Zero start (beta0 = 0)",
        awal_jauh: "Distant start (-5, 1, ..., 1)",
        tol_longgar: "Loose tolerance (tol = 1e-4)",
        maxit_3: "3-iteration cap (maxit = 3)",
      },
      exp_status: {
        konvergen: "Converged",
        "batas iterasi tercapai": "Iteration limit reached",
      },
      rt_names: {
        single: "Single independence fit (ms)",
        bootstrap: "999 bootstrap replications (s)",
        jackknife: "27 jackknife replications (ms)",
      },
      col_term: "Coefficient",
      col_region: "Regency / City",
      col_year: "Year",
      col_cases: "Cases",
      col_pop: "Population",
      col_rate: "Rate / 100k",
      col_den: "Density",
      col_wat: "Water (%)",
      col_san: "Sanitation (%)",
      showing_rows: "Showing {n} of 81 panel observations",
      empty_rows: "No observations match the active filter.",
      reset_filters: "Reset filters",
      dict_rows: [
        ["jumlah_kasus (Y)", "Count response", "Recorded dengue cases (Table 72, West Java Health Profile 2022–2024). Range 53–7,680."],
        ["jumlah_penduduk (N)", "Offset log(N)", "Population from BPS Statistics West Java (people). Range 206,000–5,682,300."],
        ["kepadatan_penduduk (X1)", "Control (Z1)", "Population density (people/km2), log-transformed and standardized (1 SD = 1.107 or 3.03x)."],
        ["persen_air_minum_layak (X2)", "Predictor (Z2)", "Households with proper drinking water access (Susenas Table 4.3.9; 1 SD = 5.22 pp)."],
        ["persen_sanitasi_layak (X3)", "Predictor (Z3)", "Households with proper sanitation access (Susenas Table 4.3.8; 1 SD = 15.81 pp)."],
        ["kode_kabupaten_kota", "Cluster ID (G=27)", "4-digit BPS regional code (18 regencies and 9 cities, 3 years each)."],
      ],
      lims: [
        "<strong>Recorded surveillance cases:</strong> Counts come from Provincial Health Profiles, so regional reporting completeness affects observed rates.",
        "<strong>Modest cluster count (G = 27):</strong> Asymptotic sandwich inference needs caution; t26 critical values, 999 cluster bootstrap, and jackknife are reported together.",
        "<strong>Physical access proxies:</strong> Susenas measures water source and sanitation facility types, not supply continuity, household water-storage behavior, climate, or mosquito larva indices.",
        "<strong>Aggregate and associative:</strong> Findings describe regency/city-level associations and cannot be read causally or applied directly to individual households.",
      ],
      rs_kpis: [
        { k: "Resampling Convergence", v: "999 / 27", s: "100% of bootstrap (999/999) and jackknife (27/27) fits converged cleanly.", t: "cmp" },
        { k: "Sanitation Consistency (Z3)", v: "98.8% negative", s: "Significant under sandwich, bootstrap [-0.435, -0.058], and jackknife (27/27 negative).", t: "san" },
        { k: "Water Sensitivity (Z2)", v: "[-0.050, 0.643]", s: "Jackknife 95% CI includes zero; strongly sensitive to omitting Garut Regency.", t: "wat" },
        { k: "Most Influential Region", v: "Kab. Garut", s: "Omitting Garut shifts water beta from 0.333 to 0.428 (+0.095); sanitation moves only -0.005.", t: "dng" },
      ],
      cp_kpis: [
        { k: "Broyden Iterations (M3)", v: "12 iterations", s: "Final scaled norm max|U| = 2.94e-9 (tolerance 1e-8).", t: "cmp" },
        { k: "Max Coef Delta vs geeglm", v: "1.18e-8", s: "Across all models M0–M3 (M3: 1.12e-8, identical to glm MLE).", t: "san" },
        { k: "Max Sandwich SE Delta", v: "1.24e-9", s: "M3: 4.08e-10; bootstrap SE 6.44e-10; jackknife SE 2.02e-8.", t: "wat" },
        { k: "Runtime Ratio vs geeglm", v: "2.7x – 3.1x", s: "Pure R single fit takes 25.9 ms vs geeglm 8.7 ms (median of 100 runs).", t: "dng" },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     App State & URL Sync
     ------------------------------------------------------------------------ */
  const params = new URLSearchParams(location.search);
  const state = {
    data: null,
    lang: params.get("lang") === "en" ? "en" : "id",
    theme: localStorage.getItem("statcomp_theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    tab: ["overview", "models", "resampling", "computation", "data"].includes(params.get("tab")) ? params.get("tab") : "overview",
    ovYear: "all",
    ovType: "all",
    region: params.get("region") || "3272", // Kota Sukabumi (highest mean rate)
    scatter: "san_rate",
    rankMetric: "rate",
    model: ["M0", "M1", "M2", "M3"].includes(params.get("model")) ? params.get("model") : "M3",
    bootVar: "both",
    jackSort: "influence",
    dtSearch: "",
    dtYear: "all",
    dtType: "all",
    dtSortKey: "rate",
    dtSortDir: "desc",
  };

  const T = () => I18N[state.lang];
  // Localize display values only. CSV, query parameters and slider values stay numeric.
  const formats = new Map();
  function fmtDec(n, d = 2) {
    const key = state.lang + d;
    if (!formats.has(key)) formats.set(key, new Intl.NumberFormat(state.lang === "id" ? "id-ID" : "en-US", {
      minimumFractionDigits: d, maximumFractionDigits: d
    }));
    return formats.get(key).format(n);
  }
  const fmtValue = n => n.toLocaleString(state.lang === "id" ? "id-ID" : "en-US");
  const fmtInt = n => fmtDec(n, 0);
  const fmtSigned = (n, d = 3) => (n >= 0 ? "+" : "") + fmtDec(n, d);
  const fmtP = p => p < 0.001 ? "< " + fmtDec(0.001, 3) : fmtDec(p, 3);
  const fmtSci = x => {
    if (x === 0) return "0";
    const e = Math.floor(Math.log10(Math.abs(x)));
    const m = x / Math.pow(10, e);
    return `${fmtDec(m, 2)}e${e}`;
  };

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function syncURL() {
    const u = new URL(location.href);
    u.searchParams.set("lang", state.lang);
    u.searchParams.set("tab", state.tab);
    u.searchParams.set("model", state.model);
    u.searchParams.set("region", state.region);
    $(".home-link").href = "../?lang=" + state.lang + "&region=" + encodeURIComponent(state.region);
    history.replaceState(null, "", u);
  }

  /* ------------------------------------------------------------------------
     SVG & Tooltip Helpers
     ------------------------------------------------------------------------ */
  function svgEl(tag, attrs = {}, text = null) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v != null) el.setAttribute(k, String(v));
    }
    if (text != null) el.textContent = text;
    return el;
  }

  const tooltip = $("#chart-tooltip");
  function showTip(ev, title, rows) {
    tooltip.innerHTML = "";
    const st = document.createElement("strong");
    st.textContent = title;
    tooltip.appendChild(st);
    for (const [k, v] of rows) {
      const row = document.createElement("div");
      row.className = "tt-row";
      const spK = document.createElement("span");
      spK.className = "tt-k";
      spK.textContent = k;
      const spV = document.createElement("span");
      spV.className = "tt-v";
      spV.textContent = v;
      row.append(spK, spV);
      tooltip.appendChild(row);
    }
    tooltip.hidden = false;
    moveTip(ev);
  }
  function moveTip(ev) {
    if (tooltip.hidden) return;
    const pad = 14;
    const w = tooltip.offsetWidth;
    const h = tooltip.offsetHeight;
    let x = ev.clientX + pad;
    let y = ev.clientY - h / 2;
    if (x + w > innerWidth - 10) x = ev.clientX - w - pad;
    if (y < 10) y = 10;
    if (y + h > innerHeight - 10) y = innerHeight - h - 10;
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }
  function hideTip() { tooltip.hidden = true; }

  /* ------------------------------------------------------------------------
     Hero Focal IRR Contrast Scale SVG
     ------------------------------------------------------------------------ */
  function renderHeroAxis() {
    const box = $("#hero-irr-svg");
    const W = 440, H = 76;
    const padL = 22, padR = 22;
    const logMin = Math.log(0.55), logMax = Math.log(2.05);
    const sx = v => padL + ((Math.log(v) - logMin) / (logMax - logMin)) * (W - padL - padR);

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    // Axis rail
    svg.appendChild(svgEl("line", { x1: padL, y1: 52, x2: W - padR, y2: 52, stroke: "rgba(186,214,207,0.28)", "stroke-width": 1.2 }));
    // Null IRR = 1.0 line
    const x1 = sx(1.0);
    svg.appendChild(svgEl("line", { x1: x1, y1: 6, x2: x1, y2: 56, stroke: "#F6FBF9", "stroke-width": 1.4, "stroke-dasharray": "3 3", opacity: 0.75 }));
    for (const tick of [0.6, 0.8, 1.0, 1.4, 1.8]) {
      const tx = sx(tick);
      svg.appendChild(svgEl("line", { x1: tx, y1: 52, x2: tx, y2: 57, stroke: "rgba(186,214,207,0.45)", "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x: tx, y: 70, "text-anchor": "middle", fill: tick === 1 ? "#FFFFFF" : "#9FBCB4", "font-size": 10.5, "font-family": "JetBrains Mono, monospace" }, `${fmtDec(tick, 1)}x`));
    }
    if (!state.data) return;
    const [san, water] = ["z_san", "z_air"].map(term => state.data.models.M3.coefs.find(c => c.term === term));
    $$(".focal-val").forEach((el, i) => {
      const irr = [san, water][i].irr;
      el.innerHTML = `${fmtDec(irr, 3)} <span class="focal-pct">(${fmtSigned((irr - 1) * 100, 1)}%)</span>`;
    });
    // Sanitation CI [0.679, 0.894], est 0.779
    svg.appendChild(svgEl("line", { x1: sx(san.irr_lo), y1: 18, x2: sx(san.irr_hi), y2: 18, stroke: "#34D399", "stroke-width": 3.2, "stroke-linecap": "round" }));
    svg.appendChild(svgEl("circle", { cx: sx(san.irr), cy: 18, r: 5, fill: "#34D399", stroke: "#0B1716", "stroke-width": 1.5 }));
    svg.appendChild(svgEl("text", { x: sx(san.irr_lo) - 6, y: 21, "text-anchor": "end", fill: "#34D399", "font-size": 10.5, "font-weight": 700 }, "Z3"));

    // Water CI [1.046, 1.861], est 1.395
    svg.appendChild(svgEl("line", { x1: sx(water.irr_lo), y1: 36, x2: sx(water.irr_hi), y2: 36, stroke: "#54B4F0", "stroke-width": 3.2, "stroke-linecap": "round" }));
    svg.appendChild(svgEl("circle", { cx: sx(water.irr), cy: 36, r: 5, fill: "#54B4F0", stroke: "#0B1716", "stroke-width": 1.5 }));
    svg.appendChild(svgEl("text", { x: sx(water.irr_hi) + 6, y: 39, "text-anchor": "start", fill: "#54B4F0", "font-size": 10.5, "font-weight": 700 }, "Z2"));

    box.replaceChildren(svg);
  }

  /* ------------------------------------------------------------------------
     TAB 1: OVERVIEW & TRENDS
     ------------------------------------------------------------------------ */
  function populateRegionSelect() {
    const sel = $("#ov-region");
    sel.innerHTML = "";
    for (const r of state.data.regions) {
      const opt = document.createElement("option");
      opt.value = r.code;
      opt.textContent = `${r.name} (${fmtDec(r.mean_rate, 1)} / ${fmtInt(100000)})`;
      sel.appendChild(opt);
    }
    sel.value = state.region;
  }

  function getFilteredPanel() {
    return state.data.panel.filter(r =>
      (state.ovYear === "all" || String(r.year) === state.ovYear) &&
      (state.ovType === "all" || r.type === state.ovType)
    );
  }

  function renderOverview() {
    const d = state.data;
    const t = T();
    const filtered = getFilteredPanel();

    // KPIs
    const totalCases = filtered.reduce((a, b) => a + b.cases, 0);
    const totalPop = filtered.reduce((a, b) => a + b.population, 0);
    const aggRate = totalPop > 0 ? (1e5 * totalCases / totalPop) : 0;

    // Region-level metrics under active filters
    const byCode = new Map();
    for (const r of filtered) {
      if (!byCode.has(r.code)) byCode.set(r.code, []);
      byCode.get(r.code).push(r);
    }
    const regStats = [...byCode.values()].map(arr => ({
      code: arr[0].code,
      name: arr[0].name,
      short: arr[0].short,
      type: arr[0].type,
      cases: arr.reduce((a, b) => a + b.cases, 0),
      rate: arr.reduce((a, b) => a + b.rate, 0) / arr.length,
      water: arr.reduce((a, b) => a + b.water, 0) / arr.length,
      sanitation: arr.reduce((a, b) => a + b.sanitation, 0) / arr.length,
    }));
    regStats.sort((a, b) => b.rate - a.rate);
    const hi = regStats[0];
    const lo = regStats[regStats.length - 1];

    const kpiData = [
      {
        tone: "dng",
        lbl: state.ovYear === "all" ? t.kpi_cases_all : `${t.kpi_cases_yr} (${state.ovYear})`,
        val: fmtInt(totalCases),
        sub: state.ovYear === "all"
          ? d.annual.map(a => `${a.year}: ${fmtInt(a.cases)}`).join(" · ")
          : `${regStats.length} ${state.lang === "id" ? "wilayah terpilih" : "selected regions"}`,
      },
      {
        tone: "wat",
        lbl: t.kpi_rate_lbl,
        val: fmtDec(aggRate, 2),
        sub: d.annual.map(a => `${a.year}: ${fmtDec(a.rate)}`).join(" · "),
      },
      {
        tone: "san",
        lbl: t.kpi_range_lbl,
        val: `${fmtDec(lo.rate, 1)} – ${fmtDec(hi.rate, 1)}`,
        sub: `${hi.short} (${state.lang === "id" ? "tertinggi" : "highest"}) · ${lo.short} (${state.lang === "id" ? "terendah" : "lowest"})`,
      },
      {
        tone: "cmp",
        lbl: t.kpi_disp_lbl,
        val: `${fmtInt(1266)}x · 24/27`,
        sub: t.kpi_disp_sub,
      },
    ];

    $("#ov-kpis").innerHTML = kpiData.map(k => `
      <div class="kpi tone-${k.tone}">
        <span class="kpi-lbl">${k.lbl}</span>
        <span class="kpi-val">${k.val}</span>
        <span class="kpi-sub">${k.sub}</span>
      </div>
    `).join("");

    renderSpotlight();
    renderTrajectoryChart();
    renderScatterChart();
    renderRankingChart(regStats);
  }

  function renderSpotlight() {
    const t = T();
    const r = state.data.regions.find(x => x.code === state.region) || state.data.regions[0];
    const rankIdx = state.data.regions.findIndex(x => x.code === r.code) + 1;
    const note = t.spot_note_tpl
      .replace("{code}", r.code)
      .replace("{type}", r.type)
      .replace("{c22}", fmtInt(r.cases["2022"]))
      .replace("{c23}", fmtInt(r.cases["2023"]))
      .replace("{c24}", fmtInt(r.cases["2024"]))
      .replace("{da}", fmtSigned(r.jack_d_air, 3))
      .replace("{ds}", fmtSigned(r.jack_d_san, 3));

    $("#region-spotlight").innerHTML = `
      <div>
        <div class="spot-title">
          <h3>${r.name}</h3>
          <span class="badge badge-dng">#${rankIdx} / 27</span>
          <span class="badge ${r.dip_surge ? "badge-wat" : "badge-neu"}">${r.dip_surge ? t.dip_yes : t.dip_no}</span>
        </div>
        <p class="spot-note">${note}</p>
      </div>
      <div class="spot-stats">
        <div class="spot-cell">
          <div class="spot-cell-k">${t.spot_rate_k}</div>
          <div class="spot-cell-v">${fmtDec(r.mean_rate, 2)}</div>
          <div class="spot-cell-s">${fmtDec(r.rates["2022"], 1)} / ${fmtDec(r.rates["2023"], 1)} / ${fmtDec(r.rates["2024"], 1)}</div>
        </div>
        <div class="spot-cell">
          <div class="spot-cell-k">${t.spot_wash_k}</div>
          <div class="spot-cell-v">${fmtDec(r.mean_water, 1)}% / ${fmtDec(r.mean_sanitation, 1)}%</div>
          <div class="spot-cell-s">${state.lang === "id" ? "Rata-rata 2022–2024" : "2022–2024 mean"}</div>
        </div>
        <div class="spot-cell">
          <div class="spot-cell-k">${t.spot_den_k}</div>
          <div class="spot-cell-v">${fmtInt(r.mean_density)}</div>
          <div class="spot-cell-s">${state.lang === "id" ? "jiwa / km2" : "people / km2"}</div>
        </div>
        <div class="spot-cell">
          <div class="spot-cell-k">${t.spot_jk_k}</div>
          <div class="spot-cell-v">${fmtSigned(r.jack_d_air, 3)} / ${fmtSigned(r.jack_d_san, 3)}</div>
          <div class="spot-cell-s">Z2 ${state.lang === "id" ? "Air" : "Water"} / Z3 ${state.lang === "id" ? "Sanitasi" : "Sanit."}</div>
        </div>
      </div>
    `;
  }

  function renderTrajectoryChart() {
    const box = $("#chart-trajectory");
    const W = 560, H = 310;
    const m = { t: 18, r: 22, b: 34, l: 48 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const years = [2022, 2023, 2024];
    const allRates = state.data.regions.flatMap(r => years.map(y => r.rates[String(y)])).concat(state.data.annual.map(a => a.rate));
    const maxY = Math.ceil(Math.max(...allRates) / 100) * 100;
    const sx = yr => m.l + ((yr - 2022) / 2) * pw;
    const sy = v => m.t + ph - (v / maxY) * ph;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    const lineCol = cssVar("--line");
    const mutedCol = cssVar("--muted");
    const dngCol = cssVar("--dng");
    const watCol = cssVar("--wat");

    // Y gridlines
    for (let tick = 0; tick <= maxY; tick += 100) {
      const y = sy(tick);
      svg.appendChild(svgEl("line", { x1: m.l, y1: y, x2: W - m.r, y2: y, stroke: lineCol, "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x: m.l - 8, y: y + 4, "text-anchor": "end", fill: mutedCol, "font-size": 11 }, String(tick)));
    }
    for (const yr of years) {
      svg.appendChild(svgEl("text", { x: sx(yr), y: H - 10, "text-anchor": "middle", fill: mutedCol, "font-size": 12, "font-weight": 600 }, String(yr)));
    }

    const regions = state.data.regions.filter(r => state.ovType === "all" || r.type === state.ovType);
    // Background regional lines
    for (const r of regions) {
      if (r.code === state.region) continue;
      const pts = years.map(y => `${sx(y)},${sy(r.rates[String(y)])}`).join(" ");
      const poly = svgEl("polyline", {
        points: pts, fill: "none", stroke: mutedCol, "stroke-width": 1.4, opacity: 0.34,
        style: "cursor:var(--cur-pointer)",
      });
      poly.addEventListener("mouseenter", ev => {
        poly.setAttribute("opacity", "0.95");
        poly.setAttribute("stroke-width", "2.4");
        showTip(ev, r.name, [
          ["2022", `${fmtDec(r.rates["2022"], 1)} / ${fmtInt(100000)}`],
          ["2023", `${fmtDec(r.rates["2023"], 1)} / ${fmtInt(100000)}`],
          ["2024", `${fmtDec(r.rates["2024"], 1)} / ${fmtInt(100000)}`],
        ]);
      });
      poly.addEventListener("mousemove", moveTip);
      poly.addEventListener("mouseleave", () => {
        poly.setAttribute("opacity", "0.34");
        poly.setAttribute("stroke-width", "1.4");
        hideTip();
      });
      poly.addEventListener("click", () => selectRegion(r.code));
      svg.appendChild(poly);
    }

    // Selected region bold line
    const sel = state.data.regions.find(r => r.code === state.region);
    if (sel) {
      const pts = years.map(y => `${sx(y)},${sy(sel.rates[String(y)])}`).join(" ");
      svg.appendChild(svgEl("polyline", { points: pts, fill: "none", stroke: watCol, "stroke-width": 3 }));
      for (const y of years) {
        const val = sel.rates[String(y)];
        const c = svgEl("circle", { cx: sx(y), cy: sy(val), r: 4.8, fill: watCol, stroke: cssVar("--surface"), "stroke-width": 1.6 });
        c.addEventListener("mouseenter", ev => showTip(ev, `${sel.name} (${y})`, [
          [state.lang === "id" ? "Laju / 100rb" : "Rate / 100k", fmtDec(val, 2)],
          [state.lang === "id" ? "Kasus" : "Cases", fmtInt(sel.cases[String(y)])],
        ]));
        c.addEventListener("mousemove", moveTip);
        c.addEventListener("mouseleave", hideTip);
        svg.appendChild(c);
      }
    }

    // Provincial overall trajectory
    const ann = state.data.annual;
    const pPts = ann.map(a => `${sx(a.year)},${sy(a.rate)}`).join(" ");
    svg.appendChild(svgEl("polyline", { points: pPts, fill: "none", stroke: dngCol, "stroke-width": 3.4 }));
    for (const a of ann) {
      const c = svgEl("circle", { cx: sx(a.year), cy: sy(a.rate), r: 5.5, fill: dngCol, stroke: cssVar("--surface"), "stroke-width": 1.8 });
      c.addEventListener("mouseenter", ev => showTip(ev, `${T().leg_prov} (${a.year})`, [
        [state.lang === "id" ? "Laju / 100rb" : "Rate / 100k", fmtDec(a.rate, 2)],
        [state.lang === "id" ? "Total Kasus" : "Total Cases", fmtInt(a.cases)],
      ]));
      c.addEventListener("mousemove", moveTip);
      c.addEventListener("mouseleave", hideTip);
      svg.appendChild(c);
      const edge = a.year === years[0] ? "start" : a.year === years[years.length - 1] ? "end" : "middle";
      svg.appendChild(svgEl("text", {
        x: sx(a.year) + (edge === "start" ? 8 : edge === "end" ? -8 : 0), y: sy(a.rate) - 10, "text-anchor": edge,
        fill: dngCol, "font-size": 11, "font-weight": 700, "font-family": "JetBrains Mono, monospace",
      }, fmtDec(a.rate, 1)));
    }

    box.replaceChildren(svg);
  }

  function renderScatterChart() {
    const box = $("#chart-scatter");
    const mode = state.scatter;
    const rows = getFilteredPanel();
    const W = 560, H = 290;
    const m = { t: 16, r: 18, b: 40, l: 50 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;

    const specs = {
      san_rate: {
        x: r => r.sanitation, y: r => r.rate,
        xl: state.lang === "id" ? "Akses sanitasi layak (%)" : "Proper sanitation access (%)",
        yl: state.lang === "id" ? "Laju DBD / 100rb" : "Dengue rate / 100k",
        rVal: -0.199,
      },
      wat_rate: {
        x: r => r.water, y: r => r.rate,
        xl: state.lang === "id" ? "Akses air minum layak (%)" : "Proper drinking water (%)",
        yl: state.lang === "id" ? "Laju DBD / 100rb" : "Dengue rate / 100k",
        rVal: 0.331,
      },
      den_wat: {
        x: r => Math.log10(r.density), y: r => r.water,
        xl: state.lang === "id" ? "log10 Kepadatan penduduk (jiwa/km2)" : "log10 Population density (people/km2)",
        yl: state.lang === "id" ? "Akses air minum layak (%)" : "Proper drinking water (%)",
        rVal: 0.620,
      },
      wat_san: {
        x: r => r.water, y: r => r.sanitation,
        xl: state.lang === "id" ? "Akses air minum layak (%)" : "Proper drinking water (%)",
        yl: state.lang === "id" ? "Akses sanitasi layak (%)" : "Proper sanitation access (%)",
        rVal: 0.426,
      },
    }[mode];

    const xs = rows.map(specs.x);
    const ys = rows.map(specs.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(0, Math.min(...ys)), maxY = Math.max(...ys) * 1.06;
    const padX = (maxX - minX) * 0.06 || 1;
    const sx = v => m.l + ((v - (minX - padX)) / ((maxX + padX) - (minX - padX))) * pw;
    const sy = v => m.t + ph - ((v - minY) / (maxY - minY || 1)) * ph;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    const lineCol = cssVar("--line");
    const mutedCol = cssVar("--muted");
    const yrColors = { 2022: cssVar("--wat"), 2023: cssVar("--san"), 2024: cssVar("--dng") };

    // Grid
    for (let i = 0; i <= 4; i++) {
      const valY = minY + (i / 4) * (maxY - minY);
      const y = sy(valY);
      svg.appendChild(svgEl("line", { x1: m.l, y1: y, x2: W - m.r, y2: y, stroke: lineCol, "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x: m.l - 7, y: y + 4, "text-anchor": "end", fill: mutedCol, "font-size": 10.5 }, fmtDec(valY, valY > 20 ? 0 : 1)));

      const valX = minX + (i / 4) * (maxX - minX);
      const x = sx(valX);
      svg.appendChild(svgEl("text", { x, y: H - 22, "text-anchor": "middle", fill: mutedCol, "font-size": 10.5 }, fmtDec(valX, mode === "den_wat" ? 1 : 0)));
    }
    svg.appendChild(svgEl("text", { x: m.l + pw / 2, y: H - 5, "text-anchor": "middle", fill: mutedCol, "font-size": 11.5, "font-weight": 600 }, specs.xl));

    // OLS trendline on visible points
    const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
    const my = ys.reduce((a, b) => a + b, 0) / ys.length;
    let num = 0, den = 0;
    for (let i = 0; i < xs.length; i++) { num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) ** 2; }
    if (den > 0) {
      const b1 = num / den;
      const b0 = my - b1 * mx;
      const yA = Math.max(minY, Math.min(maxY, b0 + b1 * minX));
      const yB = Math.max(minY, Math.min(maxY, b0 + b1 * maxX));
      svg.appendChild(svgEl("line", {
        x1: sx(minX), y1: sy(yA), x2: sx(maxX), y2: sy(yB),
        stroke: cssVar("--ink"), "stroke-width": 1.6, "stroke-dasharray": "5 4", opacity: 0.65,
      }));
    }

    // Points
    for (const r of rows) {
      const isSel = r.code === state.region;
      const c = svgEl("circle", {
        cx: sx(specs.x(r)), cy: sy(specs.y(r)),
        r: isSel ? 6.2 : 4.3,
        fill: yrColors[r.year],
        "fill-opacity": isSel ? 0.95 : 0.72,
        stroke: isSel ? cssVar("--ink") : cssVar("--surface"),
        "stroke-width": isSel ? 2 : 1,
        style: "cursor:var(--cur-pointer)",
      });
      c.addEventListener("mouseenter", ev => showTip(ev, `${r.name} (${r.year})`, [
        [state.lang === "id" ? "Laju / 100rb" : "Rate / 100k", fmtDec(r.rate, 2)],
        [state.lang === "id" ? "Air Minum" : "Water", `${fmtDec(r.water, 2)}%`],
        [state.lang === "id" ? "Sanitasi" : "Sanitation", `${fmtDec(r.sanitation, 2)}%`],
        [state.lang === "id" ? "Kepadatan" : "Density", `${fmtInt(r.density)} / km2`],
      ]));
      c.addEventListener("mousemove", moveTip);
      c.addEventListener("mouseleave", hideTip);
      c.addEventListener("click", () => selectRegion(r.code));
      svg.appendChild(c);
    }

    box.replaceChildren(svg);

    const corrs = state.data.meta.correlations;
    const vif = state.data.meta.vif;
    $("#corr-strip").innerHTML = `
      <span class="diag-chip">2022 <i class="dot dot-wat"></i> · 2023 <i class="dot dot-san"></i> · 2024 <i class="dot dot-dng"></i></span>
      <span class="diag-chip">r(${state.lang === "id" ? "panel" : "panel"}) = <strong>${fmtSigned(specs.rVal, 3)}</strong></span>
      <span class="diag-chip">VIF: Z1 <strong>${fmtValue(vif.log_density)}</strong> · Z2 <strong>${fmtValue(vif.water)}</strong> · Z3 <strong>${fmtValue(vif.sanitation)}</strong></span>
      <span class="diag-chip">r(Z2, log den) = <strong>${fmtDec(corrs.water_density, 3)}</strong></span>
    `;
  }

  function renderRankingChart(regStats) {
    const box = $("#chart-ranking");
    const metric = state.rankMetric;
    const sorted = [...regStats].sort((a, b) => b[metric] - a[metric]);
    const rowH = 22;
    const W = 1140;
    const H = sorted.length * rowH + 34;
    const m = { t: 10, r: 66, b: 24, l: 175 };
    const pw = W - m.l - m.r;
    const maxV = Math.max(...sorted.map(r => r[metric]), 1);
    const sx = v => m.l + (v / maxV) * pw;

    const colorMap = { rate: cssVar("--dng"), cases: cssVar("--dng"), sanitation: cssVar("--san"), water: cssVar("--wat") };
    const barCol = colorMap[metric];
    const mutedCol = cssVar("--muted");
    const inkCol = cssVar("--ink");
    const lineCol = cssVar("--line");

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    for (let i = 0; i <= 4; i++) {
      const v = (i / 4) * maxV;
      const x = sx(v);
      svg.appendChild(svgEl("line", { x1: x, y1: m.t, x2: x, y2: H - m.b, stroke: lineCol, "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x, y: H - 6, "text-anchor": "middle", fill: mutedCol, "font-size": 10.5 }, metric === "cases" ? fmtInt(v) : fmtDec(v, 0)));
    }

    sorted.forEach((r, idx) => {
      const y = m.t + idx * rowH;
      const isSel = r.code === state.region;
      const g = svgEl("g", { style: "cursor:var(--cur-pointer)" });
      if (isSel) {
        g.appendChild(svgEl("rect", { x: 0, y: y - 1, width: W, height: rowH, rx: 4, fill: cssVar("--wat-soft") }));
      }
      g.appendChild(svgEl("text", {
        x: m.l - 10, y: y + 14.5, "text-anchor": "end",
        fill: isSel ? inkCol : mutedCol, "font-size": 11.5, "font-weight": isSel ? 700 : 500,
      }, r.short));
      g.appendChild(svgEl("rect", {
        x: m.l, y: y + 3.5, width: Math.max(2, sx(r[metric]) - m.l), height: rowH - 7, rx: 3.5,
        fill: isSel ? cssVar("--wat") : barCol,
        "fill-opacity": isSel ? 1 : (r.type === "Kota" ? 0.9 : 0.62),
      }));
      const txtVal = metric === "cases" ? fmtInt(r[metric]) : (metric === "rate" ? fmtDec(r[metric], 1) : `${fmtDec(r[metric], 1)}%`);
      g.appendChild(svgEl("text", {
        x: sx(r[metric]) + 7, y: y + 14.5, "text-anchor": "start",
        fill: inkCol, "font-size": 10.5, "font-family": "JetBrains Mono, monospace", "font-weight": isSel ? 700 : 500,
      }, txtVal));

      g.addEventListener("mouseenter", ev => showTip(ev, r.name, [
        [T().rk_rate, fmtDec(r.rate, 2)],
        [T().rk_cases, fmtInt(r.cases)],
        [T().rk_wat, `${fmtDec(r.water, 2)}%`],
        [T().rk_san, `${fmtDec(r.sanitation, 2)}%`],
      ]));
      g.addEventListener("mousemove", moveTip);
      g.addEventListener("mouseleave", hideTip);
      g.addEventListener("click", () => selectRegion(r.code));
      svg.appendChild(g);
    });

    box.replaceChildren(svg);
  }

  function selectRegion(code) {
    state.region = code;
    $("#ov-region").value = code;
    syncURL();
    stale.add("overview");
    drawActiveTab();
  }

  /* ------------------------------------------------------------------------
     TAB 2: GEE MODELS & IRR
     ------------------------------------------------------------------------ */
  function renderModels() {
    renderForestPlot();
    renderQicChart();
    renderSimulator();
    renderModelTable();
  }

  function renderForestPlot() {
    const box = $("#chart-forest");
    const m1 = state.data.models.M1.coefs;
    const m2 = state.data.models.M2.coefs;
    const m3 = state.data.models.M3.coefs;
    const getC = (arr, term) => arr.find(c => c.term === term);

    const items = [
      { lbl: state.lang === "id" ? "Air Minum (M1 tunggal)" : "Water (M1 single)", c: getC(m1, "z_air"), col: cssVar("--wat"), muted: true },
      { lbl: state.lang === "id" ? "Air Minum (M3 gabungan)" : "Water (M3 combined)", c: getC(m3, "z_air"), col: cssVar("--wat"), muted: false },
      { lbl: state.lang === "id" ? "Sanitasi (M2 tunggal)" : "Sanitation (M2 single)", c: getC(m2, "z_san"), col: cssVar("--san"), muted: true },
      { lbl: state.lang === "id" ? "Sanitasi (M3 gabungan)" : "Sanitation (M3 combined)", c: getC(m3, "z_san"), col: cssVar("--san"), muted: false },
      { lbl: state.lang === "id" ? "log Kepadatan (M3)" : "log Density (M3)", c: getC(m3, "z_kep"), col: cssVar("--cmp"), muted: false },
      { lbl: state.lang === "id" ? "Tahun 2023 vs 2022 (M3)" : "Year 2023 vs 2022 (M3)", c: getC(m3, "tahun2023"), col: cssVar("--muted"), muted: false },
      { lbl: state.lang === "id" ? "Tahun 2024 vs 2022 (M3)" : "Year 2024 vs 2022 (M3)", c: getC(m3, "tahun2024"), col: cssVar("--dng"), muted: false },
    ];

    const W = 560, rowH = 38, H = items.length * rowH + 46;
    const m = { t: 14, r: 96, b: 34, l: 168 };
    const pw = W - m.l - m.r;
    const logMin = Math.log(0.38), logMax = Math.log(2.15);
    const sx = v => m.l + ((Math.log(v) - logMin) / (logMax - logMin)) * pw;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    const lineCol = cssVar("--line");
    const mutedCol = cssVar("--muted");
    const inkCol = cssVar("--ink");

    for (const tick of [0.5, 0.75, 1.0, 1.5, 2.0]) {
      const x = sx(tick);
      svg.appendChild(svgEl("line", {
        x1: x, y1: m.t, x2: x, y2: H - m.b,
        stroke: tick === 1 ? inkCol : lineCol,
        "stroke-width": tick === 1 ? 1.5 : 1,
        "stroke-dasharray": tick === 1 ? "4 3" : null,
        opacity: tick === 1 ? 0.75 : 1,
      }));
      svg.appendChild(svgEl("text", { x, y: H - 14, "text-anchor": "middle", fill: mutedCol, "font-size": 10.5, "font-family": "JetBrains Mono, monospace" }, `${fmtValue(tick)}x`));
    }

    items.forEach((it, idx) => {
      const y = m.t + idx * rowH + rowH / 2;
      const g = svgEl("g");
      g.appendChild(svgEl("text", {
        x: m.l - 10, y: y + 4, "text-anchor": "end",
        fill: it.muted ? mutedCol : inkCol, "font-size": 11.5, "font-weight": it.muted ? 500 : 700,
      }, it.lbl));
      g.appendChild(svgEl("line", {
        x1: sx(it.c.irr_lo), y1: y, x2: sx(it.c.irr_hi), y2: y,
        stroke: it.col, "stroke-width": it.muted ? 2 : 3.2, "stroke-linecap": "round", opacity: it.muted ? 0.55 : 1,
      }));
      const dot = svgEl("circle", {
        cx: sx(it.c.irr), cy: y, r: it.muted ? 4.5 : 5.8,
        fill: it.muted ? cssVar("--surface") : it.col,
        stroke: it.col, "stroke-width": 2.2,
      });
      g.appendChild(dot);
      g.appendChild(svgEl("text", {
        x: W - m.r + 8, y: y + 4, "text-anchor": "start",
        fill: it.muted ? mutedCol : inkCol, "font-size": 10.5, "font-family": "JetBrains Mono, monospace", "font-weight": 600,
      }, `${fmtDec(it.c.irr, 3)}`));

      const hit = svgEl("rect", { x: m.l, y: y - 14, width: pw + m.r, height: 28, fill: "transparent", style: "cursor:var(--cur-pointer)" });
      hit.addEventListener("mouseenter", ev => showTip(ev, it.lbl, [
        ["IRR", fmtDec(it.c.irr, 3)],
        ["95% CI (t26)", `[${fmtDec(it.c.irr_lo, 3)}, ${fmtDec(it.c.irr_hi, 3)}]`],
        ["beta", fmtSigned(it.c.beta, 4)],
        ["p (t26)", fmtP(it.c.p_t26)],
      ]));
      hit.addEventListener("mousemove", moveTip);
      hit.addEventListener("mouseleave", hideTip);
      g.appendChild(hit);
      svg.appendChild(g);
    });

    box.replaceChildren(svg);
  }

  function renderQicChart() {
    const box = $("#chart-qic");
    const order = ["M3", "M2", "M1", "M0"];
    const mods = state.data.models;
    const W = 540, H = 195;
    const m = { t: 27, r: 148, b: 20, l: 132 };
    const pw = W - m.l - m.r;
    const maxD = 15;
    const sx = v => m.l + (v / maxD) * pw;
    const cols = { M3: cssVar("--san"), M2: cssVar("--san"), M1: cssVar("--wat"), M0: cssVar("--muted") };

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    svg.appendChild(svgEl("text", { x: m.l, y: 15, fill: cssVar("--ink"), "font-size": 12 },
      state.lang === "id" ? "Jarak ke M3 / Penurunan dari M0 (QIC/φ₃)" : "Gap to M3 / Gain over M0 (QIC/φ₃)"));
    for (const tick of [0, 5, 10, 15]) {
      const x = sx(tick);
      svg.appendChild(svgEl("line", { x1: x, y1: m.t, x2: x, y2: H - m.b, stroke: cssVar("--line"), "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x, y: H - 8, "text-anchor": "middle", fill: cssVar("--muted"), "font-size": 10.5 }, String(tick)));
    }

    order.forEach((k, i) => {
      const md = mods[k];
      const y = m.t + i * 38 + 8;
      const shortLbl = {
        M3: state.lang === "id" ? "M3 Gabungan" : "M3 Combined",
        M2: state.lang === "id" ? "M2 Sanitasi" : "M2 Sanitation",
        M1: state.lang === "id" ? "M1 Air Minum" : "M1 Water",
        M0: state.lang === "id" ? "M0 Dasar" : "M0 Baseline",
      }[k];
      svg.appendChild(svgEl("text", { x: m.l - 10, y: y + 16, "text-anchor": "end", fill: cssVar("--ink"), "font-size": 12, "font-weight": k === "M3" ? 700 : 500 }, shortLbl));
      const bw = sx(md.delta_qic) - m.l;
      svg.appendChild(svgEl("rect", {
        x: m.l, y: y + 3, width: bw, height: 20, rx: 4,
        fill: cols[k], "fill-opacity": k === "M3" ? 1 : (k === "M2" ? 0.65 : 0.72),
      }));
      svg.appendChild(svgEl("text", {
        x: m.l + bw + 8, y: y + 17, "text-anchor": "start",
        fill: cssVar("--ink"), "font-size": 11, "font-family": "JetBrains Mono, monospace", "font-weight": 600,
      }, fmtDec(md.delta_qic, 2) + " / " + fmtDec(md.gain_m0, 2)));
    });
    box.replaceChildren(svg);

    const t = T();
    $("#magnitude-box").innerHTML = `<strong>${t.mag_head}</strong><br>${t.mag_body}`;
  }

  function renderSimulator() {
    const t = T();
    const dSan = parseFloat($("#sl-san").value);
    const dWat = parseFloat($("#sl-wat").value);
    const fDen = parseFloat($("#sl-den").value);
    const meta = state.data.meta;
    const m3 = Object.fromEntries(state.data.models.M3.coefs.map(c => [c.term, c.beta]));

    $("#out-san").textContent = `${dSan >= 0 ? "+" : ""}${fmtDec(dSan, 1)} pp`;
    $("#out-wat").textContent = `${dWat >= 0 ? "+" : ""}${fmtDec(dWat, 1)} pp`;
    $("#out-den").textContent = `${fmtDec(fDen, 2)}x`;

    const irrSan = Math.exp(m3.z_san * (dSan / meta.sd_sanitation));
    const irrWat = Math.exp(m3.z_air * (dWat / meta.sd_water));
    const irrDen = Math.exp(m3.z_kep * (Math.log(fDen) / meta.sd_log_density));
    const totalIrr = irrSan * irrWat * irrDen;
    const pct = (totalIrr - 1) * 100;
    const cls = totalIrr < 0.995 ? "is-down" : (totalIrr > 1.005 ? "is-up" : "");

    $("#sim-output").innerHTML = `
      <span class="kpi-lbl">${t.sim_irr_lbl}</span>
      <div class="sim-big ${cls}">${fmtDec(totalIrr, 3)}x <span style="font-size:1.05rem">(${pct >= 0 ? "+" : ""}${fmtDec(pct, 1)}%)</span></div>
      <div class="sim-breakdown">
        <div class="sim-part"><span>${t.sim_s_part}</span><strong>${fmtDec(irrSan, 3)}x</strong></div>
        <div class="sim-part"><span>${t.sim_w_part}</span><strong>${fmtDec(irrWat, 3)}x</strong></div>
        <div class="sim-part"><span>${t.sim_d_part}</span><strong>${fmtDec(irrDen, 3)}x</strong></div>
      </div>
      <p class="sim-caveat">${t.sim_caveat}</p>
    `;
  }

  function renderModelTable() {
    const t = T();
    const md = state.data.models[state.model];
    $("#model-formula-line").textContent = `${t.mod_names[state.model]} · p = ${md.p} · phi = ${fmtDec(md.phi, 1)} · QIC/φ₃ = ${fmtDec(md.qic_scaled, 2)} · ${state.lang==="id"?"Jarak ke M3":"Gap to M3"} = ${fmtDec(md.delta_qic,2)} · ${state.lang==="id"?"Penurunan dari M0":"Gain over M0"} = ${fmtDec(md.gain_m0,2)} · iter = ${md.iter}`;

    const rowsHtml = md.coefs.map(c => {
      const hl = c.term === "z_san" ? "row-highlight" : "";
      return `
        <tr class="${hl}">
          <td><strong>${t.terms[c.term] || c.term}</strong></td>
          <td class="num mono">${fmtSigned(c.beta, 4)}</td>
          <td class="num mono">${fmtDec(c.se, 4)}</td>
          <td class="num mono">${fmtDec(c.z, 2)}</td>
          <td class="num mono">${fmtP(c.p_z)}</td>
          <td class="num mono">${fmtP(c.p_t26)}</td>
          <td class="num mono"><strong>${fmtDec(c.irr, 3)}</strong></td>
          <td class="num mono">[${fmtDec(c.irr_lo, 3)}, ${fmtDec(c.irr_hi, 3)}]</td>
        </tr>
      `;
    }).join("");

    $("#model-table-wrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>${t.col_term}</th>
            <th class="num">beta</th>
            <th class="num">Sandwich SE</th>
            <th class="num">z</th>
            <th class="num">p (normal)</th>
            <th class="num">p (t26)</th>
            <th class="num">IRR</th>
            <th class="num">95% IRR CI (t26)</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;
  }

  /* ------------------------------------------------------------------------
     TAB 3: RESAMPLING & SENSITIVITY
     ------------------------------------------------------------------------ */
  function renderResampling() {
    const t = T();
    $("#rs-kpis").innerHTML = t.rs_kpis.map(k => `
      <div class="kpi tone-${k.t}">
        <span class="kpi-lbl">${k.k}</span>
        <span class="kpi-val">${k.v}</span>
        <span class="kpi-sub">${k.s}</span>
      </div>
    `).join("");

    renderBootstrapChart();
    renderCiComparisonChart();
    renderJackknifeChart();
    renderResamplingTables();
  }

  function makeBins(vals, minV, maxV, nBins = 28) {
    const step = (maxV - minV) / nBins;
    const counts = new Array(nBins).fill(0);
    for (const v of vals) {
      const idx = Math.max(0, Math.min(nBins - 1, Math.floor((v - minV) / step)));
      counts[idx]++;
    }
    return { counts, step, minV, maxV };
  }

  function renderBootstrapChart() {
    const box = $("#chart-bootstrap");
    const reps = state.data.resampling.bootstrap_replications;
    const mode = state.bootVar;
    const W = 560, H = 280;
    const m = { t: 18, r: 18, b: 36, l: 42 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;

    let series = [];
    if (mode === "both") {
      series = [
        { name: T().lbl_sanitation, vals: reps.z_san, col: cssVar("--san") },
        { name: T().lbl_water, vals: reps.z_air, col: cssVar("--wat") },
      ];
    } else if (mode === "d_abs") {
      series = [{ name: "|beta_air| - |beta_san|", vals: reps.d_abs, col: cssVar("--cmp") }];
    } else {
      series = [{ name: T().terms.z_kep, vals: reps.z_kep, col: cssVar("--dng") }];
    }

    const allVals = series.flatMap(s => s.vals);
    const minV = Math.min(...allVals, -0.05);
    const maxV = Math.max(...allVals, 0.05);
    const binned = series.map(s => ({ ...s, bin: makeBins(s.vals, minV, maxV, 28) }));
    const maxCount = Math.max(...binned.flatMap(b => b.bin.counts), 1);

    const sx = v => m.l + ((v - minV) / (maxV - minV)) * pw;
    const sy = c => m.t + ph - (c / maxCount) * ph;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    const lineCol = cssVar("--line");
    const mutedCol = cssVar("--muted");

    for (let i = 0; i <= 4; i++) {
      const c = Math.round((i / 4) * maxCount);
      const y = sy(c);
      svg.appendChild(svgEl("line", { x1: m.l, y1: y, x2: W - m.r, y2: y, stroke: lineCol, "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x: m.l - 6, y: y + 4, "text-anchor": "end", fill: mutedCol, "font-size": 10.5 }, String(c)));
    }
    for (let i = 0; i <= 5; i++) {
      const v = minV + (i / 5) * (maxV - minV);
      svg.appendChild(svgEl("text", { x: sx(v), y: H - 14, "text-anchor": "middle", fill: mutedCol, "font-size": 10.5, "font-family": "JetBrains Mono, monospace" }, fmtDec(v, 2)));
    }

    // Histogram bars
    for (const s of binned) {
      s.bin.counts.forEach((cnt, idx) => {
        if (cnt === 0) return;
        const x0 = sx(s.bin.minV + idx * s.bin.step);
        const x1 = sx(s.bin.minV + (idx + 1) * s.bin.step);
        const rect = svgEl("rect", {
          x: x0 + 0.5, y: sy(cnt), width: Math.max(1, x1 - x0 - 1), height: (m.t + ph) - sy(cnt),
          fill: s.col, "fill-opacity": mode === "both" ? 0.52 : 0.72, rx: 1.5,
        });
        const lo = s.bin.minV + idx * s.bin.step;
        const hi = lo + s.bin.step;
        rect.addEventListener("mouseenter", ev => showTip(ev, s.name, [
          ["Bin", `[${fmtDec(lo, 3)}, ${fmtDec(hi, 3)}]`],
          [state.lang === "id" ? "Replikasi" : "Replications", `${cnt} / 999`],
        ]));
        rect.addEventListener("mousemove", moveTip);
        rect.addEventListener("mouseleave", hideTip);
        svg.appendChild(rect);
      });
    }

    // Zero line
    const x0 = sx(0);
    svg.appendChild(svgEl("line", { x1: x0, y1: m.t, x2: x0, y2: m.t + ph, stroke: cssVar("--ink"), "stroke-width": 1.6, "stroke-dasharray": "4 3" }));
    svg.appendChild(svgEl("text", { x: x0 + 4, y: m.t + 12, fill: cssVar("--ink"), "font-size": 10.5, "font-family": "JetBrains Mono, monospace", "font-weight": 700 }, "0"));

    box.replaceChildren(svg);
  }

  function renderCiComparisonChart() {
    const box = $("#chart-ci-compare");
    const m3 = Object.fromEntries(state.data.models.M3.coefs.map(c => [c.term, c]));
    const bs = Object.fromEntries(state.data.resampling.bootstrap_summary.map(c => [c.term, c]));
    const jk = Object.fromEntries(state.data.resampling.jackknife_summary.map(c => [c.term, c]));

    const predictors = [
      { key: "z_san", lbl: T().lbl_sanitation, col: cssVar("--san") },
      { key: "z_air", lbl: T().lbl_water, col: cssVar("--wat") },
      { key: "z_kep", lbl: T().terms.z_kep, col: cssVar("--cmp") },
    ];
    const methods = [
      { id: "sw", lbl: "Sandwich (t26)", get: k => [m3[k].ci_lo, m3[k].beta, m3[k].ci_hi] },
      { id: "bs", lbl: "Bootstrap (999)", get: k => [bs[k].ci_lo, bs[k].mean, bs[k].ci_hi] },
      { id: "jk", lbl: "Jackknife (27)", get: k => [jk[k].ci_lo, jk[k].jack, jk[k].ci_hi] },
    ];

    const W = 560, H = 318;
    const m = { t: 10, r: 22, b: 34, l: 122 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const minX = -0.5, maxX = 0.8;
    const sx = v => m.l + ((v - minX) / (maxX - minX)) * pw;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    const lineCol = cssVar("--line");
    const mutedCol = cssVar("--muted");
    const inkCol = cssVar("--ink");

    for (const tick of [-0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8]) {
      const x = sx(tick);
      svg.appendChild(svgEl("line", {
        x1: x, y1: m.t, x2: x, y2: m.t + ph,
        stroke: tick === 0 ? inkCol : lineCol,
        "stroke-width": tick === 0 ? 1.6 : 1,
        "stroke-dasharray": tick === 0 ? "4 3" : null,
      }));
      svg.appendChild(svgEl("text", { x, y: H - 12, "text-anchor": "middle", fill: mutedCol, "font-size": 10.5, "font-family": "JetBrains Mono, monospace" }, fmtDec(tick, 1)));
    }

    const groupH = ph / predictors.length;
    predictors.forEach((p, gi) => {
      const top = m.t + gi * groupH;
      if (gi > 0) svg.appendChild(svgEl("line", { x1: 0, y1: top, x2: W, y2: top, stroke: lineCol, "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x: 4, y: top + 16, fill: inkCol, "font-size": 11.5, "font-weight": 700 }, p.lbl));

      methods.forEach((mt, mi) => {
        const y = top + 34 + mi * 20;
        const [lo, est, hi] = mt.get(p.key);
        const crossesZero = lo <= 0 && hi >= 0;
        svg.appendChild(svgEl("text", { x: m.l - 10, y: y + 4, "text-anchor": "end", fill: crossesZero ? cssVar("--dng") : mutedCol, "font-size": 10.5, "font-weight": crossesZero ? 700 : 500 }, mt.lbl));
        svg.appendChild(svgEl("line", {
          x1: sx(lo), y1: y, x2: sx(hi), y2: y,
          stroke: crossesZero ? cssVar("--dng") : p.col,
          "stroke-width": 2.8, "stroke-linecap": "round",
        }));
        svg.appendChild(svgEl("circle", {
          cx: sx(est), cy: y, r: 4.2,
          fill: crossesZero ? cssVar("--dng") : p.col,
        }));
        const hit = svgEl("rect", { x: m.l, y: y - 8, width: pw, height: 17, fill: "transparent", style: "cursor:var(--cur-pointer)" });
        hit.addEventListener("mouseenter", ev => showTip(ev, `${p.lbl} (${mt.lbl})`, [
          ["Estimate", fmtSigned(est, 4)],
          ["95% CI", `[${fmtDec(lo, 3)}, ${fmtDec(hi, 3)}]`],
        ]));
        hit.addEventListener("mousemove", moveTip);
        hit.addEventListener("mouseleave", hideTip);
        svg.appendChild(hit);
      });
    });

    box.replaceChildren(svg);
  }

  function renderJackknifeChart() {
    const box = $("#chart-jackknife");
    const m3 = Object.fromEntries(state.data.models.M3.coefs.map(c => [c.term, c.beta]));
    const reps = [...state.data.resampling.jackknife_replications];
    if (state.jackSort === "influence") reps.sort((a, b) => b.max_abs_delta - a.max_abs_delta);
    else reps.sort((a, b) => a.code.localeCompare(b.code));

    const W = 1140, H = 320;
    const m = { t: 22, r: 24, b: 96, l: 56 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const minY = -0.34, maxY = 0.47;
    const sx = i => m.l + (i + 0.5) * (pw / reps.length);
    const sy = v => m.t + ph - ((v - minY) / (maxY - minY)) * ph;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    const lineCol = cssVar("--line");
    const mutedCol = cssVar("--muted");
    const inkCol = cssVar("--ink");
    const watCol = cssVar("--wat");
    const sanCol = cssVar("--san");

    for (const tick of [-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4]) {
      const y = sy(tick);
      svg.appendChild(svgEl("line", {
        x1: m.l, y1: y, x2: W - m.r, y2: y,
        stroke: tick === 0 ? inkCol : lineCol,
        "stroke-width": tick === 0 ? 1.5 : 1,
        "stroke-dasharray": tick === 0 ? "4 3" : null,
      }));
      svg.appendChild(svgEl("text", { x: m.l - 8, y: y + 4, "text-anchor": "end", fill: mutedCol, "font-size": 10.5, "font-family": "JetBrains Mono, monospace" }, fmtDec(tick, 1)));
    }

    // Full-model reference lines
    svg.appendChild(svgEl("line", { x1: m.l, y1: sy(m3.z_air), x2: W - m.r, y2: sy(m3.z_air), stroke: watCol, "stroke-width": 1.3, "stroke-dasharray": "3 3", opacity: 0.8 }));
    svg.appendChild(svgEl("line", { x1: m.l, y1: sy(m3.z_san), x2: W - m.r, y2: sy(m3.z_san), stroke: sanCol, "stroke-width": 1.3, "stroke-dasharray": "3 3", opacity: 0.8 }));

    reps.forEach((r, idx) => {
      const x = sx(idx);
      const isTop = r.code === "3205" || r.code === "3211";
      // Vertical connector stems from full estimate
      svg.appendChild(svgEl("line", { x1: x, y1: sy(m3.z_air), x2: x, y2: sy(r.z_air), stroke: watCol, "stroke-width": isTop ? 2.4 : 1.3, opacity: 0.65 }));
      svg.appendChild(svgEl("line", { x1: x, y1: sy(m3.z_san), x2: x, y2: sy(r.z_san), stroke: sanCol, "stroke-width": isTop ? 2.4 : 1.3, opacity: 0.65 }));

      const cAir = svgEl("circle", { cx: x, cy: sy(r.z_air), r: isTop ? 5.8 : 4.4, fill: watCol, stroke: cssVar("--surface"), "stroke-width": 1.4, style: "cursor:var(--cur-pointer)" });
      const cSan = svgEl("circle", { cx: x, cy: sy(r.z_san), r: isTop ? 5.8 : 4.4, fill: sanCol, stroke: cssVar("--surface"), "stroke-width": 1.4, style: "cursor:var(--cur-pointer)" });

      const tipHandler = ev => showTip(ev, `${state.lang === "id" ? "Tanpa" : "Omitting"} ${r.name}`, [
        ["beta Water (Z2)", `${fmtDec(r.z_air, 4)} (${fmtSigned(r.d_air, 4)})`],
        ["beta Sanitation (Z3)", `${fmtDec(r.z_san, 4)} (${fmtSigned(r.d_san, 4)})`],
        ["beta Density (Z1)", fmtDec(r.z_kep, 4)],
      ]);
      for (const el of [cAir, cSan]) {
        el.addEventListener("mouseenter", tipHandler);
        el.addEventListener("mousemove", moveTip);
        el.addEventListener("mouseleave", hideTip);
      }
      svg.appendChild(cAir);
      svg.appendChild(cSan);

      const lbl = svgEl("text", {
        x: x, y: H - m.b + 12,
        transform: `rotate(-45 ${x} ${H - m.b + 12})`,
        "text-anchor": "end", fill: isTop ? inkCol : mutedCol,
        "font-size": 10.5, "font-weight": isTop ? 700 : 500,
      }, r.short);
      svg.appendChild(lbl);
    });

    box.replaceChildren(svg);
  }

  function renderResamplingTables() {
    const t = T();
    const bsMap = Object.fromEntries(state.data.resampling.bootstrap_summary.map(r => [r.term, r]));
    const jkMap = Object.fromEntries(state.data.resampling.jackknife_summary.map(r => [r.term, r]));
    const rows = state.data.resampling.comparison.filter(r => r.term !== "(Intercept)");

    $("#resampling-table-wrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>${t.col_term}</th>
            <th class="num">beta M3</th>
            <th class="num">SE Sandwich</th>
            <th class="num">SE Boot</th>
            <th class="num">SE Jack</th>
            <th class="num">Bias Boot</th>
            <th class="num">Bias Jack</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr class="${r.term === "z_san" ? "row-highlight" : ""}">
              <td><strong>${t.terms[r.term]}</strong></td>
              <td class="num mono">${fmtSigned(r.qn, 4)}</td>
              <td class="num mono">${fmtDec(r.se_sandwich, 4)}</td>
              <td class="num mono">${fmtDec(r.se_boot, 4)}</td>
              <td class="num mono">${fmtDec(r.se_jack, 4)}</td>
              <td class="num mono">${fmtSigned(bsMap[r.term].bias, 4)}</td>
              <td class="num mono">${fmtSigned(jkMap[r.term].bias, 4)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;

    const top5 = [...state.data.resampling.jackknife_replications].sort((a, b) => b.max_abs_delta - a.max_abs_delta).slice(0, 5);
    $("#top-influence-wrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>${t.col_region}</th>
            <th class="num">beta Z2</th>
            <th class="num">delta Z2</th>
            <th class="num">beta Z3</th>
            <th class="num">delta Z3</th>
          </tr>
        </thead>
        <tbody>
          ${top5.map((r, i) => `
            <tr class="${i === 0 ? "row-warn" : ""}">
              <td><strong>${r.name}</strong></td>
              <td class="num mono">${fmtDec(r.z_air, 4)}</td>
              <td class="num mono"><strong>${fmtSigned(r.d_air, 4)}</strong></td>
              <td class="num mono">${fmtDec(r.z_san, 4)}</td>
              <td class="num mono">${fmtSigned(r.d_san, 4)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }

  /* ------------------------------------------------------------------------
     TAB 4: QUASI-NEWTON & VALIDATION
     ------------------------------------------------------------------------ */
  function renderComputation() {
    const t = T();
    $("#cp-kpis").innerHTML = t.cp_kpis.map(k => `
      <div class="kpi tone-${k.t}">
        <span class="kpi-lbl">${k.k}</span>
        <span class="kpi-val">${k.v}</span>
        <span class="kpi-sub">${k.s}</span>
      </div>
    `).join("");

    renderConvergenceChart();
    renderRuntimeChart();
    renderCompTables();
  }

  function renderConvergenceChart() {
    const box = $("#chart-convergence");
    const tr = state.data.computation.trace;
    const W = 560, H = 270;
    const m = { t: 18, r: 22, b: 36, l: 62 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const minExp = -9.2, maxExp = 0;
    const sx = it => m.l + (it / 12) * pw;
    const sy = val => m.t + ph - ((Math.log10(val) - minExp) / (maxExp - minExp)) * ph;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    const lineCol = cssVar("--line");
    const mutedCol = cssVar("--muted");
    const cmpCol = cssVar("--cmp");

    for (const exp of [0, -2, -4, -6, -8]) {
      const y = sy(Math.pow(10, exp));
      svg.appendChild(svgEl("line", { x1: m.l, y1: y, x2: W - m.r, y2: y, stroke: lineCol, "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x: m.l - 8, y: y + 4, "text-anchor": "end", fill: mutedCol, "font-size": 10.5, "font-family": "JetBrains Mono, monospace" }, `1e${exp}`));
    }
    for (let it = 0; it <= 12; it += 2) {
      svg.appendChild(svgEl("text", { x: sx(it), y: H - 14, "text-anchor": "middle", fill: mutedCol, "font-size": 10.5 }, String(it)));
    }

    // Tolerance line 1e-8
    const yTol = sy(1e-8);
    svg.appendChild(svgEl("line", { x1: m.l, y1: yTol, x2: W - m.r, y2: yTol, stroke: cssVar("--san"), "stroke-width": 1.6, "stroke-dasharray": "5 4" }));
    svg.appendChild(svgEl("text", { x: m.l + 6, y: yTol - 6, "text-anchor": "start", fill: cssVar("--san"), "font-size": 10.5, "font-weight": 700 }, "tol = 1e-8"));

    const pts = tr.map(p => `${sx(p.iter)},${sy(p.norm_u)}`).join(" ");
    svg.appendChild(svgEl("polyline", { points: pts, fill: "none", stroke: cmpCol, "stroke-width": 2.8 }));
    for (const p of tr) {
      const c = svgEl("circle", { cx: sx(p.iter), cy: sy(p.norm_u), r: 4.6, fill: cmpCol, stroke: cssVar("--surface"), "stroke-width": 1.5, style: "cursor:var(--cur-pointer)" });
      c.addEventListener("mouseenter", ev => showTip(ev, `${state.lang === "id" ? "Iterasi" : "Iteration"} ${p.iter}`, [
        ["max |U(beta)|", fmtSci(p.norm_u)],
        [state.lang === "id" ? "Langkah" : "Step size", p.step == null ? "start" : String(p.step)],
      ]));
      c.addEventListener("mousemove", moveTip);
      c.addEventListener("mouseleave", hideTip);
      svg.appendChild(c);
    }

    box.replaceChildren(svg);
  }

  function renderRuntimeChart() {
    const box = $("#chart-runtime");
    const t = T();
    const rt = state.data.computation.runtime;
    const W = 540, H = 304;
    const m = { t: 12, r: 74, b: 14, l: 94 };
    const pw = W - m.l - m.r;
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    const cmpCol = cssVar("--cmp");
    const sanCol = cssVar("--san");
    const watCol = cssVar("--wat");
    const mutedCol = cssVar("--muted");
    const inkCol = cssVar("--ink");

    const groups = [
      { lbl: t.rt_names.single, max: 30, unit: "ms", vals: [{ n: "Broyden R", v: rt[0].qn_ms, c: cmpCol }, { n: "geeglm", v: rt[0].geeglm_ms, c: sanCol }, { n: "glm", v: rt[0].glm_ms, c: watCol }] },
      { lbl: t.rt_names.bootstrap, max: 35, unit: "s", vals: [{ n: "Broyden R", v: rt[1].qn_s, c: cmpCol }, { n: "geeglm", v: rt[1].geeglm_s, c: sanCol }] },
      { lbl: t.rt_names.jackknife, max: 720, unit: "ms", vals: [{ n: "Broyden R", v: rt[2].qn_ms, c: cmpCol }, { n: "geeglm", v: rt[2].geeglm_ms, c: sanCol }] },
    ];

    let y = m.t;
    groups.forEach((g, gi) => {
      svg.appendChild(svgEl("text", { x: 4, y: y + 13, fill: inkCol, "font-size": 12, "font-weight": 700 }, g.lbl));
      y += 22;
      g.vals.forEach(item => {
        const bw = Math.max(4, (item.v / g.max) * pw);
        svg.appendChild(svgEl("text", { x: m.l - 10, y: y + 12, "text-anchor": "end", fill: mutedCol, "font-size": 10.5 }, item.n));
        svg.appendChild(svgEl("rect", { x: m.l, y: y + 1, width: bw, height: 14, rx: 3.5, fill: item.c }));
        svg.appendChild(svgEl("text", {
          x: m.l + bw + 7, y: y + 12, fill: inkCol, "font-size": 10.5, "font-family": "JetBrains Mono, monospace", "font-weight": 600,
        }, `${fmtValue(item.v)} ${g.unit}`));
        y += 22;
      });
      if (gi < groups.length - 1) {
        y += 14;
        svg.appendChild(svgEl("line", { x1: 0, y1: y - 7, x2: W, y2: y - 7, stroke: cssVar("--line"), "stroke-width": 1 }));
      }
    });

    box.replaceChildren(svg);
  }

  function renderCompTables() {
    const t = T();
    $("#exp-table-wrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>${state.lang === "id" ? "Skenario" : "Scenario"}</th>
            <th>Status</th>
            <th class="num">${state.lang === "id" ? "Iterasi" : "Iterations"}</th>
            <th class="num">max |U(beta)|</th>
            <th class="num">${state.lang === "id" ? "Selisih maks vs bawaan" : "Max diff vs default"}</th>
          </tr>
        </thead>
        <tbody>
          ${state.data.computation.experiments.map(e => `
            <tr class="${e.key === "maxit_3" ? "row-warn" : (e.key === "bawaan" ? "row-highlight" : "")}">
              <td><strong>${t.exp_names[e.key] || e.key}</strong></td>
              <td><span class="badge ${e.status === "konvergen" ? "badge-san" : "badge-dng"}">${t.exp_status[e.status] || e.status}</span></td>
              <td class="num mono">${e.iter}</td>
              <td class="num mono">${fmtSci(e.max_u)}</td>
              <td class="num mono">${fmtSci(e.max_diff)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;

    $("#val-table-wrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>${t.col_term}</th>
            <th class="num">Quasi-Newton R</th>
            <th class="num">geepack::geeglm</th>
            <th class="num">stats::glm (MLE)</th>
            <th class="num">|Delta beta|</th>
            <th class="num">SE Sandwich R</th>
            <th class="num">|Delta SE|</th>
          </tr>
        </thead>
        <tbody>
          ${state.data.computation.validation.map(v => `
            <tr>
              <td><strong>${t.terms[v.term] || v.term}</strong></td>
              <td class="num mono">${fmtDec(v.qn, 6)}</td>
              <td class="num mono">${fmtDec(v.geeglm, 6)}</td>
              <td class="num mono">${fmtDec(v.glm, 6)}</td>
              <td class="num mono">${fmtSci(v.diff_coef)}</td>
              <td class="num mono">${fmtDec(v.se_qn, 6)}</td>
              <td class="num mono">${fmtSci(v.diff_se)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }

  /* ------------------------------------------------------------------------
     TAB 5: DATA EXPLORER
     ------------------------------------------------------------------------ */
  function getDataRows() {
    const q = state.dtSearch.trim().toLowerCase();
    const list = state.data.panel.filter(r => {
      if (state.dtYear !== "all" && String(r.year) !== state.dtYear) return false;
      if (state.dtType !== "all" && r.type !== state.dtType) return false;
      if (q && !r.name.toLowerCase().includes(q) && !r.code.includes(q)) return false;
      return true;
    });
    const k = state.dtSortKey;
    const dir = state.dtSortDir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      if (typeof a[k] === "string") return a[k].localeCompare(b[k]) * dir;
      return (a[k] - b[k]) * dir;
    });
    return list;
  }

  function renderDataTab() {
    const t = T();
    const rows = getDataRows();
    $("#dt-count").textContent = t.showing_rows.replace("{n}", String(rows.length));

    if (!rows.length) {
      $("#data-table-wrap").innerHTML = `
        <div class="empty-state">
          <p>${t.empty_rows}</p>
          <button type="button" class="pill-btn" id="btn-reset-dt">${t.reset_filters}</button>
        </div>
      `;
      $("#btn-reset-dt").addEventListener("click", () => {
        state.dtSearch = ""; state.dtYear = "all"; state.dtType = "all";
        $("#dt-search").value = ""; $("#dt-year").value = "all"; $("#dt-type").value = "all";
        renderDataTab();
      });
    } else {
      const cols = [
        { k: "code", l: "BPS", num: false },
        { k: "name", l: t.col_region, num: false },
        { k: "year", l: t.col_year, num: true },
        { k: "cases", l: t.col_cases, num: true },
        { k: "population", l: t.col_pop, num: true },
        { k: "rate", l: t.col_rate, num: true },
        { k: "density", l: t.col_den, num: true },
        { k: "water", l: t.col_wat, num: true },
        { k: "sanitation", l: t.col_san, num: true },
      ];
      const arrow = k => state.dtSortKey === k ? (state.dtSortDir === "asc" ? " ▲" : " ▼") : "";

      $("#data-table-wrap").innerHTML = `
        <table class="data-table">
          <thead>
            <tr>
              ${cols.map(c => `<th class="${c.num ? "num" : ""}"><button type="button" class="sort-btn" data-sort="${c.k}">${c.l}${arrow(c.k)}</button></th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr class="is-clickable" data-jump="${r.code}">
                <td class="mono">${r.code}</td>
                <td><strong>${r.name}</strong></td>
                <td class="num mono">${r.year}</td>
                <td class="num mono">${fmtInt(r.cases)}</td>
                <td class="num mono">${fmtInt(r.population)}</td>
                <td class="num mono"><strong>${fmtDec(r.rate, 2)}</strong></td>
                <td class="num mono">${fmtInt(r.density)}</td>
                <td class="num mono">${fmtDec(r.water, 2)}</td>
                <td class="num mono">${fmtDec(r.sanitation, 2)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;

      $$("#data-table-wrap .sort-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const k = btn.dataset.sort;
          if (state.dtSortKey === k) state.dtSortDir = state.dtSortDir === "asc" ? "desc" : "asc";
          else { state.dtSortKey = k; state.dtSortDir = k === "name" || k === "code" ? "asc" : "desc"; }
          renderDataTab();
        });
      });

      $$("#data-table-wrap tr[data-jump]").forEach(tr => {
        tr.addEventListener("click", () => {
          state.region = tr.dataset.jump;
          $("#ov-region").value = state.region;
          stale.add("overview");
          switchTab("overview");
          $("#region-spotlight").scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }

    $("#dict-wrap").innerHTML = `
      <table class="data-table" style="min-width:420px">
        <thead>
          <tr>
            <th>${state.lang === "id" ? "Variabel" : "Variable"}</th>
            <th>${state.lang === "id" ? "Peran" : "Role"}</th>
            <th>${state.lang === "id" ? "Keterangan" : "Description"}</th>
          </tr>
        </thead>
        <tbody>
          ${t.dict_rows.map(d => `<tr><td class="mono">${d[0]}</td><td>${d[1]}</td><td>${d[2]}</td></tr>`).join("")}
        </tbody>
      </table>
    `;
    $("#lim-list").innerHTML = t.lims.map(li => `<li>${li}</li>`).join("");
  }

  function downloadCsv() {
    const rows = getDataRows();
    const header = ["kode_kabupaten_kota", "nama_kabupaten_kota", "tahun", "jumlah_kasus", "jumlah_penduduk", "laju_per_100rb", "kepadatan_penduduk", "persen_air_minum_layak", "persen_sanitasi_layak"];
    const lines = [header.join(",")].concat(rows.map(r => [
      r.code, `"${r.name}"`, r.year, r.cases, r.population, r.rate.toFixed(2), r.density, r.water, r.sanitation,
    ].join(",")));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `dbd_jabar_${state.dtYear}_${rows.length}rows.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  /* ------------------------------------------------------------------------
     Language, Theme, Tab Switching & Init
     ------------------------------------------------------------------------ */
  function applyLang() {
    const t = T();
    document.documentElement.lang = state.lang;
    document.title = t.page_title;
    const back = $(".home-link");
    back.textContent = state.lang === "id" ? "← Beranda" : "← Home";
    back.href = "../?lang=" + state.lang + "&region=" + encodeURIComponent(state.region);
    $(".hero-focal").setAttribute("aria-label", t.focal_title);
    $("#theme-toggle").setAttribute("aria-label", state.lang === "id" ? "Ganti tema" : "Switch theme");
    $(".tab-shell").setAttribute("aria-label", state.lang === "id" ? "Fokus analisis" : "Analysis tabs");
    $$("[data-i18n]").forEach(el => {
      const val = t[el.dataset.i18n];
      if (val != null) el.textContent = val;
    });
    // Report and script documentation open in the language the page is shown in.
    $$("[data-href-id]").forEach(el => { el.href = state.lang === "en" ? el.dataset.hrefEn : el.dataset.hrefId; });
    $$("[data-lang-btn]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.langBtn === state.lang)));
    $("#dt-search").placeholder = state.lang === "id" ? "Contoh: Garut, Kota Bandung, 3273" : "Example: Garut, Kota Bandung, 3273";
    hideTip();
    if (state.data) { populateRegionSelect(); renderAll(); }
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("statcomp_theme", theme);
    if (state.data) renderAll();
  }

  function switchTab(tabId) {
    state.tab = tabId;
    $$("#main-tablist [role='tab']").forEach(btn => {
      const active = btn.dataset.tab === tabId;
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
    });
    $$(".tab-panel").forEach(p => { p.hidden = p.id !== `panel-${tabId}`; });
    drawActiveTab();
    hideTip();
    syncURL();
  }

  const panels = new Map([
    ["overview", renderOverview], ["models", renderModels],
    ["resampling", renderResampling], ["computation", renderComputation],
    ["data", renderDataTab]
  ]);
  const stale = new Set();
  function drawActiveTab() {
    if (state.data && stale.delete(state.tab)) panels.get(state.tab)();
  }
  function renderAll() {
    renderHeroAxis();
    for (const key of panels.keys()) stale.add(key);
    drawActiveTab();
  }

  function bindEvents() {
    $$("[data-lang-btn]").forEach(b => b.addEventListener("click", () => {
      state.lang = b.dataset.langBtn;
      syncURL();
      applyLang();
    }));

    $("#theme-toggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    const tabs = $$("#main-tablist [role='tab']");
    tabs.forEach((btn, i) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
      btn.addEventListener("keydown", ev => {
        if (ev.key === "ArrowRight") { ev.preventDefault(); const n = tabs[(i + 1) % tabs.length]; n.focus(); switchTab(n.dataset.tab); }
        if (ev.key === "ArrowLeft") { ev.preventDefault(); const p = tabs[(i - 1 + tabs.length) % tabs.length]; p.focus(); switchTab(p.dataset.tab); }
      });
    });

    $("#ov-year").addEventListener("change", e => { state.ovYear = e.target.value; renderOverview(); });
    $("#ov-type").addEventListener("change", e => { state.ovType = e.target.value; renderOverview(); });
    $("#ov-region").addEventListener("change", e => selectRegion(e.target.value));

    $$("[data-scatter]").forEach(b => b.addEventListener("click", () => {
      state.scatter = b.dataset.scatter;
      $$("[data-scatter]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      renderScatterChart();
    }));

    $$("[data-rank]").forEach(b => b.addEventListener("click", () => {
      state.rankMetric = b.dataset.rank;
      $$("[data-rank]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      renderOverview();
    }));

    $$("[data-model]").forEach(b => b.addEventListener("click", () => {
      state.model = b.dataset.model;
      $$("[data-model]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      syncURL();
      renderModelTable();
    }));

    ["#sl-san", "#sl-wat", "#sl-den"].forEach(id => $(id).addEventListener("input", renderSimulator));
    $$("[data-preset]").forEach(b => b.addEventListener("click", () => {
      const p = b.dataset.preset;
      if (p === "san10") { $("#sl-san").value = 10; $("#sl-wat").value = 0; $("#sl-den").value = 1; }
      else if (p === "wat5") { $("#sl-san").value = 0; $("#sl-wat").value = 5.2; $("#sl-den").value = 1; }
      else { $("#sl-san").value = 0; $("#sl-wat").value = 0; $("#sl-den").value = 1; }
      renderSimulator();
    }));

    $$("[data-boot]").forEach(b => b.addEventListener("click", () => {
      state.bootVar = b.dataset.boot;
      $$("[data-boot]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      renderBootstrapChart();
    }));

    $$("[data-jacksort]").forEach(b => b.addEventListener("click", () => {
      state.jackSort = b.dataset.jacksort;
      $$("[data-jacksort]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      renderJackknifeChart();
    }));

    $("#dt-search").addEventListener("input", e => { state.dtSearch = e.target.value; renderDataTab(); });
    $("#dt-year").addEventListener("change", e => { state.dtYear = e.target.value; renderDataTab(); });
    $("#dt-type").addEventListener("change", e => { state.dtType = e.target.value; renderDataTab(); });
    $("#btn-csv").addEventListener("click", downloadCsv);
  }

  async function init() {
    applyTheme(state.theme);
    bindEvents();
    applyLang();

    const banner = $("#state-banner");
    try {
      const res = await fetch("../data/dashboard_data.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.data = await res.json();
      banner.hidden = true;
      if (!state.data.regions.some(r => r.code === state.region)) state.region = state.data.regions[0].code;
      populateRegionSelect();
      $$("[data-model]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.model === state.model)));
      switchTab(state.tab);
      renderAll();
      if (location.hash === "#analysis") $(".tab-shell").scrollIntoView({behavior:"instant"});
    } catch (err) {
      banner.classList.add("is-error");
      banner.innerHTML = `<p>${T().error_text}</p><button type="button" class="pill-btn" id="btn-retry">${T().retry_btn}</button>`;
      $("#btn-retry").addEventListener("click", () => location.reload());
      console.error(err);
    }
  }

  init();
})();
