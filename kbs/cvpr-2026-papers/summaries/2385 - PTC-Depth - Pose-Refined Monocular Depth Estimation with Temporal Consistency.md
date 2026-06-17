---
doc_type: short
full_text: sources/2385 - PTC-Depth - Pose-Refined Monocular Depth Estimation with Temporal Consistency.md
---

# 2385. PTC-Depth: Pose-Refined Monocular Depth Estimation with Temporal Consistency

**Source type:** CVPR 2026 accepted paper
**Paper title:** PTC-Depth: Pose-Refined Monocular Depth Estimation with Temporal Consistency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_PTC-Depth_Pose-Refined_Monocular_Depth_Estimation_with_Temporal_Consistency_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_PTC-Depth_Pose-Refined_Monocular_Depth_Estimation_with_Temporal_Consistency_CVPR_2026_paper.pdf

## Abstract-backed summary

Monocular depth estimation (MDE) has been widely adopted in the perception systems of autonomous
vehicles and mobile robots. However, existing approaches often struggle to maintain temporal
consistency in depth estimation across consecutive frames. This inconsistency not only causes jitter
but can also lead to estimation failures when the depth range changes abruptly. To address these
challenges, this paper proposes a consistency-aware monocular depth estimation framework that
leverages wheel odometry from a mobile robot to achieve stable and coherent depth predictions over
time. Specifically, we estimate camera pose and sparse depth from triangulation using optical flow
between consecutive frames. The sparse depth estimates are used to update a recursive Bayesian
estimate of the metric scale, which is then applied to rescale the relative depth predicted by a
pre-trained depth estimation foundation model. The proposed method is evaluated on the KITTI,
TartanAir, MS2, and our own dataset, demonstrating robust and accurate depth estimation performance.

## Key concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/2385 - PTC-Depth - Pose-Refined Monocular Depth Estimation with Temporal Consistency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Leezy, Kim, Seunggyu, Shim, Dongseok, Lee, Hyeonbeom

