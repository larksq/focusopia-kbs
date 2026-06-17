---
doc_type: short
full_text: sources/3712 - RehearseVLA - Simulated Post-Training for VLAs with Physically-Consistent World Model.md
---

# 3712. RehearseVLA: Simulated Post-Training for VLAs with Physically-Consistent World Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** RehearseVLA: Simulated Post-Training for VLAs with Physically-Consistent World Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_RehearseVLA_Simulated_Post-Training_for_VLAs_with_Physically-Consistent_World_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_RehearseVLA_Simulated_Post-Training_for_VLAs_with_Physically-Consistent_World_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models trained via imitation learning suffer from significant
performance degradation in data-scarce scenarios due to their reliance on large-scale demonstration
datasets. Although reinforcement learning (RL)-based post-training has proven effective in
addressing data scarcity, its application to VLA models is hindered by the non-resettable nature of
real-world environments. This limitation is particularly critical in high-risk domains such as
industrial automation, where interactions often induce state changes that are costly or infeasible
to revert. Furthermore, existing VLA approaches lack a reliable mechanism for detecting task
completion, leading to redundant actions that reduce overall task success rates. To address these
challenges, we propose RehearseVLA, an RL-based post-training framework that replaces physical
interaction with a low-cost world model-based virtual simulator. RehearseVLA consists of two key
components: (1) a physically-consistent world simulator that generates temporally consistent future
visual observations, and (2) a vision-language model (VLM)-guided instant reflector that provides
continuous reward signals and predicts action termination. This simulated environment enables VLA
models to safely explore and generalize beyond their initial imitation learning distribution. Our
method achieves notable performance gains with as few as five expert demonstrations per task.
Experiments on complex robotic manipulation tasks demonstrate that RehearseVLA effectively overcomes
the data inefficiency, safety constraints, and inefficient execution of conventional VLA models that
rely on real-world interaction, offering a practical and scalable solution for post-training in
resource-constrained settings. Our code is available at
https://github.com/iSEE-Laboratory/RehearseVLA.

## Key concepts

- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3712 - RehearseVLA - Simulated Post-Training for VLAs with Physically-Consistent World Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Junjin, Yang, Yandan, Chang, Xinyuan, Chen, Ronghan, Xiong, Feng, Xu, Mu, Zheng, Wei-Shi, Zhang, Qing

