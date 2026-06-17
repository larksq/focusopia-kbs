---
doc_type: short
full_text: sources/2347 - HyperGaussians - High-Dimensional Gaussian Splatting for High-Fidelity Animatable Face Avatars.md
---

# 2347. HyperGaussians: High-Dimensional Gaussian Splatting for High-Fidelity Animatable Face Avatars

**Source type:** CVPR 2026 accepted paper
**Paper title:** HyperGaussians: High-Dimensional Gaussian Splatting for High-Fidelity Animatable Face Avatars
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Serifi_HyperGaussians_High-Dimensional_Gaussian_Splatting_for_High-Fidelity_Animatable_Face_Avatars_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Serifi_HyperGaussians_High-Dimensional_Gaussian_Splatting_for_High-Fidelity_Animatable_Face_Avatars_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce HyperGaussians, a novel extension of 3D Gaussian Splatting for high-quality animatable
face avatars. While tremendous successes have been achieved for static faces, animatable avatars
from dynamic videos still fall in the uncanny valley. The de facto standard, 3D Gaussian Splatting
(3DGS), represents a face through a collection of 3D Gaussian primitives. 3DGS excels at rendering
static faces, but the state-of-the-art still struggles with nonlinear deformations, complex lighting
effects, and fine details. While most related works focus on predicting better Gaussian parameters
from expression codes, we rethink the 3D Gaussian representation itself and how to make it more
expressive. Our insights lead to a novel extension of 3D Gaussians to high-dimensional multivariate
Gaussians, dubbed 'HyperGaussians'. The higher dimensionality increases expressivity through
conditioning on a learnable local embedding. However, splatting HyperGaussians is computationally
expensive because it requires inverting a high-dimensional covariance matrix. We solve this by
reparameterizing the covariance matrix, dubbed the 'inverse covariance trick'. This trick boosts the
efficiency so that HyperGaussians can be seamlessly integrated into existing models. To demonstrate
this, we plug in HyperGaussians into two state-of-the-art methods for face avatars: FlashAvatar and
GaussianHeadAvatar. Our evaluation on 29 subjects from 6 face datasets shows that HyperGaussians
outperform 3DGS numerically and visually, particularly for high-frequency details like eyes, teeth,
wrinkles, and specular reflections.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2347 - HyperGaussians - High-Dimensional Gaussian Splatting for High-Fidelity Animatable Face Avatars]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Serifi, Gent, Buehler, Marcel C.

