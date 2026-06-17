---
doc_type: short
full_text: sources/0631 - OmniRetarget - Interaction-Preserving Data Generation for Humanoid Whole-Body Loco-Manipulation and Scene Interaction.md
---

# 0631. OmniRetarget: Interaction-Preserving Data Generation for Humanoid Whole-Body Loco-Manipulation and Scene Interaction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** OmniRetarget: Interaction-Preserving Data Generation for Humanoid Whole-Body Loco-Manipulation and Scene Interaction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.26633v3
- PDF: https://arxiv.org/pdf/2509.26633v3

## Abstract-backed summary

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

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/0631 - OmniRetarget - Interaction-Preserving Data Generation for Humanoid Whole-Body Loco-Manipulation and Scene Interaction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lujie Yang, Xiaoyu Huang, Zhen Wu, Angjoo Kanazawa, Pieter Abbeel, Carmelo Sferrazza, C. Karen Liu, Rocky Duan, Guanya Shi

