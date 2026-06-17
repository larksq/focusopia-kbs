---
doc_type: short
full_text: sources/4062 - TokenGS - Decoupling 3D Gaussian Prediction from Pixels with Learnable Tokens.md
---

# 4062. TokenGS: Decoupling 3D Gaussian Prediction from Pixels with Learnable Tokens

**Source type:** CVPR 2026 accepted paper
**Paper title:** TokenGS: Decoupling 3D Gaussian Prediction from Pixels with Learnable Tokens
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ren_TokenGS_Decoupling_3D_Gaussian_Prediction_from_Pixels_with_Learnable_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ren_TokenGS_Decoupling_3D_Gaussian_Prediction_from_Pixels_with_Learnable_Tokens_CVPR_2026_paper.pdf

## Abstract-backed summary

In this work, we revisit several key design choices of modern Transformer-based approaches for
feed-forward 3D Gaussian Splatting (3DGS) prediction. We argue that the common practice of
regressing Gaussian means as depths along camera rays is suboptimal, and instead propose to directly
regress 3D mean coordinates using only a self-supervised rendering loss.This formulation allows us
to move from the standard encoder-only design to an encoder-decoder architecture with learnable
Gaussian tokens, thereby _unbinding_ the number of predicted primitives from input image resolution
and number of views. Our resulting method, __TokenGS__, demonstrates improved robustness to pose
noise and multiview inconsistencies, while naturally supporting efficient test-time optimization in
token space without degrading learned priors. TokenGS achieves state-of-the-art feed-forward
reconstruction performance on both static and dynamic scenes, producing more regularized geometry
and more balanced 3DGS distribution, while seamlessly recovering emergent scene attributes such as
static-dynamic decomposition and scene flow.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Source note

- [[sources/4062 - TokenGS - Decoupling 3D Gaussian Prediction from Pixels with Learnable Tokens]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ren, Jiawei, Tyszkiewicz, Michal Jan, Huang, Jiahui, Gojcic, Zan

