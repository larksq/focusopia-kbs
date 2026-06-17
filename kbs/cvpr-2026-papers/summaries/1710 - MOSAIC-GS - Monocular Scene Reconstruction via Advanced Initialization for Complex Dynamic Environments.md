---
doc_type: short
full_text: sources/1710 - MOSAIC-GS - Monocular Scene Reconstruction via Advanced Initialization for Complex Dynamic Environments.md
---

# 1710. MOSAIC-GS: Monocular Scene Reconstruction via Advanced Initialization for Complex Dynamic Environments

**Source type:** CVPR 2026 accepted paper
**Paper title:** MOSAIC-GS: Monocular Scene Reconstruction via Advanced Initialization for Complex Dynamic Environments
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Morkva_MOSAIC-GS_Monocular_Scene_Reconstruction_via_Advanced_Initialization_for_Complex_Dynamic_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Morkva_MOSAIC-GS_Monocular_Scene_Reconstruction_via_Advanced_Initialization_for_Complex_Dynamic_CVPR_2026_paper.pdf

## Abstract-backed summary

We present MOSAIC-GS, a novel, fully explicit, and computationally efficient approach for
high-fidelity dynamic scene reconstruction from monocular videos using Gaussian Splatting.Monocular
reconstruction is inherently ill-posed due to the lack of sufficient multiview constraints, making
accurate recovery of object geometry and temporal coherence particularly challenging. To address
this, we leverage multiple geometric cues, such as depth, optical flow, dynamic object segmentation,
and point tracking. Combined with rigidity-based motion constraints, these cues allow us to estimate
preliminary 3D scene dynamics during an initialization stage.Recovering scene dynamics prior to the
photometric optimization reduces reliance on motion inference from visual appearance alone, which is
often ambiguous in monocular settings.To enable compact representations, fast training, and
real-time rendering while supporting non-rigid deformations, the scene is decomposed into static and
dynamic components. Each Gaussian in the dynamic part of the scene is assigned a trajectory
represented as time-dependent Poly-Fourier curve for parameter-efficient motion encoding.We
demonstrate that MOSAIC-GS achieves substantially faster optimization and rendering compared to
existing methods,while maintaining reconstruction quality on par with state-of-the-art approaches
across standard monocular dynamic scene benchmarks.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]

## Source note

- [[sources/1710 - MOSAIC-GS - Monocular Scene Reconstruction via Advanced Initialization for Complex Dynamic Environments]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Morkva, Svitlana, Patil, Vaishakh, Tonioni, Alessio, Oechsle, Michael, Wilder-Smith, Maximum, Hutter, Marco

