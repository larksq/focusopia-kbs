---
doc_type: source
venue: ICRA 2026
paper_index: 747
---

# 0747. Vi-TacMan: Articulated Object Manipulation Via Vision and Touch

## Provenance

- arXiv: http://arxiv.org/abs/2510.06339v3
- PDF: https://arxiv.org/pdf/2510.06339v3
- Authors: Leiyao Cui, Zihang Zhao, Sirui Xie, Wenhuan Zhang, Zhi Han, Yixin Zhu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0747 - Vi-TacMan - Articulated Object Manipulation Via Vision and Touch]]

## Concepts

- [[concepts/autonomous-systems|Autonomous Systems]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]

## Abstract

Autonomous manipulation of articulated objects remains a fundamental challenge for robots in human
environments. Vision-based methods can infer hidden kinematics but can yield imprecise estimates on
unfamiliar objects. Tactile approaches achieve robust control through contact feedback but require
accurate initialization. This suggests a natural synergy: vision for global guidance, touch for
local precision. Yet no framework systematically exploits this complementarity for generalized
articulated manipulation. Here we present Vi-TacMan, which uses vision to propose grasps and coarse
directions that seed a tactile controller for precise execution. By incorporating surface normals as
geometric priors and modeling directions via von Mises-Fisher distributions, our approach achieves
significant gains over baselines (all p<0.0001). Critically, manipulation succeeds without explicit
kinematic models -- the tactile controller refines coarse visual estimates through real-time contact
regulation. Tests on more than 50,000 simulated and diverse real-world objects confirm robust
cross-category generalization. This work establishes that coarse visual cues suffice for reliable
manipulation when coupled with tactile feedback, offering a scalable paradigm for autonomous systems
in unstructured environments.

