---
doc_type: short
full_text: sources/1438 - Scaling Parallel Sequence Models to Vision Foundation Models.md
---

# 1438. Scaling Parallel Sequence Models to Vision Foundation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scaling Parallel Sequence Models to Vision Foundation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Scaling_Parallel_Sequence_Models_to_Vision_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Scaling_Parallel_Sequence_Models_to_Vision_Foundation_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Scaling vision foundation models is constrained by the quadratic complexity of self-attention.
Although subquadratic attention alternatives like linear attention variants and state-space models
successfully reduce the model complexity, they typically serialize images into 1D token sequences,
compromising spatial coherence and efficiency. Generalized Spatial Propagation Networks (GSPN) offer
a linear-time alternative that propagates context directly on the 2D grid via line-scan propagation
and removes positional embeddings, yet the original design hits GPU-scaling limits: growing
batch/channels saturate SM concurrency, serializing scans, and spiking latency. We introduce Compact
GSPN (C-GSPN), a ViT block that compresses the propagation space to preserve accuracy while cutting
propagation latency by nearly 10x. We further improve efficiency with lightweight projections and
fused CUDA kernels. To enable large-scale pretraining, we adopta two-stage cross-operator
distillation strategy that combines layer-wise supervision with end-to-end alignment. In a
representative 1K configuration (batch 32, C=1152), C-GSPN achieves up to 2x speedup, maintains
competitive zero-shot accuracy, and improves segmentation by +2.1%. Extensive experiments and
ablations show that the proposed compression and two-stage distillation are criticalfor strong
transfer while substantially reducing compute, enabling the first extension of a subquadratic
operator to foundation-scale (CLIP-style) vision pretraining.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1438 - Scaling Parallel Sequence Models to Vision Foundation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Yitong, McCarthy, Collin, Wang, Hongjun, Ye, Hanrong, Dou, Qi, Xue, Tianfan, Gu, Jinwei, Kautz, Jan, Yin, Hongxu, Molchanov, Pavlo, Liu, Sifei

