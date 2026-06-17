---
doc_type: short
full_text: sources/0822 - A Self-Conditioned Representation Guided Diffusion Model for Realistic Text-to-LiDAR Scene Generation.md
---

# 0822. A Self-Conditioned Representation Guided Diffusion Model for Realistic Text-to-LiDAR Scene Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Self-Conditioned Representation Guided Diffusion Model for Realistic Text-to-LiDAR Scene Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qu_A_Self-Conditioned_Representation_Guided_Diffusion_Model_for_Realistic_Text-to-LiDAR_Scene_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qu_A_Self-Conditioned_Representation_Guided_Diffusion_Model_for_Realistic_Text-to-LiDAR_Scene_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-LiDAR generation can customize 3D data with rich structures and diverse scenes for
downstream tasks. However, the scarcity of Text-LiDAR pairs often causes insufficient training
priors, generating overly smooth 3D scenes. Moreover, low-quality text descriptions may degrade
generation quality and controllability. In this paper, we propose a Text-to-LiDAR Diffusion Model
for scene generation, named T2LDM, with a Self-Conditioned Representation Guidance (SCRG).
Specifically, SCRG, by aligning to the real representations, provides the soft supervision with
reconstruction details for the Denoising Network (DN) in training, while decoupled in inference. In
this way, T2LDM can perceive rich geometric structures from data distribution, generating detailed
objects in scenes. Meanwhile, we construct a content-composable Text-LiDAR benchmark, T2nuScenes,
along with a controllability metric. Based on this, we analyze the effects of different text prompts
for LiDAR generation quality and controllability, providing practical prompt paradigms and insights.
Furthermore, a directional position prior is designed to mitigate street distortion, further
improving scene fidelity. Additionally, by learning a conditional encoder via frozen DN, T2LDM can
support multiple conditional tasks, including Sparse-to-Dense, Dense-to-Sparse, and
Semantic-to-LiDAR generation. Extensive experiments in unconditional and conditional generation
demonstrate that T2LDM outperforms existing methods, achieving state-of-the-art scene generation.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0822 - A Self-Conditioned Representation Guided Diffusion Model for Realistic Text-to-LiDAR Scene Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qu, Wentao, Mei, Guofeng, Wu, Yang, Gong, YongShun, Huang, Xiaoshui, Xiao, Liang

