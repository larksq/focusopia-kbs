---
doc_type: short
full_text: sources/2452 - $L^{2}DGS$ - Low-Light Dynamic Gaussian Splatting.md
---

# 2452. $L^{2}DGS$: Low-Light Dynamic Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** $L^{2}DGS$: Low-Light Dynamic Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kumar_L2DGS_Low-Light_Dynamic_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kumar_L2DGS_Low-Light_Dynamic_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Synthesizing novel spatiotemporal views of dynamic scenes is challenging due to object and camera
motion, and sparse observations. While recent Neural Radiance Field (NeRF) and Gaussian Splatting
(GS) methods enable 4D dynamic scene reconstruction, they predominantly assume well-lit inputs.
Existing low-light reconstruction approaches are limited to static scenes and mainly focus on
brightness enhancement while overlooking underlying scene structure. Reconstructing well-lit dynamic
scenes from low-light inputs is particularly challenging due to motion-induced shadows, occlusions,
and disocclusions, making the problem highly ambiguous. We propose L^ 2 DGS (Low-Light Dynamic
Gaussian Splatting), a self-supervised 4D GS framework that directly reconstructs well-lit dynamic
scenes from low-light videos. The method decomposes the scene into view- and time-dependent
illumination and view-time-invariant reflectance components. We introduce an Occlusion-Disocclusion
Network (OCD-Net) to model temporal intensity variations and Brightness Attenuation Features (BAFs)
with a BAF Enhancement Network (BAFE-Net) to enable geometry- and photometry-aware transformation
between well-lit and low-light observations for self-supervision. L^ 2 DGS operates on standard sRGB
inputs without requiring camera metadata. Experiments on simulated and proposed real Low-Light
Dynamic Video (L^ 2 DyV) datasets demonstrate superior qualitative and quantitative performance over
prior methods. The dataset is available at: \href https://github.com/akumar005/L2DGS
https://github.com/akumar005/L2DGS .

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2452 - $L^{2}DGS$ - Low-Light Dynamic Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kumar, Ashish, Ambasamduram, Rajagopalan N

