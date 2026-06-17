---
doc_type: short
full_text: sources/2614 - MAPo - Motion-Aware Partitioning of Deformable 3D Gaussian Splatting for High-Fidelity Dynamic Scene Reconstruction.md
---

# 2614. MAPo: Motion-Aware Partitioning of Deformable 3D Gaussian Splatting for High-Fidelity Dynamic Scene Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** MAPo: Motion-Aware Partitioning of Deformable 3D Gaussian Splatting for High-Fidelity Dynamic Scene Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiao_MAPo_Motion-Aware_Partitioning_of_Deformable_3D_Gaussian_Splatting_for_High-Fidelity_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiao_MAPo_Motion-Aware_Partitioning_of_Deformable_3D_Gaussian_Splatting_for_High-Fidelity_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting, known for enabling high-quality static scene reconstruction with fast
rendering, is increasingly being applied to multi-view dynamic scene reconstruction. A common
strategy involves learning a deformation field to model the temporal changes of a canonical set of
3D Gaussians. However, these deformation-based methods often produce blurred renderings and lose
fine motion details in highly dynamic regions due to the inherent limitations of a single, unified
model in representing diverse motion patterns. To address these challenges, we introduce
Motion-Aware Partitioning of Deformable 3D Gaussian Splatting (MAPo), a novel framework for
high-fidelity dynamic scene reconstruction. Its core is a dynamic score-based partitioning strategy
that distinguishes between high- and low-dynamic 3D Gaussians. For high-dynamic 3D Gaussians, we
recursively partition them temporally and duplicate their deformation networks for each new temporal
segment, enabling specialized modeling to capture intricate motion details. Concurrently,
low-dynamic 3DGs are treated as static to reduce computational costs. However, this temporal
partitioning strategy for high-dynamic 3DGs can introduce visual discontinuities across frames at
the partition boundaries. To address this, we introduce a cross-frame consistency loss, which not
only ensures visual continuity but also further enhances rendering quality. Extensive experiments
demonstrate that MAPo achieves superior rendering quality compared to baselines while maintaining
comparable computational costs, particularly in regions with complex or rapid motions.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2614 - MAPo - Motion-Aware Partitioning of Deformable 3D Gaussian Splatting for High-Fidelity Dynamic Scene Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiao, Han, Sun, Jiakai, Xu, Yexing, Zhao, Lei, Xing, Wei, Lin, Huaizhong

