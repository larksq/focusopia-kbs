---
doc_type: short
full_text: sources/1663 - FlexTraj - Image-to-Video Generation with Flexible Point Trajectory Control.md
---

# 1663. FlexTraj: Image-to-Video Generation with Flexible Point Trajectory Control

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlexTraj: Image-to-Video Generation with Flexible Point Trajectory Control
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_FlexTraj_Image-to-Video_Generation_with_Flexible_Point_Trajectory_Control_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_FlexTraj_Image-to-Video_Generation_with_Flexible_Point_Trajectory_Control_CVPR_2026_paper.pdf

## Abstract-backed summary

We present FlexTraj, a framework for image-to-video generation with flexible point trajectory
control. FlexTraj introduces a unified point-based representation that encodes point with a
temporally consistent trajectory ID, a segmentation ID, and an optional color channel for appearance
cues, enabling both dense and sparse trajectory control. Instead of injecting trajectory conditions
into the video generator through token concatenation or ControlNet, FlexTraj employs an efficient
sequence-concatenation scheme that achieves faster convergence, stronger controllability, and
efficient inference, while maintaining robustness under unaligned conditions. To train such a
unified point trajectory-controlled video generator, FlexTraj adopts an annealing training strategy
that gradually reduces reliance on complete supervision and aligned condition. Experimental results
demonstrate that FlexTraj enables multi-granularity, alignment-agnostic trajectory control for video
generation, supporting various applications such as motion cloning, drag-based image-to-video,
motion interpolation, camera redirection, flexible action control and mesh animations.

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1663 - FlexTraj - Image-to-Video Generation with Flexible Point Trajectory Control]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zhiyuan, Wang, Can, Chen, Dongdong, Liao, Jing

