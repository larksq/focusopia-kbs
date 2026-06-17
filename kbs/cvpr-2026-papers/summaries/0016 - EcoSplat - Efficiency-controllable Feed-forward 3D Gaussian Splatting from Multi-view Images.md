---
doc_type: short
full_text: sources/0016 - EcoSplat - Efficiency-controllable Feed-forward 3D Gaussian Splatting from Multi-view Images.md
---

# 0016. EcoSplat: Efficiency-controllable Feed-forward 3D Gaussian Splatting from Multi-view Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** EcoSplat: Efficiency-controllable Feed-forward 3D Gaussian Splatting from Multi-view Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bui_EcoSplat_Efficiency-controllable_Feed-forward_3D_Gaussian_Splatting_from_Multi-view_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bui_EcoSplat_Efficiency-controllable_Feed-forward_3D_Gaussian_Splatting_from_Multi-view_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Feed-forward 3D Gaussian Splatting (3DGS) enables efficient one-pass scene reconstruction, providing
3D representations for novel view synthesis without per-scene optimization. However, existing
methods typically predict pixel-aligned primitives per-view, producing an excessive number of
primitives in dense-view settings and offering no explicit control over the number of predicted
Gaussians. To address this, we propose EcoSplat, the first efficiency-controllable feed-forward 3DGS
framework that adaptively predicts the 3D representation for any given target primitive count at
inference time. EcoSplat adopts a two-stage optimization process. The first stage is Pixel-aligned
Gaussian Training (PGT) where our model learns initial primitive prediction. The second stage is
Importance-aware Gaussian Finetuning (IGF) stage where our model learns rank primitives and
adaptively adjust their parameters based on the target primitive count. Extensive experiments across
multiple dense-view settings show that EcoSplat is robust and outperforms state-of-the-art methods
under strict primitive-count constraints, making it well-suited for flexible downstream rendering
tasks. Code and project page will be released.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/0016 - EcoSplat - Efficiency-controllable Feed-forward 3D Gaussian Splatting from Multi-view Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bui, Minh-Quan Viet, Park, Jongmin, Gonzalez, Juan Luis, Moon, Jaeho, Oh, Jihyong, Kim, Munchurl

