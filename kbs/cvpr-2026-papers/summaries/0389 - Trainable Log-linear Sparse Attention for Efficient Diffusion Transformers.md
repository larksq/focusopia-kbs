---
doc_type: short
full_text: sources/0389 - Trainable Log-linear Sparse Attention for Efficient Diffusion Transformers.md
---

# 0389. Trainable Log-linear Sparse Attention for Efficient Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Trainable Log-linear Sparse Attention for Efficient Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Trainable_Log-linear_Sparse_Attention_for_Efficient_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Trainable_Log-linear_Sparse_Attention_for_Efficient_Diffusion_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformers (DiTs) set the state of the art in visual generation, yet their quadratic
self-attention cost fundamentally limits scaling to long token sequences. Recent Top-K sparse
attention approaches reduce the computation of DiTs by compressing tokens into block-wise
representation and selecting a small set of relevant key blocks, but still suffer from (i) quadratic
selection cost on compressed tokens and (ii) increasing K required to maintain model quality as
sequences grow. We identify that their inefficiency is due to the single-level design, as a single
coarse level is insufficient to represent the global structure.In this paper, we introduce
Log-linear Sparse Attention (LLSA), a trainable sparse attention mechanism for extremely long token
sequences that reduces both selection and attention costs from quadratic to log-linear complexity by
utilizing a hierarchical structure. LLSA performs hierarchical Top-K selection, progressively
adopting sparse Top-K selection with the indices found at the previous level,and introduces a
Hierarchical KV Enrichment mechanism that preserves global context while using fewer tokens of
different granularity during attention computation. To support efficient training, we develop a
high-performance GPU implementation that uses only sparse indices for both the forward and backward
passes, eliminating the need for dense attention masks.We evaluate LLSA on high-resolution
pixel-space image generation without using patchification and VAE encoding. LLSA accelerates
attention inference by 28.27 xand DiT training by 6.09 xon 256 x256 pixel token sequences, while
maintaining generation quality. The results demonstrate that LLSA offers a promising direction for
training long-sequence DiTs efficiently.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0389 - Trainable Log-linear Sparse Attention for Efficient Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Yifan, Xiao, Zeqi, Wei, Tianyi, Yang, Shuai, Pan, Xingang

