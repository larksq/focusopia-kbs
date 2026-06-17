---
doc_type: short
full_text: sources/1143 - DB-TSDF - Directional Bitmask-Based Truncated Signed Distance Fields for Efficient Volumetric Mapping.md
---

# 1143. DB-TSDF: Directional Bitmask-Based Truncated Signed Distance Fields for Efficient Volumetric Mapping

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DB-TSDF: Directional Bitmask-Based Truncated Signed Distance Fields for Efficient Volumetric Mapping
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.20081v1
- PDF: https://arxiv.org/pdf/2509.20081v1

## Abstract-backed summary

This paper presents a high-efficiency, CPU-only volumetric mapping framework based on a Truncated
Signed Distance Field (TSDF). The system incrementally fuses raw LiDAR point-cloud data into a voxel
grid using a directional bitmask-based integration scheme, producing dense and consistent TSDF
representations suitable for real-time 3D reconstruction. A key feature of the approach is that the
processing time per point-cloud remains constant, regardless of the voxel grid resolution, enabling
high resolution mapping without sacrificing runtime performance. In contrast to most recent
TSDF/ESDF methods that rely on GPU acceleration, our method operates entirely on CPU, achieving
competitive results in speed. Experiments on real-world open datasets demonstrate that the generated
maps attain accuracy on par with contemporary mapping techniques.

## Key concepts

- [[concepts/high-resolution|High Resolution]]
- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/point-cloud|Point Cloud]]

## Source note

- [[sources/1143 - DB-TSDF - Directional Bitmask-Based Truncated Signed Distance Fields for Efficient Volumetric Mapping]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jose E. Maese, Luis Merino, Fernando Caballero

