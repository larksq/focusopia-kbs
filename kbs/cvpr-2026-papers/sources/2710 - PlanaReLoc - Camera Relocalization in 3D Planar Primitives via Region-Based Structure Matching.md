---
doc_type: source
venue: CVPR 2026
paper_index: 2710
---

# 2710. PlanaReLoc: Camera Relocalization in 3D Planar Primitives via Region-Based Structure Matching

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_PlanaReLoc_Camera_Relocalization_in_3D_Planar_Primitives_via_Region-Based_Structure_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_PlanaReLoc_Camera_Relocalization_in_3D_Planar_Primitives_via_Region-Based_Structure_CVPR_2026_paper.pdf
- Authors: Ye, Hanqiao, Liu, Yuzhou, Liu, Yangdong, Shen, Shuhan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2710 - PlanaReLoc - Camera Relocalization in 3D Planar Primitives via Region-Based Structure Matching]]

## Concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/visual-localization|Visual Localization]]

## Abstract

While structure-based relocalizers have long strived for point correspondences when establishing or
regressing query-map associations, in this paper, we pioneer the use of planar primitives and 3D
planar maps for lightweight 6-DoF camera relocalization in structured environments. Planar
primitives, beyond being fundamental entities in projective geometry, also serve as region-based
representations that encapsulate both structural and semantic richness. This motivates us to
introduce PlanaReLoc, a streamlined plane-centric paradigm where a deep matcher associates planar
primitives across the query image and the map within a learned unified embedding space, after which
the 6-DoF pose is solved and refined under a robust framework. Through comprehensive experiments on
the ScanNet and 12Scenes datasets across hundreds of scenes, our method demonstrates the superiority
of planar primitives in facilitating reliable cross-modal structural correspondences and achieving
effective camera relocalization without requiring realistically textured/colored maps, pose priors,
or per-scene training. The code and data are available at https://github.com/3dv-casia/PlanaReLoc.

