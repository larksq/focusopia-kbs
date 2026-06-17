---
doc_type: short
full_text: sources/2302 - FastEventDGS - Deformable Gaussian Splatting for Fast Dynamic Scenes from a Single Event Camera.md
---

# 2302. FastEventDGS: Deformable Gaussian Splatting for Fast Dynamic Scenes from a Single Event Camera

**Source type:** CVPR 2026 accepted paper
**Paper title:** FastEventDGS: Deformable Gaussian Splatting for Fast Dynamic Scenes from a Single Event Camera
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dai_FastEventDGS_Deformable_Gaussian_Splatting_for_Fast_Dynamic_Scenes_from_a_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dai_FastEventDGS_Deformable_Gaussian_Splatting_for_Fast_Dynamic_Scenes_from_a_CVPR_2026_paper.pdf

## Abstract-backed summary

The demand for dynamic 3D assets in AR/VR has recently popularized Deformable Gaussian Splatting.
However, traditional RGB cameras are limited in their ability to reconstruct high-speed scenes due
to motion blur and low temporal resolution. While event cameras offer a promising alternative,
reconstructing a complete scene from their sparse and noisy output is a significant challenge.
Existing event-based methods rely on an auxiliary sensor, such as a frame camera, thereby inducing
tedious hardware and calibration challenges.We introduce FastEventDGS, a novel Deformable Gaussian
Splatting-based framework that leverages a single event camera for high-fidelity 4D reconstruction.
Our method utilizes a continuous camera trajectory parametrization and integrates two event
generation models to provide both photometric and geometric constraints. We further propose a local
patch event motion loss to constrain object motion, effectively mitigating overfitting. To ensure
robust reconstruction, we employ an off-the-shelf model for depth correction and apply noise
regularization terms in the final stage. We demonstrate robust results on both new synthetic and
real-world datasets, highlighting our framework's ability to provide a simplified, event-only
solution for high-fidelity 4D reconstruction in dynamic scenes.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2302 - FastEventDGS - Deformable Gaussian Splatting for Fast Dynamic Scenes from a Single Event Camera]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Dai, Zijia, Messikommer, Nico, Zou, Rong, Zubic, Nikola, Scaramuzza, Davide, Kneip, Laurent

