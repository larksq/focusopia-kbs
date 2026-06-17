---
doc_type: short
full_text: sources/3140 - WildPose - A Unified Framework for Robust Pose Estimation in the Wild.md
---

# 3140. WildPose: A Unified Framework for Robust Pose Estimation in the Wild

**Source type:** CVPR 2026 accepted paper
**Paper title:** WildPose: A Unified Framework for Robust Pose Estimation in the Wild
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_WildPose_A_Unified_Framework_for_Robust_Pose_Estimation_in_the_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_WildPose_A_Unified_Framework_for_Robust_Pose_Estimation_in_the_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating camera pose in dynamic environments is a critical challenge, as most visual SLAM and SfM
methods assume inputs from static environments. While recent dynamic-aware methods exist, they are
often not unified: semantic-based approaches are brittle, per-sequence optimization methods fail on
short sequences, and other learned models sometimes perform badly on static-only scenes. We present
Wildpose, a unified monocular pose estimation framework that is robust in dynamic environments while
maintaining state-of-the-art performance on static and low-ego-motion datasets. Our key insight is
to connect the two powerful paradigms in modern 3D vision: the rich perceptual frontend of
feed-forward models and the end-to-end optimization of differentiable bundle adjustment (BA). We
achieve this by enhancing the differentiable BA pipeline in two ways. First, we introduce a new
3D-aware update operator by integrating a frozen, pre-trained MASt3R feature backbone and training
the operator's subsequent layers on a diverse curriculum of static and dynamic data. Second, we
propose a high-capacity motion mask detector that leverages rich, multi-level 3D-aware features from
the same frozen backbone. Extensive experiments show Wildpose consistently outperforms prior methods
across a wide variety of benchmarks, including dynamic (Wild-SLAM, Bonn), static (TUM, 7-Scenes),
and low-ego-motion (Sintel) datasets.

## Key concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/3140 - WildPose - A Unified Framework for Robust Pose Estimation in the Wild]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Jianhao, Zhu, Liyuan, Zhu, Zihan, Armeni, Iro

