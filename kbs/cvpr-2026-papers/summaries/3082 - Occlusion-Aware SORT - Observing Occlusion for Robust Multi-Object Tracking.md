---
doc_type: short
full_text: sources/3082 - Occlusion-Aware SORT - Observing Occlusion for Robust Multi-Object Tracking.md
---

# 3082. Occlusion-Aware SORT: Observing Occlusion for Robust Multi-Object Tracking

**Source type:** CVPR 2026 accepted paper
**Paper title:** Occlusion-Aware SORT: Observing Occlusion for Robust Multi-Object Tracking
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Occlusion-Aware_SORT_Observing_Occlusion_for_Robust_Multi-Object_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Occlusion-Aware_SORT_Observing_Occlusion_for_Robust_Multi-Object_Tracking_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-object tracking (MOT) involves analyzing object trajectories and counting the number of
objects in video sequences. However, 2D MOT faces challenges due to positional cost confusion
arising from partial occlusion. To address this issue, we present the novel Occlusion-Aware SORT
(OA-SORT) framework, a plug-and-play and training-free framework that includes the Occlusion-Aware
Module (OAM), the Occlusion-Aware Offset (OAO), and the Bias-Aware Momentum (BAM). Specifically, OAM
analyzes the occlusion status of objects, where a Gaussian Map (GM) is introduced to reduce
background influence. In contrast, OAO and BAM leverage the OAM-described occlusion status to
mitigate cost confusion and suppress estimation instability. Comprehensive evaluations on the
DanceTrack, SportsMOT, and MOT17 datasets demonstrate the importance of occlusion handling in MOT.
On the DanceTrack test set, OA-SORT achieves 63.1% and 64.2% in HOTA and IDF1, respectively.
Furthermore, integrating the Occlusion-Aware framework into the four additional trackers improves
HOTA and IDF1 by an average of 2.08% and 3.05%, demonstrating the reusability of the occlusion
awareness.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Source note

- [[sources/3082 - Occlusion-Aware SORT - Observing Occlusion for Robust Multi-Object Tracking]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Chunjiang, Ma, Jianbo, Shen, Li, Chen, Yanru, Chen, Liangyin

