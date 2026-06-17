---
doc_type: short
full_text: sources/1108 - MedLoc-R1 - Performance-Aware Curriculum Reward Scheduling for GRPO-Based Medical Visual Grounding.md
---

# 1108. MedLoc-R1: Performance-Aware Curriculum Reward Scheduling for GRPO-Based Medical Visual Grounding

**Source type:** CVPR 2026 accepted paper
**Paper title:** MedLoc-R1: Performance-Aware Curriculum Reward Scheduling for GRPO-Based Medical Visual Grounding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_MedLoc-R1_Performance-Aware_Curriculum_Reward_Scheduling_for_GRPO-Based_Medical_Visual_Grounding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_MedLoc-R1_Performance-Aware_Curriculum_Reward_Scheduling_for_GRPO-Based_Medical_Visual_Grounding_CVPR_2026_paper.pdf

## Abstract-backed summary

Medical visual grounding serves as a crucial foundation for fine-grained multimodal reasoning and
interpretable clinical decision support. Despite recent advances in reinforcement learning (RL) for
grounding tasks, existing approaches such as Group Relative Policy Optimization (GRPO) suffer from
severe reward sparsity when directly applied to medical images, primarily due to the inherent
difficulty of localizing small or ambiguous regions of interest, which is further exacerbated by the
rigid and suboptimal nature of fixed IoU-based reward schemes in RL. This leads to vanishing policy
gradients and stagnated optimization, particularly during early training. To address this challenge,
we propose MedLoc-R1, a performance-aware reward scheduling framework that progressively tightens
the reward criterion in accordance with model readiness. MedLoc-R1 introduces a sliding-window
performance tracker and a multi-condition update rule that automatically adjust the reward schedule
from dense, easily obtainable signals to stricter, fine-grained localization requirements, while
preserving the favorable properties of GRPO without introducing auxiliary networks or additional
gradient paths. Experiments on three medical visual grounding benchmarks demonstrate that MedLoc-R1
consistently improves both localization accuracy and training stability over GRPO-based baselines.
Our framework offers a general, lightweight, and effective solution for RL-based grounding in
high-stakes medical applications. Code and checkpoints will be released after acceptance.

## Key concepts

- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1108 - MedLoc-R1 - Performance-Aware Curriculum Reward Scheduling for GRPO-Based Medical Visual Grounding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Guangjing, Qin, Ziyuan, Zhang, Chaoran, Du, Chenlin, Wang, Jinglin, Sun, Wanran, Zhang, Zhenyu, Ji, Bing, Lao, Qicheng

