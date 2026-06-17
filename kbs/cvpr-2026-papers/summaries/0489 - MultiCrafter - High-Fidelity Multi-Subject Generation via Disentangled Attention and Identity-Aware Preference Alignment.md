---
doc_type: short
full_text: sources/0489 - MultiCrafter - High-Fidelity Multi-Subject Generation via Disentangled Attention and Identity-Aware Preference Alignment.md
---

# 0489. MultiCrafter: High-Fidelity Multi-Subject Generation via Disentangled Attention and Identity-Aware Preference Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** MultiCrafter: High-Fidelity Multi-Subject Generation via Disentangled Attention and Identity-Aware Preference Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_MultiCrafter_High-Fidelity_Multi-Subject_Generation_via_Disentangled_Attention_and_Identity-Aware_Preference_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_MultiCrafter_High-Fidelity_Multi-Subject_Generation_via_Disentangled_Attention_and_Identity-Aware_Preference_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-subject image generation aims to synthesize user-provided subjects in a single image while
preserving subject fidelity, ensuring prompt consistency, and aligning with human aesthetic
preferences. Existing In-Context-Learning based methods are limited by their highly coupled training
paradigm. These methods attempt to achieve both high subject fidelity and multi-dimensional human
preference alignment within a single training stage, relying on a single, indirect reconstruction
loss, which is difficult to simultaneously satisfy both these goals. To address this, we propose
MultiCrafter, a framework that decouples this task into two distinct training stages. First, in a
pre-training stage, we introduce an explicit positional supervision mechanism that effectively
resolves attention bleeding and drastically enhances subject fidelity. Second, in a post-training
stage, we propose Identity-Preserving Preference Optimization, a novel online reinforcement learning
framework. We feature a scoring mechanism to accurately assess multi-subject fidelity based on the
Hungarian matching algorithm, which allows the model to optimize for aesthetics and prompt alignment
while ensuring subject fidelity achieved in the first stage. Experiments validate that our
decoupling framework significantly improves subject fidelity while aligning with human preferences
better.

## Key concepts

- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0489 - MultiCrafter - High-Fidelity Multi-Subject Generation via Disentangled Attention and Identity-Aware Preference Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Tao, Jiang, Yibo, Lu, Yehao, Wang, Zhizhong, Huang, Zeyi, Qin, Zequn, Li, Xi

