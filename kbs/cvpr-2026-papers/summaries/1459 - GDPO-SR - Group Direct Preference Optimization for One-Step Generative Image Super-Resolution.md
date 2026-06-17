---
doc_type: short
full_text: sources/1459 - GDPO-SR - Group Direct Preference Optimization for One-Step Generative Image Super-Resolution.md
---

# 1459. GDPO-SR: Group Direct Preference Optimization for One-Step Generative Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** GDPO-SR: Group Direct Preference Optimization for One-Step Generative Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yi_GDPO-SR_Group_Direct_Preference_Optimization_for_One-Step_Generative_Image_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yi_GDPO-SR_Group_Direct_Preference_Optimization_for_One-Step_Generative_Image_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, reinforcement learning (RL) has been employed for improving generative image
super-resolution (ISR) performance. However, the current efforts are focused on multi-step
generative ISR, while one-step generative ISR remains underexplored due to its limited
stochasticity. In addition, RL methods such as Direct Preference Optimization (DPO) require the
generation of positive and negative sample pairs offline, leading to a limited number of samples,
while Group Relative Policy Optimization (GRPO) only calculates the likelihood of the entire image,
ignoring local details that are crucial for ISR. In this paper, we propose Group Direct Preference
Optimization (GDPO), a novel approach to integrate RL into one-step generative ISR model training.
First, we introduce a noise-aware one-step diffusion model that can generate diverse ISR outputs. To
prevent performance degradation caused by noise injection, we introduce an unequal-timestep strategy
to decouple the timestep of noise addition from that of diffusion. We then present the GDPO
strategy, which integrates the principle of GRPO into DPO, to calculate the group-relative advantage
of each online generated sample for model optimization. Meanwhile, an attribute-aware reward
function is designed to dynamically evaluate the score of each sample based on its statistics of
smooth and texture areas. Experiments demonstrate the effectiveness of GDPO in enhancing the
performance of one-step generative ISR models. Code: https://github.com/Joyies/GDPO.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/1459 - GDPO-SR - Group Direct Preference Optimization for One-Step Generative Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yi, Qiaosi, Li, Shuai, Wu, Rongyuan, Sun, Lingchen, Zhang, Zhengqiang, Zhang, Lei

