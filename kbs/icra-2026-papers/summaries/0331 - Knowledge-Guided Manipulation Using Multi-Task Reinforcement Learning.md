---
doc_type: short
full_text: sources/0331 - Knowledge-Guided Manipulation Using Multi-Task Reinforcement Learning.md
---

# 0331. Knowledge-Guided Manipulation Using Multi-Task Reinforcement Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Knowledge-Guided Manipulation Using Multi-Task Reinforcement Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.24083v1
- PDF: https://arxiv.org/pdf/2603.24083v1

## Abstract-backed summary

This paper introduces Knowledge Graph based Massively Multi-task Model-based Policy Optimization
(KG-M3PO), a framework for multi-task robotic manipulation in partially observable settings that
unifies Perception, Knowledge, and Policy. The method augments egocentric vision with an online 3D
scene graph that grounds open-vocabulary detections into a metric, relational representation. A
dynamic-relation mechanism updates spatial, containment, and affordance edges at every step, and a
graph neural encoder is trained end-to-end through the RL objective so that relational features are
shaped directly by control performance. Multiple observation modalities (visual, proprioceptive,
linguistic, and graph-based) are encoded into a shared latent space, upon which the RL agent
operates to drive the control loop. The policy conditions on lightweight graph queries alongside
visual and proprioceptive inputs, yielding a compact, semantically informed state for decision
making. Experiments on a suite of manipulation tasks with occlusions, distractors, and layout shifts
demonstrate consistent gains over strong baselines: the knowledge-conditioned agent achieves higher
success rates, improved sample efficiency, and stronger generalization to novel objects and unseen
scene configurations. These results support the premise that structured, continuously maintained
world knowledge is a powerful inductive bias for scalable, generalizable manipulation: when the
knowledge module participates in the RL computation graph, relational representations align with
control, enabling robust long-horizon behavior under partial observability.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0331 - Knowledge-Guided Manipulation Using Multi-Task Reinforcement Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Aditya Narendra, Mukhammadrizo Maribjonov, Dmitry Makarov, Dmitry Yudin, Aleksandr Panov

