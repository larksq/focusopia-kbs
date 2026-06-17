---
doc_type: source
venue: CVPR 2026
paper_index: 286
---

# 0286. Dejavu: Towards Experience Feedback Learning for Embodied Intelligence

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Dejavu_Towards_Experience_Feedback_Learning_for_Embodied_Intelligence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Dejavu_Towards_Experience_Feedback_Learning_for_Embodied_Intelligence_CVPR_2026_paper.pdf
- Authors: Wu, Shaokai, Ji, Yanbiao, Li, Qiuchang, Zhang, Zhiyi, He, Qichen, Xie, Wenyuan, Zhang, Guodong, Bayramli, Bayram, Ding, Yue, Lu, Hongtao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0286 - Dejavu - Towards Experience Feedback Learning for Embodied Intelligence]]

## Concepts

- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Embodied agents face a fundamental limitation: once deployed in real-world environments, they cannot
easily acquire new knowledge to improve task performance. In this paper, we propose Dejavu, a
general post-deployment learning framework that augments a frozen Vision-Language-Action (VLA)
policy with retrieved execution memories through an Experience Feedback Network (EFN). EFN
identifies contextually relevant prior action experiences and conditions action prediction on the
retrieved guidance. We train EFN with reinforcement learning and semantic similarity rewards,
encouraging the predicted actions to align with past behaviors under the current observation. During
deployment, EFN continually expands its memory with new trajectories, enabling the agent to exhibit
"learning from experience." Experiments across diverse embodied tasks show that EFN improves
adaptability, robustness, and success rates over frozen baselines. Our Project Page is
https://dejavu2025.github.io/.

