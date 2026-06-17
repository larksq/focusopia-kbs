---
doc_type: short
full_text: sources/2773 - From 2D Alignment to 3D Plausibility - Unifying Heterogeneous 2D Priors and Penetration-Free Diffusion for Occlusion-Robust Two-Hand Reconst.md
---

# 2773. From 2D Alignment to 3D Plausibility: Unifying Heterogeneous 2D Priors and Penetration-Free Diffusion for Occlusion-Robust Two-Hand Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** From 2D Alignment to 3D Plausibility: Unifying Heterogeneous 2D Priors and Penetration-Free Diffusion for Occlusion-Robust Two-Hand Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_From_2D_Alignment_to_3D_Plausibility_Unifying_Heterogeneous_2D_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_From_2D_Alignment_to_3D_Plausibility_Unifying_Heterogeneous_2D_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

Two-hand reconstruction from monocular images is hampered by complex poses and severe occlusions,
which often cause interaction misalignment and two-hand penetration. We address this by decoupling
the problem into 2D structural alignment and 3D spatial interaction alignment, each handled by a
tailored component. For 2D alignment, we pioneer the attempt to unify heterogeneous structural
priors (keypoints, segmentation, and depth) from vision foundation models as complementary
structured guidance for two-hand recovery. Instead of extracting priors prediction as explicit
inputs, we propose a fusion-alignment encoder that absorbs their structural knowledge implicitly,
achieving foundation-level guidance without foundation-level cost. For 3D spatial alignment, we
propose a two-hand penetration-free diffusion model that learns a generative mapping from
interpenetrated poses to realistic, collision-free configurations. Guided by collision gradients
during denoising, the model converges toward the manifold of valid two-hand interactions, preserving
geometric and kinematic coherence. This generative formulation approach enables physically credible
reconstructions even under occlusion or ambiguous visual input. Extensive experiments on
InterHand2.6M and HIC show state-of-the-art or leading performance in interaction alignment and
penetration suppression. Project: https://gaogehan.github.io/A2P/

## Key concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2773 - From 2D Alignment to 3D Plausibility - Unifying Heterogeneous 2D Priors and Penetration-Free Diffusion for Occlusion-Robust Two-Hand Reconst]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Gaoge, Cheng, Yongkang, Chen, Zhe, Huang, Shaoli, Liu, Tongliang

