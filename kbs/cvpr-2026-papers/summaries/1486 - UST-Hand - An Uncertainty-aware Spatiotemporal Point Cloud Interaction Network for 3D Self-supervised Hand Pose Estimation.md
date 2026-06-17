---
doc_type: short
full_text: sources/1486 - UST-Hand - An Uncertainty-aware Spatiotemporal Point Cloud Interaction Network for 3D Self-supervised Hand Pose Estimation.md
---

# 1486. UST-Hand: An Uncertainty-aware Spatiotemporal Point Cloud Interaction Network for 3D Self-supervised Hand Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** UST-Hand: An Uncertainty-aware Spatiotemporal Point Cloud Interaction Network for 3D Self-supervised Hand Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_UST-Hand_An_Uncertainty-aware_Spatiotemporal_Point_Cloud_Interaction_Network_for_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_UST-Hand_An_Uncertainty-aware_Spatiotemporal_Point_Cloud_Interaction_Network_for_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Manually annotating accurate 3D hand poses is extremely time-consuming and labor-intensive. Existing
self-supervised hand pose estimation methods leverage the discrepancy between input images and
rendered outputs, or multi-view consistency constraints, as the driving force to optimize networks
and progressively refine pose accuracy. However, these methods are highly susceptible to noisy
pseudo-labels and overlook the importance of fully exploiting fine-grained spatial correlations,
which undermines the stability of model training. To address these issues, we propose UST-Hand, a
self-supervised learning framework that estimates uncertainty distribution of hand pose and
constructs a probabilistic point cloud feature space, which enables the complex spatiotemporal
relationship modeling. UST-Hand employs a conditional normalizing flow model to capture hand pose
distributions and samples diverse hypotheses, facilitating robust learning under noisy pseudo-labels
supervision with enhanced stability. These multi-hypothesis are mapped to a unified probabilistic 3D
point cloud space for multi-view and temporal feature interaction, comprehensively exploring hand
motion patterns and fine-grained spatial correlations. Extensive experiments on three challenging
datasets demonstrate that UST-Hand achieves state-of-the-art performance, outperforming existing
self-supervised methods by up to 37.8% in Mean Per Vertex Position Error (MPVPE).

## Key concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/1486 - UST-Hand - An Uncertainty-aware Spatiotemporal Point Cloud Interaction Network for 3D Self-supervised Hand Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Tianhao, Zhang, Haoyang, Xie, Liang, Chang, Haochen, Gao, Kun, Cheng, Yuan, Ren, Pengfei, Yin, Erwei

