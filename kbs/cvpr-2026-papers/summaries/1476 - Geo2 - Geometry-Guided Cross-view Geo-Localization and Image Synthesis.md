---
doc_type: short
full_text: sources/1476 - Geo2 - Geometry-Guided Cross-view Geo-Localization and Image Synthesis.md
---

# 1476. Geo2: Geometry-Guided Cross-view Geo-Localization and Image Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Geo2: Geometry-Guided Cross-view Geo-Localization and Image Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Geo2_Geometry-Guided_Cross-view_Geo-Localization_and_Image_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Geo2_Geometry-Guided_Cross-view_Geo-Localization_and_Image_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Cross-view geo-spatial learning consists of two important tasks: Cross-View Geo-Localization (CVGL)
and Cross-View Image Synthesis (CVIS), both of which rely on establishing geometric correspondences
between ground and aerial views. Recent Geometric Foundation Models (GFMs) have demonstrated strong
capabilities in extracting generalizable 3D geometric features from images, but their potential in
cross-view geo-spatial tasks remains underexplored. In this work, we present Geo^2, a unified
framework that leverages Geometric priors from GFMs (e.g., VGGT) to jointly perform geo-spatial
tasks, CVGL and bidirectional CVIS. Despite the 3D reconstruction ability of GFMs, directly applying
them to CVGL and CVIS remains challenging due to the large viewpoint gap between ground and aerial
imagery. We propose GeoMap, which embeds ground and aerial features into a shared 3D-aware latent
space, effectively reducing cross-view discrepancies for localization. This shared latent space
naturally bridges cross-view image synthesis in both directions. To exploit this, we propose
GeoFlow, a flow-matching model conditioned on geometry-aware latent embeddings. We further introduce
a consistency loss to enforce latent alignment between the two synthesis directions, ensuring
bidirectional coherence. Extensive experiments on standard benchmarks, including CVUSA, CVACT, and
VIGOR, demonstrate that Geo^2 achieves state-of-the-art performance in both localization and
synthesis, highlighting the effectiveness of 3D geometric priors for cross-view geo-spatial
learning.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/geolocalization|Geolocalization]]

## Source note

- [[sources/1476 - Geo2 - Geometry-Guided Cross-view Geo-Localization and Image Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yancheng, Zhang, Xiaohan, Sun, Guangyu, Lyu, Zonglin, Wshah, Safwan, Chen, Chen

