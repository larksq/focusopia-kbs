---
doc_type: short
full_text: sources/0043 - Beyond Mimicry - Learning Whole-Body Human-Humanoid Interaction from Human-Human Demonstrations.md
---

# 0043. Beyond Mimicry: Learning Whole-Body Human-Humanoid Interaction from Human-Human Demonstrations

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Mimicry: Learning Whole-Body Human-Humanoid Interaction from Human-Human Demonstrations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Beyond_Mimicry_Learning_Whole-Body_Human-Humanoid_Interaction_from_Human-Human_Demonstrations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Beyond_Mimicry_Learning_Whole-Body_Human-Humanoid_Interaction_from_Human-Human_Demonstrations_CVPR_2026_paper.pdf

## Abstract-backed summary

Enabling humanoid robots to physically interact with humans is a critical frontier, but progress is
hindered by the scarcity of high-quality Human-Humanoid Interaction (HHoI) data. While leveraging
abundant Human-Human Interaction (HHI) data presents a scalable alternative, we first demonstrate
that standard retargeting fails by breaking the essential contacts. We address this with PAIR
(Physics-Aware Interaction Retargeting), a contact-centric, two-stage pipeline that preserves
contact semantics across morphology differences to generate physically consistent HHoI data.This
high-quality data, however, exposes a second failure: conventional imitation learning policies
merely mimic trajectories and lack interactive understanding. We therefore introduce D-STAR
(Decoupled Spatio-Temporal Action Reasoner), a hierarchical policy that disentangles when to act
from where to act. In D-STAR, Phase Attention (when) and a Multi-Scale Spatial module (where) are
fused by the diffusion head to produce synchronized whole-body behaviors beyond mimicry.By
decoupling these reasoning streams, our model learns robust temporal phases without being distracted
by spatial noise, leading to responsive, synchronized collaboration. We validate our framework
through extensive and rigorous simulations, demonstrating significant performance gains over
baseline approaches and a complete, effective pipeline for learning complex whole-body interactions
from HHI data.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/0043 - Beyond Mimicry - Learning Whole-Body Human-Humanoid Interaction from Human-Human Demonstrations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Wei-Jin, Zhang, Yue-Yi, Wei, Yi-Lin, Xia, Zhi-Wei, Tan, Juantao, Li, Yuan-Ming, Zhao, Zhilin, Zheng, Wei-Shi

