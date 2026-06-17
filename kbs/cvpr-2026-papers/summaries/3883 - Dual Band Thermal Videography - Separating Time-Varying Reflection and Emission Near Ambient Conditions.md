---
doc_type: short
full_text: sources/3883 - Dual Band Thermal Videography - Separating Time-Varying Reflection and Emission Near Ambient Conditions.md
---

# 3883. Dual Band Thermal Videography: Separating Time-Varying Reflection and Emission Near Ambient Conditions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dual Band Thermal Videography: Separating Time-Varying Reflection and Emission Near Ambient Conditions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Narayanan_Dual_Band_Thermal_Videography_Separating_Time-Varying_Reflection_and_Emission_Near_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Narayanan_Dual_Band_Thermal_Videography_Separating_Time-Varying_Reflection_and_Emission_Near_CVPR_2026_paper.pdf

## Abstract-backed summary

Long-wave infrared radiation captured by a thermal camera includes (a) emission from an object
governed by its temperature and emissivity, and (b) reflected radiation from the surrounding
environment. Separating these components is a long-standing challenge in thermography. Even when
using multiple bands, the problem is under-determined without priors on emissivity. This difficulty
is amplified in near ambient conditions, where emitted and reflected signals are of comparable
magnitude. We present a dual-band video thermography framework that reduces this ambiguity by
combining two complementary ideas at a per-pixel level: (i) spectral cues (ratio of emissivity
between bands is unknown but fixed), and (ii) temporal cues (object radiation changes smoothly while
background radiation changes rapidly). We derive an image formation model and an algorithm to
jointly estimate the object's emissivity at each band, and the time-varying object and background
temperatures. Experiments with calibrated and uncalibrated emissivities in everyday scenes (e.g.,
coffee pot heating up, palm print on mirrors, reflections of moving people), demonstrate robust
separation and recovery of temperature fields.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/3883 - Dual Band Thermal Videography - Separating Time-Varying Reflection and Emission Near Ambient Conditions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Narayanan, Sriram, Ramanagopal, Mani, Narasimhan, Srinivasa

