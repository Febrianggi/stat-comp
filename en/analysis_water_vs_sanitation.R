# en/analysis_water_vs_sanitation.R (English version of analisis_air_vs_sanitasi.R)
# Group 7, Statistical Computing 2026.
# Question: which is more strongly associated with the recorded dengue rate in West Java
# (2022-2024), access to proper drinking water or access to proper sanitation?
#
# This script uses the functions in en/group7_script.R: estimate_quasi_newton(),
# estimate_bootstrap(), estimate_jackknife(), read_data(). Every table (.tex) and figure (.pdf)
# of the English report is made here.
# Usage (from the repository root): Rscript en/analysis_water_vs_sanitation.R . en/results

args <- commandArgs(TRUE)
dir_in <- if (length(args) >= 1) args[1] else "."
dir_out <- if (length(args) >= 2) args[2] else file.path("en", "results")
dir.create(dir_out, recursive = TRUE, showWarnings = FALSE)
suppressMessages(library(geepack))
script_lines <- readLines(file.path(dir_in, "en", "group7_script.R"))
eval(parse(text = script_lines[seq_len(grep("^# =+ ANALYSIS", script_lines) - 1)]))

# ---- English number format ----
f <- function(x, d = 3) ifelse(is.na(x), "-", sub("^-", "$-$", formatC(x, format = "f", digits = d, big.mark = ",", decimal.mark = ".")))
fi <- function(x) formatC(x, format = "d", big.mark = ",")
fsci <- function(x, d = 2) {
  if (x == 0) return("0")
  e <- floor(log10(abs(x))); m <- x / 10^e
  sprintf("$%s \\times 10^{%d}$", formatC(m, format = "f", digits = d), e)
}
fp <- function(p) ifelse(p < 0.001, "$<0.001$", f(p, 3))
write_rows <- function(rows, file) writeLines(paste0(rows, " \\\\"), file.path(dir_out, paste0(file, ".tex")))
values <- list(); keep <- function(name, value) values[[name]] <<- unname(as.character(value))
pdf_out <- function(name, w = 6.3, hh = 3.6) cairo_pdf(file.path(dir_out, paste0(name, ".pdf")), w, hh, family = "Times New Roman")
par_std <- function() par(mar = c(4.2, 4.4, 1.2, 1), mgp = c(2.6, 0.7, 0), cex = 0.9, las = 1)
# Region names in English: "Kabupaten Bogor" -> "Bogor Regency", "Kota Bandung" -> "Bandung City", "Bandung Barat" -> "West Bandung"
en_name <- function(s) sub("^Kota (.*)$", "\\1 City", sub("^Kabupaten (.*)$", "\\1 Regency", sub("Bandung Barat", "West Bandung", s)))
short_name <- function(s) sub(" Regency$", " Reg.", en_name(s))

# ================= Step 1: data =================
data <- read_data(file.path(dir_in, "Data_Kelompok 7.csv"))
id <- "kode_kabupaten_kota"
check <- c(rows = nrow(data), regions = length(unique(data[[id]])), na = sum(is.na(data)),
           three_per_region = all(table(data[[id]]) == 3), duplicates = anyDuplicated(data[, c(id, "tahun")]))
print(check)
keep("nNA", check[["na"]])

# Standardisation (z) uses the mean and SD of the 81 rows, once for every fit and resample,
# so the water and sanitation coefficients share one unit: per 1 SD.
data$rate_100k <- 1e5 * data$jumlah_kasus / data$jumlah_penduduk
data$lden <- log(data$kepadatan_penduduk)
sd_water <- sd(data$persen_air_minum_layak); sd_san <- sd(data$persen_sanitasi_layak); sd_ld <- sd(data$lden)
data$z_kep <- (data$lden - mean(data$lden)) / sd_ld
data$z_air <- (data$persen_air_minum_layak - mean(data$persen_air_minum_layak)) / sd_water
data$z_san <- (data$persen_sanitasi_layak - mean(data$persen_sanitasi_layak)) / sd_san
keep("sdair", f(sd_water, 2)); keep("sdsan", f(sd_san, 2)); keep("sdlk", f(sd_ld, 3))
keep("kalikep", f(exp(sd_ld), 2))

# ================= 4.1 Descriptive statistics =================
v <- list("Dengue cases ($Y$)" = data$jumlah_kasus,
          "Dengue rate per 100,000 population" = data$rate_100k,
          "Population density ($X_1$, people/km$^2$)" = data$kepadatan_penduduk,
          "Proper drinking water access ($X_2$, \\%)" = data$persen_air_minum_layak,
          "Proper sanitation access ($X_3$, \\%)" = data$persen_sanitasi_layak)
dg <- c(0, 2, 0, 2, 2)
write_rows(mapply(function(n, x, d) { q <- quantile(x, c(.25, .5, .75))
  sprintf("%s & %s & %s & %s & %s & %s & %s & %s", n, f(min(x), d), f(q[1], d), f(q[2], d), f(mean(x), d), f(q[3], d), f(max(x), d), f(sd(x), d))
}, names(v), v, dg), "descriptive")
keep("ragamY", fi(round(var(data$jumlah_kasus)))); keep("rataY", f(mean(data$jumlah_kasus), 1))
keep("rasioRagam", fi(round(var(data$jumlah_kasus) / mean(data$jumlah_kasus))))

py <- aggregate(cbind(jumlah_kasus, jumlah_penduduk) ~ tahun, data, sum)
py$rate <- 1e5 * py$jumlah_kasus / py$jumlah_penduduk
ma <- aggregate(cbind(persen_air_minum_layak, persen_sanitasi_layak) ~ tahun, data, mean)
write_rows(sprintf("%s & %s & %s & %s & %s & %s", py$tahun, fi(py$jumlah_kasus), fi(py$jumlah_penduduk), f(py$rate, 2),
                   f(ma$persen_air_minum_layak, 2), f(ma$persen_sanitasi_layak, 2)), "per_year")
for (k in 1:3) keep(paste0("laju", c("a", "b", "c")[k]), f(py$rate[k], 2))
pattern <- with(data, tapply(rate_100k, kode_kabupaten_kota, function(x) x[2] < x[1] && x[3] > x[2]))
keep("nPola", sum(pattern))

# correlation
km <- cbind(rate = data$rate_100k, lden = data$lden, water = data$persen_air_minum_layak, san = data$persen_sanitasi_layak)
R <- cor(km)
lab_k <- c("Dengue rate per 100,000", "log density", "Proper drinking water access", "Proper sanitation access")
write_rows(sapply(1:4, function(i) paste(c(lab_k[i], sapply(1:4, function(j) if (j <= i) f(R[i, j], 3) else "")), collapse = " & ")), "correlation")
keep("rAirLaju", f(R["water", "rate"], 3)); keep("rSanLaju", f(R["san", "rate"], 3))
keep("rAirKep", f(R["water", "lden"], 3)); keep("rSanKep", f(R["san", "lden"], 3)); keep("rAirSan", f(R["water", "san"], 3))
keep("rKepLaju", f(R["lden", "rate"], 3))
# VIF of the combined-model predictors
Xv <- data[, c("lden", "persen_air_minum_layak", "persen_sanitasi_layak")]
vif <- sapply(names(Xv), function(n) 1 / (1 - summary(lm(Xv[[n]] ~ ., data = Xv[setdiff(names(Xv), n)]))$r.squared))
write_rows(sprintf("%s & %s", c("log density ($X_1$)", "Proper drinking water access ($X_2$)", "Proper sanitation access ($X_3$)"), f(vif, 3)), "vif")
keep("vifMaks", f(max(vif), 2))

# summary per region
w <- aggregate(cbind(jumlah_kasus, rate_100k, kepadatan_penduduk, persen_air_minum_layak, persen_sanitasi_layak) ~ nama_kabupaten_kota, data, mean)
w <- w[order(-w$rate_100k), ]
write_rows(sprintf("%d & %s & %s & %s & %s & %s & %s", seq_len(nrow(w)), short_name(w$nama_kabupaten_kota), f(w$jumlah_kasus, 1), f(w$rate_100k, 2),
                   fi(round(w$kepadatan_penduduk)), f(w$persen_air_minum_layak, 2), f(w$persen_sanitasi_layak, 2)), "regions")
keep("wTinggi", en_name(w$nama_kabupaten_kota[1])); keep("wTinggiL", f(w$rate_100k[1], 2))
keep("wRendah", en_name(w$nama_kabupaten_kota[27])); keep("wRendahL", f(w$rate_100k[27], 2))
write_rows(sprintf("%s & %s & %d & %s & %s & %s & %s", data$kode_kabupaten_kota, short_name(data$nama_kabupaten_kota), as.integer(as.character(data$tahun)),
                   fi(data$jumlah_kasus), fi(data$jumlah_penduduk), fi(data$kepadatan_penduduk),
                   paste(f(data$persen_air_minum_layak, 2), "&", f(data$persen_sanitasi_layak, 2))), "dataset")

# ---- descriptive figures ----
pdf_out("case_distribution", 6.3, 2.9); par_std()
hist(data$jumlah_kasus, breaks = 16, col = "grey80", border = "white", main = "", xlab = "Dengue cases", ylab = "Frequency")
hist(data$rate_100k, breaks = 16, col = "grey80", border = "white", main = "", xlab = "Rate per 100,000 population", ylab = "Frequency")
dev.off()

pdf_out("yearly_trend", 6.3, 3.3); par_std()
th <- 2022:2024
matplot(th, matrix(data$rate_100k, 3), type = "l", lty = 1, col = "grey70", xaxt = "n", xlab = "Year", ylab = "Rate per 100,000 population")
axis(1, th); lines(th, py$rate, lwd = 3); points(th, py$rate, pch = 19)
legend("topleft", c("One regency/city", "West Java"), col = c("grey70", "black"), lwd = c(1, 3), bty = "n", cex = 0.85)
dev.off()

pdf_out("regional_rates", 6.3, 6.4); par(mar = c(4.2, 12, 1, 1), mgp = c(2.6, 0.7, 0), cex = 0.85, las = 1)
ww <- w[order(w$rate_100k), ]
barplot(ww$rate_100k, names.arg = en_name(ww$nama_kabupaten_kota), horiz = TRUE, col = "grey60", border = NA,
        xlab = "Mean dengue rate per 100,000 population, 2022-2024")
dev.off()

pdf_out("water_sanitation_rate", 6.3, 3.1); par_std()
pc <- c(1, 2, 17)[as.integer(data$tahun)]
plot(data$persen_air_minum_layak, data$rate_100k, pch = pc, xlab = "Proper drinking water access (%)", ylab = "Rate per 100,000")
abline(lm(rate_100k ~ persen_air_minum_layak, data), lty = 2)
legend("topleft", c("2022", "2023", "2024"), pch = c(1, 2, 17), bty = "n", cex = 0.8)
plot(data$persen_sanitasi_layak, data$rate_100k, pch = pc, xlab = "Proper sanitation access (%)", ylab = "Rate per 100,000")
abline(lm(rate_100k ~ persen_sanitasi_layak, data), lty = 2)
dev.off()

pdf_out("water_vs_sanitation", 6.3, 3.1); par_std()
plot(data$persen_air_minum_layak, data$persen_sanitasi_layak, pch = pc, xlab = "Proper drinking water access (%)", ylab = "Proper sanitation access (%)")
plot(data$kepadatan_penduduk, data$persen_air_minum_layak, log = "x", pch = pc, xlab = "Density (people/km2, log scale)", ylab = "Proper drinking water access (%)")
dev.off()

# ================= Steps 3-4: four GEE models fitted with Quasi-Newton =================
base <- jumlah_kasus ~ tahun + z_kep + offset(log(jumlah_penduduk))
models <- list(base = base,
               water = update(base, . ~ . + z_air),
               sanitation = update(base, . ~ . + z_san),
               combined = update(base, . ~ . + z_air + z_san))
model_name <- c(base = "M0 base", water = "M1 water", sanitation = "M2 sanitation", combined = "M3 combined")
coef_lab <- c("(Intercept)" = "Intercept", tahun2023 = "Year 2023", tahun2024 = "Year 2024",
              z_kep = "log density ($Z_1$)", z_air = "Drinking water ($Z_2$)", z_san = "Sanitation ($Z_3$)")

fit <- lapply(models, function(m) estimate_quasi_newton(m, data, id, corstr = "independence", verbose = FALSE))
sw <- lapply(fit, function(r) {
  y <- data$jumlah_kasus; mu <- r$fitted
  list(V = r$vcov, se = r$se_robust, phi = sum((y - mu)^2 / mu) / (r$n - length(r$coefficients)))
})
gee <- lapply(models, function(m) do.call(geeglm, list(formula = m, family = poisson(), data = data, id = factor(data[[id]]), corstr = "independence")))
gl <- lapply(models, function(m) glm(m, family = poisson(), data = data))
G <- length(unique(data[[id]])); df_t <- G - 1
keep("nKlaster", G); keep("dft", df_t); keep("tkrit", f(qt(.975, df_t), 3))

# diagnostics + validation
diag_tab <- t(sapply(names(models), function(m) c(fit[[m]]$status, fit[[m]]$iteration, fit[[m]]$norm_U,
  max(abs(fit[[m]]$coefficients - coef(gee[[m]]))), max(abs(sw[[m]]$se - summary(gee[[m]])$coefficients[, "Std.err"])), sw[[m]]$phi)))
write_rows(sprintf("%s & %d & %d & %s & %s & %s & %s", model_name, as.integer(diag_tab[, 1]), as.integer(diag_tab[, 2]),
                   sapply(diag_tab[, 3], fsci), sapply(diag_tab[, 4], fsci), sapply(diag_tab[, 5], fsci), f(diag_tab[, 6], 1)), "diagnostics")
keep("iterGab", fit$combined$iteration); keep("difMaks", fsci(max(diag_tab[, 4]))); keep("difSEMaks", fsci(max(diag_tab[, 5])))
keep("phiGab", f(sw$combined$phi, 1)); keep("phiMin", f(min(diag_tab[, 6]), 0)); keep("phiMaks", f(max(diag_tab[, 6]), 0))

wald <- function(m) {
  b <- fit[[m]]$coefficients; s <- sw[[m]]$se; z <- b / s
  data.frame(k = names(b), b = b, s = s, z = z, pz = 2 * pnorm(-abs(z)), pt = 2 * pt(-abs(z), df_t),
             irr = exp(b), lo = exp(b - qt(.975, df_t) * s), hi = exp(b + qt(.975, df_t) * s))
}
W <- lapply(names(models), wald); names(W) <- names(models)
wald_row <- function(w) sprintf("%s & %s & %s & %s & %s & %s & %s & [%s; %s]", coef_lab[w$k], f(w$b, 4), f(w$s, 4), f(w$z, 2), fp(w$pz), fp(w$pt), f(w$irr, 3), f(w$lo, 3), f(w$hi, 3))
# single-predictor table: only the environmental and density predictors
single <- rbind(cbind(m = "M1 water", W$water[W$water$k %in% c("z_kep", "z_air"), ]), cbind(m = "M2 sanitation", W$sanitation[W$sanitation$k %in% c("z_kep", "z_san"), ]))
write_rows(sprintf("%s & %s & %s & %s & %s & %s & %s & %s", single$m, coef_lab[single$k], f(single$b, 4), f(single$s, 4), fp(single$pz), fp(single$pt), f(single$irr, 3),
                   sprintf("[%s; %s]", f(single$lo, 3), f(single$hi, 3))), "single_models")
write_rows(wald_row(W$combined), "combined_model")
# macro tags keep the original short codes (air = water, san = sanitation, gab = combined, kep = density)
tag_of <- c(water = "air", sanitation = "san", combined = "gab")
for (m in c("water", "sanitation", "combined")) for (k in c("z_air", "z_san", "z_kep")) {
  r <- W[[m]][W[[m]]$k == k, ]; if (!nrow(r)) next
  tag <- paste0(tag_of[[m]], sub("z_", "", k))
  keep(paste0("b", tag), f(r$b, 3)); keep(paste0("p", tag), f(r$pt, 3)); keep(paste0("pz", tag), f(r$pz, 3))
  keep(paste0("irr", tag), f(r$irr, 3)); keep(paste0("lo", tag), f(r$lo, 3)); keep(paste0("hi", tag), f(r$hi, 3))
  keep(paste0("pct", tag), f(abs(100 * (r$irr - 1)), 1))
}
# combined-model IRR per 10 percentage points (a practical unit)
bg <- fit$combined$coefficients
keep("irrAirSepuluh", f(exp(10 * bg[["z_air"]] / sd_water), 3)); keep("irrSanSepuluh", f(exp(10 * bg[["z_san"]] / sd_san), 3))
keep("pctSanSepuluh", f(100 * (1 - exp(10 * bg[["z_san"]] / sd_san)), 1)); keep("pctAirSepuluh", f(100 * (exp(10 * bg[["z_air"]] / sd_water) - 1), 1))

# test of equal effect size: H0 |b_water| = |b_san|. The signs differ, so this equals b_water + b_san = 0.
Vg <- sw$combined$V; cc <- setNames(rep(0, length(bg)), names(bg)); cc[c("z_air", "z_san")] <- 1
dlt <- sum(cc * bg); sdl <- sqrt(drop(t(cc) %*% Vg %*% cc)); tz <- dlt / sdl
keep("selisihB", f(dlt, 3)); keep("seDelta", f(sdl, 3)); keep("zDelta", f(tz, 2)); keep("pDelta", f(2 * pt(-abs(tz), df_t), 3))
keep("covAS", f(Vg["z_air", "z_san"] / sqrt(Vg["z_air", "z_air"] * Vg["z_san", "z_san"]), 3))

# QIC
q <- t(sapply(gee, function(g) QIC(g)[c("QIC", "QICu", "Quasi Lik")]))
qs <- q[, "QIC"] / sw$combined$phi
write_rows(sprintf("%s & %d & %s & %s & %s & %s & %s", model_name, sapply(fit, function(x) length(x$coefficients)), f(q[, "QIC"], 1), f(q[, "QICu"], 1), f(qs, 2), f(qs - min(qs), 2), f(qs[["base"]] - qs, 2)), "qic")
keep("qsAir", f(qs[["water"]] - min(qs), 2)); keep("qsSan", f(qs[["sanitation"]] - min(qs), 2)); keep("qsDasar", f(qs[["base"]] - min(qs), 2))

# ================= Step 5: bootstrap and jackknife of the combined model =================
fg <- models$combined
bo <- estimate_bootstrap(fg, data, id, B = 999, seed = 7007, full = fit$combined, verbose = FALSE)
ja <- estimate_jackknife(fg, data, id, full = fit$combined, verbose = FALSE)
bo$se <- setNames(bo$table$se_boot, bo$table$coefficient); bo$bias <- setNames(bo$table$bias_boot, bo$table$coefficient)
ja$se <- setNames(ja$table$se_jack, ja$table$coefficient); ja$bias <- setNames(ja$table$bias_jack, ja$table$coefficient)
ja$corrected <- setNames(ja$table$jack_estimate, ja$table$coefficient)
keep("nBoot", bo$n_success); keep("nJack", ja$n_success); keep("tBoot", f(bo$time, 1))
okb <- bo$estimates[!is.na(bo$estimates[, 1]), ]
ci_b <- apply(okb, 2, quantile, c(.025, .975))
tk <- qt(.975, df_t); ci_j <- rbind(ja$corrected - tk * ja$se, ja$corrected + tk * ja$se)
s3 <- sw$combined$se; ci_s <- rbind(bg - tk * s3, bg + tk * s3)
kk <- names(bg)[-1]
write_rows(sprintf("%s & %s & %s & %s & %s & %s & %s", coef_lab[kk], f(bg[kk], 4), f(s3[kk], 4), f(bo$se[kk], 4), f(ja$se[kk], 4), f(bo$bias[kk], 4), f(ja$bias[kk], 4)), "resampling_se")
fmtci <- function(ci, j) sprintf("[%s; %s]", f(ci[1, j], 3), f(ci[2, j], 3))
write_rows(sapply(kk, function(j) sprintf("%s & %s & %s & %s", coef_lab[j], fmtci(ci_s, j), fmtci(ci_b, j), fmtci(ci_j, j))), "resampling_ci")
for (k in c("z_air", "z_san")) { t <- sub("z_", "", k)
  keep(paste0("bciLo", t), f(ci_b[1, k], 3)); keep(paste0("bciHi", t), f(ci_b[2, k], 3))
  keep(paste0("jciLo", t), f(ci_j[1, k], 3)); keep(paste0("jciHi", t), f(ci_j[2, k], 3))
  keep(paste0("psign", t), f(100 * mean(sign(okb[, k]) == sign(bg[[k]])), 1)) }
# comparing effect sizes across the bootstrap replicates
dabs <- abs(okb[, "z_air"]) - abs(okb[, "z_san"])
keep("pAirLebih", f(100 * mean(dabs > 0), 1)); keep("dAbs", f(abs(bg[["z_air"]]) - abs(bg[["z_san"]]), 3))
keep("dAbsLo", f(quantile(dabs, .025), 3)); keep("dAbsHi", f(quantile(dabs, .975), 3))
# jackknife: influential clusters
nm <- setNames(en_name(data$nama_kabupaten_kota[!duplicated(data[[id]])]), data[[id]][!duplicated(data[[id]])])
Tj <- ja$estimates
inf <- data.frame(w = nm[rownames(Tj)], water = Tj[, "z_air"], san = Tj[, "z_san"], den = Tj[, "z_kep"])
inf$dwater <- inf$water - bg[["z_air"]]; inf$dsan <- inf$san - bg[["z_san"]]
top <- inf[order(-pmax(abs(inf$dwater), abs(inf$dsan))), ][1:5, ]
write_rows(sprintf("%s & %s & %s & %s & %s & %s", top$w, f(top$den, 4), f(top$water, 4), f(top$dwater, 4), f(top$san, 4), f(top$dsan, 4)), "jack_influence")
keep("jTop", top$w[1]); keep("jTopAir", f(top$water[1], 3)); keep("jTopSan", f(top$san[1], 3))
keep("jAirMin", f(min(inf$water), 3)); keep("jAirMaks", f(max(inf$water), 3)); keep("jSanMin", f(min(inf$san), 3)); keep("jSanMaks", f(max(inf$san), 3))
keep("jAirPos", sum(inf$water > 0)); keep("jSanNeg", sum(inf$san < 0))

pdf_out("resampling_spread", 6.3, 3.2); par_std()
hist(okb[, "z_air"], breaks = 30, col = rgb(0, 0, 0, .25), border = "white", xlim = range(okb[, c("z_air", "z_san")]), main = "",
     xlab = "Coefficient per 1 SD (bootstrap)", ylab = "Frequency")
hist(okb[, "z_san"], breaks = 30, col = rgb(0, 0, 0, .6), border = "white", add = TRUE)
abline(v = 0, lty = 2); legend("topright", c("Water (Z2)", "Sanitation (Z3)"), fill = c(rgb(0, 0, 0, .25), rgb(0, 0, 0, .6)), bty = "n", cex = 0.8)
plot(seq_len(G), inf$water, ylim = range(c(inf$water, inf$san, 0)), pch = 1, xlab = "Deleted cluster (code order)", ylab = "Coefficient without cluster i")
points(seq_len(G), inf$san, pch = 19); abline(h = c(bg[["z_air"]], bg[["z_san"]]), lty = c(3, 3)); abline(h = 0, lty = 2)
legend("right", c("Water (Z2)", "Sanitation (Z3)"), pch = c(1, 19), bty = "n", cex = 0.8)
dev.off()

# IRR per 1 SD forest plot: single models vs combined
pdf_out("forest_irr", 6.3, 2.9); par(mar = c(4.2, 11, 1, 1), mgp = c(2.6, 0.7, 0), cex = 0.85, las = 1)
fr <- rbind(W$water[W$water$k == "z_air", ], W$combined[W$combined$k == "z_air", ], W$sanitation[W$sanitation$k == "z_san", ], W$combined[W$combined$k == "z_san", ])
yy <- 4:1
plot(fr$irr, yy, log = "x", xlim = range(c(fr$lo, fr$hi)), ylim = c(0.5, 4.5), yaxt = "n", pch = 19, xlab = "IRR per 1 SD (95% CI, log scale)", ylab = "")
segments(fr$lo, yy, fr$hi, yy); abline(v = 1, lty = 2)
axis(2, yy, c("Water, model M1", "Water, model M3", "Sanitation, model M2", "Sanitation, model M3"))
dev.off()

mle <- coef(gl$combined); keep("difMLE", fsci(max(abs(fit$combined$coefficients - mle[names(fit$combined$coefficients)]))))

# starting value, tolerance, and iteration limit experiments (combined model)
pg <- length(bg)
scn <- list("Default" = list(), "Zero start" = list(start = rep(0, pg)),
            "Far start" = list(start = c(-5, rep(1, pg - 1))), "Tolerance $10^{-4}$" = list(tol = 1e-4),
            "Iteration limit 3" = list(maxit = 3))
exper <- do.call(rbind, lapply(names(scn), function(nm) {
  r <- do.call(estimate_quasi_newton, c(list(fg, data, id, verbose = FALSE), scn[[nm]]))
  data.frame(nm = nm, st = r$status_msg, it = r$iteration, u = r$norm_U, d = max(abs(r$coefficients - bg)))
}))
write_rows(sprintf("%s & %s & %d & %s & %s", exper$nm, exper$st, exper$it, sapply(exper$u, fsci), ifelse(exper$d == 0, "0", sapply(exper$d, fsci))), "experiments")
keep("iterNol", exper$it[2]); keep("iterJauh", exper$it[3]); keep("iterLonggar", exper$it[4])

pdf_out("qn_convergence", 6.3, 2.9); par_std()
tr <- fit$combined$trace_df
plot(tr$iteration, tr$norm_U, log = "y", type = "b", pch = 19, cex = .6, xlab = "Quasi-Newton iteration", ylab = "scaled max |U(beta)|")
abline(h = 1e-8, lty = 2)
dev.off()

# computing time for model M3: own R implementation vs geepack::geeglm and glm
reps <- 100
median_time <- function(expr) {
  env <- parent.frame()
  median(replicate(reps, { start_t <- Sys.time(); eval(expr, env); as.numeric(difftime(Sys.time(), start_t, units = "secs")) }))
}
wf <- do.call(rbind, lapply("independence", function(cs) data.frame(
  qn = median_time(quote(estimate_quasi_newton(fg, data, id, corstr = cs, verbose = FALSE))),
  gee = median_time(quote(geeglm(fg, family = poisson(), data = data, id = factor(data[[id]]), corstr = cs))),
  glm = if (cs == "independence") median_time(quote(glm(fg, family = poisson(), data = data))) else NA)))
klw <- split(seq_len(nrow(data)), factor(data[[id]], levels = unique(data[[id]]))); Gw <- length(klw)
set.seed(7007); t0 <- proc.time()[["elapsed"]]
bp <- t(sapply(1:999, function(b) {
  a <- sample(Gw, Gw, replace = TRUE); d_b <- data[unlist(klw[a]), , drop = FALSE]
  d_b$kb <- rep(seq_len(Gw), lengths(klw[a]))
  coef(geeglm(fg, family = poisson(), data = d_b, id = kb, corstr = "independence"))
}))
tbp <- proc.time()[["elapsed"]] - t0
t0 <- proc.time()[["elapsed"]]
jp <- t(sapply(seq_len(Gw), function(i) {
  d_i <- data[-klw[[i]], , drop = FALSE]; d_i$ki <- factor(d_i[[id]])
  coef(geeglm(fg, family = poisson(), data = d_i, id = ki, corstr = "independence"))
}))
tjp <- proc.time()[["elapsed"]] - t0
wk <- data.frame(nm = c("One fit, \\textit{independence}",
                        "Bootstrap 999 replicates", "Jackknife 27 replicates"),
                 qn = c(wf$qn, bo$time, ja$time), gee = c(wf$gee, tbp, tjp), glm = c(wf$glm, NA, NA))
wk$r <- wk$qn / wk$gee
print(wk)
fw <- function(x) ifelse(is.na(x), "-", ifelse(x < 1, f(1000 * x, 1), f(x, 2)))
write_rows(sprintf("%s & %s & %s & %s & %s", wk$nm, ifelse(wk$qn < 1, paste(fw(wk$qn), "ms"), paste(fw(wk$qn), "s")),
                   ifelse(wk$gee < 1, paste(fw(wk$gee), "ms"), paste(fw(wk$gee), "s")),
                   ifelse(is.na(wk$glm), "-", paste(fw(wk$glm), "ms")), f(wk$r, 1)), "timing")
dse_b <- max(abs(apply(bp, 2, sd) - bo$se)); dse_j <- max(abs(sqrt((Gw - 1) / Gw * colSums(sweep(jp, 2, colMeans(jp))^2)) - ja$se))
keep("wRasioMin", f(min(wk$r), 1)); keep("wRasioMaks", f(max(wk$r), 1))
keep("wRasioInd", f(wk$r[1], 1)); keep("wRasioBoot", f(wk$r[2], 1))
keep("wBootQN", f(wk$qn[2], 1)); keep("wBootGee", f(wk$gee[2], 1))
keep("dSEBootPaket", fsci(dse_b)); keep("dSEJackPaket", fsci(dse_j)); keep("nUlang", reps)

# number macros (LaTeX command names cannot hold digits, so digits become letters)
to_letters <- function(s) { for (d in 0:9) s <- gsub(as.character(d), LETTERS[d + 1], s); s }
writeLines(sprintf("\\newcommand{\\%s}{%s}", sapply(names(values), to_letters), unlist(values)), file.path(dir_out, "numbers.tex"))
cat("Done. Macros:", length(values), "\n"); print(unlist(values))
