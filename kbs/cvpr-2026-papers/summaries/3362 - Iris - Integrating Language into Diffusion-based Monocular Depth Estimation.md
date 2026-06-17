---
doc_type: short
full_text: sources/3362 - Iris - Integrating Language into Diffusion-based Monocular Depth Estimation.md
---

# 3362. Iris: Integrating Language into Diffusion-based Monocular Depth Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Iris: Integrating Language into Diffusion-based Monocular Depth Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Iris_Integrating_Language_into_Diffusion-based_Monocular_Depth_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Iris_Integrating_Language_into_Diffusion-based_Monocular_Depth_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Conventional monocular depth estimators suffer from visual ambiguities and nuisances. We demonstrate
that language can improve the fidelity of estimates by providing additional information through text
as a condition, thereby reducing the solution space for depth estimates. This conditional
distribution is learned during text-to-image pre-training of diffusion models. To generate images
under various viewpoints and layouts that reflect textual descriptions, the model implicitly encodes
object shapes and their spatial relationships, comprising the 3-dimensional (3D) scene structure. We
investigate the benefits of integrating text descriptions into the training and inference of the
diffusion-based monocular depth estimators (MDE). We experiment with three different diffusion-based
MDEs, namely Marigold, Lotus, and E2E-FT, and their variants. By training on HyperSim and Virtual
KITTI, and evaluating on NYUv2, KITTI, ETH3D, ScanNet, and DIODE, we find that our strategy of
integrating text into MDEs improves the overall accuracy of depth estimates, especially in small
areas. The effect is also targeted in that improvements are more pronounced in specific regions
described in the text. Naturally, this lends to iterative refinement of the depth estimate by
providing additional descriptions of the 3D scene. Separately, we find that incorporating text can
accelerate convergence of training and the inference diffusion trajectory.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/3362 - Iris - Integrating Language into Diffusion-based Monocular Depth Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Ziyao, Ni, Jingcheng, Wang, Daniel, Rim, Patrick, Chung, Younjoon, Yang, Fengyu, Hong, Byung-Woo, Wong, Alex

