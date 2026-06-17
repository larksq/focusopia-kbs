---
doc_type: short
full_text: sources/0734 - LNEM - Lunar Neural Elevation Model.md
---

# 0734. LNEM: Lunar Neural Elevation Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** LNEM: Lunar Neural Elevation Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_LNEM_Lunar_Neural_Elevation_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_LNEM_Lunar_Neural_Elevation_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

High-resolution and high-precision digital elevation models (DEMs) of the lunar surface are
essential for landing site selection and geological research. However, traditional stereo matching
provides a limited representation of the 3D scene and struggling with non-textured regions and
extreme illumination variations. Recent lunar neural rendering methods are also ill-suited for 3D
reconstruction due to their reliance on simple pinhole approximations for pushbroom sensors. These
challenges are further compounded by geometric misalignment, distributional bias, and
labor-intensive handcrafted preprocessing in satellite image pipelines. To address these issues, we
introduce the Lunar Neural Elevation Model (LNEM), a volumetric reconstruction method that
explicitly incorporates the pushbroom imaging process. A core component of our approach is Lunar
Studio, a multi-orbit dataset and pipeline constructed using Rigorous Sensor Models (RSMs) to
produce geometrically consistent observations from the Lunar Reconnaissance Orbiter Camera (LROC)
Narrow Angle Camera (NAC) and the Korea Pathfinder Lunar Orbiter (KPLO) Lunar Terrain Imager (LUTI).
LNEM integrates this pushbroom camera formulation with learned shadow modeling, enabling
geometrically grounded and illumination-aware volumetric rendering under challenging lunar lighting
conditions. Extensive experiments demonstrate that LNEM achieves geometrically consistent
reconstruction across multiple sensors under diverse viewing and illumination conditions, providing
a scalable complement to conventional DEM pipelines. To support reproducibility and future lunar
research, we release Lunar Studio, the multi-orbit dataset, and the LNEM reconstruction pipeline.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]

## Source note

- [[sources/0734 - LNEM - Lunar Neural Elevation Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Suwan, Yim, Jo Ryeong, Park, Kibaek, Kim, Dong-Gyu, Kim, Eunhyeuk, Jeong, Minsup, Sim, Chae Kyung, Lee, Seokju

