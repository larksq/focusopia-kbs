---
doc_type: short
full_text: sources/0611 - TerraSeg - Self-Supervised Ground Segmentation for Any LiDAR.md
---

# 0611. TerraSeg: Self-Supervised Ground Segmentation for Any LiDAR

**Source type:** CVPR 2026 accepted paper
**Paper title:** TerraSeg: Self-Supervised Ground Segmentation for Any LiDAR
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lentsch_TerraSeg_Self-Supervised_Ground_Segmentation_for_Any_LiDAR_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lentsch_TerraSeg_Self-Supervised_Ground_Segmentation_for_Any_LiDAR_CVPR_2026_paper.pdf

## Abstract-backed summary

LiDAR perception is fundamental to robotics, enabling machines to understand their environment in
3D. A crucial task for LiDAR-based scene understanding and navigation is ground segmentation.
However, existing methods are either handcrafted for specific sensor configurations or rely on
costly per-point manual labels, severely limiting their generalization and scalability. To overcome
this, we introduce TerraSeg, the first self-supervised, domain-agnostic model for LiDAR ground
segmentation. We train TerraSeg on OmniLiDAR, a unified large-scale dataset that aggregates and
standardizes data from 12 major public benchmarks. Spanning almost 22 million raw scans across 15
distinct sensor models, OmniLiDAR provides unprecedented diversity for learning a highly
generalizable ground model. To supervise training without human annotations, we propose
PseudoLabeler, a novel module that generates high-quality ground and non-ground labels through
self-supervised per-scan runtime optimization. Extensive evaluations demonstrate that, despite using
no manual labels, TerraSeg achieves state-of-the-art results on nuScenes, SemanticKITTI, and Waymo
Perception while delivering real-time performance. Our code and model weights are publicly
available.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0611 - TerraSeg - Self-Supervised Ground Segmentation for Any LiDAR]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lentsch, Ted, Montiel-Marín, Santiago, Caesar, Holger, Gavrila, Dariu M.

