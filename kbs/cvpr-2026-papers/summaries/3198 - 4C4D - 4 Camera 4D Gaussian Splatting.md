---
doc_type: short
full_text: sources/3198 - 4C4D - 4 Camera 4D Gaussian Splatting.md
---

# 3198. 4C4D: 4 Camera 4D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** 4C4D: 4 Camera 4D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_4C4D_4_Camera_4D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_4C4D_4_Camera_4D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper tackles the challenge of recovering 4D dynamic scenes from videos captured by as few as
four portable cameras. Learning to model scene dynamics for temporally consistent novel-view
rendering is a foundational task in computer graphics, where previous works often require dense
multi-view captures using camera arrays of dozens or even hundreds of views. We propose 4C4D, a
novel framework that enables high-fidelity 4D Gaussian Splatting from video captures of extremely
sparse cameras. Our key insight lies that the geometric learning under sparse settings is
substantially more difficult than modeling appearance. Driven by this observation, we introduce a
Neural Decaying Function on Gaussian opacities for enhancing the geometric modeling capability of 4D
Gaussians. This design mitigates the inherent imbalance between geometry and appearance modeling in
4DGS by encouraging the 4DGS gradients to focus more on geometric learning. Extensive experiments
across sparse-view datasets with varying camera overlaps show that 4C4D achieves superior
performance over prior art.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3198 - 4C4D - 4 Camera 4D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Junsheng, Yang, Zhifan, Han, Liang, Zhang, Wenyuan, Shi, Kanle, Xu, Shenkun, Liu, Yu-Shen

