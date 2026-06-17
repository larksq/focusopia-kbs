---
doc_type: short
full_text: sources/0540 - ExPose - Reinforcing Video Generation Models for Extreme Pose Estimation.md
---

# 0540. ExPose: Reinforcing Video Generation Models for Extreme Pose Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ExPose: Reinforcing Video Generation Models for Extreme Pose Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yoon_ExPose_Reinforcing_Video_Generation_Models_for_Extreme_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yoon_ExPose_Reinforcing_Video_Generation_Models_for_Extreme_Pose_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Pose estimation remains challenging under sparse views, especially when visual overlap across images
is extremely limited. Recent advances in video generation models offer a promising solution by
enabling keyframe interpolation, which can enrich contextual cues and improve pose estimation
performance. However, existing video generation models often lack 3D consistency, producing
temporally plausible but spatially inconsistent frames that degrade downstream pose estimation. In
this paper, we propose a framework ExPose that directly addresses 3D inconsistency when applying
video generation to pose estimation in extreme-view settings. Specifically, we fine-tune a video
generation model using Group Relative Preference Optimization (GRPO), aligning its outputs with
3D-consistent supervisory signals derived from pose estimation objectives. Our approach not only
enhances the quality of temporal interpolation, but also ensures spatial coherence across views,
significantly improving pose estimation accuracy. Extensive experiments demonstrate that our method
outperforms state-of-the-art baselines, highlighting the potential of preference-optimized video
generation as a powerful tool for pose estimation in extreme-view scenarios. Code is available at
https://github.com/yh-yoon/ExPose.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/0540 - ExPose - Reinforcing Video Generation Models for Extreme Pose Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yoon, Youngho, Cho, Wonjune, Ha, Hyunho, Kim, Sujung, Yoon, Kuk-Jin

