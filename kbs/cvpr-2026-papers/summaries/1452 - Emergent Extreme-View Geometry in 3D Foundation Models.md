---
doc_type: short
full_text: sources/1452 - Emergent Extreme-View Geometry in 3D Foundation Models.md
---

# 1452. Emergent Extreme-View Geometry in 3D Foundation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Emergent Extreme-View Geometry in 3D Foundation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Emergent_Extreme-View_Geometry_in_3D_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Emergent_Extreme-View_Geometry_in_3D_Foundation_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

3D foundation models (3DFMs) have recently transformed 3D vision, enabling joint prediction of
depths, poses, and point maps directly from images. Yet their ability to reason under extreme,
non-overlapping views remains largely unexplored. In this work, we study their internal
representations and find that 3DFMs exhibit an emergent understanding of extreme-view geometry,
despite never being trained for such conditions. To further enhance these capabilities, we introduce
a lightweight alignment scheme that refines their internal 3D representation by tuning only a small
subset of backbone bias terms, leaving all decoder heads frozen. This targeted adaptation
substantially improves relative pose estimation under extreme viewpoints without degrading per-image
depth or point quality. Additionally, we contribute MegaUnScene, a new benchmark of Internet scenes
unseen by existing 3DFMs, with dedicated test splits for both relative pose estimation and dense 3D
reconstruction.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1452 - Emergent Extreme-View Geometry in 3D Foundation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yiwen, Tung, Joseph, Cai, Ruojin, Fouhey, David, Averbuch-Elor, Hadar

