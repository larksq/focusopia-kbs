---
doc_type: short
full_text: sources/0976 - Preference-Conditioned Reinforcement Learning for Space-Time Efficient Online 3D Bin Packing.md
---

# 0976. Preference-Conditioned Reinforcement Learning for Space-Time Efficient Online 3D Bin Packing

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Preference-Conditioned Reinforcement Learning for Space-Time Efficient Online 3D Bin Packing
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07800v1
- PDF: https://arxiv.org/pdf/2603.07800v1

## Abstract-backed summary

Robotic bin packing is widely deployed in warehouse automation, with current systems achieving
robust performance through heuristic and learning-based strategies. These systems must balance
compact placement with rapid execution, where selecting alternative items or reorienting them can
improve space utilization but introduce additional time. We propose a selection-based formulation
that explicitly reasons over this trade-off: at each step, the robot evaluates multiple candidate
actions, weighing expected packing benefit against estimated operational time. This enables
time-aware strategies that selectively accept increased operational time when it yields meaningful
spatial improvements. Our method, STEP (Space-Time Efficient Packing), uses a
preference-conditioned, Transformer-based reinforcement learning policy, and allows generalization
across candidate set sizes and integration with standard placement modules. It achieves a 44%
reduction in operational time without compromising packing density. Additional material is available
at https://step-packing.github.io.

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/systems-must|Systems Must]]

## Source note

- [[sources/0976 - Preference-Conditioned Reinforcement Learning for Space-Time Efficient Online 3D Bin Packing]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Nikita Sarawgi, Omey M. Manyar, Fan Wang, Thinh H. Nguyen, Daniel Seita, Satyandra K. Gupta

