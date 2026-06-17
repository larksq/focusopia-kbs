---
doc_type: short
full_text: sources/3927 - Instance-level Visual Active Tracking with Occlusion-Aware Planning.md
---

# 3927. Instance-level Visual Active Tracking with Occlusion-Aware Planning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Instance-level Visual Active Tracking with Occlusion-Aware Planning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Instance-level_Visual_Active_Tracking_with_Occlusion-Aware_Planning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Instance-level_Visual_Active_Tracking_with_Occlusion-Aware_Planning_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Active Tracking (VAT) aims to control cameras to follow a target in 3D space, which is
critical for applications like drone navigation and security surveillance. However, it faces two key
bottlenecks in real-world deployment: confusion from visually similar distractors caused by
insufficient instance-level discrimination and severe failure under occlusions due to the absence of
active planning. To address these, we propose OA-VAT, a unified pipeline with three complementary
modules. First, a training-free Instance-Aware Offline Prototype Initialization aggregates
multi-view augmented features via DINOv3 to construct discriminative instance prototypes, mitigating
distractor confusion. Second, an Online Prototype Enhancement Tracker enhances prototypes online and
integrates a confidence-aware Kalman filter for stable tracking under appearance and motion changes.
Third, an Occlusion-Aware Trajectory Planner, trained on our new Planning-20k dataset, uses
conditional diffusion to generate obstacle-avoiding paths for occlusion recovery. Experiments
demonstrate OA-VAT achieves 0.93 average SR on UnrealCV (+2.2% vs. SOTA TrackVLA), 90.8% average CAR
on real-world datasets (+12.1% vs. SOTA GC-VAT), and 81.6% TSR on a DJI Tello drone. Running at 35
FPS on an RTX 3090, it delivers robust, real-time performance for practical deployment. The code is
available at https://github.com/SHWplus/OA-VAT.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/3927 - Instance-level Visual Active Tracking with Occlusion-Aware Planning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Haowei, Zhou, Kai, Gao, Hao, Zhang, Shiteng, Hu, Jinwu, Wen, Xutao, Ye, Qixiang, Tan, Mingkui

