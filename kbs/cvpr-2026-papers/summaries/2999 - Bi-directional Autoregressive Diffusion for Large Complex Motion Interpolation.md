---
doc_type: short
full_text: sources/2999 - Bi-directional Autoregressive Diffusion for Large Complex Motion Interpolation.md
---

# 2999. Bi-directional Autoregressive Diffusion for Large Complex Motion Interpolation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bi-directional Autoregressive Diffusion for Large Complex Motion Interpolation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Bi-directional_Autoregressive_Diffusion_for_Large_Complex_Motion_Interpolation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Bi-directional_Autoregressive_Diffusion_for_Large_Complex_Motion_Interpolation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2999 - Bi-directional Autoregressive Diffusion for Large Complex Motion Interpolation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Yongrui, Zhao, Shijie, Yao, Mingde, Li, Junlin, Zhang, Li, Liu, Xiaohong, Dou, Qi, Gu, Jinwei, Xue, Tianfan

