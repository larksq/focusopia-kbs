---
doc_type: short
full_text: sources/3079 - GDRO - Group-level Reward Post-training Suitable for Diffusion Models.md
---

# 3079. GDRO: Group-level Reward Post-training Suitable for Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** GDRO: Group-level Reward Post-training Suitable for Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_GDRO_Group-level_Reward_Post-training_Suitable_for_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_GDRO_Group-level_Reward_Post-training_Suitable_for_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements adopt online reinforcement learning (RL) from LLMs to text-to-image rectified
flow diffusion models for reward alignment. The use of group-level rewards successfully aligns the
model with the targeted reward. However, it faces challenges including low efficiency, dependency on
stochastic samplers, and reward hacking. The problem is that rectified flow models are fundamentally
different from LLMs: 1) For efficiency, online image sampling takes much more time and dominates the
time of training. 2) For stochasticity, rectified flow is deterministic once the initial noise is
fixed. Aiming at these problems and inspired by the effects of group-level rewards from LLMs, we
design Group-level Direct Reward Optimization (GDRO). GDRO is a new post-training paradigm for
group-level reward alignment that combines the characteristics of rectified flow models. Through
rigorous theoretical analysis, we point out that GDRO supports full offline training that saves the
large time cost for image rollout sampling. Also, it is diffusion-sampler-independent, which
eliminates the need for the ODE-to-SDE approximation to obtain stochasticity. We also empirically
study the reward hacking trap that may mislead the evaluation, and involve this factor in the
evaluation using a corrected score that not only considers the original evaluation reward but also
the trend of reward hacking. Extensive experiments demonstrate that GDRO effectively and efficiently
improves the reward score of the diffusion model through group-wise offline optimization across the
OCR and GenEval tasks, while demonstrating strong stability and robustness in mitigating reward
hacking.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3079 - GDRO - Group-level Reward Post-training Suitable for Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yiyang, Chen, Xi, Xu, Xiaogang, Liu, Yu, Zhao, Hengshuang

