---
doc_type: short
full_text: sources/1351 - SRPO - Self-Referential Policy Optimization for Vision-Language-Action Models.md
---

# 1351. SRPO: Self-Referential Policy Optimization for Vision-Language-Action Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SRPO: Self-Referential Policy Optimization for Vision-Language-Action Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fei_SRPO_Self-Referential_Policy_Optimization_for_Vision-Language-Action_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fei_SRPO_Self-Referential_Policy_Optimization_for_Vision-Language-Action_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models excel in robotic manipulation but are constrained by their heavy
reliance on expert demonstrations, leading to demonstration bias and limiting performance.
Reinforcement learning (RL) is a vital post-training strategy to overcome these limits, yet current
VLA-RL methods, including group-based optimization approaches, are crippled by severe reward
sparsity. Relying on binary success indicators wastes valuable information in failed trajectories,
resulting in low training efficiency. To solve this, we propose Self-Referential Policy Optimization
(SRPO), a novel VLA-RL framework. SRPO eliminates the need for external demonstrations or manual
reward engineering by leveraging the model's own successful trajectories, generated within the
current training batch, as a self-reference. This allows us to assign a progress-wise reward to
failed attempts. A core innovation is the use of Latent World Representations to measure behavioral
progress robustly. Instead of relying on raw pixels or requiring domain-specific fine-tuning, we
utilize the compressed, transferable encodings from a world model's latent space. These
representations naturally capture progress patterns across environments, enabling accurate,
generalized trajectory comparison. Empirical evaluations on the LIBERO benchmark demonstrate SRPO's
efficiency and effectiveness. Starting from a supervised baseline with 48.9% success, SRPO achieves
a new state-of-the-art success rate of 99.2% in just 200 RL steps, representing a 103% relative
improvement without any extra supervision. Furthermore, SRPO shows substantial robustness, achieving
a 167% performance improvement on the LIBERO-Plus benchmark.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1351 - SRPO - Self-Referential Policy Optimization for Vision-Language-Action Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fei, Senyu, Wang, Siyin, Ji, Li, Li, Ao, Zhang, Shiduo, Liu, Liming, Hou, Jinlong, Gong, Jingjing, Zhao, Xianzhong, Qiu, Xipeng

