---
doc_type: short
full_text: sources/0601 - EMMA - Extracting Multiple physical parameters from Multimodal Data.md
---

# 0601. EMMA: Extracting Multiple physical parameters from Multimodal Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** EMMA: Extracting Multiple physical parameters from Multimodal Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shaikh_EMMA_Extracting_Multiple_physical_parameters_from_Multimodal_Data_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shaikh_EMMA_Extracting_Multiple_physical_parameters_from_Multimodal_Data_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce EMMA, a physics-informed multimodal framework that recovers all identifiable dynamical
parameters of a system directly from raw video, audio, and image-based time-series observations.
Unlike prior video-only approaches that struggle with occluded states, hidden actuation inputs, or
assumptions about known initial conditions and coordinate frames, EMMA performs joint inference of
explicit parameters, implicit dynamical components, and calibration invariants within a unified
continuous-time model. EMMA leverages a Liquid Time-Constant (LTC) network to learn latent dynamics
from heterogeneous modalities while a physics-constrained loss enforces consistency with the
governing differential equations. A unified feature pipeline enables consistent alignment across
video trajectories, acoustic signatures, and chart-derived measurements, allowing EMMA to estimate
parameters under forced, implicit, and multivariate dynamics without requiring segmentation masks,
differentiable rendering, or specialized sensors. Across 100+ scenarios including five standard
dynamical benchmarks (75 Delfys videos), real-world rover and quadrotor systems with hidden inputs,
and simulation-chart case studies spanning biological and chaotic systems, EMMA delivers robust
multi-parameter recovery and significantly outperforms existing single-modality and
equation-discovery baselines. Our results establish EMMA as a general, scalable solution for
physics-consistent model extraction from opportunistic multimodal data.

## Key concepts

- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0601 - EMMA - Extracting Multiple physical parameters from Multimodal Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shaikh, Farhat, Banerjee, Ayan, Gupta, Sandeep

