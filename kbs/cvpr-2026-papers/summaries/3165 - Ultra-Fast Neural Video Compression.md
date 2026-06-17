---
doc_type: short
full_text: sources/3165 - Ultra-Fast Neural Video Compression.md
---

# 3165. Ultra-Fast Neural Video Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ultra-Fast Neural Video Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Ultra-Fast_Neural_Video_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Ultra-Fast_Neural_Video_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

While neural video codecs (NVCs) have demonstrated superior compression ratio, their prohibitive
computational complexity remains a critical barrier to real-world deployment. This paper introduces
a chunk-based coding framework designed to significantly improve the rate-distortion-complexity
trade-off. Instead of processing frames sequentially, our approach encodes a chunk of multiple
frames into a single compact latent representation and decodes them simultaneously. This is enabled
by cross-frame interaction modules for joint spatial-temporal modeling and frame-specific decoders
for parallel reconstruction. This paradigm not only dramatically enhances coding throughput but also
facilitates more effective modeling of long-term temporal correlations. To further boost speed, we
propose a streamlined entropy coding mechanism that consolidates bit-stream interactions into a
single step, substantially reducing decoding overhead. Building on these innovations, we present
DCVC-UF (Ultra-Fast), a new NVC that sets a new SOTA in performance. Our experiments show that
DCVC-UF can achieve ultra-fast encoding and decoding speeds, significantly outperforming previous
leading codecs. DCVC-UF serves as a notable landmark in the journey of NVC evolution. The code is at
https://github.com/microsoft/DCVC.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/neural-video-compression|Neural Video Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/3165 - Ultra-Fast Neural Video Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jiahao, Xie, Wenxuan, Jia, Zhaoyang, Li, Bin, Guo, Zongyu, Zhang, Xiaoyi, Lu, Yan

