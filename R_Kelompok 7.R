# R_Kelompok 7.R
# Kelompok 7, Topik 3 (Respon Cacah), Komputasi Statistik 2026
# GEE Poisson (log link, offset log penduduk) untuk kasus DBD 27 kab/kota Jawa Barat 2022-2024.
#
# Cara pakai:
#   1. install.packages("geepack")   (sekali saja, hanya untuk validasi)
#   2. Buka folder yang memuat skrip dan data sebagai direktori kerja.
#   3. taruh "Data_Kelompok 7.csv" di folder yang sama (atau ubah lokasi_data), lalu source("R_Kelompok 7.R")
dir.create("hasil", showWarnings = FALSE)
#
# Fungsi:
#   estimasi_quasi_newton()  solusi persamaan GEE dengan Quasi-Newton (Broyden) + SE sandwich
#   estimasi_bootstrap()     bootstrap klaster (wilayah)
#   estimasi_jackknife()     jackknife hapus-satu-klaster (pseudo-value)
#   perbandingan_estimasi()  tabel perbandingan Quasi-Newton, bootstrap, jackknife

lokasi_data <- "Data_Kelompok 7.csv"

baca_data <- function(csv) {
  d <- read.csv(csv, colClasses = c(kode_kabupaten_kota = "character"))
  d <- d[order(d$kode_kabupaten_kota, d$tahun), ]
  d$tahun <- factor(d$tahun, levels = c(2022, 2023, 2024))
  z <- function(x) (x - mean(x)) / sd(x)
  d$z_kep <- z(log(d$kepadatan_penduduk))
  d$z_air <- z(d$persen_air_minum_layak)
  d$z_san <- z(d$persen_sanitasi_layak)
  rownames(d) <- NULL
  d
}


















estimasi_quasi_newton <- function(formula, data, id, corstr = "independence", start = NULL,
                                  tol = 1e-8, maxit = 100, simpan = FALSE, cetak = TRUE) {
  t0 <- proc.time()[["elapsed"]]
  stopifnot(identical(corstr, "independence"))
  mf <- model.frame(formula, data)
  y <- model.response(mf); X <- model.matrix(attr(mf, "terms"), mf); p <- ncol(X); N <- nrow(X)
  off <- model.offset(mf); if (is.null(off)) off <- rep(0, N)
  if (any(y < 0 | y != round(y))) stop("Respons harus bilangan cacah.", call. = FALSE)
  if (qr(X)$rank < p) stop("Matriks desain tidak rank penuh.", call. = FALSE)
  kl <- split(seq_len(N), factor(data[[id]], levels = unique(data[[id]])))

  Tm <- diag(p); j0 <- match("(Intercept)", colnames(X))
  for (j in setdiff(seq_len(p), j0)) {
    s <- sd(X[, j]); if (!is.finite(s) || s == 0) s <- 1
    Tm[j, j] <- 1 / s
    if (!is.na(j0)) Tm[j0, j] <- -mean(X[, j]) / s
  }
  Z <- X %*% Tm; sc <- max(sum(y), 1)

  komponen <- function(g, W = Z) {
    eta <- drop(Z %*% g) + off
    if (any(eta > 700)) return(NULL)
    mu <- exp(eta); r <- (y - mu) / sqrt(mu)
    phi <- sum(r^2) / N
    alpha <- 0
    U <- numeric(p); I <- matrix(0, p, p); M <- matrix(0, p, p)
    for (k in kl) {
      Ri <- diag(length(k))
      D <- mu[k] * W[k, , drop = FALSE]
      Vinv <- solve(sqrt(mu[k]) * t(sqrt(mu[k]) * Ri))
      DV <- crossprod(D, Vinv)
      u <- drop(DV %*% (y[k] - mu[k]))
      U <- U + u; I <- I + DV %*% D; M <- M + tcrossprod(u)
    }
    list(U = U / sc, I = I, M = M, mu = mu, phi = phi, alpha = alpha)
  }

  if (is.null(start)) {
    g <- numeric(p); if (!is.na(j0)) g[j0] <- log(max(sum(y), 0.5) / sum(exp(off)))
  } else g <- solve(Tm, start)
  k0 <- komponen(g)
  H <- solve(k0$I / sc)
  U <- k0$U
  jejak <- data.frame(iterasi = 0L, norma_U = max(abs(U)), langkah = NA_real_, alpha = k0$alpha)
  it <- 0L; status <- 1L; reset <- FALSE

  repeat {
    if (max(abs(U)) <= tol) { status <- 0L; break }
    if (it >= maxit) { status <- 1L; break }
    d <- drop(H %*% U)
    if (max(abs(d)) > 5) d <- d * 5 / max(abs(d))
    a <- 1; ok <- FALSE
    for (b in 1:40) {
      kb <- komponen(g + a * d)
      if (!is.null(kb) && sum(kb$U^2) <= (1 - 1e-4 * a) * sum(U^2)) { ok <- TRUE; break }
      a <- a / 2
    }
    if (!ok && !reset) { H <- solve(komponen(g)$I / sc); reset <- TRUE; next }
    if (!ok) { status <- 2L; break }
    reset <- FALSE
    s <- a * d; yk <- -(kb$U - U)
    Hy <- drop(H %*% yk); sHy <- sum(s * Hy)
    if (abs(sHy) > 1e-14) H <- H + outer(s - Hy, drop(crossprod(s, H))) / sHy
    g <- g + s; U <- kb$U; it <- it + 1L
    jejak[it + 1L, ] <- list(it, max(abs(U)), a, kb$alpha)
  }

  beta <- setNames(drop(Tm %*% g), colnames(X))
  akhir <- komponen(g, W = X)
  Iinv <- solve(akhir$I)
  v_robust <- Iinv %*% akhir$M %*% Iinv
  se_robust <- sqrt(diag(v_robust)); se_naif <- sqrt(diag(Iinv) * akhir$phi)
  pesan <- c("konvergen", "batas iterasi tercapai", "pencarian langkah gagal")[status + 1L]
  tabel <- data.frame(koefisien = names(beta), estimasi = beta, se_robust = se_robust,
                      z = beta / se_robust, p_value = 2 * pnorm(-abs(beta / se_robust)),
                      rr = exp(beta), rr_bawah = exp(beta - 1.96 * se_robust),
                      rr_atas = exp(beta + 1.96 * se_robust), row.names = NULL)
  hasil <- list(coefficients = beta, se_robust = se_robust, se_naif = se_naif, vcov = v_robust,
                tabel = tabel, alpha = akhir$alpha, phi = akhir$phi, corstr = corstr,
                status = status, pesan = pesan, iterasi = it, norma_U = max(abs(U)), tol = tol,
                jejak = jejak, fitted = akhir$mu, n = N, G = length(kl),
                waktu = proc.time()[["elapsed"]] - t0)
  if (cetak) {
    cat(sprintf("GEE Poisson, korelasi kerja %s | N = %d, klaster = %d\n", corstr, N, length(kl)))
    cat(sprintf("Status: %s, iterasi = %d, max|U| = %.2e, alpha = %.4f, phi = %.3f, waktu = %.3f dtk\n",
                pesan, it, max(abs(U)), akhir$alpha, akhir$phi, hasil$waktu))
    print(tabel, digits = 4, row.names = FALSE)
  }
  if (simpan) {
    write.csv(tabel, file.path("hasil", paste0("hasil_quasi_newton_", corstr, ".csv")), row.names = FALSE)
    write.csv(jejak, file.path("hasil", paste0("jejak_iterasi_", corstr, ".csv")), row.names = FALSE)
  }
  invisible(hasil)
}

.fit_ulang <- function(formula, d, id, awal, ...) {
  coba <- function(st) tryCatch(estimasi_quasi_newton(formula, d, id, ..., start = st, simpan = FALSE,
                                                      cetak = FALSE), error = function(e) NULL)
  r <- coba(NULL)
  if (is.null(r) || r$status != 0L) r <- coba(awal)
  if (is.null(r) || r$status != 0L) NULL else r$coefficients
}

estimasi_bootstrap <- function(formula, data, id, B = 999, seed = 7007, ..., penuh = NULL,
                               simpan = FALSE, cetak = TRUE) {
  t0 <- proc.time()[["elapsed"]]
  if (is.null(penuh)) penuh <- estimasi_quasi_newton(formula, data, id, ..., cetak = FALSE)
  beta_hat <- penuh$coefficients; p <- length(beta_hat)
  kl <- split(seq_len(nrow(data)), factor(data[[id]], levels = unique(data[[id]])))
  G <- length(kl)
  est <- matrix(NA_real_, B, p, dimnames = list(NULL, names(beta_hat)))
  set.seed(seed)
  for (b in 1:B) {
    ambil <- sample(G, G, replace = TRUE)
    d_b <- data[unlist(kl[ambil]), , drop = FALSE]
    d_b[[id]] <- rep(seq_len(G), lengths(kl[ambil]))
    hasil_b <- .fit_ulang(formula, d_b, id, beta_hat, ...)
    if (!is.null(hasil_b)) est[b, ] <- hasil_b
  }
  ok <- !is.na(est[, 1]); e <- est[ok, , drop = FALSE]
  tabel <- data.frame(koefisien = names(beta_hat), estimasi_penuh = beta_hat,
                      rerata_boot = colMeans(e), bias_boot = colMeans(e) - beta_hat,
                      se_boot = apply(e, 2, sd),
                      ci_bawah = apply(e, 2, quantile, 0.025), ci_atas = apply(e, 2, quantile, 0.975),
                      row.names = NULL)
  hasil <- list(tabel = tabel, estimates = est, n_sukses = sum(ok), n_gagal = B - sum(ok),
                B = B, seed = seed, G = G, waktu = proc.time()[["elapsed"]] - t0)
  if (cetak) {
    cat(sprintf("Bootstrap klaster: B = %d, sukses = %d, gagal = %d, seed = %d, waktu = %.1f dtk\n",
                B, sum(ok), B - sum(ok), seed, hasil$waktu))
    print(tabel, digits = 4, row.names = FALSE)
  }
  if (simpan) {
    write.csv(tabel, file.path("hasil", "hasil_bootstrap.csv"), row.names = FALSE)
    write.csv(est, file.path("hasil", "replikasi_bootstrap.csv"), row.names = FALSE)
  }
  invisible(hasil)
}

estimasi_jackknife <- function(formula, data, id, ..., penuh = NULL, simpan = FALSE, cetak = TRUE) {
  t0 <- proc.time()[["elapsed"]]
  if (is.null(penuh)) penuh <- estimasi_quasi_newton(formula, data, id, ..., cetak = FALSE)
  T <- penuh$coefficients; p <- length(T)
  kl <- split(seq_len(nrow(data)), factor(data[[id]], levels = unique(data[[id]])))
  G <- length(kl)
  T_i <- matrix(NA_real_, G, p, dimnames = list(names(kl), names(T)))
  for (i in 1:G) {
    hasil_i <- .fit_ulang(formula, data[-kl[[i]], , drop = FALSE], id, T, ...)
    if (!is.null(hasil_i)) T_i[i, ] <- hasil_i
  }
  ok <- !is.na(T_i[, 1])
  pseudo <- G * matrix(T, G, p, byrow = TRUE) - (G - 1) * T_i
  T_jack <- colMeans(pseudo[ok, , drop = FALSE])
  se_jack <- sqrt(colSums(sweep(pseudo[ok, , drop = FALSE], 2, T_jack)^2) / (sum(ok) * (sum(ok) - 1)))
  tabel <- data.frame(koefisien = names(T), estimasi_penuh = T, estimasi_jack = T_jack,
                      bias_jack = T_jack - T, se_jack = se_jack,
                      ci_bawah = T_jack - qt(0.975, sum(ok) - 1) * se_jack,
                      ci_atas = T_jack + qt(0.975, sum(ok) - 1) * se_jack, row.names = NULL)
  hasil <- list(tabel = tabel, estimates = T_i, pseudo = pseudo, n_sukses = sum(ok),
                n_gagal = G - sum(ok), G = G, waktu = proc.time()[["elapsed"]] - t0)
  if (cetak) {
    cat(sprintf("Jackknife hapus-satu-klaster: G = %d, sukses = %d, gagal = %d, waktu = %.1f dtk\n",
                G, sum(ok), G - sum(ok), hasil$waktu))
    print(tabel, digits = 4, row.names = FALSE)
  }
  if (simpan) {
    write.csv(tabel, file.path("hasil", "hasil_jackknife.csv"), row.names = FALSE)
    write.csv(data.frame(klaster_dihapus = names(kl), T_i, check.names = FALSE),
              file.path("hasil", "replikasi_jackknife.csv"), row.names = FALSE)
  }
  invisible(hasil)
}

perbandingan_estimasi <- function(formula, data, id, B = 999, seed = 7007, ..., simpan = FALSE,
                                  cetak = TRUE) {
  qn <- estimasi_quasi_newton(formula, data, id, ..., simpan = simpan, cetak = cetak)
  bt <- estimasi_bootstrap(formula, data, id, B, seed, ..., penuh = qn, simpan = simpan, cetak = cetak)
  jk <- estimasi_jackknife(formula, data, id, ..., penuh = qn, simpan = simpan, cetak = cetak)
  tabel <- data.frame(koefisien = names(qn$coefficients),
                      quasi_newton = qn$coefficients, se_sandwich = qn$se_robust,
                      bootstrap = bt$tabel$rerata_boot, se_bootstrap = bt$tabel$se_boot,
                      jackknife = jk$tabel$estimasi_jack, se_jackknife = jk$tabel$se_jack,
                      rasio_se_boot = bt$tabel$se_boot / qn$se_robust,
                      rasio_se_jack = jk$tabel$se_jack / qn$se_robust, row.names = NULL)
  ringkas <- data.frame(metode = c("quasi_newton", "bootstrap", "jackknife"),
                        sukses = c(as.integer(qn$status == 0L), bt$n_sukses, jk$n_sukses),
                        total = c(1L, B, jk$G),
                        waktu_detik = round(c(qn$waktu, bt$waktu, jk$waktu), 3))
  if (cetak) {
    cat("\nPerbandingan estimasi Quasi-Newton, bootstrap, dan jackknife:\n")
    print(tabel, digits = 4, row.names = FALSE)
    print(ringkas, row.names = FALSE)
  }
  if (simpan) {
    write.csv(tabel, file.path("hasil", "hasil_perbandingan.csv"), row.names = FALSE)
    write.csv(ringkas, file.path("hasil", "ringkasan_perbandingan.csv"), row.names = FALSE)
  }
  invisible(list(tabel = tabel, ringkas = ringkas, quasi_newton = qn, bootstrap = bt, jackknife = jk))
}

# ============================== ANALISIS ==============================
data <- baca_data(lokasi_data)
id <- "kode_kabupaten_kota"
model <- jumlah_kasus ~ tahun + z_kep + z_air + z_san + offset(log(jumlah_penduduk))

cat("\n===== 1. Estimasi Quasi-Newton (GEE independen) =====\n")
qn <- estimasi_quasi_newton(model, data, id, corstr = "independence", simpan = TRUE)

cat("\n===== 2-4. Bootstrap, jackknife, dan perbandingan =====\n")
banding <- perbandingan_estimasi(model, data, id, B = 999, seed = 7007, corstr = "independence",
                                 simpan = TRUE)





cat("\n===== 5. Eksperimen titik awal, toleransi, dan batas iterasi =====\n")
p <- length(qn$coefficients)
skenario <- list(bawaan = list(), awal_nol = list(start = rep(0, p)),
                 awal_jauh = list(start = c(-5, rep(1, p - 1))), tol_longgar = list(tol = 1e-4),
                 maxit_3 = list(maxit = 3))
eksperimen <- do.call(rbind, lapply(names(skenario), function(s) {
  r <- do.call(estimasi_quasi_newton, c(list(model, data, id, cetak = FALSE), skenario[[s]]))
  data.frame(skenario = s, status = r$pesan, iterasi = r$iterasi, max_U = r$norma_U,
             selisih_maks = max(abs(r$coefficients - qn$coefficients)), waktu_detik = r$waktu)
}))
print(eksperimen, digits = 4, row.names = FALSE)
write.csv(eksperimen, file.path("hasil", "hasil_eksperimen.csv"), row.names = FALSE)

png(file.path("hasil", "konvergensi_quasi_newton.png"), 900, 650, res = 110)
plot(qn$jejak$iterasi, qn$jejak$norma_U, type = "b", log = "y", pch = 19,
     xlab = "Iterasi", ylab = "max |U(beta)| terskala", main = "Konvergensi Quasi-Newton GEE")
abline(h = qn$tol, lty = 2)
invisible(dev.off())

cat("\n===== 6. Validasi terhadap geepack::geeglm (dan MLE glm untuk korelasi independen) =====\n")
validasi <- do.call(rbind, lapply(list(qn), function(r) {
  g <- geepack::geeglm(model, family = poisson(), data = data, id = factor(data[[id]]), corstr = r$corstr)
  sg <- summary(g)
  mle <- if (r$corstr == "independence") coef(glm(model, family = poisson(), data = data)) else NA
  data.frame(corstr = r$corstr, koefisien = names(r$coefficients), quasi_newton = r$coefficients,
             geeglm = coef(g), mle_glm = mle, selisih_koef = abs(r$coefficients - coef(g)),
             se_sandwich = r$se_robust, se_geeglm = sg$coefficients[, "Std.err"],
             selisih_se = abs(r$se_robust - sg$coefficients[, "Std.err"]),
             alpha = r$alpha, alpha_geeglm = if (r$corstr == "independence") 0 else sg$corr$Estimate,
             row.names = NULL)
}))
print(validasi, digits = 4, row.names = FALSE)
write.csv(validasi, file.path("hasil", "hasil_validasi_geeglm.csv"), row.names = FALSE)
cat(sprintf("\nSelisih koefisien maks = %.2e, selisih SE maks = %.2e\n",
            max(validasi$selisih_koef), max(validasi$selisih_se)))

cat("\n===== 7. Perbandingan waktu komputasi dengan package R =====\n")
ulang <- 100
median_waktu <- function(ekspresi) {
  env <- parent.frame()
  median(replicate(ulang, { mulai <- Sys.time(); eval(ekspresi, env); as.numeric(difftime(Sys.time(), mulai, units = "secs")) }))
}
waktu_fit <- do.call(rbind, lapply("independence", function(cs) {
  data.frame(
    corstr = cs,
    quasi_newton = median_waktu(quote(estimasi_quasi_newton(model, data, id, corstr = cs, cetak = FALSE))),
    geeglm = median_waktu(quote(geepack::geeglm(model, family = poisson(), data = data,
                                                id = factor(data[[id]]), corstr = cs))),
    glm = if (cs == "independence") median_waktu(quote(glm(model, family = poisson(), data = data))) else NA)
}))
cat(sprintf("Waktu satu kali fit (median dari %d ulangan, detik):\n", ulang))
print(waktu_fit, digits = 4, row.names = FALSE)

kl <- split(seq_len(nrow(data)), factor(data[[id]], levels = unique(data[[id]])))
G <- length(kl)
set.seed(7007)
t0 <- proc.time()[["elapsed"]]
boot_paket <- t(sapply(1:999, function(b) {
  ambil <- sample(G, G, replace = TRUE)
  d_b <- data[unlist(kl[ambil]), , drop = FALSE]
  d_b$klaster_b <- rep(seq_len(G), lengths(kl[ambil]))
  coef(geepack::geeglm(model, family = poisson(), data = d_b, id = klaster_b, corstr = "independence"))
}))
waktu_boot_paket <- proc.time()[["elapsed"]] - t0
t0 <- proc.time()[["elapsed"]]
jack_paket <- t(sapply(seq_len(G), function(i) {
  d_i <- data[-kl[[i]], , drop = FALSE]
  d_i$klaster_i <- factor(d_i[[id]])
  coef(geepack::geeglm(model, family = poisson(), data = d_i, id = klaster_i, corstr = "independence"))
}))
waktu_jack_paket <- proc.time()[["elapsed"]] - t0

waktu <- data.frame(
  proses = c("Fit independence", "Bootstrap 999 replikasi", "Jackknife 27 replikasi"),
  fungsi_kelompok = c(waktu_fit$quasi_newton, banding$bootstrap$waktu, banding$jackknife$waktu),
  geeglm = c(waktu_fit$geeglm, waktu_boot_paket, waktu_jack_paket),
  glm = c(waktu_fit$glm, NA, NA))
waktu$rasio_geeglm <- waktu$fungsi_kelompok / waktu$geeglm
cat("\nRingkasan waktu (detik; fit tunggal = median, resampling = total):\n")
print(waktu, digits = 4, row.names = FALSE)
cat(sprintf("Selisih maks SE bootstrap = %.2e, SE jackknife = %.2e (fungsi kelompok vs geeglm)\n",
            max(abs(apply(boot_paket, 2, sd) - banding$bootstrap$tabel$se_boot)),
            max(abs(sqrt((G - 1) / G * colSums(sweep(jack_paket, 2, colMeans(jack_paket))^2)) -
                    banding$jackknife$tabel$se_jack))))
write.csv(waktu, file.path("hasil", "hasil_waktu.csv"), row.names = FALSE)
cat("Semua hasil tersimpan di subfolder hasil.\n")
