---
doc_type: short
full_text: sources/3849 - Unlocking Pre-trained Weights - Parameter Inheritance for Zero-Shot Initialization.md
---

# 3849. Unlocking Pre-trained Weights: Parameter Inheritance for Zero-Shot Initialization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unlocking Pre-trained Weights: Parameter Inheritance for Zero-Shot Initialization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Unlocking_Pre-trained_Weights_Parameter_Inheritance_for_Zero-Shot_Initialization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Unlocking_Pre-trained_Weights_Parameter_Inheritance_for_Zero-Shot_Initialization_CVPR_2026_paper.pdf

## Abstract-backed summary

Appropriate parameter initialization is crucial for reducing the training cost of deep neural
networks. Graph HyperNetworks (GHN) have emerged as a promising approach for initializing diverse
architectures, with recent methods such as Task-Aware Learngene (TAL) further attempting to leverage
pre-trained model knowledge via soft label supervision. However, such indirect supervision fails to
fully exploit the rich information encoded in pre-trained weights. We propose **P**arameter
**I**nheri**T**ance **H**yperNetwork (**PITH**), which introduces a novel parameter projection
mechanism to directly inherit parameters from pre-trained models for initializing target networks of
varying configurations. Our method enables initialized networks to directly achieve competitive
performance on downstream tasks without any further training, which we term zero-shot
initialization. Extensive experiments demonstrate the superiority of PITH: ViT-Base initialized by
PITH achieves 53.35% zero-shot accuracy on ImageNet-1K, surpassing the previous state-of-the-art by
6.54%, with consistent improvements across multiple downstream tasks.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3849 - Unlocking Pre-trained Weights - Parameter Inheritance for Zero-Shot Initialization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Jiaze, Xia, Shiyu, Lv, Jiaqi, Geng, Xin

