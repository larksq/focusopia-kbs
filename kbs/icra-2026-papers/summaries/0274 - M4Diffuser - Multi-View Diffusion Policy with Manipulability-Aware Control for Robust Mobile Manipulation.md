---
doc_type: short
full_text: sources/0274 - M4Diffuser - Multi-View Diffusion Policy with Manipulability-Aware Control for Robust Mobile Manipulation.md
---

# 0274. M4Diffuser: Multi-View Diffusion Policy with Manipulability-Aware Control for Robust Mobile Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** M4Diffuser: Multi-View Diffusion Policy with Manipulability-Aware Control for Robust Mobile Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14980v2
- PDF: https://arxiv.org/pdf/2509.14980v2

## Abstract-backed summary

Mobile manipulation requires the coordinated control of a mobile base and a robotic arm while
simultaneously perceiving both global scene context and fine-grained object details. Existing
single-view approaches often fail in unstructured environments due to limited fields of view,
exploration, and generalization abilities. Moreover, classical controllers, although stable,
struggle with efficiency and manipulability near singularities. To address these challenges, we
propose M4Diffuser, a hybrid framework that integrates a Multi-View Diffusion Policy with a novel
Reduced and Manipulability-aware QP (ReM-QP) controller for mobile manipulation. The diffusion
policy leverages proprioceptive states and complementary camera perspectives with both close-range
object details and global scene context to generate task-relevant end-effector goals in the world
frame. These high-level goals are then executed by the ReM-QP controller, which eliminates slack
variables for computational efficiency and incorporates manipulability-aware preferences for
robustness near singularities. Comprehensive experiments in simulation and real-world environments
show that M4Diffuser achieves 7 to 56 percent higher success rates and reduces collisions by 3 to 31
percent over baselines. Our approach demonstrates robust performance for smooth whole-body
coordination, and strong generalization to unseen tasks, paving the way for reliable mobile
manipulation in unstructured environments. Details of the demo and supplemental material are
available on our project website https://sites.google.com/view/m4diffuser.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/multi-view|Multi View]]

## Source note

- [[sources/0274 - M4Diffuser - Multi-View Diffusion Policy with Manipulability-Aware Control for Robust Mobile Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ju Dong, Lei Zhang, Liding Zhang, Yao Ling, Yu Fu, Kaixin Bai, Zoltán-Csaba Márton, Zhenshan Bing, Zhaopeng Chen, Alois Christian Knoll, Jianwei Zhang

