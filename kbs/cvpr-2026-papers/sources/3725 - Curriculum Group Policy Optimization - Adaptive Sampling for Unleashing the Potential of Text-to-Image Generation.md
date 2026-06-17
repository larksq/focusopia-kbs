---
doc_type: source
venue: CVPR 2026
paper_index: 3725
---

# 3725. Curriculum Group Policy Optimization: Adaptive Sampling for Unleashing the Potential of Text-to-Image Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Curriculum_Group_Policy_Optimization_Adaptive_Sampling_for_Unleashing_the_Potential_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Curriculum_Group_Policy_Optimization_Adaptive_Sampling_for_Unleashing_the_Potential_CVPR_2026_paper.pdf
- Authors: Li, Baoteng, Zang, Xianghao, Wang, Xinran, Na, Xiangyu, He, Zhixiang, Sun, Hao, Zhang, Chi, He, Zhongjiang, Cao, Tianwei, Liang, Kongming, Ma, Zhanyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3725 - Curriculum Group Policy Optimization - Adaptive Sampling for Unleashing the Potential of Text-to-Image Generation]]

## Concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Text-to-Image (T2I) generation has achieved remarkable progress in recent years. Meanwhile,
reinforcement learning methods, particularly those based on Group Relative Policy Optimization
(GRPO), have attracted widespread attention and been successfully applied to T2I tasks. However, the
uniform sampling strategy commonly used during training often ignores the match between sample
difficulty and the model's current learning capability, leading to low training efficiency. We argue
that improving training efficiency requires continuously prioritizing prompts that match the model's
evolving capability and remain actively learnable. To this end, we propose Curriculum Group Policy
Optimization (CGPO), an adaptive curriculum training framework. During training, each prompt
produces a group of images scored by a reward model. We use the variance of group rewards as an
online proxy for prompt inconsistency. A higher variance suggests that the model has partially
captured the prompt requirements but has not yet achieved stable mastery. Such prompts are more
likely to provide useful learning signals, so we increase their sampling probabilities accordingly.
Additionally, to address data imbalance in multi-category datasets, we design a category calibration
method based on proportional fairness optimization, which balances training difficulty across
categories. Experiments on GenEval, T2I-CompBench++, and DPG Bench demonstrate that our framework
effectively improves generation performance.

