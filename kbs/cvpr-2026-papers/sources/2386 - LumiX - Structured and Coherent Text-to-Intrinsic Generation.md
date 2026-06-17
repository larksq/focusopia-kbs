---
doc_type: source
venue: CVPR 2026
paper_index: 2386
---

# 2386. LumiX: Structured and Coherent Text-to-Intrinsic Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_LumiX_Structured_and_Coherent_Text-to-Intrinsic_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_LumiX_Structured_and_Coherent_Text-to-Intrinsic_Generation_CVPR_2026_paper.pdf
- Authors: Han, Xu, Zhang, Biao, Tang, Xiangjun, Li, Xianzhi, Wonka, Peter
- Local PDF: not downloaded

## Linked summary

- [[summaries/2386 - LumiX - Structured and Coherent Text-to-Intrinsic Generation]]

## Concepts

- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

We present LumiX, a structured diffusion framework for coherent text-to-intrinsic generation.
Conditioned on text prompts, LumiX jointly generates a comprehensive set of intrinsic maps (e.g.,
albedo, irradiance, normal, depth, and final color), providing a structured and physically
consistent description of an underlying scene. This is enabled by two key contributions: 1)
Query-Broadcast Attention, a mechanism that ensures structural consistency by sharing queries across
all maps in each self-attention block. 2) Tensor LoRA, a tensor-based adaptation that
parameter-efficiently models cross-map relations for efficient joint training. Together, these
designs enable stable joint diffusion training and unified generation of multiple intrinsic
properties. Experiments show that LumiX produces coherent and physically meaningful results,
achieving 23% higher alignment and a better preference score (0.19 vs. -0.41) compared to the state
of the art, and it can also perform image-conditioned intrinsic decomposition within the same
framework.

