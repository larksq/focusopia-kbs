---
doc_type: short
full_text: sources/3706 - LaVR - Scene Latent Conditioned Generative Video Trajectory Re-Rendering using Large 4D Reconstruction Models.md
---

# 3706. LaVR: Scene Latent Conditioned Generative Video Trajectory Re-Rendering using Large 4D Reconstruction Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** LaVR: Scene Latent Conditioned Generative Video Trajectory Re-Rendering using Large 4D Reconstruction Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_LaVR_Scene_Latent_Conditioned_Generative_Video_Trajectory_Re-Rendering_using_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_LaVR_Scene_Latent_Conditioned_Generative_Video_Trajectory_Re-Rendering_using_Large_CVPR_2026_paper.pdf

## Abstract-backed summary

Given a monocular video, the goal of video re-rendering is to generate views of the scene from a
novel camera trajectory. Existing methods face two distinct challenges. Geometrically unconditioned
models lack spatial awareness, leading to drift and deformation under viewpoint changes. On the
other hand, geometrically-conditioned models depend on estimated depth and explicit reconstruction,
making them susceptible to depth inaccuracies and calibration errors.We propose to address these
challenges by using the implicit geometric knowledge embedded in the latent space of a large 4D
reconstruction model to condition the video generation process. These latents capture scene
structure in a continuous space without explicit reconstruction. Therefore, they provide a flexible
representation that allows the pretrained diffusion prior to regularize errors more effectively. By
jointly conditioning on these latents and source camera poses, we demonstrate that our model
achieves state-of-the-art results on the video re-rendering task.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/3706 - LaVR - Scene Latent Conditioned Generative Video Trajectory Re-Rendering using Large 4D Reconstruction Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Mingyang, Khan, Numair, Wang, Tianfu, Dhingra, Naina, Nam, Seonghyeon, Yang, Haitao, Hui, Zhuo, Metzler, Christopher, Vedaldi, Andrea, Pirsiavash, Hamed, Luo, Lei

