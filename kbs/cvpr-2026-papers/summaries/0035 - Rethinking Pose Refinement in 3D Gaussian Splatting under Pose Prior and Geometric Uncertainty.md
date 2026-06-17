---
doc_type: short
full_text: sources/0035 - Rethinking Pose Refinement in 3D Gaussian Splatting under Pose Prior and Geometric Uncertainty.md
---

# 0035. Rethinking Pose Refinement in 3D Gaussian Splatting under Pose Prior and Geometric Uncertainty

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Pose Refinement in 3D Gaussian Splatting under Pose Prior and Geometric Uncertainty
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kong_Rethinking_Pose_Refinement_in_3D_Gaussian_Splatting_under_Pose_Prior_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kong_Rethinking_Pose_Refinement_in_3D_Gaussian_Splatting_under_Pose_Prior_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has recently emerged as a powerful scene representation and is
increasingly used for visual localization and pose refinement. However, despite its high-quality
differentiable rendering, the robustness of 3DGS-based pose refinement remains highly sensitive to
both the initial camera pose and the reconstructed geometry. In this work, we take a closer look at
these limitations and identify two major sources of uncertainty: (i) pose prior uncertainty, which
often arises from regression or retrieval models that output a single deterministic estimate, and
(ii) geometric uncertainty, caused by imperfections in the 3DGS reconstruction that propagate errors
into PnP solvers. Such uncertainties can distort reprojection geometry and destabilize optimization,
even when the rendered appearance still looks plausible.To address these uncertainties, we introduce
a relocalization framework that combines Monte Carlo pose sampling with Fisher Information-based PnP
optimization. Our method explicitly accounts for both pose and geometric uncertainty and requires no
retraining or additional supervision. Across diverse indoor and outdoor benchmarks, our approach
consistently improves localization accuracy and significantly increases stability under pose and
depth noise.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/0035 - Rethinking Pose Refinement in 3D Gaussian Splatting under Pose Prior and Geometric Uncertainty]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kong, Mangyu, Lee, Jaewon, Lee, Seongwon, Kim, Euntai

