---
doc_type: short
full_text: sources/3067 - FlashMotion - Few-Step Controllable Video Generation with Trajectory Guidance.md
---

# 3067. FlashMotion: Few-Step Controllable Video Generation with Trajectory Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlashMotion: Few-Step Controllable Video Generation with Trajectory Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_FlashMotion_Few-Step_Controllable_Video_Generation_with_Trajectory_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_FlashMotion_Few-Step_Controllable_Video_Generation_with_Trajectory_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in trajectory-controllable video generation have achieved remarkable progress.
Previous methods mainly use adapter-based architectures for precise motion control along predefined
trajectories.However, all these methods rely on a multi-step denoising process, leading to
substantial time redundancy and computational overhead.While existing video distillation methods
successfully distill multi-step generators into few-step, directly applying these approaches to
trajectory-controllable video generation results in noticeable degradation in both video quality and
trajectory accuracy.To bridge this gap, we introduce FlashMotion, a novel training framework
designed for few-step trajectory-controllable video generation.We first train a trajectory adapter
on a multi-step video generator for precise trajectory control.Then, we distill the generator into a
few-step version to accelerate video generation.Finally, we finetune the adapter using a hybrid
strategy that combines diffusion and adversarial objectives, aligning it with the few-step generator
to produce high-quality, trajectory-accurate videos.For evaluation, we introduce FlashBench, a
benchmark for long-sequence trajectory-controllable video generation that measures both video
quality and trajectory accuracy across varying numbers of foreground objects. Experiments on two
adapter architectures show that FlashMotion surpasses existing video distillation methods and
previous multi-step models in both visual quality and trajectory consistency.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3067 - FlashMotion - Few-Step Controllable Video Generation with Trajectory Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Quanhao, Xing, Zhen, Wang, Rui, Cao, Haidong, Dai, Qi, Dong, Daoguo, Wu, Zuxuan

