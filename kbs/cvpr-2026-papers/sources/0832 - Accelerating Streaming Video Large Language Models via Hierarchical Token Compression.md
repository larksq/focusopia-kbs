---
doc_type: source
venue: CVPR 2026
paper_index: 832
---

# 0832. Accelerating Streaming Video Large Language Models via Hierarchical Token Compression

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Accelerating_Streaming_Video_Large_Language_Models_via_Hierarchical_Token_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Accelerating_Streaming_Video_Large_Language_Models_via_Hierarchical_Token_Compression_CVPR_2026_paper.pdf
- Authors: Wang, Yiyu, Liu, Xuyang, Gui, Xiyan, Lin, Xinying, Yang, Boxue, Liao, Chenfei, Chen, Tailai, Zhang, Linfeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0832 - Accelerating Streaming Video Large Language Models via Hierarchical Token Compression]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Abstract

Streaming Video Large Language Models (VideoLLMs) have demonstrated impressive performance across
various video understanding tasks, but they face significant challenges in real-time deployment due
to the high computational cost of processing dense visual tokens from continuous video streams. In
streaming video scenarios, the primary bottleneck lies in the Vision Transformer (ViT) encoding
stage, where redundant processing of temporally similar frames leads to inefficiency. Additionally,
inflated token sequences during LLM pre-filling further exacerbate latency and memory overhead. To
address these challenges, we propose Streaming Token Compression (STC), a plug-and-play hierarchical
framework that seamlessly integrates into existing streaming VideoLLMs, optimizing both ViT encoding
and LLM pre-filling stages to accelerate processing. STC introduces two token-level accelerators:
STC-Cacher, which reduces ViT encoding overhead by caching and reusing features from temporally
similar frames, and STC-Pruner, which compresses the visual token sequence before it enters the LLM,
preserving only the most salient tokens based on both spatial and temporal relevance. Extensive
experiments on four baseline streaming VideoLLMs across five benchmarks demonstrate that STC
outperforms other compression methods. Notably, STC retains up to 99% of accuracy on the ReKV
framework while reducing ViT encoding latency and LLM pre-filling latency by 24.5% and 45.3%.

