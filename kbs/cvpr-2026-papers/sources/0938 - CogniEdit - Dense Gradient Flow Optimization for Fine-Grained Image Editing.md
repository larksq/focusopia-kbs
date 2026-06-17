---
doc_type: source
venue: CVPR 2026
paper_index: 938
---

# 0938. CogniEdit: Dense Gradient Flow Optimization for Fine-Grained Image Editing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_CogniEdit_Dense_Gradient_Flow_Optimization_for_Fine-Grained_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_CogniEdit_Dense_Gradient_Flow_Optimization_for_Fine-Grained_Image_Editing_CVPR_2026_paper.pdf
- Authors: Li, Yan, Liu, Lin, Zhang, Xiaopeng, Xue, Wei, Luo, Wenhan, Guo, Yike, Tian, Qi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0938 - CogniEdit - Dense Gradient Flow Optimization for Fine-Grained Image Editing]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Abstract

Instruction-based image editing with diffusion models has achieved impressive results, yet existing
methods struggle with fine-grained instructions specifying precise attributes such as colors,
positions, and quantities. While recent approaches employ Group Relative Policy Optimization (GRPO)
for alignment, they optimize only at individual sampling steps, providing sparse feedback that
limits trajectory-level control. We propose a unified framework **CogniEdit**, combining multi-modal
reasoning with dense reward optimization that propagates gradients across consecutive denoising
steps, enabling trajectory-level gradient flow through the sampling process. Our method comprises
three components: (1) Multi-modal Large Language Models for decomposing complex instructions into
actionable directives, (2) Dynamic Token Focus Relocation that adaptively emphasizes fine-grained
attributes, and (3) Dense GRPO-based Optimization that propagates gradients across consecutive steps
for trajectory-level supervision. Extensive experiments on benchmark datasets demonstrate that our
CogniEdit achieves state-of-the-art performance in balancing fine-grained instruction following with
visual quality and editability preservation. Our code is available at
https://github.com/yl4467/CogniEdit.

