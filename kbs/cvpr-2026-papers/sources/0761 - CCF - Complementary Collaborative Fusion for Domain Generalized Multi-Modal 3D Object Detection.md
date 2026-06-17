---
doc_type: source
venue: CVPR 2026
paper_index: 761
---

# 0761. CCF: Complementary Collaborative Fusion for Domain Generalized Multi-Modal 3D Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_CCF_Complementary_Collaborative_Fusion_for_Domain_Generalized_Multi-Modal_3D_Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_CCF_Complementary_Collaborative_Fusion_for_Domain_Generalized_Multi-Modal_3D_Object_CVPR_2026_paper.pdf
- Authors: Wu, Yuchen, Wang, Kun, Pan, Yining, Zhao, Na
- Local PDF: not downloaded

## Linked summary

- [[summaries/0761 - CCF - Complementary Collaborative Fusion for Domain Generalized Multi-Modal 3D Object Detection]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/object-detection|Object Detection]]

## Abstract

Multi-modal fusion has emerged as a promising paradigm for accurate 3D object detection. However,
performance degrades substantially when deployed in target domains different from training. In this
work, focusing on dual-branch proposal-level detectors, we identify two factors that limit robust
cross-domain generalization: 1) in challenging domains such as rain or nighttime, one modality may
undergo severe degradation; 2) the LiDAR branch often dominates the detection process, leading to
systematic underutilization of visual cues and vulnerability when point clouds are compromised. To
address these challenges, we propose three components. First, Query-Decoupled Loss provides
independent supervision for 2D-only, 3D-only, and fused queries, rebalancing gradient flow across
modalities. Second, LiDAR-Guided Depth Prior augments 2D queries with instance-aware geometric
priors through probabilistic fusion of image-predicted and LiDAR-derived depth distributions,
improving their spatial initialization. Third, Complementary Cross-Modal Masking applies
complementary spatial masks to the image and point cloud, encouraging queries from both modalities
to compete within the fused decoder and thereby promoting adaptive fusion. Extensive experiments
demonstrate substantial gains over state-of-the-art baselines while preserving source-domain
performance. Code and models are publicly available at https://github.com/IMPL-Lab/CCF.git.

