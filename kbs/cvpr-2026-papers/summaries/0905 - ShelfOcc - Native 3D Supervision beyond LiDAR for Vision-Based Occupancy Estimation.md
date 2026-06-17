---
doc_type: short
full_text: sources/0905 - ShelfOcc - Native 3D Supervision beyond LiDAR for Vision-Based Occupancy Estimation.md
---

# 0905. ShelfOcc: Native 3D Supervision beyond LiDAR for Vision-Based Occupancy Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ShelfOcc: Native 3D Supervision beyond LiDAR for Vision-Based Occupancy Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Boeder_ShelfOcc_Native_3D_Supervision_beyond_LiDAR_for_Vision-Based_Occupancy_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Boeder_ShelfOcc_Native_3D_Supervision_beyond_LiDAR_for_Vision-Based_Occupancy_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in self- and weakly supervised occupancy estimation has largely relied on 2D
projection or rendering-based supervision, which suffers from geometric inconsistencies and severe
depth bleeding.We thus introduce ShelfOcc, a vision-only method that overcomes these limitations
without relying on LiDAR.ShelfOcc brings supervision into native 3D space by generating metrically
consistent semantic voxel labels from video, enabling true 3D supervision without any additional
sensors or manual 3D annotations.While recent vision-based 3D geometry foundation models provide a
promising source of prior knowledge, they do not work out of the box as a prediction due to sparse
or noisy and inconsistent geometry, especially in dynamic driving scenes.Our method introduces a
dedicated framework that mitigates these issues by filtering and accumulating static geometry
consistently across frames, handling dynamic content and propagating semantic information into a
stable voxel representation.This data-centric shift in supervision for weakly/shelf-supervised
occupancy estimation allows the use of essentially any SOTA occupancy model architecture without
relying on LiDAR data.We argue that such high-quality supervision is essential for robust occupancy
learning and constitutes an important complementary avenue to architectural innovation.On the
Occ3D-nuScenes benchmark, ShelfOcc substantially outperforms all previous weakly/shelf-supervised
methods (up to a 34% relative improvement), establishing a new data-driven direction for LiDAR-free
3D scene understanding.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/0905 - ShelfOcc - Native 3D Supervision beyond LiDAR for Vision-Based Occupancy Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Boeder, Simon, Gigengack, Fabian, Roesler, Simon, Caesar, Holger, Risse, Benjamin

