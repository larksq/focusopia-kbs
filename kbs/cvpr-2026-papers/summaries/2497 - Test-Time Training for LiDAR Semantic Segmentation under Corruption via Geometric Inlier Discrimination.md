---
doc_type: short
full_text: sources/2497 - Test-Time Training for LiDAR Semantic Segmentation under Corruption via Geometric Inlier Discrimination.md
---

# 2497. Test-Time Training for LiDAR Semantic Segmentation under Corruption via Geometric Inlier Discrimination

**Source type:** CVPR 2026 accepted paper
**Paper title:** Test-Time Training for LiDAR Semantic Segmentation under Corruption via Geometric Inlier Discrimination
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Test-Time_Training_for_LiDAR_Semantic_Segmentation_under_Corruption_via_Geometric_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Test-Time_Training_for_LiDAR_Semantic_Segmentation_under_Corruption_via_Geometric_CVPR_2026_paper.pdf

## Abstract-backed summary

LiDAR semantic segmentation must remain robust under various sensor and environmental corruptions to
be reliable in safety-critical applications. Existing test-time adaptation methods, including
approaches based on pseudo-labels and normalization statistics, have shown promising results but can
still struggle under severe distribution shifts. To complement these approaches, we propose a
geometry-aware test-time training framework that leverages an auxiliary self-supervised objective.
Our method is based on geometric inlier discrimination (GeoID), which injects synthetic off-manifold
points into the input and trains the model to distinguish geometry-consistent inliers from
synthetically displaced outliers, enabling adaptation on unlabeled test data. To further stabilize
this process under real corruptions, we introduce bidirectional unreliable point filtering (BiUPF),
which uses inlier scores from the source-trained model to filter out unreliable regions on both
original and synthetic points, focusing updates on high-confidence samples. Experiments on two
large-scale corruption benchmarks, SemanticKITTI-C and nuScenes-C, show that our method consistently
outperforms strong test-time adaptation baselines and improves robustness across diverse LiDAR
corruptions. Our code is available at https://github.com/hskim617/GeoID.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2497 - Test-Time Training for LiDAR Semantic Segmentation under Corruption via Geometric Inlier Discrimination]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Hyeonseong, Jang, Hyun-Kurl, Yoon, Kuk-Jin

