---
doc_type: short
full_text: sources/2283 - Radar-Guided Polynomial Fitting for Metric Depth Estimation.md
---

# 2283. Radar-Guided Polynomial Fitting for Metric Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Radar-Guided Polynomial Fitting for Metric Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rim_Radar-Guided_Polynomial_Fitting_for_Metric_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rim_Radar-Guided_Polynomial_Fitting_for_Metric_Depth_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose POLAR, a novel radar-guided depth estimation method that introduces polynomial fitting to
efficiently transform scaleless depth predictions from pretrained monocular depth estimation (MDE)
models into metric depth maps. Unlike existing approaches that rely on complex architectures or
expensive sensors, our method is grounded in a fundamental insight: although MDE models often infer
reasonable local depth structure within each object or local region, they may misalign these regions
relative to one another, making a linear scale and shift (affine) transformation insufficient given
three or more of these regions. To address this limitation, we use polynomial coefficients predicted
from cheap, ubiquitous radar data to adaptively adjust predictions non-uniformly across depth
ranges. In this way, POLAR generalizes beyond affine transformations and is able to correct such
misalignments by introducing inflection points. Importantly, our polynomial fitting framework
preserves structural consistency through a novel training objective that enforces local monotonicity
via first-derivative regularization. POLAR achieves state-of-the-art performance across three
datasets, outperforming existing methods by an average of 24.9% in MAE and 33.2% in RMSE, while also
achieving state-of-the-art efficiency in terms of latency and computational cost.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/2283 - Radar-Guided Polynomial Fitting for Metric Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rim, Patrick, Park, Hyoungseob, Ezhov, Vadim, Moon, Jeffrey, Wong, Alex

