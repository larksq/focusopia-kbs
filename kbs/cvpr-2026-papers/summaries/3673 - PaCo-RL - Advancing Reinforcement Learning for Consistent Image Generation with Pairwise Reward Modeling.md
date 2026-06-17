---
doc_type: short
full_text: sources/3673 - PaCo-RL - Advancing Reinforcement Learning for Consistent Image Generation with Pairwise Reward Modeling.md
---

# 3673. PaCo-RL: Advancing Reinforcement Learning for Consistent Image Generation with Pairwise Reward Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** PaCo-RL: Advancing Reinforcement Learning for Consistent Image Generation with Pairwise Reward Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ping_PaCo-RL_Advancing_Reinforcement_Learning_for_Consistent_Image_Generation_with_Pairwise_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ping_PaCo-RL_Advancing_Reinforcement_Learning_for_Consistent_Image_Generation_with_Pairwise_CVPR_2026_paper.pdf

## Abstract-backed summary

Consistent image generation requires faithfully preserving identities, styles, and logical coherence
across multiple images,which is essential for applications such as storytelling and character
design.Supervised training approaches struggle with this task due to the lack of large-scale
datasets capturing visual consistency and the complexity of modeling human perceptual preferences.In
this paper, we argue that reinforcement learning (RL) offers a promising alternative by enabling
models to learn complex and subjective visual criteria in a data-free manner.To achieve this, we
introduce PaCo-RL, a comprehensive framework that combines a specialized consistency reward model
with an efficient RL algorithm.The first component, PaCo-Reward, is a pairwise consistency evaluator
trained on a large-scale dataset constructed via automated sub-figure pairing.It evaluates
consistency through a generative, autoregressive scoring mechanism enhanced by task-aware
instructions and CoT reasons.The second component, PaCo-GRPO,leverages a novel resolution-decoupled
optimization strategy to substantially reduce RL cost,alongside a log-tamed multi-reward aggregation
mechanism that ensures balanced and stable reward optimization.Extensive experiments across the two
representative subtasks show that PaCo-Reward significantly improves alignment with human
perceptions of visual consistency,and PaCo-GRPO achieves state-of-the-art consistency performance
with improved training efficiency and stability.Together, these results highlight the promise of
PaCo-RL as a practical and scalable solution for consistent image generation.We will release the
code, dataset, and models.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3673 - PaCo-RL - Advancing Reinforcement Learning for Consistent Image Generation with Pairwise Reward Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ping, Bowen, Jia, Chengyou, Luo, Minnan, Xia, Changliang, Shen, Xin, Dang, Zhuohang, Qian, Hangwei

