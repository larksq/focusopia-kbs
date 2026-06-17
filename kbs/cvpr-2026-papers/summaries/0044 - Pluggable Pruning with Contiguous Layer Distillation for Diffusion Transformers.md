---
doc_type: short
full_text: sources/0044 - Pluggable Pruning with Contiguous Layer Distillation for Diffusion Transformers.md
---

# 0044. Pluggable Pruning with Contiguous Layer Distillation for Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Pluggable Pruning with Contiguous Layer Distillation for Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Pluggable_Pruning_with_Contiguous_Layer_Distillation_for_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Pluggable_Pruning_with_Contiguous_Layer_Distillation_for_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformers (DiTs) have shown exceptional performance in image generation, yet their
large parameter counts incur high computational costs, impeding deployment in resource-constrained
settings. To address this, we propose Pluggable Pruning with Contiguous Layer Distillation (PPCL), a
flexible structured pruning framework specifically designed for DiT architectures. First, we
identify redundant layer intervals through a linear probing mechanism combined with the first-order
differential trend analysis of similarity metrics. Subsequently, we propose a plug-and-play
teacher-student alternating distillation scheme tailored to integrate depth-wise and width-wise
pruning within a single training phase. This distillation framework enables flexible knowledge
transfer across diverse pruning ratios, eliminating the need for per-configuration retraining.
Extensive experiments on multiple Multi-Modal Diffusion Transformer architecture models demonstrate
that PPCL achieves a 50% reduction in parameter count compared to the full model, with less than 3%
degradation in key objective metrics. Notably, our method maintains high-quality image generation
capabilities while achieving higher compression ratios, rendering it well-suited for
resource-constrained environments.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0044 - Pluggable Pruning with Contiguous Layer Distillation for Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Jian, Peng, Qirong, Zhu, Xujie, Xie, Peixing, Chen, Chen, Lu, Haonan

