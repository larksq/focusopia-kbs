---
doc_type: short
full_text: sources/2442 - Incentivizing Generative Zero-Shot Learning via Outcome-Reward Reinforcement Learning with Visual Cues.md
---

# 2442. Incentivizing Generative Zero-Shot Learning via Outcome-Reward Reinforcement Learning with Visual Cues

**Source type:** CVPR 2026 accepted paper
**Paper title:** Incentivizing Generative Zero-Shot Learning via Outcome-Reward Reinforcement Learning with Visual Cues
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hou_Incentivizing_Generative_Zero-Shot_Learning_via_Outcome-Reward_Reinforcement_Learning_with_Visual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hou_Incentivizing_Generative_Zero-Shot_Learning_via_Outcome-Reward_Reinforcement_Learning_with_Visual_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in zero-shot learning (ZSL) have demonstrated the potential of generative models.
Typically, generative ZSL synthesizes visual features conditioned on semantic prototypes to model
the data distribution of unseen classes, followed by training a classifier on the synthesized data.
However, the synthesized features often remain task-agnostic, leading to degraded performance.
Moreover, inferring a faithful distribution from semantic prototypes alone is insufficient for
classes that are semantically similar but visually distinct. To address these and advance ZSL, we
propose RLVC, an outcome-reward reinforcement learning RL framework with visual cues for generative
ZSL. At its core, RL empowers the generative model to self-evolve, implicitly enhancing its
generation capability. In particular, RLVC updates the generative model using an outcome-based
reward, encouraging the synthesis of task-relevant features. Furthermore, we introduce class-wise
visual cues that (i) align synthesized features with visual prototypes and (ii) stabilize the RL
training updates. For the training process, we present a novel cold-start strategy. Comprehensive
experiments and analyses on three prevalent ZSL benchmarks demonstrate that RLVC achieves
state-of-the-art results with a 4.7% gain.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2442 - Incentivizing Generative Zero-Shot Learning via Outcome-Reward Reinforcement Learning with Visual Cues]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hou, Wenjin, Sun, Xiaoxiao, Fan, Hehe

