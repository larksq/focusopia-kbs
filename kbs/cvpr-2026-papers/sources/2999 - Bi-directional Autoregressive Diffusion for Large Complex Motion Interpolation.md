---
doc_type: source
venue: CVPR 2026
paper_index: 2999
---

# 2999. Bi-directional Autoregressive Diffusion for Large Complex Motion Interpolation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Bi-directional_Autoregressive_Diffusion_for_Large_Complex_Motion_Interpolation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Bi-directional_Autoregressive_Diffusion_for_Large_Complex_Motion_Interpolation_CVPR_2026_paper.pdf
- Authors: Ma, Yongrui, Zhao, Shijie, Yao, Mingde, Li, Junlin, Zhang, Li, Liu, Xiaohong, Dou, Qi, Gu, Jinwei, Xue, Tianfan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2999 - Bi-directional Autoregressive Diffusion for Large Complex Motion Interpolation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Despite recent progress, diffusion-based video frame interpolation methods still struggle with
large, complex motions, resulting in discontinuous motions and inconsistent object appearances
across frames. We observe that these limitations arise from both the current full-sequence
interpolation strategy and the pixel reconstruction training objective. To solve these challenges,
we propose ARVFI, a novel video diffusion-based interpolation method for large complex motion
interpolation. Instead of generating all intermediate frames simultaneously, ARVFI interpolates in
an autoregressive manner from two input frames to the middle ones. Thus, ARVFI interpolates a frame
that is further away from the inputs based on all previous interpolation results, resulting in
smoother motion transitions and better temporal consistency. Additionally, ARVFI further utilizes
DINOv3 features as motion representations, which provide high-level semantics for accurate motion
estimation, compared with a simple pixel-level loss. With all these designs, ARVFI generates the
intermediate DINOv3 features first and then the frames with an effective conditional generation
method for frames. Our ARVFI consistently outperforms existing methods with superior interpolation
accuracy and visual quality.

