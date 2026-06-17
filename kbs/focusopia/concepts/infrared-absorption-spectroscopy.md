---
sources: [summaries/toi-260-b-g395h-spectrum-6f3ce9c9.md, summaries/desi-photo-z-calibration-1067ac99.md]
brief: Spectroscopy that reads molecular composition from infrared absorption features.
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

# Infrared Absorption Spectroscopy

Infrared absorption spectroscopy is a technique for identifying and quantifying materials by measuring how they absorb infrared light at different wavelengths. Because molecules absorb IR radiation in patterns tied to their vibrational modes, the resulting spectrum acts like a compositional fingerprint.

## Core idea

When infrared light passes through or reflects from a sample, certain wavelengths are absorbed more strongly than others. The positions, shapes, and strengths of these absorption features can reveal:

- which molecules are present
- how much of each species is present
- how temperature, pressure, and the surrounding matrix alter the spectrum

This makes the method useful in chemistry, astronomy, materials science, and laboratory analysis.

## In astronomy

Infrared absorption spectroscopy is widely used in astrochemistry to study icy mantles on interstellar dust grains and to probe planetary atmospheres. In both settings, the key challenge is the same: infer composition from subtle wavelength-dependent absorption structure.

### Interstellar ices

Observations from instruments such as JWST can capture absorption features from ices along lines of sight toward background stars and star-forming regions. These ices often contain mixtures of:

- H₂O
- CO
- CO₂
- CH₃OH
- NH₃
- CH₄

Interpreting the spectra helps reconstruct the chemical composition and evolution of interstellar ice.

### Exoplanet atmospheres

Transmission spectroscopy of exoplanets is another important application. As starlight passes through a planet’s atmosphere during transit, molecules can imprint absorption features in the infrared. In the JWST COMPASS study of TOI-260 b, a NIRSpec G395H transmission spectrum was combined from two transits and analyzed for molecular signatures.

That study found the spectrum to be mostly featureless, with a possible feature near 3.17 μm. Retrievals with PLATON did not identify any clear molecular detections, but the data still constrained the atmospheric metallicity to greater than 200× solar, assuming no opaque deck above roughly 2.5 mbar. The tentative feature may be astrophysical, but the authors suspect it could instead arise from instrument systematics. This is a good example of how infrared absorption spectroscopy can be highly informative even when it does not yield a clean species-by-species detection.

## Why it is difficult

Although IR spectra contain rich compositional information, analysis is challenging because:

- multiple species overlap in wavelength space
- baseline correction and normalization are required
- feature shapes can vary with temperature, concentration, and matrix effects
- instrumental offsets and systematics can mimic or distort real features
- manual interpretation is slow and expert-dependent

This is why [[concepts/machine-learning]] is increasingly useful for spectral inversion and automated analysis.

## Example applications from the source documents

The summary page [[summaries/systematic-investing-trading-and-market-analysis__0071__a-fast-machine-learning-tool-to-predict-the-composition-of-astronomical-ices-fro]] describes a machine learning system, AICE, that uses infrared absorption spectra between 2.5 and 10 microns to predict ice composition quickly and with low error. That document shows a practical application of infrared absorption spectroscopy as the measurement input for automated compositional inference.

The summary page [[summaries/toi-260-b-g395h-spectrum-6f3ce9c9]] shows a planetary-atmosphere application in which JWST/NIRSpec G395H transmission data are used to search for absorption features, test for detector offsets, and constrain atmospheric metallicity even in the absence of strong molecular detections.

## Related concepts

- [[concepts/spectroscopy]]
- [[concepts/machine-learning]]
- [[concepts/automated-analysis]]
- [[concepts/astronomical-ices]]
- [[concepts/JWST-transmission-spectroscopy]]
- [[concepts/atmospheric-retrievals]]
- [[concepts/instrument-systematics]]
- [[concepts/radius-valley-planets]]
- [[concepts/metallicity-in-exoplanet-atmospheres]]
- [[summaries/systematic-investing-trading-and-market-analysis__0071__a-fast-machine-learning-tool-to-predict-the-composition-of-astronomical-ices-fro]]
- [[summaries/toi-260-b-g395h-spectrum-6f3ce9c9]]

## Takeaway

Infrared absorption spectroscopy turns wavelength-dependent light absorption into compositional information, whether the target is an interstellar ice, a laboratory sample, or an exoplanet atmosphere. Its power comes from the molecular fingerprint encoded in the spectrum, and its value grows when paired with automated inference methods and careful treatment of systematics.

See also: [[summaries/desi-photo-z-calibration-1067ac99]]