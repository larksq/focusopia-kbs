---
doc_type: short
full_text: sources/0126 - Streaming Diffusion Model for Fast Infrared and Visible Video Fusion.md
---

# 0126. Streaming Diffusion Model for Fast Infrared and Visible Video Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Streaming Diffusion Model for Fast Infrared and Visible Video Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Streaming_Diffusion_Model_for_Fast_Infrared_and_Visible_Video_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Streaming_Diffusion_Model_for_Fast_Infrared_and_Visible_Video_Fusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Infrared and visible video fusion is pivotal for robust perceptual systems, aiming to synthesize a
comprehensive video stream that leverages both thermal resilience and textured details. However,
prevailing methods, by treating videos as sequences of independent frames, inherently introduce
temporal incoherence, such as flickering and ghosting artifacts. While diffusion models possess
strong generative priors to remedy this, their iterative nature is prohibitively slow for video. To
resolve this fundamental dilemma, we propose a streaming diffusion model for efficient infrared and
visible video fusion, termed SDMFusion. Our key insight is to exploit the generative prior of a
pre-trained diffusion model into a one-step sampling framework, while explicitly modeling temporal
dynamics. We design a memory-augmented latent pipeline where a temporal aggregation adapter aligns
and propagates cross-frame features to ensure coherence, supported by a dedicated temporal
consistency loss. This approach effectively decouples the challenge of achieving high fidelity from
maintaining temporal stability. Extensive experiments on four benchmarks demonstrate that our method
establishes a new state-of-the-art, generating fused videos with exceptional spatio-temporal
consistency at a speed suitable for real-time application. The code is available at
https://github.com/DandanYoung/SDMFusion.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0126 - Streaming Diffusion Model for Fast Infrared and Visible Video Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Jinyuan, Sun, Ludan, Ma, Tengyu, Yang, Chunyan, Jiang, Zhiying, Ma, Long, Liu, Risheng, Fan, Xin

