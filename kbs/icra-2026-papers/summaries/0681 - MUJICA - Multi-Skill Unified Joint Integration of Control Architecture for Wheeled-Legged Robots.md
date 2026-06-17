---
doc_type: short
full_text: sources/0681 - MUJICA - Multi-Skill Unified Joint Integration of Control Architecture for Wheeled-Legged Robots.md
---

# 0681. MUJICA: Multi-Skill Unified Joint Integration of Control Architecture for Wheeled-Legged Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MUJICA: Multi-Skill Unified Joint Integration of Control Architecture for Wheeled-Legged Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.13058v1
- PDF: https://arxiv.org/pdf/2605.13058v1

## Abstract-backed summary

Wheeled-legged robots hold promise for traversing complex terrains and offer superior mobility
compared to legged robots. However, wheeled-legged robots must effectively balance both wheeled
driving and legged control. Furthermore, due to noisy proprioceptive sensing and real-world motor
constraints, realizing robust and adaptive locomotion at peak performance of motors remains
challenging. We propose the Multi-skill Unified Joint Integration of Control Architecture (MUJICA),
a unified, fully proprioceptive control framework for wheeled-legged robots that integrates diverse
low-level skills-including omnidirectional moving, high platform climbing, and fall recovery-within
a single policy. All skills, distinguished by unique indicator variables, are trained jointly with
accurate DC-motor constraint modeling. Additionally, a high-level skill selector is learned to
dynamically choose the optimal skill based solely on proprioceptions, enabling adaptive responses to
the surrounding environment. Therefore, MUJICA enhances sim-to-real robustness and enables seamless
transitions across diverse locomotion modes, facilitating autonomous adjustment to the environment.
We validate our framework in both simulation and real-world experiments on the Unitree Go2-W robot,
demonstrating significant improvements in adaptability and task success in unstructured
environments.

## Key concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/enables-robots|Enables Robots]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/robots-must|Robots Must]]

## Source note

- [[sources/0681 - MUJICA - Multi-Skill Unified Joint Integration of Control Architecture for Wheeled-Legged Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuqi Li, Peng Zhai, Yueqi Zhang, Xiaoyi Wei, Quancheng Qian, Zhengxu He, Qianxiang Yu, Lihua Zhang

