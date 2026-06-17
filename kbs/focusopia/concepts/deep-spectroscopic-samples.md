---
sources: [summaries/desi-photo-z-calibration-1067ac99.md]
brief: Deep, representative spectra used to train and calibrate photo-z estimates.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1626
focusopia_cluster_tags:
  - focusopia/cluster/astronomical-ices-1626
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/astronomical-ices-1626
---

# Deep Spectroscopic Samples

Deep spectroscopic samples are collections of spectra for faint, representative galaxies used to **train and calibrate photometric redshift (photo-z) estimates**. Their main purpose is to provide high-quality redshift ground truth for imaging surveys, where redshifts are otherwise inferred from colors and are therefore less precise.

## Why they matter
Photometric surveys such as [[concepts/lsst]] can observe enormous numbers of galaxies, but their scientific power depends on knowing the underlying redshift distribution accurately. Deep spectroscopic samples reduce uncertainty in that distribution and help control one of the most important [[concepts/observational-systematics|observational systematics]] in cosmology.

When the calibration sample is deep enough to match the faint galaxies used in weak-lensing or clustering analyses, it can improve:

- photo-z model training
- redshift distribution calibration
- cosmological parameter inference
- survey design for future imaging programs

## Core properties
A useful deep spectroscopic sample is usually:

- **deep** enough to reach the faint end of the imaging catalog
- **representative** of the target photometric population
- **high-completeness** in redshift success
- **efficient to collect** with available telescope time
- **usable as a benchmark** for comparing calibration strategies across facilities

These samples are often built with **multi-object spectroscopy**, where many targets are observed at once. That makes the survey design especially sensitive to the tradeoff between telescope aperture, exposure time, and multiplexing.

## What the DESI-Deep pilot shows
The source paper [[summaries/desi-photo-z-calibration-1067ac99]] provides a concrete example of this concept in practice. It reports that the **DESI-Deep pilot** can measure redshifts for galaxies as faint as early LSST lensing samples, with \(m_i \\leq 24.5\\).

Key takeaways from that study:

- DESI achieves **redshift success rates comparable to 10m-class telescopes** for this task.
- The required integration time is only about **2× longer**, not the ~8× expected from simple aperture scaling.
- DESI’s **multiplexing advantage** makes it far more productive per unit observing time.
- The spectra remain **background-limited** even for long exposures of roughly 7 hours.
- A dedicated **DESI-Deep** program could provide a strong calibration sample for early LSST-era analyses.

## Relationship to survey strategy
Deep spectroscopic samples are not just a data product; they are part of **survey infrastructure**. Their design affects how much science an imaging survey can extract from the same sky area. In practice, they help determine whether the limiting factor is observational depth, sampling completeness, or modeling uncertainty.

This is why they connect strongly to:

- [[concepts/photo-z-calibration]]
- [[concepts/spectroscopic-surveys]]
- [[concepts/multi-object-spectroscopy]]
- [[concepts/lsst]]

## Broader implications
In large-scale astronomy, deep spectroscopic samples can be viewed as a form of **measurement infrastructure**: they convert ambiguous imaging observables into trusted redshift labels. That makes them valuable not only for immediate calibration, but also for:

- benchmarking new spectroscopic facilities
- forecasting follow-up requirements
- reducing systematic error budgets
- designing next-generation calibration surveys

## Summary
Deep spectroscopic samples are the high-fidelity reference sets that make photo-z calibration possible. The DESI-Deep pilot shows that such samples can be built efficiently enough to matter for major imaging surveys, especially [[concepts/lsst]], and that they can substantially improve the cosmological value of photometric data.

See also: [[summaries/systematic-investing-trading-and-market-analysis__0140__the-impact-of-medium-width-bands-on-the-selection-and-subsequent-luminosity-func]]