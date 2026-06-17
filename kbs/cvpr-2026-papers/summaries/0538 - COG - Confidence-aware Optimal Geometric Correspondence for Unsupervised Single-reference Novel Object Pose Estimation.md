---
doc_type: short
full_text: sources/0538 - COG - Confidence-aware Optimal Geometric Correspondence for Unsupervised Single-reference Novel Object Pose Estimation.md
---

# 0538. COG: Confidence-aware Optimal Geometric Correspondence for Unsupervised Single-reference Novel Object Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** COG: Confidence-aware Optimal Geometric Correspondence for Unsupervised Single-reference Novel Object Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Che_COG_Confidence-aware_Optimal_Geometric_Correspondence_for_Unsupervised_Single-reference_Novel_Object_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Che_COG_Confidence-aware_Optimal_Geometric_Correspondence_for_Unsupervised_Single-reference_Novel_Object_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating the 6DoF pose of a novel object with a single reference view is challenging due to
occlusions, view-point changes, and outliers. A core difficulty lies in finding robust cross-view
correspondences, as existing methods often rely on discrete one-to-one matching that is
non-differentiable and tends to collapse onto sparse keypoints. We propose Confidence-aware Optimal
Geometric Correspondence (COG), an unsupervised framework that formulates correspondence estimation
as a confidence-aware optimal transport problem. COG produces balanced soft correspondences by
predicting point-wise confidences and injecting them as optimal transport marginals, suppressing
non-overlapping regions. Semantic priors from vision foundation models further regularize the
correspondences, leading to stable pose estimation. This design integrates confidence into the
correspondence finding and pose estimation pipeline, enabling unsupervised learning. Experiments
show unsupervised COG achieves comparable performance to supervised methods, and supervised COG
outperforms them. Codes: https://github.com/YC-Che/COG

## Key concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0538 - COG - Confidence-aware Optimal Geometric Correspondence for Unsupervised Single-reference Novel Object Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Che, Yuchen, Wu, Jingtu, Zheng, Hao, Kanezaki, Asako

