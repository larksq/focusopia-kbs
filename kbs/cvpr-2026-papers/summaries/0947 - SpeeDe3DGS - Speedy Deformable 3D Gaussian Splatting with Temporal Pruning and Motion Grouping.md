---
doc_type: short
full_text: sources/0947 - SpeeDe3DGS - Speedy Deformable 3D Gaussian Splatting with Temporal Pruning and Motion Grouping.md
---

# 0947. SpeeDe3DGS: Speedy Deformable 3D Gaussian Splatting with Temporal Pruning and Motion Grouping

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpeeDe3DGS: Speedy Deformable 3D Gaussian Splatting with Temporal Pruning and Motion Grouping
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tu_SpeeDe3DGS_Speedy_Deformable_3D_Gaussian_Splatting_with_Temporal_Pruning_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tu_SpeeDe3DGS_Speedy_Deformable_3D_Gaussian_Splatting_with_Temporal_Pruning_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Dynamic extensions of 3D Gaussian Splatting (3DGS) achieve high-quality reconstructions through
neural motion fields, but per-Gaussian neural inference makes these models computationally
expensive. Building on DeformableGS, we introduce Speedy Deformable 3D Gaussian Splatting
(SpeeDe3DGS), which bridges this efficiency-fidelity gap through three complementary modules:
Temporal Sensitivity Pruning (TSP) removes low-impact Gaussians via temporally aggregated
sensitivity analysis, Temporal Sensitivity Sampling (TSS) perturbs timestamps to suppress floaters
and improve temporal coherence, and GroupFlow distills the learned deformation field into shared
SE(3) transformations for efficient groupwise motion. On the 50 dynamic scenes in MonoDyGauBench,
integrating TSP and TSS into DeformableGS accelerates rendering by 6.78x on average while
maintaining neural-field fidelity and using 10x fewer primitives. Adding GroupFlow culminates in
13.71x faster rendering and 2.53x shorter training, surpassing all baselines in speed while
preserving superior image quality.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0947 - SpeeDe3DGS - Speedy Deformable 3D Gaussian Splatting with Temporal Pruning and Motion Grouping]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tu, Allen, Ying, Haiyang, Hanson, Alex, Lee, Yonghan, Goldstein, Tom, Zwicker, Matthias

