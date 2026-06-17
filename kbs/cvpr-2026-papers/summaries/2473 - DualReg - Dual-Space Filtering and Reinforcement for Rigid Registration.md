---
doc_type: short
full_text: sources/2473 - DualReg - Dual-Space Filtering and Reinforcement for Rigid Registration.md
---

# 2473. DualReg: Dual-Space Filtering and Reinforcement for Rigid Registration

**Source type:** CVPR 2026 accepted paper
**Paper title:** DualReg: Dual-Space Filtering and Reinforcement for Rigid Registration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DualReg_Dual-Space_Filtering_and_Reinforcement_for_Rigid_Registration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DualReg_Dual-Space_Filtering_and_Reinforcement_for_Rigid_Registration_CVPR_2026_paper.pdf

## Abstract-backed summary

Noisy, partially overlapping data and the need for real-time processing pose major challenges for
rigid registration. Considering that feature-based matching can handle large transformation
differences but suffers from limited accuracy, while local geometry-based matching can achieve
fine-grained local alignment but relies heavily on a good initial transformation, we propose a novel
dual-space paradigm to fully leverage the strengths of both approaches. First, we introduce an
efficient filtering mechanism consisting of a computationally lightweight one-point RANSAC algorithm
and a subsequent refinement module to eliminate unreliable feature-based correspondences.
Subsequently, we treat the filtered correspondences as anchor points, extract geometric proxies, and
formulate an effective objective function with a tailored solver to estimate the transformation.
Experiments verify our method's effectiveness, as demonstrated by a 32x CPU-time speedup over MAC on
KITTI with comparable accuracy. Project page: https://ustc3dv.github.io/DualReg/.

## Key concepts

- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/2473 - DualReg - Dual-Space Filtering and Reinforcement for Rigid Registration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jiayi, Yao, Yuxin, Lu, Qiuhang, Zhang, Juyong

