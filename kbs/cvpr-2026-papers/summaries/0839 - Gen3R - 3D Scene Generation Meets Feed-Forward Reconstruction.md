---
doc_type: short
full_text: sources/0839 - Gen3R - 3D Scene Generation Meets Feed-Forward Reconstruction.md
---

# 0839. Gen3R: 3D Scene Generation Meets Feed-Forward Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gen3R: 3D Scene Generation Meets Feed-Forward Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Gen3R_3D_Scene_Generation_Meets_Feed-Forward_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Gen3R_3D_Scene_Generation_Meets_Feed-Forward_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Gen3R, a method that bridges the strong priors of foundational reconstruction models and
video diffusion models for scene-level 3D generation. We repurpose the VGGT reconstruction model to
produce geometric latents by training an adapter on its tokens, which are regularized to align with
the appearance latents of pre-trained video diffusion models. By jointly generating these
disentangled yet aligned latents, Gen3R produces both RGB videos and corresponding 3D geometry,
including camera poses, depth maps, and global point clouds. Experiments demonstrate that our
approach achieves state-of-the-art results in single- and multi-image conditioned 3D scene
generation. Additionally, our method can enhance the robustness of reconstruction by leveraging
generative priors, demonstrating the mutual benefit of tightly coupling reconstruction and
generative models.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/0839 - Gen3R - 3D Scene Generation Meets Feed-Forward Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Jiaxin, Yang, Yuanbo, Yang, Bangbang, Ma, Lin, Ma, Yuewen, Liao, Yiyi

