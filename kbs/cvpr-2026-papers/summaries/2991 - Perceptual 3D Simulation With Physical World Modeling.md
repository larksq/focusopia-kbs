---
doc_type: short
full_text: sources/2991 - Perceptual 3D Simulation With Physical World Modeling.md
---

# 2991. Perceptual 3D Simulation With Physical World Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Perceptual 3D Simulation With Physical World Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Perceptual_3D_Simulation_With_Physical_World_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Perceptual_3D_Simulation_With_Physical_World_Modeling_CVPR_2026_paper.pdf

## Abstract-backed summary

Predicting how a scene will evolve after a desired 3D transformation from images is a central goal
in vision, graphics, and robotics. Yet unlike ideal simulators with full access to 3D geometry and
dynamics, real world systems must rely on perceptual inputs and local actions that are inherently
partial and incomplete. In this work, we present P3Sim, a physical world modeling system that
simulates future scene states under both partial observations and incomplete 3D transformation
signals. P3Sim is composed of three interacting components: a learned physical world model, a
geometric conditioning module, and a persistent scene memory. The world model interprets perception
as probabilistic inference over multimodal scene variables, providing predictions of the
distributions of any scene variable conditioned on any combination of others. The geometric
conditioning module provides a partial 3D transform signal for conditioning the world model at
inference time. The persistent scene memory integrates predictions over time, enabling online
updates and consistency under uncertainty. By combining learned inference with explicit geometric
structure, P3Sim balances data-driven flexibility with built-in inductive bias. This design yields a
flexible perceptual simulator that generalizes across diverse 3D transformation tasks, such as novel
view synthesis, object manipulation, and dynamic scene prediction, advancing toward general purpose
3D scene understanding and transformation.

## Key concepts

- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2991 - Perceptual 3D Simulation With Physical World Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Wanhee, Kotar, Klemen, Venkatesh, Rahul Mysore, Watrous, Jared, Yamins, Daniel LK

