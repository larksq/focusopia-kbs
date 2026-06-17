---
doc_type: short
full_text: sources/0889 - Faithful Contouring - Near-Lossless 3D Voxel Representation Free from Iso-surface.md
---

# 0889. Faithful Contouring: Near-Lossless 3D Voxel Representation Free from Iso-surface

**Source type:** CVPR 2026 accepted paper
**Paper title:** Faithful Contouring: Near-Lossless 3D Voxel Representation Free from Iso-surface
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Faithful_Contouring_Near-Lossless_3D_Voxel_Representation_Free_from_Iso-surface_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Faithful_Contouring_Near-Lossless_3D_Voxel_Representation_Free_from_Iso-surface_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate and efficient voxelized representations of 3D meshes are the foundation of 3D
reconstruction and generation. However, existing representations based on iso-surface heavily rely
on water-tightening or rendering optimization, which inevitably compromise geometric fidelity. We
propose Faithful Contouring, a sparse voxelized representation that supports 2048+ resolutions for
arbitrary meshes, requiring neither converting meshes to field functions nor extracting the
isosurface during remeshing. It achieves near-lossless fidelity by preserving sharpness and internal
structures, even for challenging cases with complex geometry and topology. The proposed method also
shows flexibility for texturing, manipulation, and editing. Beyond representation, we design a
dual-mode autoencoder for Faithful Contouring, enabling scalable and detail-preserving shape
reconstruction. Extensive experiments show that Faithful Contouring surpasses existing methods in
accuracy and efficiency for both representation and reconstruction. For direct representation, it
achieves distance errors at the 10^ -5 level; for mesh reconstruction, it yields a 93% reduction in
Chamfer Distance and a 35% improvement in F-score over strong baselines, confirming superior
fidelity as a representation for 3D learning tasks.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]

## Source note

- [[sources/0889 - Faithful Contouring - Near-Lossless 3D Voxel Representation Free from Iso-surface]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Yihao, He, Xianglong, Pan, Chuanyu, Chen, Yiwen, Wu, Jiaqi, Li, Yangguang, Ouyang, Wanli, Hu, Yuanming, Yang, Guang, Yap, ChoonHwai

