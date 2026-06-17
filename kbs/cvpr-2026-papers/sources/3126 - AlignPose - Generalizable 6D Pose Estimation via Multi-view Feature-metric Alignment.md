---
doc_type: source
venue: CVPR 2026
paper_index: 3126
---

# 3126. AlignPose: Generalizable 6D Pose Estimation via Multi-view Feature-metric Alignment

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mikestikova_AlignPose_Generalizable_6D_Pose_Estimation_via_Multi-view_Feature-metric_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mikestikova_AlignPose_Generalizable_6D_Pose_Estimation_via_Multi-view_Feature-metric_Alignment_CVPR_2026_paper.pdf
- Authors: Mikeštíková, Anna Šárová, Fourmy, Médéric, Cifka, Martin, Sivic, Josef, Petrik, Vladimir
- Local PDF: not downloaded

## Linked summary

- [[summaries/3126 - AlignPose - Generalizable 6D Pose Estimation via Multi-view Feature-metric Alignment]]

## Concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

Single-view RGB model-based object pose estimation methods achieve strong generalization but are
fundamentally limited by depth ambiguity, clutter, and occlusions. Multi-view pose estimation
methods have the potential to solve these issues, but existing works rely on precise single-view
pose estimates or lack generalization to unseen objects. We address these challenges via the
following three contributions. First, we introduce AlignPose, a 6D object pose estimation method
that aggregates information from multiple extrinsically calibrated RGB views and does not require
any object-specific training or symmetry annotation. Second, the key component of this approach is a
new multi-view feature-metric refinement specifically designed for object pose. It optimizes a
single, consistent world-frame object pose by minimizing the feature discrepancy between on-the-fly
rendered object features and observed image features across all views simultaneously. Third, we
report extensive experiments on six datasets (YCB-V, T-LESS, HouseCat6D, ITODD-MV, IPD, XYZ-IBD)
using the BOP benchmark evaluation and show that AlignPose outperforms other published methods,
especially on challenging industrial datasets where multiple views are readily available in
practice.

