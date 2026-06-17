---
doc_type: short
full_text: sources/1372 - Learning 3D Reconstruction with Priors in Test Time.md
---

# 1372. Learning 3D Reconstruction with Priors in Test Time

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning 3D Reconstruction with Priors in Test Time
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Learning_3D_Reconstruction_with_Priors_in_Test_Time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Learning_3D_Reconstruction_with_Priors_in_Test_Time_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce a test-time framework for multiview Transformers (MVTs) that incorporates priors (e.g.,
camera poses, intrinsics, and depth) to improve 3D tasks without retraining or modifying pre-trained
image-only networks. Rather than feeding priors into the architecture, we cast them as constraints
on the predictions and optimize the network at inference time. The optimization loss consists of a
self-supervised objective and prior penalty terms. The self-supervised objective captures the
compatibility among multi-view predictions and is implemented using photometric or geometric loss
between renderings from other views and each view itself. Any available priors are converted into
penalty terms on the corresponding output modalities. Across a series of 3D vision benchmarks,
including point map estimation and camera pose estimation, our method consistently improves
performance over base MVTs by a large margin. On the ETH3D, 7-Scenes, and NRGBD datasets, our method
reduces the point-map distance error by more than half compared with the base image-only models. Our
method also outperforms retrained prior-aware feed-forward methods, demonstrating the effectiveness
of our test-time constrained optimization (TCO) framework for incorporating priors into 3D vision
tasks. The code is available at https://github.com/cvlab-stonybrook/TCO.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/1372 - Learning 3D Reconstruction with Priors in Test Time]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Lei, Wu, Haoyu, Dave, Akshat, Samaras, Dimitris

