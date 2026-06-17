---
doc_type: short
full_text: sources/2265 - Topology-aware Feature Propagation for Unsupervised Non-rigid Point Cloud Correspondence.md
---

# 2265. Topology-aware Feature Propagation for Unsupervised Non-rigid Point Cloud Correspondence

**Source type:** CVPR 2026 accepted paper
**Paper title:** Topology-aware Feature Propagation for Unsupervised Non-rigid Point Cloud Correspondence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Topology-aware_Feature_Propagation_for_Unsupervised_Non-rigid_Point_Cloud_Correspondence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Topology-aware_Feature_Propagation_for_Unsupervised_Non-rigid_Point_Cloud_Correspondence_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised non-rigid point cloud correspondence aims to predict point-to-point correspondences
without annotations. Existing methods leverage the spatial-relation-based feature propagation
strategy that includes non-physical connections, which are sensitive to non-rigid deformation. To
address this issue, we advocate to learn shape topology robust to non-rigid deformation, and propose
the topology-aware feature propagation module integrated into a coarse-to-fine propagation and
optimization pipeline. To extract point features robust to non-rigid deformation, we estimate
keypoints as superpoints and encode superpoint features with topology weights, which learns
reasonable topologies under non-rigid deformation. The vector quantization codebook is leveraged to
enhance the original superpoint features with stored representative features across the dataset,
improving feature robustness against shape variance. Robust point-wise correspondence is yielded
after coarse-to-fine feature fusion and efficient test-time optimization. Extensive experiments on
multiple benchmarks demonstrate the state-of-the-art performance of our method.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/point-tracking|Point Tracking]]

## Source note

- [[sources/2265 - Topology-aware Feature Propagation for Unsupervised Non-rigid Point Cloud Correspondence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Haozhe, Li, Rui, Wang, Zhengbao, Zhu, Xinhao, Li, Linjie, Xiong, Tianyu, Ouyang, Xuan, Yang, Jiaqi

