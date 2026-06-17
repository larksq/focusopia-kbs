---
doc_type: short
full_text: sources/3829 - SJD-PAC - Accelerating Speculative Jacobi Decoding via Proactive Drafting and Adaptive Continuation.md
---

# 3829. SJD-PAC: Accelerating Speculative Jacobi Decoding via Proactive Drafting and Adaptive Continuation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SJD-PAC: Accelerating Speculative Jacobi Decoding via Proactive Drafting and Adaptive Continuation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kang_SJD-PAC_Accelerating_Speculative_Jacobi_Decoding_via_Proactive_Drafting_and_Adaptive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kang_SJD-PAC_Accelerating_Speculative_Jacobi_Decoding_via_Proactive_Drafting_and_Adaptive_CVPR_2026_paper.pdf

## Abstract-backed summary

Speculative Jacobi Decoding (SJD) offers a draft-model-free approach to accelerate autoregressive
text-to-image synthesis. However, the high-entropy nature of visual generation yields low
draft-token acceptance rates in complex regions, creating a bottleneck that severely limits overall
throughput. To overcome this, we introduce SJD-PAC, an enhanced SJD framework. First, SJD-PAC
employs a proactive drafting strategy to improve local acceptance rates in these challenging
high-entropy regions. Second, we introduce an adaptive continuation mechanism that sustains sequence
validation after an initial rejection, bypassing the need for full resampling. Working in tandem,
these optimizations significantly increase the average acceptance length per step, boosting
inference speed while strictly preserving the target distribution. Experiments on standard
text-to-image benchmarks demonstrate that SJD-PAC achieves a 3.8x speedup with lossless image
quality.

## Key concepts

- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3829 - SJD-PAC - Accelerating Speculative Jacobi Decoding via Proactive Drafting and Adaptive Continuation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kang, Jialiang, Shu, Han, Li, Wenshuo, Zhai, Yingjie, Chen, Xinghao

