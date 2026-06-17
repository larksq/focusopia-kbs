---
doc_type: source
venue: CVPR 2026
paper_index: 44
---

# 0044. Pluggable Pruning with Contiguous Layer Distillation for Diffusion Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Pluggable_Pruning_with_Contiguous_Layer_Distillation_for_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Pluggable_Pruning_with_Contiguous_Layer_Distillation_for_Diffusion_Transformers_CVPR_2026_paper.pdf
- Authors: Ma, Jian, Peng, Qirong, Zhu, Xujie, Xie, Peixing, Chen, Chen, Lu, Haonan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0044 - Pluggable Pruning with Contiguous Layer Distillation for Diffusion Transformers]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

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

