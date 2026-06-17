---
doc_type: source
venue: CVPR 2026
paper_index: 419
---

# 0419. YOSE: You Only Select Essential Tokens for Efficient DiT-based Video Object Removal

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_YOSE_You_Only_Select_Essential_Tokens_for_Efficient_DiT-based_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_YOSE_You_Only_Select_Essential_Tokens_for_Efficient_DiT-based_Video_CVPR_2026_paper.pdf
- Authors: Wu, Chenyang, Lei, Lina, Li, Fan, Guo, Chunle, Kong, Dehong, Qin, Xinran, Wang, Zhixin, Cheng, Mingming, Li, Chongyi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0419 - YOSE - You Only Select Essential Tokens for Efficient DiT-based Video Object Removal]]

## Concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/video-editing|Video Editing]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Recent advances in Diffusion Transformer (DiT)-based video generation technologies have shown
impressive results for video object removal. However, these methods still suffer from substantial
inference latency. For instance, although MiniMax Remover achieves state-of-the-art visual quality,
it operates at only around 10FPS, primarily due to dense computations over the entire spatiotemporal
token space, even when only a small masked region actually requires processing. In this paper, we
present YOSE, You Only Select Essential Tokens, an efficient fine-tuning framework. YOSE introduces
two key components: Batch Variable-length Indexing (BVI) and Diffusion Process Simulator (DiffSim)
Module. BVI is a differentiable dynamic indexing operator that adaptively selects essential tokens
based on mask information, enabling variable-length token processing across samples. DiffSim
provides a diffusion process approximation mechanism for unmasked tokens, which simulates the
influence of unmasked regions within DiT self-attention to maintain semantic consistency for masked
tokens. With these designs, YOSE achieves mask-aware acceleration, where the inference time scales
approximately linearly with the masked regions, in contrast to full-token diffusion methods whose
computation remains constant regardless of the mask size. Extensive experiments demonstrate that
YOSE achieves up to 2.5X speedup in 70% of cases while maintaining visual quality comparable to the
baseline. Code is available at: https://github.com/Wucy0519/YOSE-CVPR26.

