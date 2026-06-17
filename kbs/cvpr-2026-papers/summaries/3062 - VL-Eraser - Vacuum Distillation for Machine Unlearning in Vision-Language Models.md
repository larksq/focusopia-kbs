---
doc_type: short
full_text: sources/3062 - VL-Eraser - Vacuum Distillation for Machine Unlearning in Vision-Language Models.md
---

# 3062. VL-Eraser: Vacuum Distillation for Machine Unlearning in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** VL-Eraser: Vacuum Distillation for Machine Unlearning in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_VL-Eraser_Vacuum_Distillation_for_Machine_Unlearning_in_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_VL-Eraser_Vacuum_Distillation_for_Machine_Unlearning_in_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Machine unlearning (MU) aims to remove sensitive or undesired content from pre-trained models.
Existing MU methods are commonly characterized as gradually degrading model performance on undesired
data to realize approximate forgetting. Despite their successes, the effectiveness in multimodal
unlearning tasks remains largely unexplored. In this paper, we first conduct an in-depth analysis
and reveal that traditional MU methods tend to disrupt cross-modal alignment, leading to incomplete
forgetting in multimodal scenarios. To tackle this challenge, we propose VL-Eraser, a novel
unlearning paradigm for VLM unlearning. VL-Eraser reformulates unlearning in VLMs as a two-stage
process: distillation and deletion. Specifically, VL-Eraser first introduces a vacuum distillation
that disentangles undesired knowledge from the intricate parameters of VLMs and transfers it into
low-rank adapters (LoRA). After distillation, unlearning is efficiently achieved by deleting the
LoRA parameters from the original model. Extensive experiments across multiple benchmarks
demonstrate that VL-Eraser achieves superior unlearning performance while preserving utility
compared to the state-of-the-art baselines.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3062 - VL-Eraser - Vacuum Distillation for Machine Unlearning in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yili, Dai, Lu, Huang, Tairan, Xu, Yijie, Xiong, Hui

