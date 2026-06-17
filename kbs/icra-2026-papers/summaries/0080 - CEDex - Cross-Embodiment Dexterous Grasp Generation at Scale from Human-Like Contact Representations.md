---
doc_type: short
full_text: sources/0080 - CEDex - Cross-Embodiment Dexterous Grasp Generation at Scale from Human-Like Contact Representations.md
---

# 0080. CEDex: Cross-Embodiment Dexterous Grasp Generation at Scale from Human-Like Contact Representations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** CEDex: Cross-Embodiment Dexterous Grasp Generation at Scale from Human-Like Contact Representations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.24661v1
- PDF: https://arxiv.org/pdf/2509.24661v1

## Abstract-backed summary

Cross-embodiment dexterous grasp synthesis refers to adaptively generating and optimizing grasps for
various robotic hands with different morphologies. This capability is crucial for achieving
versatile robotic manipulation in diverse environments and requires substantial amounts of reliable
and diverse grasp data for effective model training and robust generalization. However, existing
approaches either rely on physics-based optimization that lacks human-like kinematic understanding
or require extensive manual data collection processes that are limited to anthropomorphic
structures. In this paper, we propose CEDex, a novel cross-embodiment dexterous grasp synthesis
method at scale that bridges human grasping kinematics and robot kinematics by aligning robot
kinematic models with generated human-like contact representations. Given an object's point cloud
and an arbitrary robotic hand model, CEDex first generates human-like contact representations using
a Conditional Variational Auto-encoder pretrained on human contact data. It then performs kinematic
human contact alignment through topological merging to consolidate multiple human hand parts into
unified robot components, followed by a signed distance field-based grasp optimization with
physics-aware constraints. Using CEDex, we construct the largest cross-embodiment grasp dataset to
date, comprising 500K objects across four gripper types with 20M total grasps. Extensive experiments
show that CEDex outperforms state-of-the-art approaches and our dataset benefits cross-embodiment
grasp learning with high-quality diverse grasps.

## Key concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/cross-embodiment|Cross Embodiment]]
- [[concepts/dexterous-grasping|Dexterous Grasping]]

## Source note

- [[sources/0080 - CEDex - Cross-Embodiment Dexterous Grasp Generation at Scale from Human-Like Contact Representations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhiyuan Wu, Rolandos Alexandros Potamias, Xuyang Zhang, Zhongqun Zhang, Jiankang Deng, Shan Luo

