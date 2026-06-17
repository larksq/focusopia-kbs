---
doc_type: short
full_text: sources/3659 - Structural Action Transformer for 3D Dexterous Manipulation.md
---

# 3659. Structural Action Transformer for 3D Dexterous Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Structural Action Transformer for 3D Dexterous Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lei_Structural_Action_Transformer_for_3D_Dexterous_Manipulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lei_Structural_Action_Transformer_for_3D_Dexterous_Manipulation_CVPR_2026_paper.pdf

## Abstract-backed summary

Achieving human-level dexterity in robots via imitation learning from heterogeneous datasets is
hindered by the challenge of cross-embodiment skill transfer, particularly for high-DoF robotic
hands. Existing methods, often relying on 2D observations and temporal-centric action
representation, struggle to capture 3D spatial relations and fail to handle embodiment
heterogeneity. This paper proposes the Structural Action Transformer (SAT), a new 3D dexterous
manipulation policy that challenges this paradigm by introducing a structural-centric perspective.
We reframe each action chunk not as a temporal sequence, but as a variable-length, unordered
sequence of joint-wise trajectories. This structural formulation allows a Transformer to natively
handle heterogeneous embodiments, treating the joint count as a variable sequence length. To encode
structural priors and resolve ambiguity, we introduce an Embodied Joint Codebook that embeds each
joint's functional role and kinematic properties. Our model learns to generate these trajectories
from 3D point clouds via a continuous-time flow matching objective. We validate our approach by
pre-training on large-scale heterogeneous datasets and fine-tuning on simulation and real-world
dexterous manipulation tasks. Our method consistently outperforms all baselines, demonstrating
superior sample efficiency and effective cross-embodiment skill transfer. This structural-centric
representation offers a new path toward scaling policies for high-DoF, heterogeneous manipulators.

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/3659 - Structural Action Transformer for 3D Dexterous Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lei, Xiaohan, Wang, Min, Weng, Bohong, Zhou, Wengang, Li, Houqiang

