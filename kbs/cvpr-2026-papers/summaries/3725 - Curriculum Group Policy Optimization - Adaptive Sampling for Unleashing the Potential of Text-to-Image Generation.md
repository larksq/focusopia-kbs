---
doc_type: short
full_text: sources/3725 - Curriculum Group Policy Optimization - Adaptive Sampling for Unleashing the Potential of Text-to-Image Generation.md
---

# 3725. Curriculum Group Policy Optimization: Adaptive Sampling for Unleashing the Potential of Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Curriculum Group Policy Optimization: Adaptive Sampling for Unleashing the Potential of Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Curriculum_Group_Policy_Optimization_Adaptive_Sampling_for_Unleashing_the_Potential_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Curriculum_Group_Policy_Optimization_Adaptive_Sampling_for_Unleashing_the_Potential_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3725 - Curriculum Group Policy Optimization - Adaptive Sampling for Unleashing the Potential of Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Baoteng, Zang, Xianghao, Wang, Xinran, Na, Xiangyu, He, Zhixiang, Sun, Hao, Zhang, Chi, He, Zhongjiang, Cao, Tianwei, Liang, Kongming, Ma, Zhanyu

