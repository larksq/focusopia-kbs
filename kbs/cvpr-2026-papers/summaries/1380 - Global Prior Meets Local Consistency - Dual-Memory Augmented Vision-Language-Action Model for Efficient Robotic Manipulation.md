---
doc_type: short
full_text: sources/1380 - Global Prior Meets Local Consistency - Dual-Memory Augmented Vision-Language-Action Model for Efficient Robotic Manipulation.md
---

# 1380. Global Prior Meets Local Consistency: Dual-Memory Augmented Vision-Language-Action Model for Efficient Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Global Prior Meets Local Consistency: Dual-Memory Augmented Vision-Language-Action Model for Efficient Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Global_Prior_Meets_Local_Consistency_Dual-Memory_Augmented_Vision-Language-Action_Model_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Global_Prior_Meets_Local_Consistency_Dual-Memory_Augmented_Vision-Language-Action_Model_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Hierarchical Vision-Language-Action (VLA) models have rapidly become a dominant paradigm for robotic
manipulation. It typically comprising a Vision-Language backbone for perception and understanding,
together with a generative policy for action generation. However, its performance is increasingly
bottlenecked by the action generation proceess. (i) Low inference efficiency. A pronounced
distributional gap between isotropic noise priors and target action distributions, which increases
denoising steps and the incidence of infeasible samples. (ii) Poor robustness. Existing policies
condition solely on the current observation, neglecting the constraint of history sequence and thus
lacking awareness of task progress and temporal consistency. To address these issues, we introduce
OptimusVLA, a dual-memory VLA framework with Global Prior Memory (GPM) and Local Consistency Memory
(LCM). GPM replaces Gaussian noise with task-level priors retrieved from semantically similar
trajectories, thereby shortening the generative path and reducing the umber of function evaluations
(NFE). LCM dynamically models executed action sequence to infer task progress and injects a learned
consistency constraint that enforces temporal coherence and smoothness of trajectory. Across three
simulation benchmarks, OptimusVLA consistently outperforms strong baselines: it achieves 98.6%
average success rate on LIBERO, improves over pi_0 by 13.5% on CALVIN, and attains 38% average
success rate on RoboTwin 2.0 Hard. In Real-World evaluation, OptimusVLA ranks best on Generalization
and Long-horizon suites, surpassing pi_0 by 42.9% and 52.4%, respectively, while delivering 2.9x
inference speedup.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1380 - Global Prior Meets Local Consistency - Dual-Memory Augmented Vision-Language-Action Model for Efficient Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zaijing, Hu, Bing, Shao, Rui, Chen, Gongwei, Jiang, Dongmei, Xie, Pengwei, Hao, Jianye, Nie, Liqiang

