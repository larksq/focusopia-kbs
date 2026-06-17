---
doc_type: short
full_text: sources/0675 - Resolving the Stability-Plasticity Dilemma in Reinforcement Learning via Complementary Continual Critics.md
---

# 0675. Resolving the Stability-Plasticity Dilemma in Reinforcement Learning via Complementary Continual Critics

**Source type:** CVPR 2026 accepted paper
**Paper title:** Resolving the Stability-Plasticity Dilemma in Reinforcement Learning via Complementary Continual Critics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Resolving_the_Stability-Plasticity_Dilemma_in_Reinforcement_Learning_via_Complementary_Continual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Resolving_the_Stability-Plasticity_Dilemma_in_Reinforcement_Learning_via_Complementary_Continual_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper proposes the Continual Dual-Critic with Cross-Attention (CD-CCA) framework for visual
reinforcement learning to address the plasticity-stability conflict. Our method introduces continual
learning techniques into the visual RL architecture, constructing two complementary critics using
Continual Backpropagation (CBP) and Elastic Weight Consolidation (EWC) -- one for maintaining
representational plasticity for rapid environmental adaptation, and the other for preserving
knowledge stability to prevent catastrophic forgetting. Furthermore, we design a cross-attention
based fusion mechanism that balances the value estimates from the dual critics according to
observation characteristics. Experimental results on DeepMind Control and CARLA benchmarks show that
CD-CCA effective mitigates issues of representation drift and policy degradation. Compared to
existing visual RL methods, our approach exhibits enhanced robustness and adaptability in
non-stationary environments and long-horizon decision-making tasks, providing a new architectural
paradigm for the advancement of continual reinforcement learning.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/0675 - Resolving the Stability-Plasticity Dilemma in Reinforcement Learning via Complementary Continual Critics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Bo, Peng, Peixi, Tan, Guang, Xu, Haoran, Li, Yaokun, Chang, Yiqian, Wang, Shuaixian, Li, Luntong

