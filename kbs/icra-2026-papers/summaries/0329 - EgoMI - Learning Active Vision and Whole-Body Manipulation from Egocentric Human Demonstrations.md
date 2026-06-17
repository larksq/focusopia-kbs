---
doc_type: short
full_text: sources/0329 - EgoMI - Learning Active Vision and Whole-Body Manipulation from Egocentric Human Demonstrations.md
---

# 0329. EgoMI: Learning Active Vision and Whole-Body Manipulation from Egocentric Human Demonstrations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** EgoMI: Learning Active Vision and Whole-Body Manipulation from Egocentric Human Demonstrations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.00153v2
- PDF: https://arxiv.org/pdf/2511.00153v2

## Abstract-backed summary

Imitation learning from human demonstrations offers a promising approach for robot skill
acquisition, but egocentric human data introduces fundamental challenges due to the embodiment gap.
During manipulation, humans actively coordinate head and hand movements, continuously reposition
their viewpoint and use pre-action visual fixation search strategies to locate relevant objects.
These behaviors create dynamic, task-driven head motions that static robot sensing systems cannot
replicate, leading to a significant distribution shift that degrades policy performance. We present
EgoMI (Egocentric Manipulation Interface), a framework that captures synchronized end-effector and
active head trajectories during manipulation tasks, resulting in data that can be retargeted to
compatible semi-humanoid robot embodiments. To handle rapid and wide-spanning head viewpoint
changes, we introduce a memory-augmented policy that selectively incorporates historical
observations. We evaluate our approach on a bimanual robot equipped with an actuated camera head and
find that policies with explicit head-motion modeling consistently outperform baseline methods.
Results suggest that coordinated hand-eye learning with EgoMI effectively bridges the human-robot
embodiment gap for robust imitation learning on semi-humanoid embodiments. Project page:
https://egocentric-manipulation-interface.github.io

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/0329 - EgoMI - Learning Active Vision and Whole-Body Manipulation from Egocentric Human Demonstrations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Justin Yu, Yide Shentu, Di Wu, Pieter Abbeel, Ken Goldberg, Philipp Wu

