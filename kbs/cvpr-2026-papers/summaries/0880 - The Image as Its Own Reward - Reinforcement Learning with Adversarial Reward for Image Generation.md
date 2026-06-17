---
doc_type: short
full_text: sources/0880 - The Image as Its Own Reward - Reinforcement Learning with Adversarial Reward for Image Generation.md
---

# 0880. The Image as Its Own Reward: Reinforcement Learning with Adversarial Reward for Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** The Image as Its Own Reward: Reinforcement Learning with Adversarial Reward for Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_The_Image_as_Its_Own_Reward_Reinforcement_Learning_with_Adversarial_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_The_Image_as_Its_Own_Reward_Reinforcement_Learning_with_Adversarial_CVPR_2026_paper.pdf

## Abstract-backed summary

A reliable reward function is essential for reinforcement learning (RL) in image generation. Most
current RL approaches depend on pre-trained preference models that output scalar rewards to
approximate human preferences. However, these rewards often fail to capture human perception and are
vulnerable to reward hacking, where higher scores do not correspond to better images. To address
this, we introduce Adv-GRPO, an RL framework with an adversarial reward that iteratively updates
both the reward model and the generator. The reward model is supervised using reference images as
positive samples and can largely avoid being hacked. Unlike KL regularization that constrains
parameter updates, our learned reward directly guides the generator through its visual outputs,
leading to higher-quality images. Moreover, while optimizing existing reward functions can alleviate
reward hacking, their inherent biases remain. For instance, PickScore may degrade image quality,
whereas OCR-based rewards often reduce aesthetic fidelity. To address this, we take the image itself
as a reward, using reference images and vision foundation models (e.g., DINO) to provide rich visual
rewards. These dense visual signals, instead of a single scalar, lead to consistent gains across
image quality, aesthetics, and task-specific metrics. Finally, we show that combining reference
samples with foundation-model rewards enables distribution transfer and flexible style
customization. In human evaluation, our method outperforms Flow-GRPO and SD3, achieving 70.0% and
72.4% win rates in image quality and aesthetics, respectively. Code and models has been released in
https://github.com/showlab/Adv-GRPO.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0880 - The Image as Its Own Reward - Reinforcement Learning with Adversarial Reward for Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mao, Weijia, Chen, Hao, Yang, Zhenheng, Shou, Mike Zheng

