---
doc_type: short
full_text: sources/4038 - Learning Explicit Continuous Motion Representation for Dynamic Gaussian Splatting from Monocular Videos.md
---

# 4038. Learning Explicit Continuous Motion Representation for Dynamic Gaussian Splatting from Monocular Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Explicit Continuous Motion Representation for Dynamic Gaussian Splatting from Monocular Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Learning_Explicit_Continuous_Motion_Representation_for_Dynamic_Gaussian_Splatting_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Learning_Explicit_Continuous_Motion_Representation_for_Dynamic_Gaussian_Splatting_from_CVPR_2026_paper.pdf

## Abstract-backed summary

We present an approach for high-quality dynamic Gaussian Splatting from monocular videos. To this
end, we in this work go one step further beyond previous methods to explicitly model continuous
position and orientation deformation of dynamic Gaussians, using an SE(3) B-spline motion bases with
a compact set of control points. To improve computational efficiency while enhancing the ability to
model complex motions, an adaptive control mechanism is devised to dynamically adjust the number of
motion bases and control points. Besides, we develop a soft segment reconstruction strategy to
mitigate long-interval motion interference, and employ a multi-view diffusion model to provide
multi-view cues for avoiding overfitting to training views. Extensive experiments demonstrate that
our method outperforms state-of-the-art methods in novel view synthesis. Our code is available at
https://github.com/hhhddddddd/se3bsplinegs.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/4038 - Learning Explicit Continuous Motion Representation for Dynamic Gaussian Splatting from Monocular Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xuankai, Xiao, Junjin, Huang, Shangwei, Zheng, Wei-shi, Zhang, Qing

