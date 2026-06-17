---
doc_type: short
full_text: sources/2648 - Plug-and-Play PDE Optimization for 3D Gaussian Splatting - Toward High-Quality Rendering and Reconstruction.md
---

# 2648. Plug-and-Play PDE Optimization for 3D Gaussian Splatting: Toward High-Quality Rendering and Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Plug-and-Play PDE Optimization for 3D Gaussian Splatting: Toward High-Quality Rendering and Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mo_Plug-and-Play_PDE_Optimization_for_3D_Gaussian_Splatting_Toward_High-Quality_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mo_Plug-and-Play_PDE_Optimization_for_3D_Gaussian_Splatting_Toward_High-Quality_Rendering_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has revolutionized radiance field reconstruction by achieving
high-quality novel view synthesis with fast rendering speed, introducing 3D Gaussian primitives to
represent the scene. However, 3DGS encounters blurring and floaters when applied to complex scenes,
caused by the reconstruction of redundant and ambiguous geometric structures. We attribute this
issue to the unstable optimization of the Gaussians. To address this limitation, we present a
plug-and-play PDE-based optimization method that overcomes the optimization constraints of
3DGS-based approaches in various tasks, such as novel view synthesis and surface reconstruction.
Firstly, we theoretically derive that the 3DGS optimization procedure can be modeled as a PDE, and
introduce a viscous term to ensure stable optimization. Secondly, we use the Material Point Method
(MPM) to obtain a stable numerical solution of the PDE, which enhances both global and local
constraints. Additionally, an effective Gaussian densification strategy and particle constraints are
introduced to ensure fine-grained details. Extensive qualitative and quantitative experiments
confirm that our method achieves state-of-the-art rendering and reconstruction quality.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2648 - Plug-and-Play PDE Optimization for 3D Gaussian Splatting - Toward High-Quality Rendering and Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mo, Yifan, Cai, Youcheng, Liu, Ligang

