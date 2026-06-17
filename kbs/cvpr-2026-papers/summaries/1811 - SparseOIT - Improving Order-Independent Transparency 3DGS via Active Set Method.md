---
doc_type: short
full_text: sources/1811 - SparseOIT - Improving Order-Independent Transparency 3DGS via Active Set Method.md
---

# 1811. SparseOIT: Improving Order-Independent Transparency 3DGS via Active Set Method

**Source type:** CVPR 2026 accepted paper
**Paper title:** SparseOIT: Improving Order-Independent Transparency 3DGS via Active Set Method
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_SparseOIT_Improving_Order-Independent_Transparency_3DGS_via_Active_Set_Method_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_SparseOIT_Improving_Order-Independent_Transparency_3DGS_via_Active_Set_Method_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has received tremendous popularity over the past few years due to its
photorealistic visual appearance. However, 3DGS uses volumetric rendering that is not suitable for
objects with non-lambertian or transparent materials. To remedy this issue, a family of
Order-Independent Transparency (OIT) rendering methods propose to remove or modify the depth sorting
step in the 3DGS rendering equation. However, the potential of OIT-based method is still
underexplored. In this paper, we observe that the OIT modifications to the rendering equation
significantly reduce the inter-independence among individual gaussian splats, resulting in very
sparse variable dependencies that can be harnessed by specific optimization techniques such as
active set method. To this end, we propose SparseOIT, an OIT-based 3DGS reconstruction algorithm
that maintains an active set of gaussian splats and enjoys an acceleration ratio that is
proportional to the potential sparsity. SparseOIT is designed by jointly considering the OIT
rendering equation, the reconstruction algorithm and the geometric regularization. Through extensive
experiments, we demonstrate that SparseOIT outperforms existing methods in the OIT-family by a large
margin and also achieves comparable performance to the state-of-the-art 3DGS reconstruction methods
based on volumetric rendering.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]

## Source note

- [[sources/1811 - SparseOIT - Improving Order-Independent Transparency 3DGS via Active Set Method]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Wentao, Kong, Fanzhen, Kang, Zejian, Huang, Xiangru

