---
doc_type: short
full_text: sources/2728 - Neighbor GRPO - Contrastive ODE Policy Optimization Aligns Flow Models.md
---

# 2728. Neighbor GRPO: Contrastive ODE Policy Optimization Aligns Flow Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Neighbor GRPO: Contrastive ODE Policy Optimization Aligns Flow Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Neighbor_GRPO_Contrastive_ODE_Policy_Optimization_Aligns_Flow_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Neighbor_GRPO_Contrastive_ODE_Policy_Optimization_Aligns_Flow_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Group Relative Policy Optimization (GRPO) has shown promise in aligning image and video generative
models with human preferences. However, applying it to modern flow matching models is challenging
because of its deterministic sampling paradigm. Current methods address this issue by converting
Ordinary Differential Equations (ODEs) to Stochastic Differential Equations (SDEs), which introduce
stochasticity. However, this SDE-based GRPO suffers from issues of inefficient credit assignment and
incompatibility with high-order solvers for fewer-step sampling. In this paper, we first reinterpret
existing SDE-based GRPO methods from a distance optimization perspective, revealing their underlying
mechanism as a form of contrastive learning. Based on this insight, we propose Neighbor GRPO, a
novel alignment algorithm that completely bypasses the need for SDEs. Neighbor GRPO generates a
diverse set of candidate trajectories by perturbing the initial noise conditions of the ODE and
optimizes the model using a softmax distance-based surrogate leaping policy. We establish a
theoretical connection between this distance-based objective and policy gradient optimization,
rigorously integrating our approach into the GRPO framework. Our method fully preserves the
advantages of deterministic ODE sampling, including efficiency and compatibility with high-order
solvers. We further introduce symmetric anchor sampling for computational efficiency and group-wise
quasi-norm reweighting to address reward flattening. Extensive experiments demonstrate that Neighbor
GRPO significantly outperforms SDE-based counterparts in terms of training cost, convergence speed,
and generation quality.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2728 - Neighbor GRPO - Contrastive ODE Policy Optimization Aligns Flow Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Dailan, Feng, Guanlin, Ge, Xingtong, Niu, Yazhe, Zhang, Yi, Ma, Bingqi, Song, Guanglu, Liu, Yu, Li, Hongsheng

