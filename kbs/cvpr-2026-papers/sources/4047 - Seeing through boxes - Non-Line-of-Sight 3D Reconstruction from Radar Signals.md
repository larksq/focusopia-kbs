---
doc_type: source
venue: CVPR 2026
paper_index: 4047
---

# 4047. Seeing through boxes: Non-Line-of-Sight 3D Reconstruction from Radar Signals

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Seeing_through_boxes_Non-Line-of-Sight_3D_Reconstruction_from_Radar_Signals_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Seeing_through_boxes_Non-Line-of-Sight_3D_Reconstruction_from_Radar_Signals_CVPR_2026_paper.pdf
- Authors: Lu, Jiachen, Shanbhag, Hailan, Al Hassanieh, Haitham
- Local PDF: not downloaded

## Linked summary

- [[summaries/4047 - Seeing through boxes - Non-Line-of-Sight 3D Reconstruction from Radar Signals]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

Reconstructing object geometry from radio frequency (RF) signals is fundamentally challenging due to
the lensless imaging nature of RF sensing, which leads to low spatial resolution and high noise.
Unlike light signals, RF signals can penetrate occlusions and thus capture information about hidden
scenes. Existing Non-Line-of-Sight (NLoS) 3D neural reconstruction methods can recover coarse
surfaces inside enclosed environments but often suffer from unstable optimization, noisy surface
geometry, and surface ambiguity, failing to produce accurate zero-level sets from the signed
distance field (SDF). These limitations largely stem from neglecting the role of Line-of-Sight (LoS)
geometry outside the enclosed region, which provides valuable physical constraints for modeling
signal propagation. In this paper, we introduce a Unified LoS and NLoS neural geometry
reconstruction framework GeRaF 2.0 that leverages the outside LoS geometry to model and guide RF
propagation from the LoS region into the NLoS region. By integrating visual LoS priors into the
neural field formulation, GeRaF 2.0 achieves stable training and physically consistent
reconstruction of both visible and hidden geometry, setting a new state-of-the-art in RF-based
geometry reconstruction.

