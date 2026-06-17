---
doc_type: short
full_text: sources/2172 - StreamingTOM - Streaming Token Compression for Efficient Video Understanding.md
---

# 2172. StreamingTOM: Streaming Token Compression for Efficient Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** StreamingTOM: Streaming Token Compression for Efficient Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_StreamingTOM_Streaming_Token_Compression_for_Efficient_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_StreamingTOM_Streaming_Token_Compression_for_Efficient_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Unlike offline processing, streaming video vision-language models face two fundamental constraints:
causality and accumulation. Causality prevents access to future frames that offline methods exploit,
while accumulation causes tokens to grow unbounded, creating efficiency bottlenecks. However,
existing approaches only regulate post-LLM kv-cache, leaving costly pre-LLM prefill unchanged. We
introduce StreamingTOM, a training-free, plug-and-play two-stage framework that addresses both
pre-LLM and post-LLM bottlenecks. Causal Temporal Reduction imposes a fixed per-frame budget and
selects tokens based on adjacent-frame changes and token saliency, drastically reducing per-frame
prefill cost by processing only a compact subset of visual tokens, ensuring predictable latency.
Online Quantized Memory stores tokens in 4-bit format, retrieves relevant groups on demand, and
dequantizes them, keeping the active kv-cache bounded regardless of stream length. Experiments
demonstrate our method achieves 15.7x kv-cache compression ratio; compared to prior SOTA (LiveVLM),
it delivers 1.2x lower peak memory and 2x faster TTFT. StreamingTOM achieves state-of-the-art
accuracy among training-free methods with an average of 63.8% on offline benchmarks and 55.8%
accuracy and 3.7 score on RVS. These results demonstrate that real-time streaming video
understanding with bounded active memory is achievable without model retraining.

## Key concepts

- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/2172 - StreamingTOM - Streaming Token Compression for Efficient Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xueyi, Tao, Keda, Shao, Kele, Wang, Huan

