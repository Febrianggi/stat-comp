# analisis_air_vs_sanitasi.R
# Kelompok 7, Komputasi Statistik 2026.
# Pertanyaan: mana yang lebih kuat berasosiasi dengan laju DBD tercatat di Jawa Barat
# (2022-2024), akses air minum layak atau akses sanitasi layak?
#
# Skrip ini memakai fungsi dari kelompok 7_script.R: estimasi_quasi_newton(),
# estimasi_bootstrap(), estimasi_jackknife(), baca_data(). Semua tabel (.tex) dan gambar (.pdf)
# laporan dibuat di sini.
# Pakai: Rscript analisis_air_vs_sanitasi.R . hasil

args <- commandArgs(TRUE)
dir_in <- if (length(args) >= 1) args[1] else "."
dir_out <- if (length(args) >= 2) args[2] else "hasil"
dir.create(dir_out, showWarnings = FALSE)
suppressMessages(library(geepack))
baris_sk <- readLines(file.path(dir_in, "kelompok 7_script.R"))
eval(parse(text = baris_sk[seq_len(grep("^# =+ ANALISIS", baris_sk) - 1)]))

# ---- format angka gaya Indonesia ----
f <- function(x, d = 3) ifelse(is.na(x), "-", sub("^-", "$-$", formatC(x, format = "f", digits = d, big.mark = ".", decimal.mark = ",")))
fi <- function(x) formatC(x, format = "d", big.mark = ".", decimal.mark = ",")
fsci <- function(x, d = 2) {
  if (x == 0) return("0")
  e <- floor(log10(abs(x))); m <- x / 10^e
  sprintf("$%s \\times 10^{%d}$", sub(".", "{,}", formatC(m, format = "f", digits = d), fixed = TRUE), e)
}
fp <- function(p) ifelse(p < 0.001, "$<0{,}001$", f(p, 3))
tulis <- function(baris, file) writeLines(paste0(baris, " \\\\"), file.path(dir_out, paste0(file, ".tex")))
nilai <- list(); simpan <- function(nama, isi) nilai[[nama]] <<- unname(as.character(isi))
pdf_out <- function(nama, w = 6.3, hh = 3.6) cairo_pdf(file.path(dir_out, paste0(nama, ".pdf")), w, hh, family = "Times New Roman")
par_std <- function() par(mar = c(4.2, 4.4, 1.2, 1), mgp = c(2.6, 0.7, 0), cex = 0.9, las = 1)

# ================= Tahap 1: data =================
data <- baca_data(file.path(dir_in, "Data_Kelompok 7.csv"))
id <- "kode_kabupaten_kota"
cek <- c(baris = nrow(data), wilayah = length(unique(data[[id]])), na = sum(is.na(data)),
         per_wilayah_3 = all(table(data[[id]]) == 3), duplikat = anyDuplicated(data[, c(id, "tahun")]))
print(cek)
simpan("nNA", cek[["na"]])

# Standardisasi (z) memakai rata-rata dan SD 81 baris, sekali untuk semua fit dan resampling,
# supaya koefisien air dan sanitasi berada pada satuan yang sama: per 1 SD.
data$laju_100rb <- 1e5 * data$jumlah_kasus / data$jumlah_penduduk
data$lkep <- log(data$kepadatan_penduduk)
sd_air <- sd(data$persen_air_minum_layak); sd_san <- sd(data$persen_sanitasi_layak); sd_lk <- sd(data$lkep)
data$z_kep <- (data$lkep - mean(data$lkep)) / sd_lk
data$z_air <- (data$persen_air_minum_layak - mean(data$persen_air_minum_layak)) / sd_air
data$z_san <- (data$persen_sanitasi_layak - mean(data$persen_sanitasi_layak)) / sd_san
simpan("sdair", f(sd_air, 2)); simpan("sdsan", f(sd_san, 2)); simpan("sdlk", f(sd_lk, 3))
simpan("kalikep", f(exp(sd_lk), 2))

# ================= 4.1 Statistika deskriptif =================
v <- list("Jumlah kasus DBD ($Y$)" = data$jumlah_kasus,
          "Laju DBD per 100.000 penduduk" = data$laju_100rb,
          "Kepadatan penduduk ($X_1$, jiwa/km$^2$)" = data$kepadatan_penduduk,
          "Akses air minum layak ($X_2$, \\%)" = data$persen_air_minum_layak,
          "Akses sanitasi layak ($X_3$, \\%)" = data$persen_sanitasi_layak)
dg <- c(0, 2, 0, 2, 2)
tulis(mapply(function(n, x, d) { q <- quantile(x, c(.25, .5, .75))
  sprintf("%s & %s & %s & %s & %s & %s & %s & %s", n, f(min(x), d), f(q[1], d), f(q[2], d), f(mean(x), d), f(q[3], d), f(max(x), d), f(sd(x), d))
}, names(v), v, dg), "deskriptif")
simpan("ragamY", fi(round(var(data$jumlah_kasus)))); simpan("rataY", f(mean(data$jumlah_kasus), 1))
simpan("rasioRagam", fi(round(var(data$jumlah_kasus) / mean(data$jumlah_kasus))))

pt <- aggregate(cbind(jumlah_kasus, jumlah_penduduk) ~ tahun, data, sum)
pt$laju <- 1e5 * pt$jumlah_kasus / pt$jumlah_penduduk
ma <- aggregate(cbind(persen_air_minum_layak, persen_sanitasi_layak) ~ tahun, data, mean)
tulis(sprintf("%s & %s & %s & %s & %s & %s", pt$tahun, fi(pt$jumlah_kasus), fi(pt$jumlah_penduduk), f(pt$laju, 2),
              f(ma$persen_air_minum_layak, 2), f(ma$persen_sanitasi_layak, 2)), "per_tahun")
for (k in 1:3) simpan(paste0("laju", c("a", "b", "c")[k]), f(pt$laju[k], 2))
pola <- with(data, tapply(laju_100rb, kode_kabupaten_kota, function(x) x[2] < x[1] && x[3] > x[2]))
simpan("nPola", sum(pola))

# korelasi
km <- cbind(laju = data$laju_100rb, lkep = data$lkep, air = data$persen_air_minum_layak, san = data$persen_sanitasi_layak)
R <- cor(km)
lab_k <- c("Laju DBD per 100.000", "log kepadatan", "Akses air minum layak", "Akses sanitasi layak")
tulis(sapply(1:4, function(i) paste(c(lab_k[i], sapply(1:4, function(j) if (j <= i) f(R[i, j], 3) else "")), collapse = " & ")), "korelasi")
simpan("rAirLaju", f(R["air", "laju"], 3)); simpan("rSanLaju", f(R["san", "laju"], 3))
simpan("rAirKep", f(R["air", "lkep"], 3)); simpan("rSanKep", f(R["san", "lkep"], 3)); simpan("rAirSan", f(R["air", "san"], 3))
simpan("rKepLaju", f(R["lkep", "laju"], 3))
# VIF prediktor model gabungan
Xv <- data[, c("lkep", "persen_air_minum_layak", "persen_sanitasi_layak")]
vif <- sapply(names(Xv), function(n) 1 / (1 - summary(lm(Xv[[n]] ~ ., data = Xv[setdiff(names(Xv), n)]))$r.squared))
tulis(sprintf("%s & %s", c("log kepadatan ($X_1$)", "Akses air minum layak ($X_2$)", "Akses sanitasi layak ($X_3$)"), f(vif, 3)), "vif")
simpan("vifMaks", f(max(vif), 2))

# ringkasan per wilayah
singkat <- function(s) sub("Kabupaten", "Kab.", s)
w <- aggregate(cbind(jumlah_kasus, laju_100rb, kepadatan_penduduk, persen_air_minum_layak, persen_sanitasi_layak) ~ nama_kabupaten_kota, data, mean)
w <- w[order(-w$laju_100rb), ]
tulis(sprintf("%d & %s & %s & %s & %s & %s & %s", seq_len(nrow(w)), singkat(w$nama_kabupaten_kota), f(w$jumlah_kasus, 1), f(w$laju_100rb, 2),
              fi(round(w$kepadatan_penduduk)), f(w$persen_air_minum_layak, 2), f(w$persen_sanitasi_layak, 2)), "wilayah")
simpan("wTinggi", w$nama_kabupaten_kota[1]); simpan("wTinggiL", f(w$laju_100rb[1], 2))
simpan("wRendah", w$nama_kabupaten_kota[27]); simpan("wRendahL", f(w$laju_100rb[27], 2))
tulis(sprintf("%s & %s & %d & %s & %s & %s & %s", data$kode_kabupaten_kota, singkat(data$nama_kabupaten_kota), as.integer(as.character(data$tahun)),
              fi(data$jumlah_kasus), fi(data$jumlah_penduduk), fi(data$kepadatan_penduduk),
              paste(f(data$persen_air_minum_layak, 2), "&", f(data$persen_sanitasi_layak, 2))), "dataset")

# ---- gambar deskriptif ----
pdf_out("distribusi_kasus", 6.3, 2.9); par_std()
hist(data$jumlah_kasus, breaks = 16, col = "grey80", border = "white", main = "", xlab = "Jumlah kasus DBD", ylab = "Frekuensi")
hist(data$laju_100rb, breaks = 16, col = "grey80", border = "white", main = "", xlab = "Laju per 100.000 penduduk", ylab = "Frekuensi")
dev.off()

pdf_out("tren_tahun", 6.3, 3.3); par_std()
th <- 2022:2024
matplot(th, matrix(data$laju_100rb, 3), type = "l", lty = 1, col = "grey70", xaxt = "n", xlab = "Tahun", ylab = "Laju per 100.000 penduduk")
axis(1, th); lines(th, pt$laju, lwd = 3); points(th, pt$laju, pch = 19)
legend("topleft", c("Satu kabupaten/kota", "Jawa Barat"), col = c("grey70", "black"), lwd = c(1, 3), bty = "n", cex = 0.85)
dev.off()

pdf_out("laju_wilayah", 6.3, 6.4); par(mar = c(4.2, 12, 1, 1), mgp = c(2.6, 0.7, 0), cex = 0.85, las = 1)
ww <- w[order(w$laju_100rb), ]
barplot(ww$laju_100rb, names.arg = ww$nama_kabupaten_kota, horiz = TRUE, col = "grey60", border = NA,
        xlab = "Rata-rata laju DBD per 100.000 penduduk, 2022-2024")
dev.off()

pdf_out("air_sanitasi_laju", 6.3, 3.1); par_std()
pc <- c(1, 2, 17)[as.integer(data$tahun)]
plot(data$persen_air_minum_layak, data$laju_100rb, pch = pc, xlab = "Akses air minum layak (%)", ylab = "Laju per 100.000")
abline(lm(laju_100rb ~ persen_air_minum_layak, data), lty = 2)
legend("topleft", c("2022", "2023", "2024"), pch = c(1, 2, 17), bty = "n", cex = 0.8)
plot(data$persen_sanitasi_layak, data$laju_100rb, pch = pc, xlab = "Akses sanitasi layak (%)", ylab = "Laju per 100.000")
abline(lm(laju_100rb ~ persen_sanitasi_layak, data), lty = 2)
dev.off()

pdf_out("air_vs_sanitasi", 6.3, 3.1); par_std()
plot(data$persen_air_minum_layak, data$persen_sanitasi_layak, pch = pc, xlab = "Akses air minum layak (%)", ylab = "Akses sanitasi layak (%)")
plot(data$kepadatan_penduduk, data$persen_air_minum_layak, log = "x", pch = pc, xlab = "Kepadatan (jiwa/km2, skala log)", ylab = "Akses air minum layak (%)")
dev.off()

# ================= Tahap 3-4: empat model GEE dengan Quasi-Newton =================
dasar <- jumlah_kasus ~ tahun + z_kep + offset(log(jumlah_penduduk))
model <- list(dasar = dasar,
              air = update(dasar, . ~ . + z_air),
              sanitasi = update(dasar, . ~ . + z_san),
              gabungan = update(dasar, . ~ . + z_air + z_san))
nama_model <- c(dasar = "M0 dasar", air = "M1 air", sanitasi = "M2 sanitasi", gabungan = "M3 gabungan")
lab_koef <- c("(Intercept)" = "Intersep", tahun2023 = "Tahun 2023", tahun2024 = "Tahun 2024",
              z_kep = "log kepadatan ($Z_1$)", z_air = "Air minum layak ($Z_2$)", z_san = "Sanitasi layak ($Z_3$)")

fit <- lapply(model, function(f) estimasi_quasi_newton(f, data, id, corstr = "independence", cetak = FALSE))
sw <- lapply(fit, function(r) {
  y <- data$jumlah_kasus; mu <- r$fitted
  list(V = r$vcov, se = r$se_robust, phi = sum((y - mu)^2 / mu) / (r$n - length(r$coefficients)))
})
gee <- lapply(model, function(f) do.call(geeglm, list(formula = f, family = poisson(), data = data, id = factor(data[[id]]), corstr = "independence")))
gl <- lapply(model, function(f) glm(f, family = poisson(), data = data))
G <- length(unique(data[[id]])); df_t <- G - 1
simpan("nKlaster", G); simpan("dft", df_t); simpan("tkrit", f(qt(.975, df_t), 3))

# diagnostik + validasi
diag_tab <- t(sapply(names(model), function(m) c(fit[[m]]$status, fit[[m]]$iterasi, fit[[m]]$norma_U,
  max(abs(fit[[m]]$coefficients - coef(gee[[m]]))), max(abs(sw[[m]]$se - summary(gee[[m]])$coefficients[, "Std.err"])), sw[[m]]$phi)))
tulis(sprintf("%s & %d & %d & %s & %s & %s & %s", nama_model, as.integer(diag_tab[, 1]), as.integer(diag_tab[, 2]),
              sapply(diag_tab[, 3], fsci), sapply(diag_tab[, 4], fsci), sapply(diag_tab[, 5], fsci), f(diag_tab[, 6], 1)), "diagnostik")
simpan("iterGab", fit$gabungan$iterasi); simpan("difMaks", fsci(max(diag_tab[, 4]))); simpan("difSEMaks", fsci(max(diag_tab[, 5])))
simpan("phiGab", f(sw$gabungan$phi, 1)); simpan("phiMin", f(min(diag_tab[, 6]), 0)); simpan("phiMaks", f(max(diag_tab[, 6]), 0))

wald <- function(m) {
  b <- fit[[m]]$coefficients; s <- sw[[m]]$se; z <- b / s
  data.frame(k = names(b), b = b, s = s, z = z, pz = 2 * pnorm(-abs(z)), pt = 2 * pt(-abs(z), df_t),
             irr = exp(b), lo = exp(b - qt(.975, df_t) * s), hi = exp(b + qt(.975, df_t) * s))
}
W <- lapply(names(model), wald); names(W) <- names(model)
baris_w <- function(w) sprintf("%s & %s & %s & %s & %s & %s & %s & [%s; %s]", lab_koef[w$k], f(w$b, 4), f(w$s, 4), f(w$z, 2), fp(w$pz), fp(w$pt), f(w$irr, 3), f(w$lo, 3), f(w$hi, 3))
# tabel model tunggal: hanya prediktor lingkungan dan kepadatan
tunggal <- rbind(cbind(m = "M1 air", W$air[W$air$k %in% c("z_kep", "z_air"), ]), cbind(m = "M2 sanitasi", W$sanitasi[W$sanitasi$k %in% c("z_kep", "z_san"), ]))
tulis(sprintf("%s & %s & %s & %s & %s & %s & %s & %s", tunggal$m, lab_koef[tunggal$k], f(tunggal$b, 4), f(tunggal$s, 4), fp(tunggal$pz), fp(tunggal$pt), f(tunggal$irr, 3),
              sprintf("[%s; %s]", f(tunggal$lo, 3), f(tunggal$hi, 3))), "model_tunggal")
tulis(baris_w(W$gabungan), "model_gabungan")
for (m in c("air", "sanitasi", "gabungan")) for (k in c("z_air", "z_san", "z_kep")) {
  r <- W[[m]][W[[m]]$k == k, ]; if (!nrow(r)) next
  tag <- paste0(substr(m, 1, 3), sub("z_", "", k))
  simpan(paste0("b", tag), f(r$b, 3)); simpan(paste0("p", tag), f(r$pt, 3)); simpan(paste0("pz", tag), f(r$pz, 3))
  simpan(paste0("irr", tag), f(r$irr, 3)); simpan(paste0("lo", tag), f(r$lo, 3)); simpan(paste0("hi", tag), f(r$hi, 3))
  simpan(paste0("pct", tag), f(abs(100 * (r$irr - 1)), 1))
}
# IRR gabungan per 10 poin persen (satuan praktis)
bg <- fit$gabungan$coefficients
simpan("irrAirSepuluh", f(exp(10 * bg[["z_air"]] / sd_air), 3)); simpan("irrSanSepuluh", f(exp(10 * bg[["z_san"]] / sd_san), 3))
simpan("pctSanSepuluh", f(100 * (1 - exp(10 * bg[["z_san"]] / sd_san)), 1)); simpan("pctAirSepuluh", f(100 * (exp(10 * bg[["z_air"]] / sd_air) - 1), 1))

# uji besar pengaruh sama: H0 |b_air| = |b_san|. Karena tanda berlawanan, setara b_air + b_san = 0.
Vg <- sw$gabungan$V; cc <- setNames(rep(0, length(bg)), names(bg)); cc[c("z_air", "z_san")] <- 1
dlt <- sum(cc * bg); sdl <- sqrt(drop(t(cc) %*% Vg %*% cc)); tz <- dlt / sdl
simpan("selisihB", f(dlt, 3)); simpan("seDelta", f(sdl, 3)); simpan("zDelta", f(tz, 2)); simpan("pDelta", f(2 * pt(-abs(tz), df_t), 3))
simpan("covAS", f(Vg["z_air", "z_san"] / sqrt(Vg["z_air", "z_air"] * Vg["z_san", "z_san"]), 3))

# QIC
q <- t(sapply(gee, function(g) QIC(g)[c("QIC", "QICu", "Quasi Lik")]))
qs <- q[, "QIC"] / sw$gabungan$phi
tulis(sprintf("%s & %d & %s & %s & %s & %s & %s", nama_model, sapply(fit, function(x) length(x$coefficients)), f(q[, "QIC"], 1), f(q[, "QICu"], 1), f(qs, 2), f(qs - min(qs), 2), f(qs[["dasar"]] - qs, 2)), "qic")
simpan("qsAir", f(qs[["air"]] - min(qs), 2)); simpan("qsSan", f(qs[["sanitasi"]] - min(qs), 2)); simpan("qsDasar", f(qs[["dasar"]] - min(qs), 2))

# ================= Tahap 5: bootstrap dan jackknife model gabungan =================
fg <- model$gabungan
bo <- estimasi_bootstrap(fg, data, id, B = 999, seed = 7007, penuh = fit$gabungan, cetak = FALSE)
ja <- estimasi_jackknife(fg, data, id, penuh = fit$gabungan, cetak = FALSE)
bo$se <- setNames(bo$tabel$se_boot, bo$tabel$koefisien); bo$bias <- setNames(bo$tabel$bias_boot, bo$tabel$koefisien)
ja$se <- setNames(ja$tabel$se_jack, ja$tabel$koefisien); ja$bias <- setNames(ja$tabel$bias_jack, ja$tabel$koefisien)
ja$corrected <- setNames(ja$tabel$estimasi_jack, ja$tabel$koefisien)
simpan("nBoot", bo$n_sukses); simpan("nJack", ja$n_sukses); simpan("tBoot", f(bo$waktu, 1))
okb <- bo$estimates[!is.na(bo$estimates[, 1]), ]
ci_b <- apply(okb, 2, quantile, c(.025, .975))
tk <- qt(.975, df_t); ci_j <- rbind(ja$corrected - tk * ja$se, ja$corrected + tk * ja$se)
s3 <- sw$gabungan$se; ci_s <- rbind(bg - tk * s3, bg + tk * s3)
kk <- names(bg)[-1]
tulis(sprintf("%s & %s & %s & %s & %s & %s & %s", lab_koef[kk], f(bg[kk], 4), f(s3[kk], 4), f(bo$se[kk], 4), f(ja$se[kk], 4), f(bo$bias[kk], 4), f(ja$bias[kk], 4)), "resampling_se")
fmtci <- function(ci, j) sprintf("[%s; %s]", f(ci[1, j], 3), f(ci[2, j], 3))
tulis(sapply(kk, function(j) sprintf("%s & %s & %s & %s", lab_koef[j], fmtci(ci_s, j), fmtci(ci_b, j), fmtci(ci_j, j))), "resampling_ci")
for (k in c("z_air", "z_san")) { t <- sub("z_", "", k)
  simpan(paste0("bciLo", t), f(ci_b[1, k], 3)); simpan(paste0("bciHi", t), f(ci_b[2, k], 3))
  simpan(paste0("jciLo", t), f(ci_j[1, k], 3)); simpan(paste0("jciHi", t), f(ci_j[2, k], 3))
  simpan(paste0("psign", t), f(100 * mean(sign(okb[, k]) == sign(bg[[k]])), 1)) }
# perbandingan besar pengaruh di bootstrap
dabs <- abs(okb[, "z_air"]) - abs(okb[, "z_san"])
simpan("pAirLebih", f(100 * mean(dabs > 0), 1)); simpan("dAbs", f(abs(bg[["z_air"]]) - abs(bg[["z_san"]]), 3))
simpan("dAbsLo", f(quantile(dabs, .025), 3)); simpan("dAbsHi", f(quantile(dabs, .975), 3))
# jackknife: klaster berpengaruh
nm <- setNames(data$nama_kabupaten_kota[!duplicated(data[[id]])], data[[id]][!duplicated(data[[id]])])
Tj <- ja$estimates
inf <- data.frame(w = nm[rownames(Tj)], air = Tj[, "z_air"], san = Tj[, "z_san"], kep = Tj[, "z_kep"])
inf$dair <- inf$air - bg[["z_air"]]; inf$dsan <- inf$san - bg[["z_san"]]
top <- inf[order(-pmax(abs(inf$dair), abs(inf$dsan))), ][1:5, ]
tulis(sprintf("%s & %s & %s & %s & %s & %s", top$w, f(top$kep, 4), f(top$air, 4), f(top$dair, 4), f(top$san, 4), f(top$dsan, 4)), "jack_pengaruh")
simpan("jTop", top$w[1]); simpan("jTopAir", f(top$air[1], 3)); simpan("jTopSan", f(top$san[1], 3))
simpan("jAirMin", f(min(inf$air), 3)); simpan("jAirMaks", f(max(inf$air), 3)); simpan("jSanMin", f(min(inf$san), 3)); simpan("jSanMaks", f(max(inf$san), 3))
simpan("jAirPos", sum(inf$air > 0)); simpan("jSanNeg", sum(inf$san < 0))

pdf_out("sebaran_resampling", 6.3, 3.2); par_std()
hist(okb[, "z_air"], breaks = 30, col = rgb(0, 0, 0, .25), border = "white", xlim = range(okb[, c("z_air", "z_san")]), main = "",
     xlab = "Koefisien per 1 SD (bootstrap)", ylab = "Frekuensi")
hist(okb[, "z_san"], breaks = 30, col = rgb(0, 0, 0, .6), border = "white", add = TRUE)
abline(v = 0, lty = 2); legend("topright", c("Air (Z2)", "Sanitasi (Z3)"), fill = c(rgb(0, 0, 0, .25), rgb(0, 0, 0, .6)), bty = "n", cex = 0.8)
plot(seq_len(G), inf$air, ylim = range(c(inf$air, inf$san, 0)), pch = 1, xlab = "Klaster yang dihapus (urutan kode)", ylab = "Koefisien tanpa klaster i")
points(seq_len(G), inf$san, pch = 19); abline(h = c(bg[["z_air"]], bg[["z_san"]]), lty = c(3, 3)); abline(h = 0, lty = 2)
legend("right", c("Air (Z2)", "Sanitasi (Z3)"), pch = c(1, 19), bty = "n", cex = 0.8)
dev.off()

# forest plot IRR per 1 SD: model tunggal vs gabungan
pdf_out("forest_irr", 6.3, 2.9); par(mar = c(4.2, 11, 1, 1), mgp = c(2.6, 0.7, 0), cex = 0.85, las = 1)
fr <- rbind(W$air[W$air$k == "z_air", ], W$gabungan[W$gabungan$k == "z_air", ], W$sanitasi[W$sanitasi$k == "z_san", ], W$gabungan[W$gabungan$k == "z_san", ])
yy <- 4:1
plot(fr$irr, yy, log = "x", xlim = range(c(fr$lo, fr$hi)), ylim = c(0.5, 4.5), yaxt = "n", pch = 19, xlab = "IRR per 1 SD (IK 95%, skala log)", ylab = "")
segments(fr$lo, yy, fr$hi, yy); abline(v = 1, lty = 2)
axis(2, yy, c("Air, model M1", "Air, model M3", "Sanitasi, model M2", "Sanitasi, model M3"))
dev.off()

mle <- coef(gl$gabungan); simpan("difMLE", fsci(max(abs(fit$gabungan$coefficients - mle[names(fit$gabungan$coefficients)]))))

# eksperimen titik awal, toleransi, batas iterasi (model gabungan)
pg <- length(bg)
skn <- list("Bawaan" = list(), "Titik awal nol" = list(start = rep(0, pg)),
            "Titik awal jauh" = list(start = c(-5, rep(1, pg - 1))), "Toleransi $10^{-4}$" = list(tol = 1e-4),
            "Batas iterasi 3" = list(maxit = 3))
eks <- do.call(rbind, lapply(names(skn), function(nm) {
  r <- do.call(estimasi_quasi_newton, c(list(fg, data, id, cetak = FALSE), skn[[nm]]))
  data.frame(nm = nm, st = r$pesan, it = r$iterasi, u = r$norma_U, d = max(abs(r$coefficients - bg)))
}))
tulis(sprintf("%s & %s & %d & %s & %s", eks$nm, eks$st, eks$it, sapply(eks$u, fsci), ifelse(eks$d == 0, "0", sapply(eks$d, fsci))), "eksperimen")
simpan("iterNol", eks$it[2]); simpan("iterJauh", eks$it[3]); simpan("iterLonggar", eks$it[4])

pdf_out("konvergensi_qn", 6.3, 2.9); par_std()
tr <- fit$gabungan$jejak
plot(tr$iterasi, tr$norma_U, log = "y", type = "b", pch = 19, cex = .6, xlab = "Iterasi Quasi-Newton", ylab = "max |U(beta)| terskala")
abline(h = 1e-8, lty = 2)
dev.off()

# waktu komputasi model M3: implementasi R vs geepack::geeglm dan glm
ulang <- 100
median_waktu <- function(ekspresi) {
  env <- parent.frame()
  median(replicate(ulang, { mulai <- Sys.time(); eval(ekspresi, env); as.numeric(difftime(Sys.time(), mulai, units = "secs")) }))
}
wf <- do.call(rbind, lapply("independence", function(cs) data.frame(
  qn = median_waktu(quote(estimasi_quasi_newton(fg, data, id, corstr = cs, cetak = FALSE))),
  gee = median_waktu(quote(geeglm(fg, family = poisson(), data = data, id = factor(data[[id]]), corstr = cs))),
  glm = if (cs == "independence") median_waktu(quote(glm(fg, family = poisson(), data = data))) else NA)))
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
wk <- data.frame(nm = c("Satu fit, \\textit{independence}",
                        "Bootstrap 999 replikasi", "Jackknife 27 replikasi"),
                 qn = c(wf$qn, bo$waktu, ja$waktu), gee = c(wf$gee, tbp, tjp), glm = c(wf$glm, NA, NA))
wk$r <- wk$qn / wk$gee
print(wk)
fw <- function(x) ifelse(is.na(x), "-", ifelse(x < 1, f(1000 * x, 1), f(x, 2)))
tulis(sprintf("%s & %s & %s & %s & %s", wk$nm, ifelse(wk$qn < 1, paste(fw(wk$qn), "ms"), paste(fw(wk$qn), "dtk")),
              ifelse(wk$gee < 1, paste(fw(wk$gee), "ms"), paste(fw(wk$gee), "dtk")),
              ifelse(is.na(wk$glm), "-", paste(fw(wk$glm), "ms")), f(wk$r, 1)), "waktu")
dse_b <- max(abs(apply(bp, 2, sd) - bo$se)); dse_j <- max(abs(sqrt((Gw - 1) / Gw * colSums(sweep(jp, 2, colMeans(jp))^2)) - ja$se))
simpan("wRasioMin", f(min(wk$r), 1)); simpan("wRasioMaks", f(max(wk$r), 1))
simpan("wRasioInd", f(wk$r[1], 1)); simpan("wRasioBoot", f(wk$r[2], 1))
simpan("wBootQN", f(wk$qn[2], 1)); simpan("wBootGee", f(wk$gee[2], 1))
simpan("dSEBootPaket", fsci(dse_b)); simpan("dSEJackPaket", fsci(dse_j)); simpan("nUlang", ulang)

# makro angka
ubah <- function(s) { for (d in 0:9) s <- gsub(as.character(d), LETTERS[d + 1], s); s }
writeLines(sprintf("\\newcommand{\\%s}{%s}", sapply(names(nilai), ubah), unlist(nilai)), file.path(dir_out, "angka.tex"))
cat("Selesai. Makro:", length(nilai), "\n"); print(unlist(nilai))
