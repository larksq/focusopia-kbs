---
doc_type: short
full_text: sources/1302 - BulletTime - Decoupled Control of Time and Camera Pose for Video Generation.md
---

# 1302. BulletTime: Decoupled Control of Time and Camera Pose for Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** BulletTime: Decoupled Control of Time and Camera Pose for Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_BulletTime_Decoupled_Control_of_Time_and_Camera_Pose_for_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_BulletTime_Decoupled_Control_of_Time_and_Camera_Pose_for_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Emerging video diffusion models achieve high visual fidelity but fundamentally couple scene dynamics
with camera motion, limiting their ability to provide precise spatial and temporal control. We
introduce a 4D-controllable video diffusion framework that explicitly decouples scene dynamics from
camera pose, enabling fine-grained manipulation of both scene dynamics and camera viewpoint. Our
framework takes continuous world-time sequences and camera trajectories as conditioning inputs,
injecting them into the video diffusion model through a 4D positional embedding in the attention
layer and adaptive normalizations for feature modulation. To train this model, we curate a unique
dataset in which temporal and camera variations are independently parameterized. Experiments show
that our model achieves robust real-world 4D control across diverse timing patterns and camera
trajectories, while preserving high generation quality and outperforming prior work in
controllability.

## Key concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1302 - BulletTime - Decoupled Control of Time and Camera Pose for Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yiming, Zhang, Qihang, Cai, Shengqu, Wu, Tong, Ackermann, Jan, Kuang, Zhengfei, Zheng, Yang, Rajič, Frano, Tang, Siyu, Wetzstein, Gordon

