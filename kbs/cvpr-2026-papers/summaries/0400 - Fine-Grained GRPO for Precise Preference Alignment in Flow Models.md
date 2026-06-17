---
doc_type: short
full_text: sources/0400 - Fine-Grained GRPO for Precise Preference Alignment in Flow Models.md
---

# 0400. Fine-Grained GRPO for Precise Preference Alignment in Flow Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fine-Grained GRPO for Precise Preference Alignment in Flow Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Fine-Grained_GRPO_for_Precise_Preference_Alignment_in_Flow_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Fine-Grained_GRPO_for_Precise_Preference_Alignment_in_Flow_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

The incorporation of online reinforcement learning (RL) into diffusion and flow-based generative
models has recently gained attention as a powerful paradigm for aligning model behavior with human
preferences. By leveraging stochastic sampling via Stochastic Differential Equations (SDEs) during
the denoising phase, these models can explore a variety of denoising trajectories, enhancing the
exploratory capacity of RL. However, despite their ability to discover potentially high-reward
samples, current approaches often struggle to effectively align with preferences due to the sparsity
and narrowness of reward feedback. To overcome this limitation, we introduce a novel framework
called Granular-GRPO (G^2RPO), which enables fine-grained and comprehensive evaluation of sampling
directions in the RL training of flow models. Specifically, we propose a Singular Stochastic
Sampling mechanism that supports step-wise stochastic exploration while ensuring strong correlation
between injected noise and reward signals, enabling more accurate credit assignment to each SDE
perturbation. Additionally, to mitigate the bias introduced by fixed-granularity denoising, we
design a Multi-Granularity Advantage Integration module that aggregates advantages computed across
multiple diffusion scales, resulting in a more robust and holistic assessment of sampling
trajectories. Extensive experiments on various reward models, including both in-domain and
out-of-domain settings, demonstrate that our G^2RPO outperforms existing flow-based GRPO baselines,
highlighting its effectiveness and generalization capability.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/0400 - Fine-Grained GRPO for Precise Preference Alignment in Flow Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Yujie, Ling, Pengyang, Bu, Jiazi, Wang, Yibin, Zang, Yuhang, Wang, Jiaqi, Niu, Li, Zhai, Guangtao

