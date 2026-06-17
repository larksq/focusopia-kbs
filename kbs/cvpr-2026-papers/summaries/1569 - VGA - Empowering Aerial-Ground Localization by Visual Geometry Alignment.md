---
doc_type: short
full_text: sources/1569 - VGA - Empowering Aerial-Ground Localization by Visual Geometry Alignment.md
---

# 1569. VGA: Empowering Aerial-Ground Localization by Visual Geometry Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** VGA: Empowering Aerial-Ground Localization by Visual Geometry Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_VGA_Empowering_Aerial-Ground_Localization_by_Visual_Geometry_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_VGA_Empowering_Aerial-Ground_Localization_by_Visual_Geometry_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Aerial-ground visual localization is a challenging task due to the significant differences in scene
scale and view point captured between two views. In this work, we explore the practical benefit of
jointly learning camera calibration and bird's-eye-view (BEV) projection for estimating full 6
Degrees-of-freedom relative camera pose between uncalibrated aerial and ground views. We present
Visual Geometry Alignment (VGA), a unified framework that jointly learns a global gravity-alignment
prior inferred from dense monocular perspective fields, and a planar alignment prior complementing
the unobserved azimuth angle through Procrustes alignment in a shared BEV plane. At inference, we
jointly refine the relative camera pose by integrating the predicted per-camera gravity alignment
and relative planar azimuth angle, yielding improved orientation and translation alignment from
visual input with extreme wide base-lines and limited overlap. We evaluate our method on challenging
MatrixCity, ACC-NVS1 and ULTRRA ground-aerial pairs, demonstrating that optimizing with learned
geometric priors can further improve the camera pose estimation across diverse altitudes and
environment.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/1569 - VGA - Empowering Aerial-Ground Localization by Visual Geometry Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Tao Jun, Shi, Yujiao, Li, Hongdong

