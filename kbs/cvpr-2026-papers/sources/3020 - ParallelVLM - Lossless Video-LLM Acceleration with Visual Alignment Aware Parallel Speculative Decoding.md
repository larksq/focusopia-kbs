---
doc_type: source
venue: CVPR 2026
paper_index: 3020
---

# 3020. ParallelVLM: Lossless Video-LLM Acceleration with Visual Alignment Aware Parallel Speculative Decoding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kong_ParallelVLM_Lossless_Video-LLM_Acceleration_with_Visual_Alignment_Aware_Parallel_Speculative_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kong_ParallelVLM_Lossless_Video-LLM_Acceleration_with_Visual_Alignment_Aware_Parallel_Speculative_CVPR_2026_paper.pdf
- Authors: Kong, Quan, Shen, Yuhao, Ji, Yicheng, Li, Huan, Wang, Cong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3020 - ParallelVLM - Lossless Video-LLM Acceleration with Visual Alignment Aware Parallel Speculative Decoding]]

## Concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Abstract

Although current Video-LLMs achieve impressive performance in video understanding tasks, their
autoregressive decoding efficiency remains constrained by the massive number of video tokens. Visual
token pruning can partially ease this bottleneck, yet existing approaches still suffer from
information loss and yield only modest acceleration in decoding. In this paper, we propose
ParallelVLM, a training-free draft-then-verify speculative decoding framework that overcomes both
mutual waiting and limited speedup-ratio problems between draft and target models in long-video
settings. ParallelVLM features two parallelized stages that maximize hardware utilization and
incorporates an Unbiased Verifier-Guided Pruning strategy to better align the draft and target
models by eliminating the positional bias in attention-guided pruning. Extensive experiments
demonstrate that ParallelVLM effectively expands the draft window by 1.6-1.8x with high accepted
lengths, and accelerates various video understanding benchmarks by 3.36x on LLaVA-Onevision-72B and
2.42x on Qwen2.5-VL-32B compared with vanilla autoregressive decoding.

