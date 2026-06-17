---
doc_type: short
full_text: sources/2910 - Revisiting Multimodal KV Cache Compression - A Frequency-Domain-Guided Outlier-KV-Aware Approach.md
---

# 2910. Revisiting Multimodal KV Cache Compression: A Frequency-Domain-Guided Outlier-KV-Aware Approach

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting Multimodal KV Cache Compression: A Frequency-Domain-Guided Outlier-KV-Aware Approach
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Revisiting_Multimodal_KV_Cache_Compression_A_Frequency-Domain-Guided_Outlier-KV-Aware_Approach_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Revisiting_Multimodal_KV_Cache_Compression_A_Frequency-Domain-Guided_Outlier-KV-Aware_Approach_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models suffer from substantial inference overhead since multimodal KV
Cache grows proportionally with the visual input length. Existing multimodal KV cache compression
methods mostly rely on attention score to reduce cache size, which makes them are incompatible with
established efficient attention kernels (e.g., FlashAttention) and ignores the contribution of value
vectors to the attention output. In this work, we revisit multimodal KV cache compression from the
perspective of the KV matrices' distribution. First, we observe that frequency-domain energy of
multimodal KV matrices is predominantly concentrated in low-frequency and extract this principal
energy via a low-pass filter. Further, we find that removing KV pairs that deviate substantially
from this principal energy leads to a pronounced performance drop, which we define as Outlier KVs.
Considering Outlier KVs are more likely to encode features critical for inference, we propose
FlashCache, a frequency-domain-guided, Outlier-KV-aware KV Cache compression framework. First, we
introduce an Outlier KV Recognition Module that models the principal component of multimodal KV
matrices in the frequency domain and preferentially retains KV pairs that significantly deviate from
it. Furthermore, Dynamic Budget Allocation Module is designed to adaptively determine the per-layer
KV cache size to retain more Outlier KVs. Experiments on multiple MLLMs and benchmarks demonstrate
that FlashCache outperforms state-of-the-art multimoal KV compression methods, achieving up to 1.69x
faster decoding with 80% lower KV memory usage while maintaining task performance.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/2910 - Revisiting Multimodal KV Cache Compression - A Frequency-Domain-Guided Outlier-KV-Aware Approach]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yaoxin, Ye, Peng, Tan, Xudong, Tu, Chongjun, Zhao, Maosen, Hao, Jia, Chen, Tao

