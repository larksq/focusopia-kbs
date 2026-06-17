---
doc_type: short
full_text: sources/0838 - VIRD - View-Invariant Representation through Dual-Axis Transformation for Cross-View Pose Estimation.md
---

# 0838. VIRD: View-Invariant Representation through Dual-Axis Transformation for Cross-View Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** VIRD: View-Invariant Representation through Dual-Axis Transformation for Cross-View Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_VIRD_View-Invariant_Representation_through_Dual-Axis_Transformation_for_Cross-View_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_VIRD_View-Invariant_Representation_through_Dual-Axis_Transformation_for_Cross-View_Pose_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate global localization is critical for autonomous driving and robotics, but GNSS-based
approaches often degrade due to occlusion and multipath effects. As an emerging alternative,
cross-view pose estimation predicts the 3-DoF camera pose corresponding to a ground-view image with
respect to a geo-referenced satellite image. However, existing methods struggle to bridge the
significant viewpoint gap between the ground and satellite views mainly due to limited spatial
correspondences. We propose a novel cross-view pose estimation method that constructs view-invariant
representations through dual-axis transformation (VIRD). VIRD first applies a polar transformation
to the satellite view to facilitate horizontal correspondence, then uses context-enhanced positional
attention on the ground and polar-transformed satellite features to mitigate vertical misalignment,
explicitly bridging the viewpoint gap. To further strengthen view invariance, we introduce a
view-reconstruction loss that encourages the derived representations to reconstruct the original and
cross-view images. Experiments on the KITTI and VIGOR datasets demonstrate that VIRD outperforms the
state-of-the-art methods without orientation priors, reducing median position and orientation errors
by 50.7% and 76.5% on KITTI, and 18.0% and 46.8% on VIGOR, respectively.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]

## Source note

- [[sources/0838 - VIRD - View-Invariant Representation through Dual-Axis Transformation for Cross-View Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Juhye, Lee, Wooju, Hong, Dasol, Sung, Changki, Seo, Youngwoo, Kang, Dongwan, Myung, Hyun

