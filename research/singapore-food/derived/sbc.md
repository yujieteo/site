# Calibration on fake data

Run 2026-11-29: 50 fake datasets drawn from the priors. Each has the shape of a random sample of 1500 real places with their pairs and price rows. 4 chains, 500 warm-up and 500 draws each; 100 thinned draws per fit. The fits ran as 2 shares, each with its own random stream.

Ranks of the true θ among the posterior draws, pooled over 75000 place-datasets, in 10 bins: 8215, 7367, 7296, 7418, 7510, 7386, 7570, 7394, 7443, 7401. Uniform ranks would give 8168 in the first bin, which holds 11 of the 101 rank values, and 7426 in each other bin.

Chi-square 7.24 on 9 degrees of freedom, p = 0.613. The pre-registered test passes when p > 0.01: **pass**.

The test as first coded gave every bin the same expected count. That is wrong: a rank among 100 draws takes 101 values, so 10 bins cannot hold the same number of values. With 75,000 ranks that error alone gives chi-square 82.60 and a printed "fail". The Tampines script has the same error; with its 6,950 ranks the error was too small to change the result. The counts above are the ones the run printed, and the corrected figure is computed from them. `run.py` now uses the right expected counts.

Sampler checks over the 50 short fits: worst R-hat 1.136, lowest bulk ESS 22, 0 divergences. These fits are a quarter of the length of the real fit, and the gates apply to the real fit.
