---
doc_type: short
full_text: sources/3490 - EmbodiedSplat - Online Feed-Forward Semantic 3DGS for Open-Vocabulary 3D Scene Understanding.md
---

# 3490. EmbodiedSplat: Online Feed-Forward Semantic 3DGS for Open-Vocabulary 3D Scene Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** EmbodiedSplat: Online Feed-Forward Semantic 3DGS for Open-Vocabulary 3D Scene Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_EmbodiedSplat_Online_Feed-Forward_Semantic_3DGS_for_Open-Vocabulary_3D_Scene_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_EmbodiedSplat_Online_Feed-Forward_Semantic_3DGS_for_Open-Vocabulary_3D_Scene_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding a 3D scene immediately with its exploration is essential for embodied tasks, where an
agent must construct and comprehend the 3D representation in an online and nearly real-time manner.
In this study, we propose EmbodiedSplat, an online feed-forward 3DGS for open-vocabulary scene
understanding that enables simultaneous online 3D reconstruction and 3D semantic understanding from
the streaming images. Unlike existing open-vocabulary 3DGS methods, our objectives are two-fold: 1)
Reconstructs the semantic-embedded 3DGS of the entire scene from over 300 streaming images in an
online manner. 2) Highly generalizable to novel scenes with feed-forward design and supports nearly
real-time 3D semantic reconstruction when combined with real-time 2D models. To achieve these
objectives, we propose an Online Sparse Coefficients Field with a CLIP Global Codebook where it
binds the 2D CLIP embeddings to each 3D Gaussian while minimizing memory consumption and preserving
the full semantic generalizability of CLIP. Furthermore, we generate 3D geometric-aware CLIP
features by aggregating the partial point cloud of 3DGS through 3D U-Net to compensate the 3D
geometric prior to 2D-oriented language embeddings. Our code will be publicly available in project
website.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/open-vocabulary-3d-scene-understanding|Open-Vocabulary 3D Scene Understanding]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]

## Source note

- [[sources/3490 - EmbodiedSplat - Online Feed-Forward Semantic 3DGS for Open-Vocabulary 3D Scene Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Seungjun, Wang, Zihan, Wang, Yunsong, Lee, Gim Hee

