---
doc_type: short
full_text: sources/3944 - 3D Gaussian Splatting with Self-Constrained Priors for High Fidelity Surface Reconstruction.md
---

# 3944. 3D Gaussian Splatting with Self-Constrained Priors for High Fidelity Surface Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D Gaussian Splatting with Self-Constrained Priors for High Fidelity Surface Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Noda_3D_Gaussian_Splatting_with_Self-Constrained_Priors_for_High_Fidelity_Surface_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Noda_3D_Gaussian_Splatting_with_Self-Constrained_Priors_for_High_Fidelity_Surface_CVPR_2026_paper.pdf

## Abstract-backed summary

Rendering 3D surfaces has been revolutionized within the modeling of radiance fields through either
3DGS or NeRF. Although 3DGS has shown advantages over NeRF in terms of rendering quality or speed,
there is still room for improvement in recovering high fidelity surfaces through 3DGS. To resolve
this issue, we propose a self-constrained prior to constraining the movement of 3D Gaussians, aiming
for more accurate depth rendering. Our self-constrained prior is a TSDF grid fused by the rendered
depth during the learning of 3D Gaussians. The prior measures a band on both sides of the estimated
surface for imposing more specific constraints on the right 3D Gaussians, such as removing 3D
Gaussians outside the band, encouraging larger opacity for Gaussians near the center of the band or
smaller opacity for Gaussians near the boundary of the band. We regularly update the prior by fusing
more recent depth images which are usually more accurate, and progressively narrow the band to
tighten the constraint on Gaussian movements. We justify our idea and report our superiority over
the state-of-the-art methods in evaluations on widely used benchmarks.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3944 - 3D Gaussian Splatting with Self-Constrained Priors for High Fidelity Surface Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Noda, Takeshi, Liu, Yu-Shen, Han, Zhizhong

