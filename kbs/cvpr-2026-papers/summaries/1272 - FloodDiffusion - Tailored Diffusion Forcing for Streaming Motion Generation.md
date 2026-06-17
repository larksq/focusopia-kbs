---
doc_type: short
full_text: sources/1272 - FloodDiffusion - Tailored Diffusion Forcing for Streaming Motion Generation.md
---

# 1272. FloodDiffusion: Tailored Diffusion Forcing for Streaming Motion Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FloodDiffusion: Tailored Diffusion Forcing for Streaming Motion Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_FloodDiffusion_Tailored_Diffusion_Forcing_for_Streaming_Motion_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_FloodDiffusion_Tailored_Diffusion_Forcing_for_Streaming_Motion_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

We present FloodDiffusion, a new framework for text-driven, streaming human motion generation. Given
time-varying text prompts, FloodDiffusion generates text-aligned, seamless motion sequences with
real-time latency.Unlike existing methods that rely on chunk-by-chunk or auto-regressive model with
diffusion head, we adopt a diffusion forcing framework to model this time-series generation task
under time-varying control events.We find that a straightforward implementation of vanilla diffusion
forcing (as proposed for video models) fails to model real motion distributions. We demonstrate that
to guarantee modeling the output distribution, the vanilla diffusion forcing must be tailored to:
(i) train with a bi-directional attention instead of casual attention; (ii) implement a lower
triangular time scheduler instead of a random one; (iii) utilize a continues time-varying way to
introduce text conditioning.With these improvements, we demonstrate in the first time that the
diffusion forcing-based framework achieves state-of-the-art performance on the streaming motion
generation task, reaching an FID of 0.057 on the HumanML3D benchmark. Models, code, and weights are
available.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]

## Source note

- [[sources/1272 - FloodDiffusion - Tailored Diffusion Forcing for Streaming Motion Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Yiyi, Wu, Yuhan, Li, Kunhang, Zhou, You, Zheng, Bo, Liu, Haiyang

