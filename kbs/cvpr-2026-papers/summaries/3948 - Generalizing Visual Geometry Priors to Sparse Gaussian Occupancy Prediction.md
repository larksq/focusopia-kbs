---
doc_type: short
full_text: sources/3948 - Generalizing Visual Geometry Priors to Sparse Gaussian Occupancy Prediction.md
---

# 3948. Generalizing Visual Geometry Priors to Sparse Gaussian Occupancy Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generalizing Visual Geometry Priors to Sparse Gaussian Occupancy Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Generalizing_Visual_Geometry_Priors_to_Sparse_Gaussian_Occupancy_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Generalizing_Visual_Geometry_Priors_to_Sparse_Gaussian_Occupancy_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate 3D scene understanding is essential for embodied intelligence, with occupancy prediction
emerging as a key task for reasoning about both objects and free space. Existing approaches largely
rely on depth priors (e.g., DepthAnything) but make only limited use of 3D cues, restricting
performance and generalization. Recently, visual geometry models such as VGGT have shown strong
capability in providing rich 3D priors, but similar to monocular depth foundation models, they still
operate at the level of visible surfaces rather than volumetric interiors, motivating us to explore
how to more effectively leverage these increasingly powerful geometry priors for 3D occupancy
prediction. We present GPOcc, a framework that leverages generalizable visual geometry priors (GPs)
for monocular occupancy prediction. Our method extends surface points inward along camera rays to
generate volumetric samples, which are represented as Gaussian primitives for probabilistic
occupancy inference. To handle streaming input, we further design a training-free incremental update
strategy that fuses per-frame Gaussians into a unified global representation. Experiments on
Occ-ScanNet and EmbodiedOcc-ScanNet demonstrate significant gains: GPOcc improves mIoU by +9.99 in
the monocular setting and +11.79 in the streaming setting over prior state of the art. Under the
same depth prior, it achieves +6.73 mIoU while running 2.65 times faster. These results highlight
that GPOcc leverages geometry priors more effectively and efficiently. Code will be released at
https://github.com/JuIvyy/GPOcc.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/3948 - Generalizing Visual Geometry Priors to Sparse Gaussian Occupancy Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Changqing, Luo, Yueru, Chen, Changhao

