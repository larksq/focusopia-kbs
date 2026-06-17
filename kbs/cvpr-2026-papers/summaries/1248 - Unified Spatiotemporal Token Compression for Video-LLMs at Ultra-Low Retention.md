---
doc_type: short
full_text: sources/1248 - Unified Spatiotemporal Token Compression for Video-LLMs at Ultra-Low Retention.md
---

# 1248. Unified Spatiotemporal Token Compression for Video-LLMs at Ultra-Low Retention

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unified Spatiotemporal Token Compression for Video-LLMs at Ultra-Low Retention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Du_Unified_Spatiotemporal_Token_Compression_for_Video-LLMs_at_Ultra-Low_Retention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Du_Unified_Spatiotemporal_Token_Compression_for_Video-LLMs_at_Ultra-Low_Retention_CVPR_2026_paper.pdf

## Abstract-backed summary

Video large language models (Video-LLMs) face high computational costs due to large volumes of
visual tokens. Existing token compression methods typically adopt a two-stage spatiotemporal
compression strategy, relying on stage-specific metrics and an implicit assumption of spatiotemporal
separability. Under extremely low retention ratios, however, such approaches often result in
unbalanced allocation and loss of visual evidence essential for question answering. We reformulate
token compression as a spatiotemporal allocation task within a global token retention pool. We
propose a unified selection mechanism that integrates attention weights and semantic similarity to
globally select tokens with high contribution and low redundancy. Unselected tokens are merged via
clustering and refilled, preserving information integrity. Inside the LLM, we further introduce
text-aware merging to perform secondary compression based on query relevance. Without requiring
retraining, our method serves as a plug-and-play module compatible with existing Video-LLMs.
Experiments show that retaining only about 2% of visual tokens preserves 90.1% of baseline
performance across multiple benchmarks, while reducing FLOPs to roughly 2.6%. These benefits
generalize across diverse backbones, decreasing end-to-end inference latency and memory consumption.
Our unified spatiotemporal token compression strategy establishes the state-of-the-art in video
understanding under ultra-low token retention.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/1248 - Unified Spatiotemporal Token Compression for Video-LLMs at Ultra-Low Retention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Du, Junhao, Xue, Jialong, Li, Anqi, Dai, Jincheng, Lu, Guo

