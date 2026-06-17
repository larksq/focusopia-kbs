---
doc_type: source
venue: CVPR 2026
paper_index: 1426
---

# 1426. TAS-LoRA: Transformer Architecture Search with Mixture-of-LoRA Experts

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jeon_TAS-LoRA_Transformer_Architecture_Search_with_Mixture-of-LoRA_Experts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jeon_TAS-LoRA_Transformer_Architecture_Search_with_Mixture-of-LoRA_Experts_CVPR_2026_paper.pdf
- Authors: Jeon, Jeimin, Lee, Hyunju, Ham, Bumsub
- Local PDF: not downloaded

## Linked summary

- [[summaries/1426 - TAS-LoRA - Transformer Architecture Search with Mixture-of-LoRA Experts]]

## Concepts

- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Abstract

Transformer architecture search (TAS) discovers optimal vision transformer (ViT) architectures
automatically, reducing human effort to manually design ViTs. However, existing TAS methods suffer
from the feature collapse problem, where subnets within a supernet fail to learn subnet-specific
features, mainly due to the shared weights in a supernet, limiting the performance of individual
subnets. To address this, we propose TAS-LoRA, a novel method that introduces parameter-efficient
low-rank adaptation (LoRA) to enable subnet-specific feature learning, while maintaining
computational efficiency. TAS-LoRA incorporates a Mixture-of-LoRA-Experts (MoLE) strategy, where a
lightweight router dynamically assigns LoRA experts based on subnet architectures, and introduces a
group-wise router initialization technique to encourage diverse feature learning across experts
early in training. Extensive experiments on ImageNet and several transfer learning benchmarks,
including CIFAR-10/100, Flowers, CARS, and INAT-19, demonstrate that TAS-LoRA mitigates feature
collapse effectively, improving performance over state-of-the-art TAS methods significantly.

