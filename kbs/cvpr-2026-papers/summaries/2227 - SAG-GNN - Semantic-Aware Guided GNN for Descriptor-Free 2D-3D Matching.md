---
doc_type: short
full_text: sources/2227 - SAG-GNN - Semantic-Aware Guided GNN for Descriptor-Free 2D-3D Matching.md
---

# 2227. SAG-GNN: Semantic-Aware Guided GNN for Descriptor-Free 2D-3D Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAG-GNN: Semantic-Aware Guided GNN for Descriptor-Free 2D-3D Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SAG-GNN_Semantic-Aware_Guided_GNN_for_Descriptor-Free_2D-3D_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SAG-GNN_Semantic-Aware_Guided_GNN_for_Descriptor-Free_2D-3D_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Image-to-point cloud matching (2D-3D matching) establishes accurate correspondences between image
keypoints and 3D points for 6-DoF camera pose estimation. Existing methods either suffer from poor
generalization due to scene-specific coordinate regression requiring per-scene retraining, or incur
high storage and maintenance costs from descriptor-based matching that relies on large descriptor
sets. Consequently, descriptor-free approaches have gained attention by avoiding heavy storage while
improving generalizability; however, most rely only on low-level geometric cues, which limits
performance. Leveraging the benefits of semantics in providing context, resolving ambiguities, and
enhancing robustness in challenging scenes, we propose the Semantic-Aware Guided Graph Neural
Network (SAG-GNN), integrating high-level semantics into descriptor-free 2D-3D matching.
Specifically, we design a compact semantic extraction scheme encoding each 3D point as a
low-dimensional semantic probability distribution, offering effective guidance with minimal storage.
A bidirectionally-aligned fusion block merges geometric features with semantic context for more
unified and consistent representations. Additionally, semantic priors guide the 2D-3D information
exchange within the interaction framework from a high-level semantic perspective. Extensive indoor
and outdoor experiments validate that SAG-GNN achieves state-of-the-art results in descriptor-free
2D-3D matching and visual localization, with low storage and strong generalization. Code is
available at https://github.com/tinxu0203/SAG-GNN.

## Key concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/2227 - SAG-GNN - Semantic-Aware Guided GNN for Descriptor-Free 2D-3D Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Shihua, Xu, Tianhao, Li, Zizhuo, Ma, Qing, Ma, Jiayi

