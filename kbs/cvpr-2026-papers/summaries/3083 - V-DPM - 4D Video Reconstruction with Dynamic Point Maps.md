---
doc_type: short
full_text: sources/3083 - V-DPM - 4D Video Reconstruction with Dynamic Point Maps.md
---

# 3083. V-DPM: 4D Video Reconstruction with Dynamic Point Maps

**Source type:** CVPR 2026 accepted paper
**Paper title:** V-DPM: 4D Video Reconstruction with Dynamic Point Maps
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sucar_V-DPM_4D_Video_Reconstruction_with_Dynamic_Point_Maps_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sucar_V-DPM_4D_Video_Reconstruction_with_Dynamic_Point_Maps_CVPR_2026_paper.pdf

## Abstract-backed summary

Powerful 3D representations such as DUSt3R's invariant point maps, which encode 3D shape and camera
parameters, have significantly advanced feed-forward 3D reconstruction. While point maps assume
static scenes, Dynamic Point Maps (DPMs) extend the concept to dynamic 3D content by also
representing scene motion. However, DPMs have so far been limited to image pairs and, like DUSt3R,
require post-processing via optimisation when more than two views are involved. We argue that DPMs
are more useful when applied to videos and introduce V-DPM to demonstrate this. First, we show how
to set up DPMs for videos to optimise representational power, facilitate neural prediction, and
enable reuse of pretrained models. Second, we implement these ideas on top of VGGT, a recent
powerful 3D reconstructor. Although VGGT was trained on static scenes, we show that a modest amount
of synthetic data suffices to adapt it into an effective V-DPM predictor. This yields
state-of-the-art 3D and 4D reconstruction in dynamic settings. In particular, unlike recent dynamic
extensions of VGGT such as P3, DPMs recover not only dynamic depth but also the 3D motion of every
point in the scene.

## Key concepts

- [[concepts/4d-reconstruction|4D Reconstruction]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/3083 - V-DPM - 4D Video Reconstruction with Dynamic Point Maps]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sucar, Edgar, Insafutdinov, Eldar, Lai, Zihang, Vedaldi, Andrea

