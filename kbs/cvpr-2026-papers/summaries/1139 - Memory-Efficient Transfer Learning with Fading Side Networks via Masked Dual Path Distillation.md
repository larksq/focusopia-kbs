---
doc_type: short
full_text: sources/1139 - Memory-Efficient Transfer Learning with Fading Side Networks via Masked Dual Path Distillation.md
---

# 1139. Memory-Efficient Transfer Learning with Fading Side Networks via Masked Dual Path Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Memory-Efficient Transfer Learning with Fading Side Networks via Masked Dual Path Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Memory-Efficient_Transfer_Learning_with_Fading_Side_Networks_via_Masked_Dual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Memory-Efficient_Transfer_Learning_with_Fading_Side_Networks_via_Masked_Dual_CVPR_2026_paper.pdf

## Abstract-backed summary

Memory-efficient transfer learning (METL) approaches have recently achieved promising performance in
adapting pre-trained models to downstream tasks. They avoid applying gradient backpropagation in
large backbones, thus significantly reducing the number of trainable parameters and high memory
consumption during fine-tuning. However, since they typically employ a lightweight and learnable
side network, these methods inevitably introduce additional memory and time overhead during
inference, which contradicts the ultimate goal of efficient transfer learning. To address the above
issue, we propose a novel approach dubbed Masked Dual Path Distillation (MDPD) to accelerate
inference while retaining parameter and memory efficiency in fine-tuning with fading side networks.
Specifically, MDPD develops a framework that enhances the performance by mutually distilling the
frozen backbones and learnable side networks in fine-tuning, and discard the side network during
inference without sacrificing accuracy. Moreover, we design a novel feature-based knowledge
distillation method for the encoder structure with multiple layers. Extensive experiments on
distinct backbones across vision/language-only and vision-and-language tasks demonstrate that our
method not only accelerates inference by at least 25.2% while keeping parameter and memory
consumption comparable, but also remarkably promotes the accuracy compared to SOTA approaches. The
source code is available at https://github.com/Zhang-VKk/MDPD.

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1139 - Memory-Efficient Transfer Learning with Fading Side Networks via Masked Dual Path Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yutong, Chen, Jiaxin, Chen, Honglin, Zheng, Kaiqi, Liao, Shengcai, Zhong, Hanwen, Li, Weixin, Wang, Yunhong

