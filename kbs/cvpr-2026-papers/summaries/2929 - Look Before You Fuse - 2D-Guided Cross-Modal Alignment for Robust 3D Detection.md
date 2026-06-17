---
doc_type: short
full_text: sources/2929 - Look Before You Fuse - 2D-Guided Cross-Modal Alignment for Robust 3D Detection.md
---

# 2929. Look Before You Fuse: 2D-Guided Cross-Modal Alignment for Robust 3D Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Look Before You Fuse: 2D-Guided Cross-Modal Alignment for Robust 3D Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Look_Before_You_Fuse_2D-Guided_Cross-Modal_Alignment_for_Robust_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Look_Before_You_Fuse_2D-Guided_Cross-Modal_Alignment_for_Robust_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Integrating LiDAR and camera inputs into a unified Bird's-Eye-View (BEV) representation is crucial
for enhancing 3D perception capabilities of autonomous vehicles. However, existing methods suffer
from spatial misalignment between LiDAR and camera features, which causes inaccurate depth
supervision in camera branch and erroneous fusion during cross-modal feature aggregation. The root
cause of this misalignment lies in projection errors, stemming from calibration inaccuracies and
rolling shutter effect.The key insight of this work is that locations of these projection errors are
not random but highly predictable, as they are concentrated at object-background boundaries which 2D
detectors can reliably identify. Based on this, our main motivation is to utilize 2D object priors
to pre-align cross-modal features before fusion. To address local misalignment, we propose Prior
Guided Depth Calibration (PGDC), which leverages 2D priors to alleviate misalignment and preserve
correct cross-modal feature pairs. To resolve global misalignment, we introduce Discontinuity Aware
Geometric Fusion (DAGF) to suppress residual noise from PGDC and explicitly enhance sharp depth
transitions at object-background boundaries, yielding a structurally aware representation. To
effectively utilize these aligned representations, we incorporate Structural Guidance Depth
Modulator (SGDM), using a gated attention mechanism to efficiently fuse aligned depth and image
features. Our method achieves SOTA performance on nuScenes validation dataset, with its mAP and NDS
reaching 71.5% and 73.6% respectively. Additionally, on the Argoverse 2 validation set, we achieve a
competitive mAP of 41.7%.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/bird-s-eye-view-perception|Bird's-Eye View Perception]]
- [[concepts/multimodal-image-registration|Multimodal Image Registration]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2929 - Look Before You Fuse - 2D-Guided Cross-Modal Alignment for Robust 3D Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xiang, Hu, Zhangchi, Xiao, Xu, Kong, Bin

