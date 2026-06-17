---
doc_type: source
venue: CVPR 2026
paper_index: 3521
---

# 3521. Expand and Prune: Maximizing Trajectory Diversity for Effective GRPO in Generative Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ge_Expand_and_Prune_Maximizing_Trajectory_Diversity_for_Effective_GRPO_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ge_Expand_and_Prune_Maximizing_Trajectory_Diversity_for_Effective_GRPO_in_CVPR_2026_paper.pdf
- Authors: Ge, Shiran, Huang, Chenyi, Ai, Yuang, Fan, Qihang, Huang, Huaibo, He, Ran
- Local PDF: not downloaded

## Linked summary

- [[summaries/3521 - Expand and Prune - Maximizing Trajectory Diversity for Effective GRPO in Generative Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Group Relative Policy Optimization (GRPO) is a powerful technique for aligning generative models,
but its effectiveness is bottlenecked by the conflict between large group sizes and prohibitive
computational costs. In this work, we investigate the trade-off through empirical studies, yielding
two key observations. First, we discover the reward clustering phenomenon in which many trajectories
collapse toward the group-mean reward, offering limited optimization value. Second, we design a
heuristic strategy named Optimal Variance Filtering (OVF), and verify that a high-variance subset of
trajectories selected by OVF can outperform the larger, unfiltered group. However, this static,
post-sampling OVF approach still necessitates critical computational overhead, as it performs
unnecessary sampling for trajectories that are ultimately discarded. To resolve this, we propose
Pro-GRPO (Proactive GRPO), a novel dynamic framework that integrates latent feature-based trajectory
pruning into the sampling process. Through the early termination of reward-clustered trajectories,
Pro-GRPO reduces computational overhead. Leveraging its efficiency, Pro-GRPO employs an
"Expand-and-Prune" strategy. This strategy first expands the size of initial sampling group to
maximize trajectory diversity, then it applies multi-step OVF to the latents, avoiding prohibitive
computational costs. Extensive experiments on both diffusion-based and flow-based models demonstrate
the generality and effectiveness of our Pro-GRPO framework.

