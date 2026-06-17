---
doc_type: short
full_text: sources/0446 - CAIMAN - Causal Action Influence Detection for Sample-Efficient Loco-Manipulation.md
---

# 0446. CAIMAN: Causal Action Influence Detection for Sample-Efficient Loco-Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CAIMAN: Causal Action Influence Detection for Sample-Efficient Loco-Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2502.00835v4
- PDF: https://arxiv.org/pdf/2502.00835v4

## Abstract-backed summary

Enabling legged robots to perform non-prehensile loco-manipulation is crucial for enhancing their
versatility. Learning behaviors such as whole-body object pushing often requires sophisticated
planning strategies or extensive task-specific reward shaping, especially in unstructured
environments. In this work, we present CAIMAN, a practical reinforcement learning framework that
encourages the agent to gain control over other entities in the environment. CAIMAN leverages causal
action influence as an intrinsic motivation objective, allowing legged robots to efficiently acquire
object pushing skills even under sparse task rewards. We employ a hierarchical control strategy,
combining a low-level locomotion module with a high-level policy that generates task-relevant
velocity commands and is trained to maximize the intrinsic reward. To estimate causal action
influence, we learn the dynamics of the environment by integrating a kinematic prior with data
collected during training. We empirically demonstrate CAIMAN's superior sample efficiency and
adaptability to diverse scenarios in simulation, as well as its successful transfer to real-world
systems without further fine-tuning. A video demo is available at
https://www.youtube.com/watch?v=dNyvT04Cqaw.

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/manipulation-requires|Manipulation Requires]]
- [[concepts/manipulation-skills|Manipulation Skills]]
- [[concepts/manipulation-this|Manipulation This]]

## Source note

- [[sources/0446 - CAIMAN - Causal Action Influence Detection for Sample-Efficient Loco-Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuanchen Yuan, Jin Cheng, Núria Armengol Urpí, Stelian Coros

