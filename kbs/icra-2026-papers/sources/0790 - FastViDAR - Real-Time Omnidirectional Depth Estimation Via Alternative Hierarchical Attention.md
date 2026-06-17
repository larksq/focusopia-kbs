---
doc_type: source
venue: ICRA 2026
paper_index: 790
---

# 0790. FastViDAR: Real-Time Omnidirectional Depth Estimation Via Alternative Hierarchical Attention

## Provenance

- arXiv: http://arxiv.org/abs/2509.23733v1
- PDF: https://arxiv.org/pdf/2509.23733v1
- Authors: Hangtian Zhao, Xiang Chen, Yizhe Li, Qianhao Wang, Haibo Lu, Fei Gao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0790 - FastViDAR - Real-Time Omnidirectional Depth Estimation Via Alternative Hierarchical Attention]]

## Concepts

- [[concepts/multi-view|Multi View]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/state-estimation|State Estimation]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

In this paper we propose FastViDAR, a novel framework that takes four fisheye camera inputs and
produces a full $360^\circ$ depth map along with per-camera depth, fusion depth, and confidence
estimates. Our main contributions are: (1) We introduce Alternative Hierarchical Attention (AHA)
mechanism that efficiently fuses features across views through separate intra-frame and inter-frame
windowed self-attention, achieving cross-view feature mixing with reduced overhead. (2) We propose a
novel ERP fusion approach that projects multi-view depth estimates to a shared equirectangular
coordinate system to obtain the final fusion depth. (3) We generate ERP image-depth pairs using HM3D
and 2D3D-S datasets for comprehensive evaluation, demonstrating competitive zero-shot performance on
real datasets while achieving up to 20 FPS on NVIDIA Orin NX embedded hardware. Project page:
\href{https://3f7dfc.github.io/FastVidar/}{https://3f7dfc.github.io/FastVidar/}

