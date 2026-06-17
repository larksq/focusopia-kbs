---
doc_type: short
full_text: sources/0640 - EE-RL - Vision Language Guided Reinforcement Learning with Explorer and Expert model for End-to-End Autonomous Driving.md
---

# 0640. EE-RL: Vision Language Guided Reinforcement Learning with Explorer and Expert model for End-to-End Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** EE-RL: Vision Language Guided Reinforcement Learning with Explorer and Expert model for End-to-End Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_EE-RL_Vision_Language_Guided_Reinforcement_Learning_with_Explorer_and_Expert_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_EE-RL_Vision_Language_Guided_Reinforcement_Learning_with_Explorer_and_Expert_CVPR_2026_paper.pdf

## Abstract-backed summary

End-to-end driving frameworks, which directly map raw sensor data to vehicle control commands, have
shown remarkable potential. However, their performance often deteriorates in sparse-critical
scenarios, where rare but safety-sensitive events occur. To address this problem, we propose
Explorer-Expert Reinforcement Learning (EE-RL), a novel end-to-end framework that integrates an
RL-based explorer, a fine-tuned vision-language model (VLM)-based expert, and a dual replay buffer.
EE-RL adopts a collaborative learning strategy in which an explorer and two experts jointly generate
experiences from regular driving scenarios to guide policy learning. As training progresses, one of
the VLMs focuses on reasoning about sparse-critical scenarios, thereby enhancing learning efficiency
and policy optimization in both scenarios. Additionally, the StateHash algorithm is designed to
separately measure RGB image similarity and vehicle kinematic similarity, thereby skipping
unnecessary VLM reasoning and enabling denser, more effective expert experience generation.
Experiments on the CARLA Leaderboard demonstrate that EE-RL significantly outperforms
state-of-the-art (SOTA) baselines, achieving +19.82% and +20.98% improvements in driving and
infraction scores on Town03, respectively. The EE-RL further achieves 0% accident probability for
red-light running and an average driving score of 80.09 in Town05-06, demonstrating robustness,
generalizability, and the capability to handle sparse-critical scenarios.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0640 - EE-RL - Vision Language Guided Reinforcement Learning with Explorer and Expert model for End-to-End Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Xiaolong, Yang, Lan, Li, Ruyang, Fang, Shan, Liu, Yang, Zhao, Xiangmo

