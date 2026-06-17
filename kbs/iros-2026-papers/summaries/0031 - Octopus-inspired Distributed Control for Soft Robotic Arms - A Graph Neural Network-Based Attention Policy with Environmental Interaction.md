---
doc_type: short
full_text: sources/0031 - Octopus-inspired Distributed Control for Soft Robotic Arms - A Graph Neural Network-Based Attention Policy with Environmental Interaction.md
---

# 0031. Octopus-inspired Distributed Control for Soft Robotic Arms: A Graph Neural Network-Based Attention Policy with Environmental Interaction

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Octopus-inspired Distributed Control for Soft Robotic Arms: A Graph Neural Network-Based Attention Policy with Environmental Interaction
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.10198v1
- PDF: https://arxiv.org/pdf/2603.10198v1

## Abstract-backed summary

This paper proposes SoftGM, an octopus-inspired distributed control architecture for segmented soft
robotic arms that learn to reach targets in contact-rich environments using online obstacle
discovery without relying on global obstacle geometry. SoftGM formulates each arm section as a
cooperative agent and represents the arm-environment interaction as a graph. SoftGM uses a two-stage
graph attention message passing scheme following a Centralised Training Decentralised Execution
(CTDE) paradigm with a centralised critic and decentralised actor. We evaluate SoftGM in a
Cosserat-rod simulator (PyElastica) across three tasks that increase the complexity of the
environment: obstacle-free, structured obstacles, and a wall-with-hole scenario. Compared with six
widely used MARL baselines (IDDPG, IPPO, ISAC, MADDPG, MAPPO, MASAC) under identical information
content and training conditions, SoftGM matches strong CTDE methods in simpler settings and achieves
the best performance in the wall-with-hole task. Robustness tests with observation noise,
single-section actuation failure, and transient disturbances show that SoftGM preserves success
while keeping control effort bounded, indicating resilient coordination driven by selective
contact-relevant information routing.

## Key concepts

- [[concepts/accurate-time-control-while|Accurate Time Control While]]
- [[concepts/adapting-unpredictable-environmental-conditions|Adapting Unpredictable Environmental Conditions]]
- [[concepts/adaptive-force-control-contact|Adaptive Force Control Contact]]
- [[concepts/architecture-segmented-soft|Architecture Segmented Soft]]

## Source note

- [[sources/0031 - Octopus-inspired Distributed Control for Soft Robotic Arms - A Graph Neural Network-Based Attention Policy with Environmental Interaction]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Linxin Hou, Qirui Wu, Zhihang Qin, Yongxin Guo, Cecilia Laschi

