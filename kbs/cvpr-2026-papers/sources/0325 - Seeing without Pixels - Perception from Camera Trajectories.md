---
doc_type: source
venue: CVPR 2026
paper_index: 325
---

# 0325. Seeing without Pixels: Perception from Camera Trajectories

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Seeing_without_Pixels_Perception_from_Camera_Trajectories_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Seeing_without_Pixels_Perception_from_Camera_Trajectories_CVPR_2026_paper.pdf
- Authors: Xue, Zihui, Grauman, Kristen, Damen, Dima, Zisserman, Andrew, Han, Tengda
- Local PDF: not downloaded

## Linked summary

- [[summaries/0325 - Seeing without Pixels - Perception from Camera Trajectories]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]

## Abstract

Can one perceive a video's content without seeing its pixels, just from the camera trajectory--the
path it carves through space? This paper is the first to systematically investigate this seemingly
implausible question. Towards this end, we propose a contrastive learning framework to train
CamFormer, a dedicated encoder that projects camera pose trajectories into a joint embedding space,
aligning them with natural language. We find that, contrary to its apparent simplicity, the camera
trajectory is a remarkably informative signal to uncover video content. In other words, "how you
move" can indeed provide valuable cues about "what you are doing" (egocentric) or "observing"
(exocentric). We demonstrate the versatility of our learned CamFormer embeddings on a diverse suite
of downstream tasks, ranging from cross-modal alignment to classification and temporal analysis.
Importantly, our representations are robust across diverse camera pose estimation methods, including
both high-fidelity multi-sensored and standard RGB-only estimators. Our findings establish camera
trajectory as a lightweight, robust, and versatile modality for perceiving video content.

