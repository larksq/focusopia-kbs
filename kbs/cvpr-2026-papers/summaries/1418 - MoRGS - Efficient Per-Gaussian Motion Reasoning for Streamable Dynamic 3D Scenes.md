---
doc_type: short
full_text: sources/1418 - MoRGS - Efficient Per-Gaussian Motion Reasoning for Streamable Dynamic 3D Scenes.md
---

# 1418. MoRGS: Efficient Per-Gaussian Motion Reasoning for Streamable Dynamic 3D Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoRGS: Efficient Per-Gaussian Motion Reasoning for Streamable Dynamic 3D Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_MoRGS_Efficient_Per-Gaussian_Motion_Reasoning_for_Streamable_Dynamic_3D_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_MoRGS_Efficient_Per-Gaussian_Motion_Reasoning_for_Streamable_Dynamic_3D_Scenes_CVPR_2026_paper.pdf

## Abstract-backed summary

Online reconstruction of dynamic scenes aims to learn from streaming multi-view inputs under
low-latency constraints. The fast training and real-time rendering capabilities of 3D Gaussian
Splatting have made on-the-fly reconstruction practically feasible, enabling online 4D
reconstruction. However, existing online approaches, despite their efficiency and visual quality,
fail to learn per-Gaussian motion that reflects true scene dynamics. Without explicit motion cues,
appearance and motion are optimized solely under photometric loss, causing per-Gaussian motion to
chase pixel residuals rather than true 3D motion. To address this, we propose MoRGS, an efficient
online per-Gaussian motion reasoning framework that treats Gaussian movement as a core modeling
object. Specifically, we efficiently leverage optical flow on a sparse set of key views as a
lightweight motion cue to guide per-Gaussian motion toward the scene's true dynamics. To compensate
for the sparsity and view-dependence of flow, we learn a per-Gaussian motion offset field that
reconciles discrepancies between projected 3D motion and observed flow across views and time. In
addition, we introduce a per-Gaussian motion confidence that separates dynamic from static Gaussians
and weights Gaussian attribute residual updates, thereby suppressing redundant motion in static
regions for better temporal consistency and accelerating the modeling of large motions. Extensive
experiments demonstrate that MoRGS achieves state-of-the-art reconstruction quality and motion
fidelity among online methods, while maintaining streamable performance.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1418 - MoRGS - Efficient Per-Gaussian Motion Reasoning for Streamable Dynamic 3D Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Wonjoon, Woo, Sungmin, Kim, Donghyeong, Lee, Jungho, Park, Sangheon, Lee, Sangyoun

