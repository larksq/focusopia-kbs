---
doc_type: short
full_text: sources/0366 - MipSLAM - Alias-Free Gaussian Splatting SLAM.md
---

# 0366. MipSLAM: Alias-Free Gaussian Splatting SLAM

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MipSLAM: Alias-Free Gaussian Splatting SLAM
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.06989v3
- PDF: https://arxiv.org/pdf/2603.06989v3

## Abstract-backed summary

This paper introduces MipSLAM, a frequency-aware 3D Gaussian Splatting (3DGS) SLAM framework capable
of high-fidelity anti-aliased novel view synthesis and robust pose estimation under varying camera
configurations. Existing 3DGS-based SLAM systems often suffer from aliasing artifacts and trajectory
drift due to inadequate filtering and purely spatial optimization. To overcome these limitations, we
propose an Elliptical Adaptive Anti-aliasing (EAA) algorithm that approximates Gaussian
contributions via geometry-aware numerical integration, avoiding costly analytic computation.
Furthermore, we present a Spectral-Aware Pose Graph Optimization (SA-PGO) module that reformulates
trajectory estimation in the frequency domain, effectively suppressing high-frequency noise and
drift through graph Laplacian analysis. Extensive evaluations on Replica and TUM datasets
demonstrate that MipSLAM achieves state-of-the-art rendering quality and localization accuracy
across multiple resolutions. Code is available at https://github.com/yzli1998/MipSLAM.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/splatting-slam|Splatting SLAM]]

## Source note

- [[sources/0366 - MipSLAM - Alias-Free Gaussian Splatting SLAM]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yingzhao Li, Yan Li, Shixiong Tian, Yanjie Liu, Lijun Zhao, Gim Hee Lee

