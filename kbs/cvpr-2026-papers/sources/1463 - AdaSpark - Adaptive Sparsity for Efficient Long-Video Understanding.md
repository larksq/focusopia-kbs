---
doc_type: source
venue: CVPR 2026
paper_index: 1463
---

# 1463. AdaSpark: Adaptive Sparsity for Efficient Long-Video Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_AdaSpark_Adaptive_Sparsity_for_Efficient_Long-Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_AdaSpark_Adaptive_Sparsity_for_Efficient_Long-Video_Understanding_CVPR_2026_paper.pdf
- Authors: Li, Handong, Liu, Zikang, Guo, Longteng, Yue, Tongtian, Tang, Yepeng, Zhu, Xinxin, Zheng, Chuanyang, Wang, Ziming, Wang, Zhibin, Song, Jun, Yu, Cheng, Zheng, Bo, Liu, Jing
- Local PDF: not downloaded

## Linked summary

- [[summaries/1463 - AdaSpark - Adaptive Sparsity for Efficient Long-Video Understanding]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]

## Abstract

Processing long-form videos with Video Large Language Models (Video-LLMs) is computationally
prohibitive. Current efficiency methods often compromise fine-grained perception through
irreversible information disposal or inhibit long-range temporal modeling via rigid, predefined
sparse patterns. This paper introduces AdaSpark, an adaptive sparsity framework designed to address
these limitations. AdaSpark first partitions video inputs into 3D spatio-temporal cubes. It then
employs two co-designed, context-aware components: (1) Adaptive Cube-Selective Attention
(AdaS-Attn), which dynamically selects a subset of relevant video cubes to attend for each query
token, and (2) Adaptive Token-Selective FFN (AdaS-FFN), which selectively processes only the most
salient tokens within each cube. An entropy-based (Top-p) selection mechanism adaptively allocates
computational resources based on input complexity. Experiments demonstrate that AdaSpark
significantly reduces computational load by up to 57% FLOPs while maintaining comparable performance
to dense models and preserving fine-grained, long-range dependencies, as validated on challenging
hour-scale video benchmarks.

