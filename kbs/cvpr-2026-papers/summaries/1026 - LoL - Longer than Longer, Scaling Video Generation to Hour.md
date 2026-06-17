---
doc_type: short
full_text: sources/1026 - LoL - Longer than Longer, Scaling Video Generation to Hour.md
---

# 1026. LoL: Longer than Longer, Scaling Video Generation to Hour

**Source type:** CVPR 2026 accepted paper
**Paper title:** LoL: Longer than Longer, Scaling Video Generation to Hour
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cui_LoL_Longer_than_Longer_Scaling_Video_Generation_to_Hour_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_LoL_Longer_than_Longer_Scaling_Video_Generation_to_Hour_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent research in long-form video generation has shifted from bidirectional to autoregressive
models, yet these methods commonly suffer from error accumulation and a loss of long-term coherence.
While attention sink frames have been introduced to mitigate this performance decay, they often
induce a critical failure mode we term sink-collapse: the generated content repeatedly reverts to
the sink frame, resulting in abrupt scene resets and cyclic motion patterns. Our analysis reveals
that sink-collapse originates from an inherent conflict between the periodic structure of Rotary
Position Embedding (RoPE) and the multi-head attention mechanisms prevalent in current generative
models. To address it, we propose a lightweight, training-free approach that effectively suppresses
this behavior by introducing multi-head RoPE jitter that breaks inter-head attention homogenization
and mitigates long-horizon collapse. Extensive experiments show that our method successfully
alleviates sink-collapse while preserving generation quality. To the best of our knowledge, this
work achieves the first demonstration of real-time, streaming, and infinite-length video generation
with little quality decay. As an illustration of this robustness, we generate continuous videos up
to 12 hours in length, which, to our knowledge, is among the longest publicly demonstrated results
in streaming video generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1026 - LoL - Longer than Longer, Scaling Video Generation to Hour]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cui, Justin, Wu, Jie, Li, Ming, Yang, Tao, Li, Xiaojie, Wang, Rui, Bai, Andrew, Ban, Yuanhao, Hsieh, Cho-Jui

