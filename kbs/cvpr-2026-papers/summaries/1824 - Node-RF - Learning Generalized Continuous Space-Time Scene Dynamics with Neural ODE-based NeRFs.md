---
doc_type: short
full_text: sources/1824 - Node-RF - Learning Generalized Continuous Space-Time Scene Dynamics with Neural ODE-based NeRFs.md
---

# 1824. Node-RF: Learning Generalized Continuous Space-Time Scene Dynamics with Neural ODE-based NeRFs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Node-RF: Learning Generalized Continuous Space-Time Scene Dynamics with Neural ODE-based NeRFs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sarkar_Node-RF_Learning_Generalized_Continuous_Space-Time_Scene_Dynamics_with_Neural_ODE-based_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sarkar_Node-RF_Learning_Generalized_Continuous_Space-Time_Scene_Dynamics_with_Neural_ODE-based_CVPR_2026_paper.pdf

## Abstract-backed summary

Predicting scene dynamics from visual observations is challenging. Existing methods capture dynamics
only within observed boundaries failing to extrapolate far beyond the training sequence. Node-RF
(Neural ODE-based NeRF) overcomes this limitation by integrating Neural Ordinary Differential
Equations (NODEs) with dynamic Neural Radiance Fields (NeRFs), enabling a continuous-time,
spatiotemporal representation that generalizes beyond observed trajectories at constant memory cost.
From visual input, Node-RF learns an implicit scene state that evolves over time via an ODE solver,
propagating feature embeddings via differential calculus. A NeRF-based renderer interprets
calculated embeddings to synthesize arbitrary views for long-range extrapolation. Training on
multiple motion sequences with shared dynamics allows for generalization to unseen conditions. Our
experiments demonstrate that Node-RF can characterize abstract system behavior without explicit
model to identify critical points for future predictions. Our code will be made publicly available.

## Key concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/1824 - Node-RF - Learning Generalized Continuous Space-Time Scene Dynamics with Neural ODE-based NeRFs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sarkar, Hiran, Kuang, Liming, Velikova, Yordanka, Busam, Benjamin

