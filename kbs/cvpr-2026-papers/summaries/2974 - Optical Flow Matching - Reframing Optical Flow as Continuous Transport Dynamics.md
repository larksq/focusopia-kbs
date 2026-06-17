---
doc_type: short
full_text: sources/2974 - Optical Flow Matching - Reframing Optical Flow as Continuous Transport Dynamics.md
---

# 2974. Optical Flow Matching: Reframing Optical Flow as Continuous Transport Dynamics

**Source type:** CVPR 2026 accepted paper
**Paper title:** Optical Flow Matching: Reframing Optical Flow as Continuous Transport Dynamics
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Optical_Flow_Matching_Reframing_Optical_Flow_as_Continuous_Transport_Dynamics_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Optical_Flow_Matching_Reframing_Optical_Flow_as_Continuous_Transport_Dynamics_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern optical flow estimation, though empowered by recent deep neural architectures, remains rooted
in the discrete correspondence paradigm inherited from classical vision. Most networks infer
frame-to-frame displacements, capturing where pixels move but not how motion evolves continuously
through time. Yet physical motion in the real world follows smooth dynamics governed by underlying
velocity fields, as long established in fluid mechanics and transport theory. To bridge this gap, we
introduce Optical Flow Matching (OFM), a continuous formulation that learns a time-dependent
velocity field to transport pixel coordinates along motion distribution coherent trajectories. A key
component of our OFM is Triangle Velocities Synergy (TVS), a neat yet pragmatic geometric mechanism
that provides a stable and physically meaningful velocity construction, ensuring that continuous
transport remains well-defined. Combined with an Euler-based ODE solver, OFM yields flow fields that
are temporally smooth, geometrically consistent, and process-interpretable. Experiments on Sintel,
KITTI, and Spring demonstrate that OFM achieves state-of-the-art accuracy, enhanced temporal
stability, and notably stronger cross-dataset generalization, advancing optical flow estimation from
correspondence inference to continuous dynamical reasoning.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/scene-flow-estimation|Scene Flow Estimation]]

## Source note

- [[sources/2974 - Optical Flow Matching - Reframing Optical Flow as Continuous Transport Dynamics]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Ao, Li, Xin, Yang, Fan, Li, Yuezun, Yuan, Zhaoquan, Zhao, Shan, Su, Bing, Wu, Xiao

