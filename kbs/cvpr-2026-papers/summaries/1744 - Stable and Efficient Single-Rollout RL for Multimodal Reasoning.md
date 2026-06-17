---
doc_type: short
full_text: sources/1744 - Stable and Efficient Single-Rollout RL for Multimodal Reasoning.md
---

# 1744. Stable and Efficient Single-Rollout RL for Multimodal Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stable and Efficient Single-Rollout RL for Multimodal Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Stable_and_Efficient_Single-Rollout_RL_for_Multimodal_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Stable_and_Efficient_Single-Rollout_RL_for_Multimodal_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement Learning with Verifiable Rewards (RLVR) has become a key paradigm to improve the
reasoning capabilities of Multimodal Large Language Models (MLLMs). However, prevalent group-based
algorithms such as GRPO require multi-rollout sampling for each prompt. While more efficient
single-rollout variants have recently been explored in text-only settings, we find that they suffer
from severe instability in multimodal contexts, often leading to training collapse. To address this
sample efficiency-stability trade-off, we introduce MSSR (Multimodal Stabilized Single-Rollout), a
group-free RLVR framework that achieves both stable optimization and effective multimodal reasoning
performance. MSSR achieves this via an entropy-based advantage-shaping mechanism that adaptively
regularizes advantage magnitudes, preventing collapse and maintaining training stability. While such
mechanisms have been used in group-based RLVR, we show that in the multimodal single-rollout setting
they are not merely beneficial but essential for stability. In in-distribution evaluations, MSSR
demonstrates superior rollout sample efficiency, achieving similar validation accuracy with half the
training steps. When trained for the same number of steps, MSSR's performance surpasses the
group-based baseline and shows consistent generalization improvements across five diverse
reasoning-intensive benchmarks. Together, these results demonstrate that MSSR enables stable,
sample-efficient, and effective RLVR for complex multimodal reasoning tasks.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Source note

- [[sources/1744 - Stable and Efficient Single-Rollout RL for Multimodal Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Rui, Yu, Dian, Ke, Lei, Liu, Haolin, Zhou, Yujun, Liang, Zhenwen, Mi, Haitao, Tokekar, Pratap, Yu, Dong

