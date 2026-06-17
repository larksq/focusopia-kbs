---
doc_type: short
full_text: sources/0689 - NVGS - Neural Visibility for Occlusion Culling in 3D Gaussian Splatting.md
---

# 0689. NVGS: Neural Visibility for Occlusion Culling in 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** NVGS: Neural Visibility for Occlusion Culling in 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zoomers_NVGS_Neural_Visibility_for_Occlusion_Culling_in_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zoomers_NVGS_Neural_Visibility_for_Occlusion_Culling_in_3D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting can exploit frustum culling and level-of-detail strategies to accelerate
rendering of scenes containing a large number of primitives. However, the semi-transparent nature of
Gaussians prevents the application of another highly effective technique: occlusion culling. We
address this limitation by proposing a novel method to learn the viewpoint-dependent visibility
function of all Gaussians in a trained model using a small, shared MLP across instances of an asset
in a scene. By querying it for Gaussians within the viewing frustum prior to rasterization, our
method can discard occluded primitives during rendering. Leveraging Tensor Cores for efficient
computation, we integrate these neural queries directly into a novel instanced software rasterizer.
Our approach outperforms the current state of the art for composed scenes in terms of VRAM usage and
image quality, utilizing a combination of our instanced rasterizer and occlusion culling MLP, and
exhibits complementary properties to existing LoD techniques. The source code is available at
https://brent-zoomers.github.io/nvgs/

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0689 - NVGS - Neural Visibility for Occlusion Culling in 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zoomers, Brent, Hahlbohm, Florian, Vanherck, Joni, Jorissen, Lode, Magnor, Marcus, Michiels, Nick

