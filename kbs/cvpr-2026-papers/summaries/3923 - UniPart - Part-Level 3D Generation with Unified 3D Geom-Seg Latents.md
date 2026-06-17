---
doc_type: short
full_text: sources/3923 - UniPart - Part-Level 3D Generation with Unified 3D Geom-Seg Latents.md
---

# 3923. UniPart: Part-Level 3D Generation with Unified 3D Geom-Seg Latents

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniPart: Part-Level 3D Generation with Unified 3D Geom-Seg Latents
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_UniPart_Part-Level_3D_Generation_with_Unified_3D_Geom-Seg_Latents_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_UniPart_Part-Level_3D_Generation_with_Unified_3D_Geom-Seg_Latents_CVPR_2026_paper.pdf

## Abstract-backed summary

Part-level 3D generation is essential for applications requiring decomposable and structured 3D
synthesis. However, existing methods either rely on implicit part segmentation with limited
granularity control or depend on strong external segmenters trained on large annotated datasets. In
this work, we observe that part awareness emerges naturally during whole-object geometry learning
and propose Geom-Seg VecSet, a unified geometry-segmentation latent representation that jointly
encodes object geometry and part-level structure. Building on this representation, we introduce
UniPart, a two-stage latent diffusion framework for image-guided part-level 3D generation. The first
stage performs joint geometry generation and latent part segmentation, while the second stage
conditions part-level diffusion on both whole-object and part-specific latents. A dual-space
generation scheme further enhances geometric fidelity by predicting part latents in both global and
canonical spaces. Extensive experiments demonstrate that UniPart, achieves superior segmentation
controllability and part-level geometric quality compared with existing approaches.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/3923 - UniPart - Part-Level 3D Generation with Unified 3D Geom-Seg Latents]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Xufan, Wu, Yushuang, Guo, Xiaoyang, Ye, Chongjie, Zhou, Jiaqing, Hu, Tianlei, Han, Xiaoguang, Du, Dong

