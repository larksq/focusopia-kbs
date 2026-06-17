---
doc_type: short
full_text: sources/3617 - ViLearn - Accelerating Training Convergence of Image-to-3D Generation via Visibility Learning.md
---

# 3617. ViLearn: Accelerating Training Convergence of Image-to-3D Generation via Visibility Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** ViLearn: Accelerating Training Convergence of Image-to-3D Generation via Visibility Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_ViLearn_Accelerating_Training_Convergence_of_Image-to-3D_Generation_via_Visibility_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_ViLearn_Accelerating_Training_Convergence_of_Image-to-3D_Generation_via_Visibility_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Single-image-to-3D shape generation has seen remarkable progress, driven by latent diffusion models
trained on the compressed latent space of 3D VAEs. However, the task remains intrinsically
ill-posed: recovering complete 3D geometry--especially occluded surfaces--from a single view is
inherently ambiguous. Existing VecSet-based approaches further exacerbate this challenge by treating
shape tokens as an unordered set without explicit positional encoding. This design forces diffusion
models to simultaneously learn visible correspondences from the input image and hallucinate
invisible geometry within a large, permutation-invariant token space, where the lack of structure
significantly hinders training efficiency and convergence stability.To address this, we propose
Visibility Learning, a training paradigm that injects visibility structure and positional inductive
bias into the image-to-3D pipeline. Our method comprises two synergistic components: (1) Visibility
Grouping (VG), which explicitly partitions VecSet tokens into visible and invisible subsets by
exploiting the spatial locality of VecSet VAE decoders; and (2) Visibility-Aware Positional Encoding
(VAPE), which assigns shared positional embeddings to image tokens and visible shape tokens to
amplify their correspondence, while using distinct encodings for invisible tokens to guide
hallucination. By explicitly disentangling visible reconstruction from invisible hallucination, our
approach shrinks the effective hypothesis space and provides clear structural guidance for diffusion
models. Extensive experiments demonstrate that Visibility Learning accelerates training convergence
by up to 4.4xwhile achieving superior generation quality compared to strong VecSet-based baselines.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/3617 - ViLearn - Accelerating Training Convergence of Image-to-3D Generation via Visibility Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Rui, Zhang, Jianfeng, Lin, Jing, Yi, Xuanyu, Liang, Yixun, Luo, Guan, Li, Xiu, Li, Zeming, Tan, Ping

