---
doc_type: short
full_text: sources/1425 - SpaceTimePilot - Generative Rendering of Dynamic Scenes Across Space and Time.md
---

# 1425. SpaceTimePilot: Generative Rendering of Dynamic Scenes Across Space and Time

**Source type:** CVPR 2026 accepted paper
**Paper title:** SpaceTimePilot: Generative Rendering of Dynamic Scenes Across Space and Time
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_SpaceTimePilot_Generative_Rendering_of_Dynamic_Scenes_Across_Space_and_Time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_SpaceTimePilot_Generative_Rendering_of_Dynamic_Scenes_Across_Space_and_Time_CVPR_2026_paper.pdf

## Abstract-backed summary

We present SpaceTimePilot, a video diffusion model that disentangles space and time for controllable
generative rendering. Given a monocular video, SpaceTimePilot can independently alter both the
camera viewpoint and the motion sequence within the generative process, re-rendering the scene for
continuous and arbitrary exploration across space and time. To achieve this, we introduce an
effective animation time-embedding mechanism in the diffusion process, allowing explicit control of
the output video's motion sequence with respect to that of the source video. As no datasets provide
paired videos of the same dynamic scene with continuous temporal variations, we propose a
temporal-warping training scheme that repurposes existing multi-view datasets to mimic temporal
differences. This simple yet crucial strategy enables the model to learn temporal control, directly
producing the observed space-time disentanglement effects.To further enhance the precision of dual
control, we introduce two additional components: an improved camera-conditioning mechanism that
allows altering the camera from the first frame, and CamxTime, the first synthetic Space and Time
full-coverage rendering dataset that provides fully free space-time video trajectories within a
scene. Joint training on the temporal-warping scheme and the CamxTime dataset yields more precise
temporal control. We evaluate SpaceTimePilot on both real-world and synthetic data, demonstrating
clear space-time disentanglement and strong results compared to prior arts.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1425 - SpaceTimePilot - Generative Rendering of Dynamic Scenes Across Space and Time]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Zhening, Jeong, Hyeonho, Chen, Xuelin, Gryaditskaya, Yulia, Wang, Tuanfeng Y., Lasenby, Joan, Huang, Chun-Hao

