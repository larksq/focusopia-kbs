---
doc_type: short
full_text: sources/2635 - Parameter-efficient Continual Learning for Enhancing Plasticity without Forgetting under Limited Model Capacity.md
---

# 2635. Parameter-efficient Continual Learning for Enhancing Plasticity without Forgetting under Limited Model Capacity

**Source type:** CVPR 2026 accepted paper
**Paper title:** Parameter-efficient Continual Learning for Enhancing Plasticity without Forgetting under Limited Model Capacity
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Parameter-efficient_Continual_Learning_for_Enhancing_Plasticity_without_Forgetting_under_Limited_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Parameter-efficient_Continual_Learning_for_Enhancing_Plasticity_without_Forgetting_under_Limited_CVPR_2026_paper.pdf

## Abstract-backed summary

Avoiding catastrophic forgetting for previous tasks and maintaining model plasticity to support new
tasks are two critical objectives of continual learning. However, existing methods usually neglect
one of the two aspects and fail to support long task sequences with satisfactory performance,
especially in resource-constrained scenarios in which the size of the model is limited. This work
proposes GRAPA, a parameter-efficient continual learning method that well balances stability and
plasticity of the model to handle long task sequences with diverse complexities. GRAPA enhances
model plasticity without sacrificing stability with two novel designs. First, a gradient-guided
parameter reuse strategy is proposed to make full use of frozen parameters while ensuring that no
task interference is introduced. Second, a reinforcement-learning-based parameter allocation is
designed to enable the model to adapt to the current task on top of reused parameters while
preserving maximal model capacity for future tasks. Experiments on multiple task sequences composed
of various datasets demonstrate that GRAPA lifts mean task accuracy by up to 7.67%, with up to
14.92% gains on subsequent complex tasks, reflecting GRAPA's superior plasticity.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]

## Source note

- [[sources/2635 - Parameter-efficient Continual Learning for Enhancing Plasticity without Forgetting under Limited Model Capacity]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yitian, Zhang, Shigeng, Liu, Xuan, Lu, Mingming, Chen, Kai, Zhu, Hongye, Chen, Xinning

