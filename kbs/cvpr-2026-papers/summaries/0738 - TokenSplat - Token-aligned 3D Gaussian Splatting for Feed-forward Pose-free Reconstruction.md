---
doc_type: short
full_text: sources/0738 - TokenSplat - Token-aligned 3D Gaussian Splatting for Feed-forward Pose-free Reconstruction.md
---

# 0738. TokenSplat: Token-aligned 3D Gaussian Splatting for Feed-forward Pose-free Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** TokenSplat: Token-aligned 3D Gaussian Splatting for Feed-forward Pose-free Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_TokenSplat_Token-aligned_3D_Gaussian_Splatting_for_Feed-forward_Pose-free_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_TokenSplat_Token-aligned_3D_Gaussian_Splatting_for_Feed-forward_Pose-free_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We present TokenSplat, a feed-forward framework for joint 3D Gaussian reconstruction and camera pose
estimation from unposed multi-view images. At its core, TokenSplat introduces a Token-aligned
Gaussian Prediction module that aligns semantically corresponding information across views directly
in the feature space.Guided by coarse token positions and fusion confidence, it aggregates
multi-scale contextual features to enable long-range cross-view reasoning and reduce redundancy from
overlapping Gaussians.To further enhance pose robustness and disentangle viewpoint cues from scene
semantics, TokenSplat employs learnable camera tokens and an Asymmetric Dual-Flow Decoder
(ADF-Decoder) that enforces directionally constrained communication between camera and image tokens.
This maintains clean factorization within a feed-forward architecture, enabling coherent
reconstruction and stable pose estimation without iterative refinement.Extensive experiments
demonstrate that TokenSplat achieves higher reconstruction fidelity and novel-view synthesis quality
in pose-free settings, and significantly improves pose estimation accuracy compared to prior
pose-free methods.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/pose-free-3d-reconstruction|Pose-Free 3D Reconstruction]]

## Source note

- [[sources/0738 - TokenSplat - Token-aligned 3D Gaussian Splatting for Feed-forward Pose-free Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yihui, Lv, Chengxin, Tang, Zichen, Yang, Hongyu, Huang, Di

