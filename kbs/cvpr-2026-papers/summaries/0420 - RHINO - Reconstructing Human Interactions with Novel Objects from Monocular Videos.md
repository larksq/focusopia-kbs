---
doc_type: short
full_text: sources/0420 - RHINO - Reconstructing Human Interactions with Novel Objects from Monocular Videos.md
---

# 0420. RHINO: Reconstructing Human Interactions with Novel Objects from Monocular Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** RHINO: Reconstructing Human Interactions with Novel Objects from Monocular Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_RHINO_Reconstructing_Human_Interactions_with_Novel_Objects_from_Monocular_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_RHINO_Reconstructing_Human_Interactions_with_Novel_Objects_from_Monocular_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing people, objects, and their interactions in 3D is a long-standing and fundamental goal
for intelligent systems. Often the input is RGB video from a moving camera, making the task
ill-posed; depth is ambiguous, humans and objects occlude each other, and camera and object motion
entangle to create apparent motion. Most prior work addresses humans or objects in isolation,
ignoring their interplay, or assumes known 3D shapes or cameras, which is impractical for real-world
applications. We develop RHINO (Reconstructing Human Interactions with Novel Objects), a novel
three-step framework that recovers in 3D a human, novel (unseen) manipulated object, and static
scene in a common world frame from a monocular RGB video. First, we leverage 3D-aware foundation
models to obtain cues that stabilize Structure-from-Motion (SfM) even for low-texture regions; this
yields a coarse shape and apparent motion of a manipulated object from foreground pixels, and a
coarse scene shape and camera motion from background pixels. Second, we estimate a human in the
camera frame via an off-the-shelf method, and subtract the camera motion from apparent motion to
extract the object motion; this registers the human, object, and coarse scene shapes into a common
world frame. Third, we refine shapes using a compositional neural field with per-component
signed-distance fields. The latter further enables differentiable contact priors that attract
surfaces while penalizing inter-penetration, improving the physical plausibility of the final
reconstruction. For evaluation, we capture a new dataset of handheld monocular videos synchronized
with a volumetric 4D capture stage, providing ground-truth shape and camera motion. RHINO
outperforms state-of-the-art baselines on novel-view synthesis and 4D reconstruction, and ablations
show that each stage contributes substantially. Code and data are available at
https://lxxue.github.io/RHINO.

## Key concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0420 - RHINO - Reconstructing Human Interactions with Novel Objects from Monocular Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Lixin, Zheng, Chengwei, Paschalidis, Georgios, Guo, Chen, Kaufmann, Manuel, Zarate, Juan, Tzionas, Dimitrios

