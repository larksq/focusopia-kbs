---
doc_type: short
full_text: sources/0607 - FluidGaussian - Propagating Simulation-Based Uncertainty Toward Functionally-Intelligent 3D Reconstruction.md
---

# 0607. FluidGaussian: Propagating Simulation-Based Uncertainty Toward Functionally-Intelligent 3D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** FluidGaussian: Propagating Simulation-Based Uncertainty Toward Functionally-Intelligent 3D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_FluidGaussian_Propagating_Simulation-Based_Uncertainty_Toward_Functionally-Intelligent_3D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_FluidGaussian_Propagating_Simulation-Based_Uncertainty_Toward_Functionally-Intelligent_3D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Real objects that inhabit the physical world follow physical laws and thus behave plausibly during
interaction with other physical objects. However, current methods that perform 3D reconstructions of
real-world scenes from multi-view 2D images optimize primarily for visual fidelity, i.e., they train
with photometric losses and reason about uncertainty in the image or representation space. This
appearance-centric view overlooks body contacts and couplings, conflates function-critical regions
(e.g., aerodynamic or hydrodynamic surfaces) with ornamentation, and reconstructs structures
suboptimally, even when physical regularizers are added. All these can lead to unphysical and
implausible interactions. To address this, we consider the question: How can 3D reconstruction
become aware of real-world interactions and underlying object functionality, beyond visual cues? To
answer this question, we propose FluidGaussian, a plug-and-play method that tightly couples geometry
reconstruction with ubiquitous fluid-structure interactions to assess surface quality at high
granularity. We define a simulation-based uncertainty metric induced by fluid simulations and
integrate it with active learning to prioritize views that improve both visual and physical
fidelity. In an empirical evaluation on NeRF Synthetic (Blender), Mip-NeRF 360, and DrivAerNet++,
our FluidGaussian method yields up to +8.6% visual PSNR (Peak Signal-to-Noise Ratio) and -62.3%
velocity divergence during fluid simulations. Our code is available in
https://github.com/delta-lab-ai/FluidGaussian.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/0607 - FluidGaussian - Propagating Simulation-Based Uncertainty Toward Functionally-Intelligent 3D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yuqiu, Song, Jialin, de Chanlatte, Marissa Ramirez, Chowdhury, Rochishnu, Desai, Rushil Paresh, Chen, Wuyang, Martin, Daniel, Mahoney, Michael W.

