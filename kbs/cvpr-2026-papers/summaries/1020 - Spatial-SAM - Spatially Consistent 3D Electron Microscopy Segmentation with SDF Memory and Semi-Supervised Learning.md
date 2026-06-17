---
doc_type: short
full_text: sources/1020 - Spatial-SAM - Spatially Consistent 3D Electron Microscopy Segmentation with SDF Memory and Semi-Supervised Learning.md
---

# 1020. Spatial-SAM: Spatially Consistent 3D Electron Microscopy Segmentation with SDF Memory and Semi-Supervised Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spatial-SAM: Spatially Consistent 3D Electron Microscopy Segmentation with SDF Memory and Semi-Supervised Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Spatial-SAM_Spatially_Consistent_3D_Electron_Microscopy_Segmentation_with_SDF_Memory_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Spatial-SAM_Spatially_Consistent_3D_Electron_Microscopy_Segmentation_with_SDF_Memory_CVPR_2026_paper.pdf

## Abstract-backed summary

Segment Anything Model (SAM)-based approaches have shown strong potential for biomedical image
segmentation. However, these methods often struggle to preserve spatial consistency in 3D electron
microscopy (3D-EM) data and still require extensive manual annotation. We propose Spatial-SAM, a
spatially consistent and annotation-efficient framework for high-precision 3D-EM segmentation. It
introduces a 3D Signed Distance Field (SDF) memory mechanism that replaces SAM2's memory with SDF
representations precomputed by a 3D U-Net, providing richer geometric information and improving
spatial consistency. It also combines SAM2's few-shot capability with a dual-track pseudo-label
iterative optimization strategy to learn large-scale 3D-EM segmentation from minimal annotations.
Experiments show Spatial-SAM significantly outperforms existing semi-supervised methods and performs
comparably to state-of-the-art fully supervised approaches on multiple 3D-EM benchmarks, reducing
annotation costs while preserving spatial consistency. Code is available at
https://github.com/Giluir/Spatial-SAM.

## Key concepts

- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1020 - Spatial-SAM - Spatially Consistent 3D Electron Microscopy Segmentation with SDF Memory and Semi-Supervised Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Yikai, Han, Renmin, Wang, Yuxuan, Cai, Youcheng, Liu, Ligang

