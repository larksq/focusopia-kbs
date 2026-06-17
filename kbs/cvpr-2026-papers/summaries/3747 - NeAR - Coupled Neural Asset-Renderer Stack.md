---
doc_type: short
full_text: sources/3747 - NeAR - Coupled Neural Asset-Renderer Stack.md
---

# 3747. NeAR: Coupled Neural Asset-Renderer Stack

**Source type:** CVPR 2026 accepted paper
**Paper title:** NeAR: Coupled Neural Asset-Renderer Stack
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_NeAR_Coupled_Neural_Asset-Renderer_Stack_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_NeAR_Coupled_Neural_Asset-Renderer_Stack_CVPR_2026_paper.pdf

## Abstract-backed summary

Neural asset authoring and neural rendering have traditionally evolved as disjoint paradigms: one
generates digital assets for fixed graphics pipelines, while the other maps conventional assets to
images. However, treating them as independent entities limits the potential for end-to-end
optimization in fidelity and consistency. In this paper, we bridge this gap with NeAR, a Coupled
Neural Asset--Renderer Stack. We argue that co-designing the asset representation and the renderer
creates a robust "contract" for superior generation. On the asset side, we introduce the
Lighting-Homogenized SLAT (LH-SLAT). Leveraging a rectified-flow model, NeAR lifts casually lit
single images into a canonical, illumination-invariant latent space, effectively suppressing
baked-in shadows and highlights. On the renderer side, we design a lighting-aware neural decoder
tailored to interpret these homogenized latents. Conditioned on HDR environment maps and camera
views, it synthesizes relightable 3D Gaussian splats in real-time without per-object optimization.
We validate NeAR on four tasks: (1) G-buffer-based forward rendering, (2) random-lit reconstruction,
(3) unknown-lit relighting, and (4) novel-view relighting. Extensive experiments demonstrate that
our coupled stack outperforms state-of-the-art baselines in both quantitative metrics and perceptual
quality. We hope this coupled asset-renderer perspective inspires future graphics stacks that view
neural assets and renderers as co-designed components instead of independent entities.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/neural-compression|Neural Compression]]

## Source note

- [[sources/3747 - NeAR - Coupled Neural Asset-Renderer Stack]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Hong, Ye, Chongjie, Chen, Houyuan, Xiao, Weiqing, Yan, Ziyang, Xiao, Lixing, Chen, Zhaoxi, Xiang, Jianfeng, Xu, Shaocong, Liu, Xuhui, Wang, Yikai, Zhang, Baochang, Han, Xiaoguang, Yang, Jiaolong, Zhao, Hao

