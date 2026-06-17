---
doc_type: source
venue: ICRA 2026
paper_index: 631
---

# 0631. OmniRetarget: Interaction-Preserving Data Generation for Humanoid Whole-Body Loco-Manipulation and Scene Interaction

## Provenance

- arXiv: http://arxiv.org/abs/2509.26633v3
- PDF: https://arxiv.org/pdf/2509.26633v3
- Authors: Lujie Yang, Xiaoyu Huang, Zhen Wu, Angjoo Kanazawa, Pieter Abbeel, Carmelo Sferrazza, C. Karen Liu, Rocky Duan, Guanya Shi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0631 - OmniRetarget - Interaction-Preserving Data Generation for Humanoid Whole-Body Loco-Manipulation and Scene Interaction]]

## Concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/whole-body|Whole Body]]

## Abstract

A dominant paradigm for teaching humanoid robots complex skills is to retarget human motions as
kinematic references to train reinforcement learning (RL) policies. However, existing retargeting
pipelines often struggle with the significant embodiment gap between humans and robots, producing
physically implausible artifacts like foot-skating and penetration. More importantly, common
retargeting methods neglect the rich human-object and human-environment interactions essential for
expressive locomotion and loco-manipulation. To address this, we introduce OmniRetarget, an
interaction-preserving data generation engine based on an interaction mesh that explicitly models
and preserves the crucial spatial and contact relationships between an agent, the terrain, and
manipulated objects. By minimizing the Laplacian deformation between the human and robot meshes
while enforcing kinematic constraints, OmniRetarget generates kinematically feasible trajectories.
Moreover, preserving task-relevant interactions enables efficient data augmentation, from a single
demonstration to different robot embodiments, terrains, and object configurations. We
comprehensively evaluate OmniRetarget by retargeting motions from OMOMO, LAFAN1, and our in-house
MoCap datasets, generating over 8-hour trajectories that achieve better kinematic constraint
satisfaction and contact preservation than widely used baselines. Such high-quality data enables
proprioceptive RL policies to successfully execute long-horizon (up to 30 seconds) parkour and
loco-manipulation skills on a Unitree G1 humanoid, trained with only 5 reward terms and simple
domain randomization shared by all tasks, without any learning curriculum.

