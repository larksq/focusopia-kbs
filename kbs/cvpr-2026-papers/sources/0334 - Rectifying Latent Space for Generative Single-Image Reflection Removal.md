---
doc_type: source
venue: CVPR 2026
paper_index: 334
---

# 0334. Rectifying Latent Space for Generative Single-Image Reflection Removal

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Rectifying_Latent_Space_for_Generative_Single-Image_Reflection_Removal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Rectifying_Latent_Space_for_Generative_Single-Image_Reflection_Removal_CVPR_2026_paper.pdf
- Authors: Li, Mingjia, Hu, Jin, Wang, Hainuo, Hu, Qiming, Wang, Jiarui, Guo, Xiaojie
- Local PDF: not downloaded

## Linked summary

- [[summaries/0334 - Rectifying Latent Space for Generative Single-Image Reflection Removal]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Single-image reflection removal is a highly ill-posed problem, where existing methods struggle to
reason about the composition of corrupted regions, causing them to fail at recovery and
generalization in the wild. This work reframes an editing-purpose latent diffusion model to
effectively perceive and process highly ambiguous, layered image inputs, yielding high-quality
outputs. We argue that the challenge of this conversion stems from a critical yet overlooked issue,
i.e., the latent space of semantic encoders lacks the inherent structure to interpret a composite
image as a linear superposition of its constituent layers. Our approach is built on three
synergistic components, including a reflection-equivariant VAE that aligns the latent space with the
linear physics of reflection formation, a learnable task-specific text embedding for precise
guidance that bypasses ambiguous language, and a depth-guided early-branching sampling strategy to
harness generative stochasticity for promising results. Extensive experiments reveal that our model
achieves new SOTA performance on multiple benchmarks and generalizes well to challenging real-world
cases.

