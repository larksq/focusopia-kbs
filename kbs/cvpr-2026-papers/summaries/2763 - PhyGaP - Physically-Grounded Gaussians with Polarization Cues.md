---
doc_type: short
full_text: sources/2763 - PhyGaP - Physically-Grounded Gaussians with Polarization Cues.md
---

# 2763. PhyGaP: Physically-Grounded Gaussians with Polarization Cues

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhyGaP: Physically-Grounded Gaussians with Polarization Cues
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_PhyGaP_Physically-Grounded_Gaussians_with_Polarization_Cues_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_PhyGaP_Physically-Grounded_Gaussians_with_Polarization_Cues_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in 3D Gaussian Splatting (3DGS) have demonstrated great success in modeling
reflective 3D objects and their interaction with the environment via deferred rendering (DR).
However, existing methods often struggle with correctly reconstructing physical attributes such as
albedo and reflectance, and therefore they do not support high-fidelity relighting. Observing that
this limitation stems from the lack of shape and material information in RGB images, we present
PhyGaP, a physically-grounded 3DGS method that leverages polarization cues to facilitate precise
reflection decomposition and visually consistent relighting of reconstructed objects. Specifically,
we design a polarimetric deferred rendering (PolarDR) process to model polarization by reflection,
and a self-occlusion-aware environment map building technique (GridMap) to resolve indirect lighting
of non-convex objects. We validate on multiple synthetic and real-world scenes, including those
featuring only partial polarization cues, that PhyGaP not only excels in reconstructing the
appearance and surface normal of reflective 3D objects ( 2 dB in PSNR and 45.7% in Cosine Distance
better than existing RGB-based methods on average), but also achieves state-of-the-art inverse
rendering and relighting capability.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/inverse-rendering|Inverse Rendering]]

## Source note

- [[sources/2763 - PhyGaP - Physically-Grounded Gaussians with Polarization Cues]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Jiale, Bai, Xiaoyang, He, Zongqi, Xu, Weiwei, Peng, Yifan

