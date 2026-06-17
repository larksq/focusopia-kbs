---
doc_type: short
full_text: sources/1154 - DA-MMP - Learning Coordinated and Accurate Throwing with Dynamics-Aware Motion Manifold Primitives.md
---

# 1154. DA-MMP: Learning Coordinated and Accurate Throwing with Dynamics-Aware Motion Manifold Primitives

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DA-MMP: Learning Coordinated and Accurate Throwing with Dynamics-Aware Motion Manifold Primitives
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.23721v2
- PDF: https://arxiv.org/pdf/2509.23721v2

## Abstract-backed summary

Dynamic manipulation is a key capability for advancing robot performance, enabling skills such as
tossing. While recent learning-based approaches have pushed the field forward, most methods still
rely on manually designed action parameterizations, limiting their ability to produce the highly
coordinated motions required in complex tasks. Motion planning can generate feasible trajectories,
but the dynamics gap-stemming from control inaccuracies, contact uncertainties, and aerodynamic
effects-often causes large deviations between planned and executed trajectories. In this work, we
propose Dynamics-Aware Motion Manifold Primitives (DA-MMP), a motion generation framework for
goal-conditioned dynamic manipulation, and instantiate it on a challenging real-world ring-tossing
task. Our approach extends motion manifold primitives to variable-length trajectories through a
compact parameterization and learns a high-quality manifold from a large-scale dataset of planned
motions. Building on this manifold, a conditional flow matching model is trained in the latent space
with a small set of real-world trials, enabling the generation of throwing trajectories that account
for execution dynamics. Experiments show that our method can generate coordinated and smooth motion
trajectories for the ring-tossing task. In real-world evaluations, it achieves high success rates
and even surpasses the performance of trained human experts. Moreover, it generalizes to novel
targets beyond the training range, indicating that it successfully learns the underlying
trajectory-dynamics mapping.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/motion-planning|Motion Planning]]

## Source note

- [[sources/1154 - DA-MMP - Learning Coordinated and Accurate Throwing with Dynamics-Aware Motion Manifold Primitives]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chi Chu, Huazhe Xu

