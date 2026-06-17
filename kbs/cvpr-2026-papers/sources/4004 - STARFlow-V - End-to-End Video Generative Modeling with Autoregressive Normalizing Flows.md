---
doc_type: source
venue: CVPR 2026
paper_index: 4004
---

# 4004. STARFlow-V: End-to-End Video Generative Modeling with Autoregressive Normalizing Flows

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_STARFlow-V_End-to-End_Video_Generative_Modeling_with_Autoregressive_Normalizing_Flows_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_STARFlow-V_End-to-End_Video_Generative_Modeling_with_Autoregressive_Normalizing_Flows_CVPR_2026_paper.pdf
- Authors: Gu, Jiatao, Shen, Ying, Chen, Tianrong, Dinh, Laurent, Wang, Yuyang, Bautista, Miguel Angel, Berthelot, David, Susskind, Josh, Zhai, Shuangfei
- Local PDF: not downloaded

## Linked summary

- [[summaries/4004 - STARFlow-V - End-to-End Video Generative Modeling with Autoregressive Normalizing Flows]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Abstract

Normalizing flows (NFs) are end-to-end likelihood-based generative models for continuous data, and
have recently regained attention with encouraging progress on image generation. Yet in the video
generation domain, where spatiotemporal complexity and computational cost are substantially higher,
state-of-the-art systems almost exclusively rely on diffusion-based models. In this work, we revisit
this design space by presenting STARFlow-V, a normalizing flow-based video generator with
substantial benefits such as end-to-end learning, robust causal prediction and native likelihood
estimation. Building upon the recently proposed STARFlow, STARFlow-V operates in the spatiotemporal
latent space with a global-local architecture which restricts causal dependencies to a global latent
space while preserving rich local within-frame interactions. This eases error accumulation over
time, a common pitfall of standard autoregressive diffusion model generation. Additionally, we
propose flow-score matching, which equips the model with a light-weight causal denoiser to improve
the video generation consistency in an autoregressive fashion. To improve the sampling efficiency,
STARFlow-V employs a video-aware Jacobi iteration scheme that recasts inner updates as
parallelizable iterations without breaking causality. Thanks to the invertible structure, the same
model can natively support text-to-video, image-to-video as well as video-to-video generation tasks.
Empirically, STARFlow-V achieves strong visual fidelity and temporal consistency with practical
sampling throughput relative to diffusion-based baselines. These results present the first evidence,
to our knowledge, that NFs are capable of high-quality autoregressive video generation, establishing
them as a promising research direction for building world models.

