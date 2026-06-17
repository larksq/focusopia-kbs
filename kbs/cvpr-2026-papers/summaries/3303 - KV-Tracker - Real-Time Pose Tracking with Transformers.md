---
doc_type: short
full_text: sources/3303 - KV-Tracker - Real-Time Pose Tracking with Transformers.md
---

# 3303. KV-Tracker: Real-Time Pose Tracking with Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** KV-Tracker: Real-Time Pose Tracking with Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Taher_KV-Tracker_Real-Time_Pose_Tracking_with_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Taher_KV-Tracker_Real-Time_Pose_Tracking_with_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-view 3D geometry networks offer a powerful prior but are prohibitively slow for real-time
applications. We propose a novel way to adapt them for online use, enabling real-time 6-DoF pose
tracking and online reconstruction of objects and scenes from monocular RGB videos. Our method
rapidly selects and manages a set of images as keyframes to map a scene or object via \pi^3 [??]
with full bidirectional attention. We then cache the global self-attention block's key-value (KV)
pairs and use them as the sole scene representation for online tracking. This allows for up to
15xspeedup during inference without the fear of drift or catastrophic forgetting. Our caching
strategy is model-agnostic and can be applied to other off-the-shelf multi-view networks without
retraining. We demonstrate KV-Tracker on both scene-level tracking and the more challenging task of
on-the-fly object tracking and reconstruction without depth measurements or object priors.
Experiments on the TUM RGB-D, 7-Scenes, Arctic and OnePose datasets show the strong performance of
our system while maintaining high frame-rates up to ~ 30 FPS.

## Key concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/3303 - KV-Tracker - Real-Time Pose Tracking with Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Taher, Marwan, Alzugaray, Ignacio, Mazur, Kirill, Kong, Xin, Davison, Andrew

