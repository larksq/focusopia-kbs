---
doc_type: short
full_text: sources/1319 - SharpTimeGS - Sharp and Stable Dynamic Gaussian Splatting via Lifespan Modulation.md
---

# 1319. SharpTimeGS: Sharp and Stable Dynamic Gaussian Splatting via Lifespan Modulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SharpTimeGS: Sharp and Stable Dynamic Gaussian Splatting via Lifespan Modulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liao_SharpTimeGS_Sharp_and_Stable_Dynamic_Gaussian_Splatting_via_Lifespan_Modulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liao_SharpTimeGS_Sharp_and_Stable_Dynamic_Gaussian_Splatting_via_Lifespan_Modulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Novel view synthesis of dynamic scenes is fundamental to achieving photorealistic 4D reconstruction
and immersive visual experiences. Recent progress in Gaussian-based representations has
significantly improved real-time rendering quality, yet existing methods still struggle to maintain
a balance between long-term static and short-term dynamic regions in both representation and
optimization. To address this, we present SharpTimeGS, a lifespan-aware 4D Gaussian framework that
achieves temporally adaptive modeling of both static and dynamic regions under a unified
representation. Specifically, we introduce a learnable lifespan parameter that reformulates temporal
visibility from a Gaussian-shaped decay into a flat-top profile, allowing primitives to remain
consistently active over their intended duration and avoiding redundant densification. In addition,
the learned lifespan modulates each primitive's motion, reducing drift in long-lived static points
while retaining unrestricted motion for short-lived dynamic ones. This effectively decouples motion
magnitude from temporal duration, improving long-term stability without compromising dynamic
fidelity. Moreover, we design a lifespan-velocity-aware densification strategy that mitigates
optimization imbalance between static and dynamic regions by allocating more capacity to regions
with pronounced motion while keeping static areas compact and stable. Extensive experiments on
multiple benchmarks demonstrate that our method achieves state-of-the-art performance while
supporting real-time rendering up to 4K resolution at 100 FPS on one RTX 4090.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1319 - SharpTimeGS - Sharp and Stable Dynamic Gaussian Splatting via Lifespan Modulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liao, Zhanfeng, Zhang, Jiajun, Tu, Hanzhang, Wang, Zhixi, Gao, Yunqi, Zhang, Hongwen, Liu, Yebin

