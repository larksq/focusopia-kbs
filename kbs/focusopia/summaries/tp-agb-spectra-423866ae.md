---
source_original_title: "Prevailing thermally-pulsing-asymptotic-giant branch stars in the near-infrared rest-frame spectra of distant quiescent galaxies: towards robust galaxy ages and masses"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "tp-agb-spectra-423866ae"
source_nickname: "TP-AGB Spectra"
doc_type: short
full_text: sources/tp-agb-spectra-423866ae.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1625
focusopia_cluster_tags:
  - focusopia/cluster/tp-agb-stars-1625
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tp-agb-stars-1625
---

# TP-AGB Spectra

This paper examines whether **thermally-pulsing asymptotic giant branch (TP-AGB) stars** are a major contributor to the near-infrared rest-frame spectra of **distant quiescent galaxies** and how that affects inferred galaxy ages and stellar masses.

## Core question

The authors build on a prior JWST result for a single massive quiescent galaxy at redshift ~1 and test whether the same TP-AGB signatures appear across a **larger sample of 27 quiescent galaxies at z > 1** observed with **JWST/NIRSpec PRISM**.

## Data and modeling

- Sample: 27 quiescent galaxies from **GO-5019** and **CEERS**
- Spectra quality:
  - ~100 signal-to-noise for 15 galaxies
  - ~50 signal-to-noise for 12 galaxies
- Each spectrum is fit with three stellar population synthesis models:
  - **Maraston 2013 (M13)**, which includes a substantial TP-AGB phase
  - **Bruzual & Charlot 2003 (BC03)**
  - **Conroy & Gunn 2009 (C09)**

The comparison is essentially a test of [[concepts/stellar-population-synthesis]] assumptions, especially how strongly TP-AGB stars should influence inferred galaxy properties.

## Main findings

### 1. M13 fits best
The M13 model generally provides the best fit quality, suggesting that a stronger TP-AGB contribution better matches the observed near-infrared spectra.

### 2. Ages shift younger with stronger TP-AGB treatment
Compared with BC03 and C09, M13 gives **systematically younger mass-weighted ages by about 0.2 dex**. This means the treatment of TP-AGB stars has a direct impact on inferred galaxy ages and, by extension, stellar masses.

### 3. High metallicities are preferred
All three models favor **super-solar metallicities** (\nZ/Z_sun > 1.5\n), indicating that these quiescent galaxies are chemically enriched.

### 4. TP-AGB features peak at intermediate ages
Stacked spectra weighted by signal-to-noise show that TP-AGB-related features are strongest in galaxies with **mass-weighted ages between 0.4 and 1.8 Gyr**. This matches the expected peak TP-AGB contribution in the M13 framework.

### 5. The effect is strongest in a specific galaxy subset
The features are most pronounced in galaxies that are:

- **high mass**: log M_*/M_sun > 10.445
- **dusty**: A_v > 0.6
- **metal-rich**: Z/Z_sun > 0.35

## Interpretation

The results support the idea that **TP-AGB stars are prevalent in the near-infrared spectra of high-redshift, intermediate-age quiescent galaxies**. This strengthens the case for more realistic treatment of late stellar evolutionary phases in population synthesis models.

## Why it matters

The paper argues that incorporating TP-AGB physics more accurately will improve:

- [[concepts/stellar-population-synthesis]] models
- estimates of **galaxy ages**
- estimates of **stellar masses**
- interpretation of JWST near-IR spectra

In broader terms, the study shows that details of stellar evolution modeling can materially change how we reconstruct the formation history of early galaxies.

## Related concepts

- [[concepts/stellar-population-synthesis]]
- [[galaxy quenching]]
- [[concepts/near-infrared-spectroscopy]]
- [[concepts/tp-agb-stars]]
- [[JWST observations]]

## Related Concepts
- [[concepts/stellar-population-synthesis]]
- [[concepts/tp-agb-stars]]
- [[concepts/near-infrared-spectroscopy]]
