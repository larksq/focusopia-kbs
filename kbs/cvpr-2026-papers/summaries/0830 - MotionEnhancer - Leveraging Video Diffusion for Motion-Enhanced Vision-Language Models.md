---
doc_type: short
full_text: sources/0830 - MotionEnhancer - Leveraging Video Diffusion for Motion-Enhanced Vision-Language Models.md
---

# 0830. MotionEnhancer: Leveraging Video Diffusion for Motion-Enhanced Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MotionEnhancer: Leveraging Video Diffusion for Motion-Enhanced Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_MotionEnhancer_Leveraging_Video_Diffusion_for_Motion-Enhanced_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_MotionEnhancer_Leveraging_Video_Diffusion_for_Motion-Enhanced_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

The new era has witnessed a remarkable capability to extend Vision-Language Models (VLMs) for
tackling tasks of video understanding. While current VLMs excel at event- or story-level
understanding, their ability to capture fine-grained motion details remains limited, primarily due
to their focus on high-level static semantic structures and macro-event logic. In contrast, Video
Diffusion Models (VDMs) are adept at modeling dynamic motion patterns, benefiting from large-scale
video data and the intrinsic requirement of temporal generation. In this paper, we introduce
MotionEnhancer, a novel approach that leverages motion priors distilled from a powerful video
diffusion model as auxiliary supervision to enhance the motion understanding capability of a VLM via
attention alignment. MotionEnhancer comprises two simple parameter-free modules, Motion-sensitive
Head Selection (MHS) and Motion-salient Text Token Identification (MTTI), to directly extract and
optimize motion-related attentions from the VDM in a computation-only manner. MotionEnhancer
provides a scalable solution for motion understanding without additional training parameters,
modifications to existing architectures, or tool calling. Extensive experiments demonstrate that
MotionEnhancer can achieve consistent improvements over state-of-the-art VLMs on two motion-level
video understanding benchmarks, especially on motion-related metrics.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0830 - MotionEnhancer - Leveraging Video Diffusion for Motion-Enhanced Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Yifan, Zhang, Chao, Ma, Ruifei, Gao, Fei, Yang, Zhifei, Qi, Jiaxing, Chen, Zhipeng

