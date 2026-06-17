---
doc_type: short
full_text: sources/0893 - Causality in Video Diffusers is Separable from Denoising.md
---

# 0893. Causality in Video Diffusers is Separable from Denoising

**Source type:** CVPR 2026 accepted paper
**Paper title:** Causality in Video Diffusers is Separable from Denoising
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_Causality_in_Video_Diffusers_is_Separable_from_Denoising_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_Causality_in_Video_Diffusers_is_Separable_from_Denoising_CVPR_2026_paper.pdf

## Abstract-backed summary

Causality--referring to temporal, uni-directional cause-effect relationships between
components--underlies many complex generative processes, including videos, language, and robot
trajectories.Current causal diffusion models entangle temporal reasoning with iterative denoising,
applying causal attention across all layers, at every denoising step, and over the entire context.In
this paper, we show that the causal computation in these models is separable from the multi-step
denoising process.Through systematic probing of autoregressive video diffusers, we uncover two key
regularities:(1) early blocks produce highly similar features across denoising steps, indicating
redundant computation along the diffusion trajectory; and(2) deeper blocks exhibit sparse
cross-frame attention and primarily perform intra-frame rendering.Motivated by these findings, we
introduce Separable Causal Diffusion (SCD), a new architecture that explicitly decouples
once-per-frame temporal reasoning, via a causal transformer encoder, from multi-step frame-wise
rendering, via a lightweight diffusion decoder.Extensive experiments on both pretraining and
post-training tasks across synthetic and real benchmarks show that CSD significantly improves
throughput and latency while matching or surpassing the generation quality of strong causal
diffusion baselines.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-reasoning|Video Reasoning]]

## Source note

- [[sources/0893 - Causality in Video Diffusers is Separable from Denoising]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bai, Xingjian, He, Guande, Li, Zhengqi, Shechtman, Eli, Huang, Xun, Wu, Zongze

