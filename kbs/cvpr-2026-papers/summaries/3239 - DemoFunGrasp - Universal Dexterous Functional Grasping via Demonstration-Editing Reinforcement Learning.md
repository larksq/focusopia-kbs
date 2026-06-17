---
doc_type: short
full_text: sources/3239 - DemoFunGrasp - Universal Dexterous Functional Grasping via Demonstration-Editing Reinforcement Learning.md
---

# 3239. DemoFunGrasp: Universal Dexterous Functional Grasping via Demonstration-Editing Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** DemoFunGrasp: Universal Dexterous Functional Grasping via Demonstration-Editing Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_DemoFunGrasp_Universal_Dexterous_Functional_Grasping_via_Demonstration-Editing_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_DemoFunGrasp_Universal_Dexterous_Functional_Grasping_via_Demonstration-Editing_Reinforcement_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement learning (RL) has achieved great success in dexterous grasping, significantly
improving grasp performance and generalization from simulation to the real world. However,
fine-grained functional grasping, which is essential for downstream manipulation tasks, remains
underexplored and faces several challenges: the complexity of specifying goals and reward functions
for functional grasps across diverse objects, the difficulty of multi-task RL exploration, and the
challenge of sim-to-real transfer. In this work, we propose DemoFunGrasp for universal dexterous
functional grasping. We factorize functional grasping conditions into two complementary components
-- grasping style and affordance -- and integrate them into an RL framework that can learn to grasp
any object with any functional grasping condition. To address the multi-task optimization challenge,
we leverage a single grasping demonstration and reformulate the RL problem as one-step demonstration
editing, substantially enhancing sample efficiency and performance.Experimental results in both
simulation and the real world show that DemoFunGrasp generalizes to unseen combinations of objects,
affordances, and grasping styles, outperforming baselines in both success rate and functional
grasping accuracy. In addition to strong sim-to-real capability, by incorporating a vision-language
model (VLM) for planning, our system achieves autonomous instruction-following grasp execution.

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3239 - DemoFunGrasp - Universal Dexterous Functional Grasping via Demonstration-Editing Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mao, Chuan, Yuan, Haoqi, Huang, Ziye, Xu, Chaoyi, Ma, Kai, Lu, Zongqing

