---
doc_type: short
full_text: sources/2456 - AtomicVLA - Unlocking the Potential of Atomic Skill Learning in Robots.md
---

# 2456. AtomicVLA: Unlocking the Potential of Atomic Skill Learning in Robots

**Source type:** CVPR 2026 accepted paper
**Paper title:** AtomicVLA: Unlocking the Potential of Atomic Skill Learning in Robots
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_AtomicVLA_Unlocking_the_Potential_of_Atomic_Skill_Learning_in_Robots_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_AtomicVLA_Unlocking_the_Potential_of_Atomic_Skill_Learning_in_Robots_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in Visual-Language-Action (VLA) models have shown promising potential for robotic
manipulation tasks.However, real-world robotic tasks often involve long-horizon, multi-step
problem-solving and require generalization for continual skill acquisition, extending beyond single
actions or skills. These challenges present significant barriers for existing VLA models, which use
monolithic action decoders trained on aggregated data, resulting in poor scalability.To address
these challenges, we propose AtomicVLA, a unified planning-and-execution framework that jointly
generates task-level plans, atomic skill abstractions, and fine-grained actions. AtomicVLA
constructs a scalable atomic skill library through a Skill-Guided Mixture-of-Experts (SG-MoE), where
each expert specializes in mastering generic yet precise atomic skills. Furthermore, we introduce a
flexible routing encoder that automatically assigns dedicated atomic experts to new skills, enabling
continual learning.We validate our approach through extensive experiments. In simulation, AtomicVLA
outperforms \pi_ 0 by 2.4% on LIBERO, 10% on LIBERO-LONG, and outperforms \pi_ 0 and \pi_ 0.5 by
0.22 and 0.25 in average task length on CALVIN. Additionally, our AtomicVLA consistently surpasses
baselines by 18.3% and 21% in real-world long-horizon tasks and continual learning. These results
highlight the effectiveness of atomic skill abstraction and dynamic expert composition for
long-horizon and lifelong robotic tasks.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2456 - AtomicVLA - Unlocking the Potential of Atomic Skill Learning in Robots]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Likui, Tang, Tao, Zhan, Zhihao, Chen, Xiuwei, Chen, Zisheng, Han, Jianhua, Zhu, Jiangtong, Xu, Pei, Xu, Hang, Wu, Hefeng, Lin, Liang, Liang, Xiaodan

