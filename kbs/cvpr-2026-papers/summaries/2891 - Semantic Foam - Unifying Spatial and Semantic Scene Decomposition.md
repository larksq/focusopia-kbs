---
doc_type: short
full_text: sources/2891 - Semantic Foam - Unifying Spatial and Semantic Scene Decomposition.md
---

# 2891. Semantic Foam: Unifying Spatial and Semantic Scene Decomposition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semantic Foam: Unifying Spatial and Semantic Scene Decomposition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sharafeldin_Semantic_Foam_Unifying_Spatial_and_Semantic_Scene_Decomposition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sharafeldin_Semantic_Foam_Unifying_Spatial_and_Semantic_Scene_Decomposition_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern scene reconstruction methods, such as 3D Gaussian Splatting, deliver photo-realistic novel
view synthesis at real-time speeds, yet their adoption in interactive graphics applications has been
limited. A major bottleneck is the difficulty of interacting with these representations compared to
traditional, human-authored 3D assets. While previous research has attempted to impose semantic
decomposition on these models, significant challenges remain regarding segmentation quality and
consistency. To address this, we introduce Semantic Foam, extending the recently proposed Radiant
Foam representations to semantic decomposition tasks.Our approach integrates the natural spatial
volumetric decomposition of Radiant Foam's Voronoi mesh with an explicit semantic feature field
parameterized at the cell level. This explicit structure enables direct spatial regularization,
which prevents artifacts caused by occlusion or inconsistent supervision across views - common
pitfalls for other point-based representations. Experimental results show that our method achieves
superior object-level segmentation performance compared to state-of-the-art methods like Gaussian
Grouping and SAGA.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-point-cloud-segmentation|3D Point Cloud Segmentation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2891 - Semantic Foam - Unifying Spatial and Semantic Scene Decomposition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sharafeldin, Amr, Mikaeili, Aryan, Walker, Thomas, Govindarajan, Shrisudhan, Rebain, Daniel, Yi, Kwang Moo, Tagliasacchi, Andrea

