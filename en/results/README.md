# English results

Tables (`.tex`), figures (`.pdf`), CSV files and `numbers.tex` produced by `en/group7_script.R` and `en/analysis_water_vs_sanitation.R`. The estimates match the Indonesian outputs in `hasil/`.

The computing-time values in `timing.tex` and the timing macros in `numbers.tex` (`tBoot`, `wRasio*`, `wBoot*`) are the measurements from the Indonesian run, so both reports report the same timings. The CSV files and the console logs in `en/output/` come from a separate run of the English scripts, so their timings differ. Running the English scripts again measures the speed of your own machine and overwrites them.

The Quasi-Newton CSV reports the 95% normal interval in rr_lower_z95 and rr_upper_z95. The model table uses Student t with 26 degrees of freedom. The two final columns of qic.tex report the gap to M3 and the gain over M0, both divided by M3 dispersion.
