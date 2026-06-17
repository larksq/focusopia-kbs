---
doc_type: source
venue: CVPR 2026
paper_index: 2496
---

# 2496. Sparse-LaViDa: Sparse Multimodal Discrete Diffusion Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Sparse-LaViDa_Sparse_Multimodal_Discrete_Diffusion_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Sparse-LaViDa_Sparse_Multimodal_Discrete_Diffusion_Language_Models_CVPR_2026_paper.pdf
- Authors: Li, Shufan, Gu, Jiuxiang, Liu, Kangning, Lin, Zhe, Wei, Zijun, Grover, Aditya, Kuen, Jason
- Local PDF: not downloaded

## Linked summary

- [[summaries/2496 - Sparse-LaViDa - Sparse Multimodal Discrete Diffusion Language Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Masked Discrete Diffusion Models (MDMs) have achieved strong performance across a wide range of
multimodal tasks, including image understanding, generation, and editing. However, their inference
speed remains suboptimal due to the need to repeatedly process redundant masked tokens at every
sampling step. In this work, we propose Sparse-LaViDa, a novel modeling framework that dynamically
truncates unnecessary masked tokens at each inference step to accelerate MDM sampling. To preserve
generation quality, we introduce specialized register tokens that serve as sparse representations
for the truncated tokens. Furthermore, to ensure consistency between training and inference, we
design a specialized attention mask that faithfully matches the truncated sampling procedure during
training. Built upon the state-of-the-art unified MDM LaViDa-O, Sparse-LaViDa achieves up to a
2xspeedup across diverse tasks including text-to-image generation, image editing, and mathematical
reasoning, while maintaining generation quality.

