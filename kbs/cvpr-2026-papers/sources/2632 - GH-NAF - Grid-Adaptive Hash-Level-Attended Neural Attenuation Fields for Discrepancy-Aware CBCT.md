---
doc_type: source
venue: CVPR 2026
paper_index: 2632
---

# 2632. GH-NAF: Grid-Adaptive Hash-Level-Attended Neural Attenuation Fields for Discrepancy-Aware CBCT

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Oh_GH-NAF_Grid-Adaptive_Hash-Level-Attended_Neural_Attenuation_Fields_for_Discrepancy-Aware_CBCT_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Oh_GH-NAF_Grid-Adaptive_Hash-Level-Attended_Neural_Attenuation_Fields_for_Discrepancy-Aware_CBCT_CVPR_2026_paper.pdf
- Authors: Oh, Seong Je, Lee, Ju Hwan, Lim, Chae Yeon, Lee, Donghwan, Chung, Myung Jin, Kim, Kyungsu
- Local PDF: not downloaded

## Linked summary

- [[summaries/2632 - GH-NAF - Grid-Adaptive Hash-Level-Attended Neural Attenuation Fields for Discrepancy-Aware CBCT]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

Neural radiance fields (NeRF)-based methods with multi-resolution hash encoding enable efficient
sparse-view CBCT reconstruction, but real-world projections violate ideal assumptions due to
scatter/noise and related inconsistencies. Uniformly fusing hash-grid levels entangles heterogeneous
frequency components, yielding spurious high-frequency textures in homogeneous tissues, blurred
boundaries, and propagation of projection-induced bias. We propose GH-NAF (Grid-Adaptive
Hash-Level-Attended Neural Attenuation Field), which decouples hash levels and adaptively weights
them via uncertainty-guided, grid-adaptive hash-level attention. This stabilizes low-frequency
modeling in homogeneous regions while selectively preserving high-frequency details near structural
boundaries. Experiments on synthetic and real CBCT data show that GH-NAF improves intra-material
contrast and reconstruction quality over state-of-the-art methods. The code is available at
https://github.com/seongje-oh/GH-NAF

