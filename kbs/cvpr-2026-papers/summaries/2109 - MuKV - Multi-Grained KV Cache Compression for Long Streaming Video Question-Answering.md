---
doc_type: short
full_text: sources/2109 - MuKV - Multi-Grained KV Cache Compression for Long Streaming Video Question-Answering.md
---

# 2109. MuKV: Multi-Grained KV Cache Compression for Long Streaming Video Question-Answering

**Source type:** CVPR 2026 accepted paper
**Paper title:** MuKV: Multi-Grained KV Cache Compression for Long Streaming Video Question-Answering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_MuKV_Multi-Grained_KV_Cache_Compression_for_Long_Streaming_Video_Question-Answering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_MuKV_Multi-Grained_KV_Cache_Compression_for_Long_Streaming_Video_Question-Answering_CVPR_2026_paper.pdf

## Abstract-backed summary

Long streaming video QA remains challenging due to growing visual tokens and limited reasoning
length of large language models (LLMs). KV-caching stores the Key-Value (KV) of the historical
tokens via LLM prefill and enables more efficient streaming QA. However, existing methods cache
every one or two frames, causing redundant memory usage and losing fine-grained spatial details
within frame or temporal contexts across frames. This paper proposes MuKV, a method that features a
multi-grained KV cache compression module and a semi-hierarchical retrieval approach to improve both
efficiency and accuracy for long streaming VideoQA. For the offline KV cache, MuKV extracts visual
representations at patch-, frame-, and segment-levels. The multiple levels of granularity preserve
both local cues and global temporal context, while maintaining efficiency with a dual signal token
compression mechanism guided by self-attention and frequency. For online QA, MuKV designs a
semi-hierarchical retrieval method to retrieve relevant KV caches for answer generation. Experiments
on long-streaming VideoQA benchmarks show that MuKV significantly improves answer accuracy, without
sacrificing memory and online QA efficiency. Moreover, our compression mechanism alone brings
consistent benefits across answer accuracy, memory, and QA efficiency over baselines, showcasing
highly effective contribution.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/2109 - MuKV - Multi-Grained KV Cache Compression for Long Streaming Video Question-Answering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Junbin, Chen, Jiajun, Sun, Tianxiang, Yang, Xun, Yao, Angela

