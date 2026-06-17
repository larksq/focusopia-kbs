---
doc_type: short
full_text: sources/1087 - BHCast - Unlocking Black Hole Plasma Dynamics from a Single Blurry Image with Long-Term Forecasting.md
---

# 1087. BHCast: Unlocking Black Hole Plasma Dynamics from a Single Blurry Image with Long-Term Forecasting

**Source type:** CVPR 2026 accepted paper
**Paper title:** BHCast: Unlocking Black Hole Plasma Dynamics from a Single Blurry Image with Long-Term Forecasting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tu_BHCast_Unlocking_Black_Hole_Plasma_Dynamics_from_a_Single_Blurry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tu_BHCast_Unlocking_Black_Hole_Plasma_Dynamics_from_a_Single_Blurry_CVPR_2026_paper.pdf

## Abstract-backed summary

The Event Horizon Telescope (EHT) delivered the first image of a black hole by capturing the light
from its surrounding accretion flow, revealing structure but not dynamics. Simulations of black hole
accretion dynamics are essential for interpreting EHT images but costly to generate and impractical
for inference. Motivated by this bottleneck, BHCast presents a framework for forecasting black hole
plasma dynamics from a single, blurry snapshot, such as those captured by the EHT. At its core,
BHCast is a neural model that transforms a static image into forecasted future frames, revealing the
underlying dynamics hidden within one snapshot. With a multi-scale pyramid loss, we demonstrate how
autoregressive forecasting can simultaneously super-resolve and evolve a blurry frame into a
coherent, high-resolution movie that remains stable over long time horizons. From forecasted
dynamics, we can then extract interpretable spatio-temporal features, such as pattern speed
(rotation rate) and pitch angle. Finally, BHCast uses gradient-boosting trees to recover black hole
properties from these plasma features, including the spin and viewing inclination angle. The
separation between forecasting and inference provides modular flexibility, interpretability, and
robust uncertainty quantification. We demonstrate the effectiveness of BHCast on simulations of two
distinct black hole accretion systems, Sagittarius A* and M87*, by testing on simulated frames
blurred to EHT resolution and real EHT images of M87*. Ultimately, our methodology establishes a
scalable paradigm for solving inverse problems, demonstrating the potential of learned dynamics to
unlock insights from resolution-limited scientific data.

## Key concepts

- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/1087 - BHCast - Unlocking Black Hole Plasma Dynamics from a Single Blurry Image with Long-Term Forecasting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tu, Renbo, SaraerToosi, Ali, Conroy, Nicholas S., Pekhimenko, Gennady, Levis, Aviad

