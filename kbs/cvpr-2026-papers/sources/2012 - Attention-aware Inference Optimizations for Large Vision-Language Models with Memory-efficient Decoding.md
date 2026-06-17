---
doc_type: source
venue: CVPR 2026
paper_index: 2012
---

# 2012. Attention-aware Inference Optimizations for Large Vision-Language Models with Memory-efficient Decoding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ilhan_Attention-aware_Inference_Optimizations_for_Large_Vision-Language_Models_with_Memory-efficient_Decoding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ilhan_Attention-aware_Inference_Optimizations_for_Large_Vision-Language_Models_with_Memory-efficient_Decoding_CVPR_2026_paper.pdf
- Authors: Ilhan, Fatih, Liu, Gaowen, Kompella, Ramana Rao, Tekin, Selim Furkan, Huang, Tiansheng, Yahn, Zachary, Xu, Yichang, Liu, Ling
- Local PDF: not downloaded

## Linked summary

- [[summaries/2012 - Attention-aware Inference Optimizations for Large Vision-Language Models with Memory-efficient Decoding]]

## Concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Large Vision-Language Models (VLMs) have achieved remarkable success in multi-modal reasoning, but
their inference time efficiency remains a significant challenge due to the memory overhead during
decoding, especially when the query and answer of VLMs consist of long sequences of visual and text
tokens. This paper presents AttentionPack, an adaptive and attention-aware optimization framework
tailored for large vision-language models with improving memory-efficiency during decoding, focusing
on addressing the challenges due to the increased high number of visual inputs and interactions,
particularly in long-context tasks with multiple high-resolution images or videos. AttentionPack is
novel in two aspects: (i) We introduce a multi-head attention compaction method for economically
storing key and value matrices by exploiting the implicit low-rank structure, and (ii) we develop a
token-specific attention-aware decompression mechanism to reduce latency overhead. Experimental
results on multiple benchmarks demonstrate that AttentionPack improves memory efficiency by up to
8x, enabling higher batch sizes and faster batch inference while preserving the model output quality
or longer context lengths for superior retrieval performance. We also report the effectiveness of
AttentionPack combined with eviction, quantization and kernel fusion, showing further efficiency
gains for resource-limited environments.

