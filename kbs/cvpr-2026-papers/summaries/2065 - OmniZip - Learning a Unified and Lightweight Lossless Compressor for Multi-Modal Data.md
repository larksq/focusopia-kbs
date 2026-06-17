---
doc_type: short
full_text: sources/2065 - OmniZip - Learning a Unified and Lightweight Lossless Compressor for Multi-Modal Data.md
---

# 2065. OmniZip: Learning a Unified and Lightweight Lossless Compressor for Multi-Modal Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniZip: Learning a Unified and Lightweight Lossless Compressor for Multi-Modal Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_OmniZip_Learning_a_Unified_and_Lightweight_Lossless_Compressor_for_Multi-Modal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_OmniZip_Learning_a_Unified_and_Lightweight_Lossless_Compressor_for_Multi-Modal_CVPR_2026_paper.pdf

## Abstract-backed summary

Lossless compression is essential for efficient data storage and transmission. Although
learning-based lossless compressors achieve strong results, most of them are designed for a single
modality, leading to redundant compressor deployments in multi-modal settings. Designing a unified
multi-modal compressor is critical yet challenging, as different data types vary largely in format,
dimension, and statistics. Multi-modal large language models offer a promising resolution but remain
too complex for practical use. Thus, we propose OmniZip, a unified and lightweight lossless
compressor for multi-modal data (like image, text, speech, tactile, database, and gene sequence).
Built on a lightweight backbone, OmniZip incorporates three key components to enable efficient
multi-modal lossless compression: a modality-unified tokenizer that reversibly transforms diverse
data into tokens, a modality-routing context learning mechanism that enables flexible multi-modal
context modeling, and a modality-routing feedforward design that further enhances the model's
nonlinear representation flexibility. A reparameterization training strategy is used to enhance
model capacity. It outperforms or matches other state-of-the-art compressors on multiple modalities,
achieving 42%, 57%, 62% and 42%, 53% higher compression efficiency than gzip on CLIC-M, TouchandGo,
enwik9, LibriSpeech, and WikiSQL datasets, respectively. It also supports near real-time inference
on resource-constrained edge devices, reaching up to 1MB/s on MacBook CPUs and iPhone NPUs. Our code
will be released upon acceptance.

## Key concepts

- [[concepts/model-quantization|Model Quantization]]
- [[concepts/post-training-quantization|Post-Training Quantization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2065 - OmniZip - Learning a Unified and Lightweight Lossless Compressor for Multi-Modal Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yan, Cheng, Zhengxue, Zhang, Junxuan, Zhou, Dajiang, Gu, Qunshan, Wang, Qi, Song, Li

