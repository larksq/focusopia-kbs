---
doc_type: source
venue: CVPR 2026
paper_index: 3533
---

# 3533. Endless World: Real-Time 3D-Aware Long Video Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Endless_World_Real-Time_3D-Aware_Long_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Endless_World_Real-Time_3D-Aware_Long_Video_Generation_CVPR_2026_paper.pdf
- Authors: Zhang, Ke, Xu, Jiacong, Mei, Yiqun, Patel, Vishal M.
- Local PDF: not downloaded

## Linked summary

- [[summaries/3533 - Endless World - Real-Time 3D-Aware Long Video Generation]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-reasoning|Video Reasoning]]

## Abstract

Producing long, coherent video sequences with stable 3D structure remains a major challenge,
particularly in streaming scenarios. Motivated by this, we introduce Endless World, a real-time
framework for infinite, 3D-consistent video generation. To support infinite video generation, we
introduce a conditional autoregressive training strategy that aligns newly generated content with
existing video frames. This design preserves long-range dependencies while remaining computationally
efficient, enabling real-time inference on a single GPU without additional training overhead.
Moreover, our Endless World integrates global 3D-aware attention to provide continuous geometric
guidance across time. Our 3D injection mechanism enforces physical plausibility and geometric
consistency throughout extended sequences, addressing key challenges in long-horizon and dynamic
scene synthesis. Extensive experiments demonstrate that Endless World produces long, stable, and
visually coherent videos, achieving competitive or superior performance to existing methods in both
visual fidelity and spatial consistency. Our code will be released after review.

