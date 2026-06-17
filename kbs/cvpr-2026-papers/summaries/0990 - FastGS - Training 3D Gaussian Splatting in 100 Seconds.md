---
doc_type: short
full_text: sources/0990 - FastGS - Training 3D Gaussian Splatting in 100 Seconds.md
---

# 0990. FastGS: Training 3D Gaussian Splatting in 100 Seconds

**Source type:** CVPR 2026 accepted paper
**Paper title:** FastGS: Training 3D Gaussian Splatting in 100 Seconds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ren_FastGS_Training_3D_Gaussian_Splatting_in_100_Seconds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ren_FastGS_Training_3D_Gaussian_Splatting_in_100_Seconds_CVPR_2026_paper.pdf

## Abstract-backed summary

The dominant 3D Gaussian splatting (3DGS) acceleration methods fail to properly regulate the number
of Gaussians during training, causing redundant computational time overhead. In this paper, we
propose FastGS, a novel, simple, and general acceleration framework that fully considers the
importance of each Gaussian based on multi-view consistency, efficiently solving the trade-off
between training time and rendering quality. We innovatively design a densification and pruning
strategy based on multi-view consistency, dispensing with the budgeting mechanism. Extensive
experiments on Mip-NeRF 360, Tanks & Temples, and Deep Blending datasets demonstrate that our method
significantly outperforms the state-of-the-art methods in training speed, achieving a 3.29x training
acceleration and comparable rendering quality compared with DashGaussian on the Mip-NeRF 360 dataset
and a 15.45x acceleration compared with vanilla 3DGS on the Deep Blending dataset. We demonstrate
that FastGS exhibits strong generality, delivering 2-6x training acceleration across various tasks,
including dynamic scene reconstruction, surface reconstruction, sparse-view reconstruction,
large-scale reconstruction, and simultaneous localization and mapping.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]

## Source note

- [[sources/0990 - FastGS - Training 3D Gaussian Splatting in 100 Seconds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ren, Shiwei, Wen, Tianci, Fang, Yongchun, Lu, Biao

