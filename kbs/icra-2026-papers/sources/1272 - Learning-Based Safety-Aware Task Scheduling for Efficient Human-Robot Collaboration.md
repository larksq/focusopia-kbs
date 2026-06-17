---
doc_type: source
venue: ICRA 2026
paper_index: 1272
---

# 1272. Learning-Based Safety-Aware Task Scheduling for Efficient Human-Robot Collaboration

## Provenance

- arXiv: http://arxiv.org/abs/2512.17560v1
- PDF: https://arxiv.org/pdf/2512.17560v1
- Authors: M. Faroni, A. Spano, A. M. Zanchettin, P. Rocco
- Local PDF: not downloaded

## Linked summary

- [[summaries/1272 - Learning-Based Safety-Aware Task Scheduling for Efficient Human-Robot Collaboration]]

## Concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/does-not|Does Not]]
- [[concepts/robot-collaboration|Robot Collaboration]]
- [[concepts/robot-interaction|Robot Interaction]]

## Abstract

Ensuring human safety in collaborative robotics can compromise efficiency because traditional safety
measures increase robot cycle time when human interaction is frequent. This paper proposes a
safety-aware approach to mitigate efficiency losses without assuming prior knowledge of safety
logic. Using a deep-learning model, the robot learns the relationship between system state and
safety-induced speed reductions based on execution data. Our framework does not explicitly predict
human motions but directly models the interaction effects on robot speed, simplifying implementation
and enhancing generalizability to different safety logics. At runtime, the learned model optimizes
task selection to minimize cycle time while adhering to safety requirements. Experiments on a
pick-and-packaging scenario demonstrated significant reductions in cycle times.

