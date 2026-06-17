---
doc_type: short
full_text: sources/3301 - Sparse-View Localization via Online Neural 3D Regression.md
---

# 3301. Sparse-View Localization via Online Neural 3D Regression

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sparse-View Localization via Online Neural 3D Regression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dillen_Sparse-View_Localization_via_Online_Neural_3D_Regression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dillen_Sparse-View_Localization_via_Online_Neural_3D_Regression_CVPR_2026_paper.pdf

## Abstract-backed summary

We present ON3R, an online-trained neural regressor addressing sparse-view structureless
localization, where database images have limited visual overlap and no prebuilt 3D map. Given any
sparse matches between a query and a K-tuple of posed database views, ON3R predicts 3D coordinates
for matched query keypoints, supervised by database reprojection residuals and a monocular depth
prior. Afterwards, the absolute pose of the query is estimated via P3P-RANSAC and refined with
lightweight bundle adjustment. Across MegaDepth, Cambridge Landmarks, and a sparsified version of
Aachen Day-Night, ON3R outperforms existing methods. ON3R is particularly effective when the data is
extremely sparse -- we focus on K\!\leq\!10 database images. The code is available at
https://github.com/ludvigdillen/ON3R.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/3301 - Sparse-View Localization via Online Neural 3D Regression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dillén, Ludvig, Oskarsson, Magnus, Larsson, Viktor

