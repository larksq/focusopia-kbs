---
doc_type: source
venue: CVPR 2026
paper_index: 2482
---

# 2482. Goal-Driven Reward by Video Diffusion Models for Reinforcement Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Goal-Driven_Reward_by_Video_Diffusion_Models_for_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Goal-Driven_Reward_by_Video_Diffusion_Models_for_Reinforcement_Learning_CVPR_2026_paper.pdf
- Authors: Wang, Qi, Wu, Mian, Zhang, Yuyang, Yuan, Mingqi, Zhang, Wenyao, You, Haoxiang, Wang, Yunbo, Jin, Xin, Yang, Xiaokang, Zeng, Wenjun
- Local PDF: not downloaded

## Linked summary

- [[summaries/2482 - Goal-Driven Reward by Video Diffusion Models for Reinforcement Learning]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Reinforcement Learning (RL) has achieved remarkable success in various domains, yet it often relies
on carefully designed programmatic reward functions to guide agent behavior. Designing such reward
functions can be challenging and may not generalize well across different tasks. To address this
limitation, we leverage the rich world knowledge contained in pretrained video diffusion models to
provide goal-driven reward signals for RL agents without ad-hoc design of reward. Our key idea is to
exploit off-the-shelf video diffusion models pretrained on large-scale video datasets as informative
reward functions in terms of video-level and frame-level goals. For video-level rewards, we first
finetune a pretrained video diffusion model on domain-specific datasets and then employ its video
encoder to evaluate the alignment between the latent representations of agent's trajectories and the
generated goal videos. To enable more fine-grained goal-achievement, we derive a frame-level goal by
identifying the most relevant frame from the generated video using CLIP, which serves as the goal
state. We then employ a learned forward-backward representation that represents the probability of
visiting the goal state from a given state-action pair as frame-level reward, promoting more
coherent and goal-driven trajectories. Experiments on Meta-World and Distracting Control Suite
demonstrate the effectiveness of our approach.

