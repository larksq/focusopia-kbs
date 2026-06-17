---
doc_type: short
full_text: sources/0012 - Cloning Deterministic Worlds - The Critical Role of Latent Geometry in Long-Horizon World Models.md
---

# 0012. Cloning Deterministic Worlds: The Critical Role of Latent Geometry in Long-Horizon World Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cloning Deterministic Worlds: The Critical Role of Latent Geometry in Long-Horizon World Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_Cloning_Deterministic_Worlds_The_Critical_Role_of_Latent_Geometry_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_Cloning_Deterministic_Worlds_The_Critical_Role_of_Latent_Geometry_in_CVPR_2026_paper.pdf

## Abstract-backed summary

A world model is an internal model that simulates how the world evolves. Given past observations and
actions, it predicts the future physical state of both the embodied agent and its environment.
Accurate world models are essential for enabling agents to think, plan, and reason effectively in
complex, dynamic settings. However, existing world models often focus on random generation of open
worlds, but neglect the need for high-fidelity modeling of deterministic scenarios (such as
fixed-map mazes and static space robot navigation). In this work, we take a step toward building a
truly accurate world model by addressing a fundamental yet open problem: constructing a model that
can fully clone a deterministic world. 1) Through diagnostic experiment, we quantitatively
demonstrate that high-fidelity cloning is feasible and the primary bottleneck for long-horizon
fidelity is the geometric structure of the latent representation, not the dynamics model itself. 2)
Building on this insight, we show that applying temporal contrastive learning principle as a
geometric regularization can effectively curate a latent space that better reflects the underlying
physical state manifold, demonstrating that contrastive constraints can serve as a powerful
inductive bias for stable world modeling; we call this approach Geometrically-Regularized World
Models (GRWM). At its core is a lightweight geometric regularization module that can be seamlessly
integrated into standard autoencoders, reshaping their latent space to provide a stable foundation
for effective dynamics modeling. By focusing on representation quality, GRWM offers a simple yet
powerful pipeline for improving world model fidelity. Code is available at
https://github.com/XiaFire/Clone_Deterministic_Environment.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/0012 - Cloning Deterministic Worlds - The Critical Role of Latent Geometry in Long-Horizon World Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Zaishuo, Lu, Yukuan, Li, Xinyi, Xu, Yifan, Chen, Yubei

