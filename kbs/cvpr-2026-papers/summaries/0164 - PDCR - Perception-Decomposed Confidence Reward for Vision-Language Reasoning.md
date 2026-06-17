---
doc_type: short
full_text: sources/0164 - PDCR - Perception-Decomposed Confidence Reward for Vision-Language Reasoning.md
---

# 0164. PDCR: Perception-Decomposed Confidence Reward for Vision-Language Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** PDCR: Perception-Decomposed Confidence Reward for Vision-Language Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yoon_PDCR_Perception-Decomposed_Confidence_Reward_for_Vision-Language_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yoon_PDCR_Perception-Decomposed_Confidence_Reward_for_Vision-Language_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement Learning with Verifiable Rewards (RLVR) traditionally relies on a sparse,
outcome-based signal. Recent work shows that providing a fine-grained, model-intrinsic
signal--rewarding the confidence growth in the ground-truth answer--effectively improves language
reasoning training by providing step-level guidance without costly external models. While effective
for unimodal text, we find that naively applying this global reward to vision-language (V-L)
reasoning is a suboptimal strategy, as the task is a heterogeneous mix of sparse visual perception
and dense textual reasoning. This global normalization creates mixture-induced signal degradation,
where the training signal for visual steps is statistically distorted by the predominant textual
steps. We propose Perception-Decomposed Confidence Reward (PDCR), a framework that solves this by
aligning the reward structure with the task's heterogeneous nature. PDCR first performs an
unsupervised skill decomposition, introducing a model-internal Visual Dependence Score to quantify
visual reliance and applying a clustering algorithm to separate perception and reasoning steps.
Based on this, PDCR computes a decomposed advantage by normalizing confidence gains within each
skill cluster. This intra-cluster normalization provides a stable, correctly-scaled signal for both
perception and reasoning. We demonstrate that PDCR outperforms the naive, global-reward formulation
and sparse-reward baselines on key V-L reasoning benchmarks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0164 - PDCR - Perception-Decomposed Confidence Reward for Vision-Language Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yoon, Hee Suk, Yoon, Eunseop, Hong, Ji Woo, Eom, SooHwan, Koo, Gwanhyeong, Hasegawa-Johnson, Mark, Dai, Qi, Luo, Chong, Yoo, Chang D.

