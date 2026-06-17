---
doc_type: source
venue: CVPR 2026
paper_index: 157
---

# 0157. StreamAvatar: Streaming Diffusion Models for Real-Time Interactive Human Avatars

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_StreamAvatar_Streaming_Diffusion_Models_for_Real-Time_Interactive_Human_Avatars_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_StreamAvatar_Streaming_Diffusion_Models_for_Real-Time_Interactive_Human_Avatars_CVPR_2026_paper.pdf
- Authors: Sun, Zhiyao, Peng, Ziqiao, Ma, Yifeng, Chen, Yi, Zhou, Zhengguang, Zhou, Zixiang, Zhang, Guozhen, Zhang, Youliang, Zhou, Yuan, Lu, Qinglin, Liu, Yong-Jin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0157 - StreamAvatar - Streaming Diffusion Models for Real-Time Interactive Human Avatars]]

## Concepts

- [[concepts/3d-human-avatars|3D Human Avatars]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-avatars|Human Avatars]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Real-time, streaming interactive avatars represent a critical yet challenging goal in digital human
research. Although diffusion-based human avatar generation methods achieve remarkable success, their
non-causal architecture and high computational costs make them unsuitable for streaming. Moreover,
existing interactive approaches are typically restricted to the head-and-shoulder region, limiting
their ability to produce gestures and body motions. To address these challenges, we propose a
two-stage autoregressive adaptation and acceleration framework that applies autoregressive
distillation and adversarial refinement to adapt a high-fidelity human video diffusion model for
real-time, interactive streaming. To ensure long-term stability and consistency, we introduce three
key components: a Reference Sink, a Reference-Anchored Positional Re-encoding (RAPR) strategy, and a
Consistency-Aware Discriminator. Building on this framework, we develop a one-shot, interactive,
human avatar model capable of generating both natural talking and listening behaviors with coherent
gestures. Extensive experiments demonstrate that our method achieves state-of-the-art performance,
surpassing existing approaches in generation quality, real-time efficiency, and interaction
naturalness.

