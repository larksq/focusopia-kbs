---
doc_type: source
venue: CVPR 2026
paper_index: 3698
---

# 3698. Reward Sharpness-Aware Fine-Tuning for Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Reward_Sharpness-Aware_Fine-Tuning_for_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Reward_Sharpness-Aware_Fine-Tuning_for_Diffusion_Models_CVPR_2026_paper.pdf
- Authors: Kim, Kwanyoung, Sim, Byeongsu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3698 - Reward Sharpness-Aware Fine-Tuning for Diffusion Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Reinforcement learning from human feedback (RLHF) has proven effective in aligning large language
models with human preferences, inspiring the development of reward-centric diffusion reinforcement
learning (RDRL) to achieve similar alignment and controllability. While diffusion models can
generate high-quality outputs, RDRL remains susceptible to reward hacking, where the reward score
increases without corresponding improvements in perceptual quality. We demonstrate that this
vulnerability arises from the non-robustness of reward model gradients, particularly when the reward
landscape with respect to the input image is sharp. To mitigate this issue, we introduce methods
that exploit gradients from a robustified reward model, without requiring its retraining.
Specifically, we employ gradients from a flattened reward model, obtained through parameter
perturbations of the diffusion model and perturbations of its generated samples. Empirically, each
method independently alleviates reward hacking and improves robustness, while their joint use
amplifies these benefits. Our resulting framework, RSA-FT (Reward Sharpness-Aware Fine-Tuning), is
simple, broadly compatible, and consistently enhances the reliability of RDRL.

