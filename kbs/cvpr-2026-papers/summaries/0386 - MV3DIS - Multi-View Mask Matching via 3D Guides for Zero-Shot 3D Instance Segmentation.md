---
doc_type: short
full_text: sources/0386 - MV3DIS - Multi-View Mask Matching via 3D Guides for Zero-Shot 3D Instance Segmentation.md
---

# 0386. MV3DIS: Multi-View Mask Matching via 3D Guides for Zero-Shot 3D Instance Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** MV3DIS: Multi-View Mask Matching via 3D Guides for Zero-Shot 3D Instance Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_MV3DIS_Multi-View_Mask_Matching_via_3D_Guides_for_Zero-Shot_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_MV3DIS_Multi-View_Mask_Matching_via_3D_Guides_for_Zero-Shot_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Conventional 3D instance segmentation methods rely on labor-intensive 3D annotations for supervised
training, which limits their scalability and generalization to novel objects. Recent approaches
leverage multi-view 2D masks from the Segment Anything Model (SAM) to guide the merging of 3D
geometric primitives, thereby enabling zero-shot 3D instance segmentation. However, these methods
typically process each frame independently and rely solely on 2D metrics, such as SAM prediction
scores, to produce segmentation maps. This design overlooks multi-view correlations and inherent 3D
priors, leading to inconsistent 2D masks across views and ultimately fragmented 3D segmentation. In
this paper, we propose MV3DIS, a coarse-to-fine framework for zero-shot 3D instance segmentation
that explicitly incorporates 3D priors. Specifically, we introduce a 3D-guided mask matching
strategy that uses coarse 3D segments as a common reference to match 2D masks across views and
consolidates multi-view mask consistency via 3D coverage distributions. Guided by these
view-consistent 2D masks, the coarse 3D segments are further refined into precise 3D instances.
Additionally, we introduce a depth consistency weighting scheme that quantifies projection
reliability to suppress ambiguities from inter-object occlusions, thereby improving the robustness
of 3D-to-2D correspondence. Extensive experiments on the ScanNetV2, ScanNet200, ScanNet++, Replica,
and Matterport3D datasets demonstrate the effectiveness of MV3DIS, which achieves superior
performance over previous methods.

## Key concepts

- [[concepts/3d-point-cloud-segmentation|3D Point Cloud Segmentation]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/0386 - MV3DIS - Multi-View Mask Matching via 3D Guides for Zero-Shot 3D Instance Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yibo, Zhang, Yigong, Xie, Jin

