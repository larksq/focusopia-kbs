---
doc_type: short
full_text: sources/2964 - ACPV-Net - All-Class Polygonal Vectorization for Seamless Vector Map Generation from Aerial Imagery.md
---

# 2964. ACPV-Net: All-Class Polygonal Vectorization for Seamless Vector Map Generation from Aerial Imagery

**Source type:** CVPR 2026 accepted paper
**Paper title:** ACPV-Net: All-Class Polygonal Vectorization for Seamless Vector Map Generation from Aerial Imagery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiao_ACPV-Net_All-Class_Polygonal_Vectorization_for_Seamless_Vector_Map_Generation_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiao_ACPV-Net_All-Class_Polygonal_Vectorization_for_Seamless_Vector_Map_Generation_from_CVPR_2026_paper.pdf

## Abstract-backed summary

We tackle the problem of generating a complete vector map representation from aerial imagery in a
single run: producing polygons for all land-cover classes with shared boundaries and without gaps or
overlaps. Existing polygonization methods are typically class-specific; extending them to multiple
classes via per-class runs commonly leads to topological inconsistencies, such as duplicated edges,
gaps, and overlaps. We formalize this new task as All-Class Polygonal Vectorization (ACPV) and
release the first public benchmark, Deventer-512, with standardized metrics jointly evaluating
semantic fidelity, geometric accuracy, vertex efficiency, per-class topological fidelity and global
topological consistency. To realize ACPV, we propose ACPV-Net, a unified framework introducing a
novel Semantically Supervised Conditioning (SSC) mechanism coupling semantic perception with
geometric primitive generation, along with a topological reconstruction that enforces shared-edge
consistency by design. While enforcing such strict topological constraints, ACPV-Net surpasses all
class-specific baselines in polygon quality across classes on Deventer-512. It also applies to
single-class polygonal vectorization without any architectural modification, achieving the
best-reported results on WHU-Building. Data, code, and models will be released at:
https://github.com/HeinzJiao/ACPV-Net.

## Key concepts

- [[concepts/geospatial-understanding|Geospatial Understanding]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2964 - ACPV-Net - All-Class Polygonal Vectorization for Seamless Vector Map Generation from Aerial Imagery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiao, Weiqin, Cheng, Hao, Vosselman, George, Persello, Claudio

