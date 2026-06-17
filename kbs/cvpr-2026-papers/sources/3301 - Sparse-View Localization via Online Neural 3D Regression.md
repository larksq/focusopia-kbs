---
doc_type: source
venue: CVPR 2026
paper_index: 3301
---

# 3301. Sparse-View Localization via Online Neural 3D Regression

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dillen_Sparse-View_Localization_via_Online_Neural_3D_Regression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dillen_Sparse-View_Localization_via_Online_Neural_3D_Regression_CVPR_2026_paper.pdf
- Authors: Dillén, Ludvig, Oskarsson, Magnus, Larsson, Viktor
- Local PDF: not downloaded

## Linked summary

- [[summaries/3301 - Sparse-View Localization via Online Neural 3D Regression]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/visual-grounding|Visual Grounding]]

## Abstract

We present ON3R, an online-trained neural regressor addressing sparse-view structureless
localization, where database images have limited visual overlap and no prebuilt 3D map. Given any
sparse matches between a query and a K-tuple of posed database views, ON3R predicts 3D coordinates
for matched query keypoints, supervised by database reprojection residuals and a monocular depth
prior. Afterwards, the absolute pose of the query is estimated via P3P-RANSAC and refined with
lightweight bundle adjustment. Across MegaDepth, Cambridge Landmarks, and a sparsified version of
Aachen Day-Night, ON3R outperforms existing methods. ON3R is particularly effective when the data is
extremely sparse -- we focus on K\!\leq\!10 database images. The code is available at
https://github.com/ludvigdillen/ON3R.

