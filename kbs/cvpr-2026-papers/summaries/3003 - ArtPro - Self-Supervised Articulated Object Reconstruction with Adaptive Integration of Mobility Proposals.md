---
doc_type: short
full_text: sources/3003 - ArtPro - Self-Supervised Articulated Object Reconstruction with Adaptive Integration of Mobility Proposals.md
---

# 3003. ArtPro: Self-Supervised Articulated Object Reconstruction with Adaptive Integration of Mobility Proposals

**Source type:** CVPR 2026 accepted paper
**Paper title:** ArtPro: Self-Supervised Articulated Object Reconstruction with Adaptive Integration of Mobility Proposals
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_ArtPro_Self-Supervised_Articulated_Object_Reconstruction_with_Adaptive_Integration_of_Mobility_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_ArtPro_Self-Supervised_Articulated_Object_Reconstruction_with_Adaptive_Integration_of_Mobility_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing articulated objects into high-fidelity digital twins is crucial for applications such
as robotic manipulation and interactive simulation. Recent self-supervised methods using
differentiable rendering frameworks like 3D Gaussian Splatting remain highly sensitive to the
initial part segmentation. Their reliance on heuristic clustering or pre-trained models often causes
optimization to converge to local minima, especially for complex multi-part objects.To address these
limitations, we propose ArtPro, a novel self-supervised framework that introduces adaptive
integration of mobility proposals. Our approach begins with an over-segmentation initialization
guided by geometry features and motion priors, generating part proposals with plausible motion
hypotheses. During optimization, we dynamically merge these proposals by analyzing motion
consistency among spatial neighbors, while a collision-aware motion pruning mechanism prevents
erroneous kinematic estimation. Extensive experiments on both synthetic and real-world objects
demonstrate that ArtPro achieves robust reconstruction of complex multi-part objects, significantly
outperforming existing methods in accuracy and stability.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/3003 - ArtPro - Self-Supervised Articulated Object Reconstruction with Adaptive Integration of Mobility Proposals]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xuelu, Wang, Zhaonan, Wang, Xiaogang, Wu, Lei, Li, Manyi, Tu, Changhe

