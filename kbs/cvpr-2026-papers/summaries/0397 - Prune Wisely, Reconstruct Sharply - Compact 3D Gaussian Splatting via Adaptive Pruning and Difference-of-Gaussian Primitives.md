---
doc_type: short
full_text: sources/0397 - Prune Wisely, Reconstruct Sharply - Compact 3D Gaussian Splatting via Adaptive Pruning and Difference-of-Gaussian Primitives.md
---

# 0397. Prune Wisely, Reconstruct Sharply: Compact 3D Gaussian Splatting via Adaptive Pruning and Difference-of-Gaussian Primitives

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prune Wisely, Reconstruct Sharply: Compact 3D Gaussian Splatting via Adaptive Pruning and Difference-of-Gaussian Primitives
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Prune_Wisely_Reconstruct_Sharply_Compact_3D_Gaussian_Splatting_via_Adaptive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Prune_Wisely_Reconstruct_Sharply_Compact_3D_Gaussian_Splatting_via_Adaptive_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent significant advances in 3D scene representation have been driven by 3D Gaussian Splatting
(3DGS), which has enabled real-time rendering with photorealistic quality. 3DGS often requires a
large number of primitives to achieve high fidelity, leading to redundant representations and high
resource consumption, thereby limiting its scalability for complex or large-scale scenes.
Consequently, effective pruning strategies and more expressive primitives that can reduce redundancy
while preserving visual quality are crucial for practical deployment. We propose an efficient,
integrated reconstruction-aware pruning strategy that adaptively determines pruning timing and
refining intervals based on reconstruction quality, thus reducing model size while enhancing
rendering quality. Moreover, we introduce a 3D Difference-of-Gaussians primitive that jointly models
both positive and negative densities in a single primitive, improving the expressiveness of
Gaussians under compact configurations. Our method significantly improves model compactness,
achieving up to 90% reduction in Gaussian-count while delivering visual quality that is similar to,
or in some cases better than, that produced by state-of-the-art methods.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0397 - Prune Wisely, Reconstruct Sharply - Compact 3D Gaussian Splatting via Adaptive Pruning and Difference-of-Gaussian Primitives]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Haoran, Huang, Guoxi, Zhang, Fan, Bull, David, Anantrasirichai, Nantheera

