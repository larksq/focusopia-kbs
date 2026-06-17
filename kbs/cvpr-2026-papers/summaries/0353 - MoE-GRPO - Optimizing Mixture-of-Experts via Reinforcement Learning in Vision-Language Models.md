---
doc_type: short
full_text: sources/0353 - MoE-GRPO - Optimizing Mixture-of-Experts via Reinforcement Learning in Vision-Language Models.md
---

# 0353. MoE-GRPO: Optimizing Mixture-of-Experts via Reinforcement Learning in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoE-GRPO: Optimizing Mixture-of-Experts via Reinforcement Learning in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ko_MoE-GRPO_Optimizing_Mixture-of-Experts_via_Reinforcement_Learning_in_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ko_MoE-GRPO_Optimizing_Mixture-of-Experts_via_Reinforcement_Learning_in_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Mixture-of-Experts (MoE) has emerged as an effective approach to reduce the computational overhead
of Transformer architectures by sparsely activating a subset of parameters for each token while
preserving high model capacity. This paradigm has recently been extended to Vision-Language Models
(VLMs), enabling scalable multi-modal understanding with reduced computational cost. However, the
widely adopted deterministic top-K routing mechanism may overlook more optimal expert combinations
and lead to expert overfitting. To address this limitation and improve the diversity of expert
selection, we propose MoE-GRPO, a reinforcement learning (RL)-based framework for optimizing expert
routing in MoE-based VLMs. Specifically, we formulate expert selection as a sequential
decision-making problem and optimize it using Group Relative Policy Optimization (GRPO), allowing
the model to learn adaptive expert routing policies through exploration and reward-based feedback.
Furthermore, we introduce a modality-aware router guidance that enhances training stability and
efficiency by discouraging the router from exploring experts that are infrequently activated for a
given modality. Extensive experiments on multi-modal image and video benchmarks show that MoE-GRPO
consistently outperforms standard top-K routing and its variants by promoting more diverse expert
selection, thereby mitigating expert overfitting and enabling a task-level expert specialization.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0353 - MoE-GRPO - Optimizing Mixture-of-Experts via Reinforcement Learning in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ko, Dohwan, Park, Jinyoung, Choi, Seoung, Lee, Sanghyeok, Lee, Seohyun, Kim, Hyunwoo J.

