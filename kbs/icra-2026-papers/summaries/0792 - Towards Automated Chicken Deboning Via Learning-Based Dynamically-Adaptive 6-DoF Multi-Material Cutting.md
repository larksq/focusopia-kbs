---
doc_type: short
full_text: sources/0792 - Towards Automated Chicken Deboning Via Learning-Based Dynamically-Adaptive 6-DoF Multi-Material Cutting.md
---

# 0792. Towards Automated Chicken Deboning Via Learning-Based Dynamically-Adaptive 6-DoF Multi-Material Cutting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Towards Automated Chicken Deboning Via Learning-Based Dynamically-Adaptive 6-DoF Multi-Material Cutting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.15376v2
- PDF: https://arxiv.org/pdf/2510.15376v2

## Abstract-backed summary

Automating chicken shoulder deboning requires precise 6-DoF cutting through a partially occluded,
deformable, multi-material joint, since contact with the bones presents serious health and safety
risks. Our work makes both systems-level and algorithmic contributions to train and deploy a
reactive force-feedback cutting policy that dynamically adapts a nominal trajectory and enables full
6-DoF knife control to traverse the narrow joint gap while avoiding contact with the bones. First,
we introduce an open-source custom-built simulator for multi-material cutting that models coupling,
fracture, and cutting forces, and supports reinforcement learning, enabling efficient training and
rapid prototyping. Second, we design a reusable physical testbed to emulate the chicken shoulder:
two rigid "bone" spheres with controllable pose embedded in a softer block, enabling rigorous and
repeatable evaluation while preserving essential multi-material characteristics of the target
problem. Third, we train and deploy a residual RL policy, with discretized force observations and
domain randomization, enabling robust zero-shot sim-to-real transfer and the first demonstration of
a learned policy that debones a real chicken shoulder. Our experiments in our simulator, on our
physical testbed, and on real chicken shoulders show that our learned policy reliably navigates the
joint gap and reduces undesired bone/cartilage contact, resulting in up to a 4x improvement over
existing open-loop cutting baselines in terms of success rate and bone avoidance. Our results also
illustrate the necessity of force feedback for safe and effective multi-material cutting. The
project website is at https://hal-zhaodong-yang.github.io/MultiMaterialWebsite/.

## Key concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/policy-that|Policy That]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0792 - Towards Automated Chicken Deboning Via Learning-Based Dynamically-Adaptive 6-DoF Multi-Material Cutting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhaodong Yang, Ai-Ping Hu, Harish Ravichandar

