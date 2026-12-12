# en/group7_script.R (English version of kelompok 7_script.R)
# Poisson GEE estimation for count data
# Poisson GEE (log link, log population offset) for dengue cases in 27 West Java regencies/cities, 2022-2024.
#
# How to use:
#   1. install.packages("geepack")   (once; only needed for validation)
#   2. Set the repository root (the folder that holds the data) as the working directory.
#   3. keep "Data_Kelompok 7.csv" there (or change data_path), then source("en/group7_script.R")
results_dir <- file.path("en", "results"); dir.create(results_dir, recursive = TRUE, showWarnings = FALSE)
#
# Functions:
#   estimate_quasi_newton()  solves the GEE equations with Quasi-Newton (Broyden) + sandwich SE
#   estimate_bootstrap()     cluster (region) bootstrap
#   estimate_jackknife()     delete-one-cluster jackknife (pseudo-values)
#   compare_estimates()      comparison table of Quasi-Newton, bootstrap, jackknife

data_path <- "Data_Kelompok 7.csv"

read_data <- function(csv) {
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


















estimate_quasi_newton <- function(formula, data, id, corstr = "independence", start = NULL,
                                  tol = 1e-8, maxit = 100, save = FALSE, verbose = TRUE) {
  t0 <- proc.time()[["elapsed"]]
  stopifnot(identical(corstr, "independence"))
  mf <- model.frame(formula, data)
  y <- model.response(mf); X <- model.matrix(attr(mf, "terms"), mf); p <- ncol(X); N <- nrow(X)
  off <- model.offset(mf); if (is.null(off)) off <- rep(0, N)
  if (any(y < 0 | y != round(y))) stop("The response must be a count.", call. = FALSE)
  if (qr(X)$rank < p) stop("The design matrix is not of full rank.", call. = FALSE)
  kl <- split(seq_len(N), factor(data[[id]], levels = unique(data[[id]])))

  Tm <- diag(p); j0 <- match("(Intercept)", colnames(X))
  for (j in setdiff(seq_len(p), j0)) {
    s <- sd(X[, j]); if (!is.finite(s) || s == 0) s <- 1
    Tm[j, j] <- 1 / s
    if (!is.na(j0)) Tm[j0, j] <- -mean(X[, j]) / s
  }
  Z <- X %*% Tm; sc <- max(sum(y), 1)

  components <- function(g, W = Z) {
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
  k0 <- components(g)
  H <- solve(k0$I / sc)
  U <- k0$U
  trace_df <- data.frame(iteration = 0L, norm_U = max(abs(U)), step = NA_real_, alpha = k0$alpha)
  it <- 0L; status <- 1L; reset <- FALSE

  repeat {
    if (max(abs(U)) <= tol) { status <- 0L; break }
    if (it >= maxit) { status <- 1L; break }
    d <- drop(H %*% U)
    if (max(abs(d)) > 5) d <- d * 5 / max(abs(d))
    a <- 1; ok <- FALSE
    for (b in 1:40) {
      kb <- components(g + a * d)
      if (!is.null(kb) && sum(kb$U^2) <= (1 - 1e-4 * a) * sum(U^2)) { ok <- TRUE; break }
      a <- a / 2
    }
    if (!ok && !reset) { H <- solve(components(g)$I / sc); reset <- TRUE; next }
    if (!ok) { status <- 2L; break }
    reset <- FALSE
    s <- a * d; yk <- -(kb$U - U)
    Hy <- drop(H %*% yk); sHy <- sum(s * Hy)
    if (abs(sHy) > 1e-14) H <- H + outer(s - Hy, drop(crossprod(s, H))) / sHy
    g <- g + s; U <- kb$U; it <- it + 1L
    trace_df[it + 1L, ] <- list(it, max(abs(U)), a, kb$alpha)
  }

  beta <- setNames(drop(Tm %*% g), colnames(X))
  final <- components(g, W = X)
  Iinv <- solve(final$I)
  v_robust <- Iinv %*% final$M %*% Iinv
  se_robust <- sqrt(diag(v_robust)); se_naive <- sqrt(diag(Iinv) * final$phi)
  status_msg <- c("converged", "iteration limit reached", "line search failed")[status + 1L]
  table <- data.frame(coefficient = names(beta), estimate = beta, se_robust = se_robust,
                      z = beta / se_robust, p_value = 2 * pnorm(-abs(beta / se_robust)),
                      rr = exp(beta), rr_lower_z95 = exp(beta - 1.96 * se_robust),
                      rr_upper_z95 = exp(beta + 1.96 * se_robust), row.names = NULL)
  res <- list(coefficients = beta, se_robust = se_robust, se_naive = se_naive, vcov = v_robust,
                table = table, alpha = final$alpha, phi = final$phi, corstr = corstr,
                status = status, status_msg = status_msg, iteration = it, norm_U = max(abs(U)), tol = tol,
                trace_df = trace_df, fitted = final$mu, n = N, G = length(kl),
                time = proc.time()[["elapsed"]] - t0)
  if (verbose) {
    cat(sprintf("Poisson GEE, working correlation %s | N = %d, clusters = %d\n", corstr, N, length(kl)))
    cat(sprintf("Status: %s, iterations = %d, max|U| = %.2e, alpha = %.4f, phi = %.3f, time = %.3f s\n",
                status_msg, it, max(abs(U)), final$alpha, final$phi, res$time))
    print(table, digits = 4, row.names = FALSE)
  }
  if (save) {
    write.csv(table, file.path(results_dir, paste0("quasi_newton_results_", corstr, ".csv")), row.names = FALSE)
    write.csv(trace_df, file.path(results_dir, paste0("iteration_trace_", corstr, ".csv")), row.names = FALSE)
  }
  invisible(res)
}

.refit <- function(formula, d, id, start_values, ...) {
  try_fit <- function(st) tryCatch(estimate_quasi_newton(formula, d, id, ..., start = st, save = FALSE,
                                                      verbose = FALSE), error = function(e) NULL)
  r <- try_fit(NULL)
  if (is.null(r) || r$status != 0L) r <- try_fit(start_values)
  if (is.null(r) || r$status != 0L) NULL else r$coefficients
}

estimate_bootstrap <- function(formula, data, id, B = 999, seed = 7007, ..., full = NULL,
                               save = FALSE, verbose = TRUE) {
  t0 <- proc.time()[["elapsed"]]
  if (is.null(full)) full <- estimate_quasi_newton(formula, data, id, ..., verbose = FALSE)
  beta_hat <- full$coefficients; p <- length(beta_hat)
  kl <- split(seq_len(nrow(data)), factor(data[[id]], levels = unique(data[[id]])))
  G <- length(kl)
  est <- matrix(NA_real_, B, p, dimnames = list(NULL, names(beta_hat)))
  set.seed(seed)
  for (b in 1:B) {
    draw <- sample(G, G, replace = TRUE)
    d_b <- data[unlist(kl[draw]), , drop = FALSE]
    d_b[[id]] <- rep(seq_len(G), lengths(kl[draw]))
    fit_b <- .refit(formula, d_b, id, beta_hat, ...)
    if (!is.null(fit_b)) est[b, ] <- fit_b
  }
  ok <- !is.na(est[, 1]); e <- est[ok, , drop = FALSE]
  table <- data.frame(coefficient = names(beta_hat), full_estimate = beta_hat,
                      boot_mean = colMeans(e), bias_boot = colMeans(e) - beta_hat,
                      se_boot = apply(e, 2, sd),
                      ci_lower = apply(e, 2, quantile, 0.025), ci_upper = apply(e, 2, quantile, 0.975),
                      row.names = NULL)
  res <- list(table = table, estimates = est, n_success = sum(ok), n_failed = B - sum(ok),
                B = B, seed = seed, G = G, time = proc.time()[["elapsed"]] - t0)
  if (verbose) {
    cat(sprintf("Cluster bootstrap: B = %d, succeeded = %d, failed = %d, seed = %d, time = %.1f s\n",
                B, sum(ok), B - sum(ok), seed, res$time))
    print(table, digits = 4, row.names = FALSE)
  }
  if (save) {
    write.csv(table, file.path(results_dir, "bootstrap_results.csv"), row.names = FALSE)
    write.csv(est, file.path(results_dir, "bootstrap_replicates.csv"), row.names = FALSE)
  }
  invisible(res)
}

estimate_jackknife <- function(formula, data, id, ..., full = NULL, save = FALSE, verbose = TRUE) {
  t0 <- proc.time()[["elapsed"]]
  if (is.null(full)) full <- estimate_quasi_newton(formula, data, id, ..., verbose = FALSE)
  T <- full$coefficients; p <- length(T)
  kl <- split(seq_len(nrow(data)), factor(data[[id]], levels = unique(data[[id]])))
  G <- length(kl)
  T_i <- matrix(NA_real_, G, p, dimnames = list(names(kl), names(T)))
  for (i in 1:G) {
    fit_i <- .refit(formula, data[-kl[[i]], , drop = FALSE], id, T, ...)
    if (!is.null(fit_i)) T_i[i, ] <- fit_i
  }
  ok <- !is.na(T_i[, 1])
  pseudo <- G * matrix(T, G, p, byrow = TRUE) - (G - 1) * T_i
  T_jack <- colMeans(pseudo[ok, , drop = FALSE])
  se_jack <- sqrt(colSums(sweep(pseudo[ok, , drop = FALSE], 2, T_jack)^2) / (sum(ok) * (sum(ok) - 1)))
  table <- data.frame(coefficient = names(T), full_estimate = T, jack_estimate = T_jack,
                      bias_jack = T_jack - T, se_jack = se_jack,
                      ci_lower = T_jack - qt(0.975, sum(ok) - 1) * se_jack,
                      ci_upper = T_jack + qt(0.975, sum(ok) - 1) * se_jack, row.names = NULL)
  res <- list(table = table, estimates = T_i, pseudo = pseudo, n_success = sum(ok),
                n_failed = G - sum(ok), G = G, time = proc.time()[["elapsed"]] - t0)
  if (verbose) {
    cat(sprintf("Delete-one-cluster jackknife: G = %d, succeeded = %d, failed = %d, time = %.1f s\n",
                G, sum(ok), G - sum(ok), res$time))
    print(table, digits = 4, row.names = FALSE)
  }
  if (save) {
    write.csv(table, file.path(results_dir, "jackknife_results.csv"), row.names = FALSE)
    write.csv(data.frame(deleted_cluster = names(kl), T_i, check.names = FALSE),
              file.path(results_dir, "jackknife_replicates.csv"), row.names = FALSE)
  }
  invisible(res)
}

compare_estimates <- function(formula, data, id, B = 999, seed = 7007, ..., save = FALSE,
                                  verbose = TRUE) {
  qn <- estimate_quasi_newton(formula, data, id, ..., save = save, verbose = verbose)
  bt <- estimate_bootstrap(formula, data, id, B, seed, ..., full = qn, save = save, verbose = verbose)
  jk <- estimate_jackknife(formula, data, id, ..., full = qn, save = save, verbose = verbose)
  table <- data.frame(coefficient = names(qn$coefficients),
                      quasi_newton = qn$coefficients, se_sandwich = qn$se_robust,
                      bootstrap = bt$table$boot_mean, se_bootstrap = bt$table$se_boot,
                      jackknife = jk$table$jack_estimate, se_jackknife = jk$table$se_jack,
                      se_ratio_boot = bt$table$se_boot / qn$se_robust,
                      se_ratio_jack = jk$table$se_jack / qn$se_robust, row.names = NULL)
  summary_tab <- data.frame(method = c("quasi_newton", "bootstrap", "jackknife"),
                        succeeded = c(as.integer(qn$status == 0L), bt$n_success, jk$n_success),
                        total = c(1L, B, jk$G),
                        time_seconds = round(c(qn$time, bt$time, jk$time), 3))
  if (verbose) {
    cat("\nComparison of Quasi-Newton, bootstrap, and jackknife estimates:\n")
    print(table, digits = 4, row.names = FALSE)
    print(summary_tab, row.names = FALSE)
  }
  if (save) {
    write.csv(table, file.path(results_dir, "comparison_results.csv"), row.names = FALSE)
    write.csv(summary_tab, file.path(results_dir, "comparison_summary.csv"), row.names = FALSE)
  }
  invisible(list(table = table, summary_tab = summary_tab, quasi_newton = qn, bootstrap = bt, jackknife = jk))
}

# ============================== ANALYSIS ==============================
data <- read_data(data_path)
id <- "kode_kabupaten_kota"
model <- jumlah_kasus ~ tahun + z_kep + z_air + z_san + offset(log(jumlah_penduduk))

cat("\n===== 1. Quasi-Newton estimation (independence GEE) =====\n")
qn <- estimate_quasi_newton(model, data, id, corstr = "independence", save = TRUE)

cat("\n===== 2-4. Bootstrap, jackknife, and comparison =====\n")
comparison <- compare_estimates(model, data, id, B = 999, seed = 7007, corstr = "independence",
                                 save = TRUE)





cat("\n===== 5. Experiments with starting values, tolerance, and iteration limit =====\n")
p <- length(qn$coefficients)
scenarios <- list(default = list(), zero_start = list(start = rep(0, p)),
                 far_start = list(start = c(-5, rep(1, p - 1))), loose_tol = list(tol = 1e-4),
                 maxit_3 = list(maxit = 3))
experiments <- do.call(rbind, lapply(names(scenarios), function(s) {
  r <- do.call(estimate_quasi_newton, c(list(model, data, id, verbose = FALSE), scenarios[[s]]))
  data.frame(scenario = s, status = r$status_msg, iteration = r$iteration, max_U = r$norm_U,
             max_difference = max(abs(r$coefficients - qn$coefficients)), time_seconds = r$time)
}))
print(experiments, digits = 4, row.names = FALSE)
write.csv(experiments, file.path(results_dir, "experiment_results.csv"), row.names = FALSE)

png(file.path(results_dir, "quasi_newton_convergence.png"), 900, 650, res = 110)
plot(qn$trace_df$iteration, qn$trace_df$norm_U, type = "b", log = "y", pch = 19,
     xlab = "Iteration", ylab = "scaled max |U(beta)|", main = "Quasi-Newton GEE convergence")
abline(h = qn$tol, lty = 2)
invisible(dev.off())

cat("\n===== 6. Validation against geepack::geeglm (and glm MLE for independence correlation) =====\n")
validation <- do.call(rbind, lapply(list(qn), function(r) {
  g <- geepack::geeglm(model, family = poisson(), data = data, id = factor(data[[id]]), corstr = r$corstr)
  sg <- summary(g)
  mle <- if (r$corstr == "independence") coef(glm(model, family = poisson(), data = data)) else NA
  data.frame(corstr = r$corstr, coefficient = names(r$coefficients), quasi_newton = r$coefficients,
             geeglm = coef(g), mle_glm = mle, coef_difference = abs(r$coefficients - coef(g)),
             se_sandwich = r$se_robust, se_geeglm = sg$coefficients[, "Std.err"],
             se_difference = abs(r$se_robust - sg$coefficients[, "Std.err"]),
             alpha = r$alpha, alpha_geeglm = if (r$corstr == "independence") 0 else sg$corr$Estimate,
             row.names = NULL)
}))
print(validation, digits = 4, row.names = FALSE)
write.csv(validation, file.path(results_dir, "geeglm_validation_results.csv"), row.names = FALSE)
cat(sprintf("\nMax coefficient difference = %.2e, max SE difference = %.2e\n",
            max(validation$coef_difference), max(validation$se_difference)))

cat("\n===== 7. Computing time compared with R packages =====\n")
reps <- 100
median_time <- function(expr) {
  env <- parent.frame()
  median(replicate(reps, { start_t <- Sys.time(); eval(expr, env); as.numeric(difftime(Sys.time(), start_t, units = "secs")) }))
}
fit_times <- do.call(rbind, lapply("independence", function(cs) {
  data.frame(
    corstr = cs,
    quasi_newton = median_time(quote(estimate_quasi_newton(model, data, id, corstr = cs, verbose = FALSE))),
    geeglm = median_time(quote(geepack::geeglm(model, family = poisson(), data = data,
                                                id = factor(data[[id]]), corstr = cs))),
    glm = if (cs == "independence") median_time(quote(glm(model, family = poisson(), data = data))) else NA)
}))
cat(sprintf("Time for one fit (median of %d repetitions, seconds):\n", reps))
print(fit_times, digits = 4, row.names = FALSE)

kl <- split(seq_len(nrow(data)), factor(data[[id]], levels = unique(data[[id]])))
G <- length(kl)
set.seed(7007)
t0 <- proc.time()[["elapsed"]]
boot_pkg <- t(sapply(1:999, function(b) {
  draw <- sample(G, G, replace = TRUE)
  d_b <- data[unlist(kl[draw]), , drop = FALSE]
  d_b$cluster_b <- rep(seq_len(G), lengths(kl[draw]))
  coef(geepack::geeglm(model, family = poisson(), data = d_b, id = cluster_b, corstr = "independence"))
}))
time_boot_pkg <- proc.time()[["elapsed"]] - t0
t0 <- proc.time()[["elapsed"]]
jack_pkg <- t(sapply(seq_len(G), function(i) {
  d_i <- data[-kl[[i]], , drop = FALSE]
  d_i$cluster_i <- factor(d_i[[id]])
  coef(geepack::geeglm(model, family = poisson(), data = d_i, id = cluster_i, corstr = "independence"))
}))
time_jack_pkg <- proc.time()[["elapsed"]] - t0

time <- data.frame(
  process = c("Fit independence", "Bootstrap 999 replicates", "Jackknife 27 replicates"),
  group_functions = c(fit_times$quasi_newton, comparison$bootstrap$time, comparison$jackknife$time),
  geeglm = c(fit_times$geeglm, time_boot_pkg, time_jack_pkg),
  glm = c(fit_times$glm, NA, NA))
time$ratio_geeglm <- time$group_functions / time$geeglm
cat("\nTiming summary (seconds; single fit = median, resampling = total):\n")
print(time, digits = 4, row.names = FALSE)
cat(sprintf("Max SE difference, bootstrap = %.2e, jackknife = %.2e (own R implementation vs geeglm)\n",
            max(abs(apply(boot_pkg, 2, sd) - comparison$bootstrap$table$se_boot)),
            max(abs(sqrt((G - 1) / G * colSums(sweep(jack_pkg, 2, colMeans(jack_pkg))^2)) -
                    comparison$jackknife$table$se_jack))))
write.csv(time, file.path(results_dir, "timing_results.csv"), row.names = FALSE)
cat("All results are saved in en/results.\n")
