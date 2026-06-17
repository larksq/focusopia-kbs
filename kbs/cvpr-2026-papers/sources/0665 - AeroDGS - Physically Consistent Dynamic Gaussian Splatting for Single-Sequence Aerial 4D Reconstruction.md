---
doc_type: source
venue: CVPR 2026
paper_index: 665
---

# 0665. AeroDGS: Physically Consistent Dynamic Gaussian Splatting for Single-Sequence Aerial 4D Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_AeroDGS_Physically_Consistent_Dynamic_Gaussian_Splatting_for_Single-Sequence_Aerial_4D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_AeroDGS_Physically_Consistent_Dynamic_Gaussian_Splatting_for_Single-Sequence_Aerial_4D_CVPR_2026_paper.pdf
- Authors: Liu, Hanyang, Qin, Rongjun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0665 - AeroDGS - Physically Consistent Dynamic Gaussian Splatting for Single-Sequence Aerial 4D Reconstruction]]

## Concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Abstract

Recent advances in 4D scene reconstruction have greatly improved dynamic modeling across various
domains. However, existing approaches remain limited under aerial conditions with single-view
capture, wide spatial range, and dynamic objects of limited spatial footprint and large motion
disparity. These challenges cause severe depth ambiguity and unstable motion estimation, making
monocular aerial reconstruction inherently ill-posed.To this end, we present AeroDGS, a
physics-guided 4D Gaussian splatting framework for monocular UAV videos. AeroDGS introduces a
Monocular Geometry Lifting module that reconstructs reliable static and dynamic geometry from a
single aerial sequence, providing a robust basis for dynamic estimation. To further resolve
monocular ambiguity, we propose a Physics-Guided Optimization module that incorporates
differentiable ground-support, upright-stability, and trajectory-smoothness priors, transforming
ambiguous image cues into physically consistent motion.The framework jointly refines static
backgrounds and dynamic entities with stable geometry and coherent temporal evolution. We
additionally build a real-world UAV dataset that spans various altitudes and motion conditions to
evaluate dynamic aerial reconstruction. Experiments on synthetic and real UAV scenes demonstrate
that AeroDGS outperforms state-of-the-art methods, achieving superior reconstruction fidelity in
dynamic aerial environments.

