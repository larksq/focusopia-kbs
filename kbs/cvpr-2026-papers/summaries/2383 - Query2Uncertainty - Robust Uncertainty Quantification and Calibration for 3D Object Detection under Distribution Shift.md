---
doc_type: short
full_text: sources/2383 - Query2Uncertainty - Robust Uncertainty Quantification and Calibration for 3D Object Detection under Distribution Shift.md
---

# 2383. Query2Uncertainty: Robust Uncertainty Quantification and Calibration for 3D Object Detection under Distribution Shift

**Source type:** CVPR 2026 accepted paper
**Paper title:** Query2Uncertainty: Robust Uncertainty Quantification and Calibration for 3D Object Detection under Distribution Shift
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Beemelmanns_Query2Uncertainty_Robust_Uncertainty_Quantification_and_Calibration_for_3D_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Beemelmanns_Query2Uncertainty_Robust_Uncertainty_Quantification_and_Calibration_for_3D_Object_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Reliable uncertainty estimation for 3D object detection is critical for deploying safe autonomous
systems, yet modern detectors remain poorly calibrated, especially under distribution shifts.
Although post-hoc calibration methods address this issue and provide improved calibration for
in-distribution tests, they fail to adapt in distribution-shifted scenarios. In this work, we
address this issue and introduce a density-aware calibration method that couples post-hoc
calibrators with the feature density of latent object queries from DETR-style 3D object detectors.
These queries form a compact, location and class-aware feature, ideal for density estimation,
allowing our approach to adjust model confidences in distribution-shift scenarios. By fitting a
density estimator on these query features, our approach jointly recalibrates both classification and
bounding box regression uncertainties. On both a multi-view camera and LiDAR-based detector, our
approach consistently outperforms standard post-hoc methods in both in-distribution and
distribution-shifted scenarios. Code: https://tillbeemelmanns.github.io/query2uncertainty

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2383 - Query2Uncertainty - Robust Uncertainty Quantification and Calibration for 3D Object Detection under Distribution Shift]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Beemelmanns, Till, Nekrasov, Alexey, Vilceanu, Stefan, Steinhaus, Jonas, Woopen, Timo, Leibe, Bastian, Eckstein, Lutz

