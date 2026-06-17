---
doc_type: source
venue: CVPR 2026
paper_index: 418
---

# 0418. DREAM: Document Recognition with Explicit Adaptive Memory

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_DREAM_Document_Recognition_with_Explicit_Adaptive_Memory_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_DREAM_Document_Recognition_with_Explicit_Adaptive_Memory_CVPR_2026_paper.pdf
- Authors: Zhao, Tianqi, Wu, Di, Peng, Liangrui, Huang, Yifan, Zhao, Kemeng, Li, Shuo, Li, Zhiyu, Wang, Yizhu, Jiang, Borui, Li, Yuyang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0418 - DREAM - Document Recognition with Explicit Adaptive Memory]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Large multimodal models (LMMs) have shown promising performance for various document recognition
tasks. However, LMMs adopt implicit modeling, and the parameters lack interpretability. Inspired by
recent advances in human memory and learning research, we propose an explicit multiscale prototype
memory that augments document recognition models, explicitly modeling recurrent layout and stylistic
patterns across different spatial resolutions. A Memory Retrieval Mechanism enables local regions to
sparsely attend to a few prototypes (e.g., image borders, tilted text); the retrieved compositional
factors are concatenated with visual features and passed to the decoder, providing explicit
region-wise structural context. Prototype memory consolidation updates and stabilizes prototypes via
attention-weighted exponential moving average (EMA) strategy, while sparsity and anti-collapse
regularization promote selective activation. We further adopt hierarchical memory for
multi-resolution encoding. The proposed DREAM module is a plug-and-play component, allowing seamless
integration into various encoder-decoder architectures. We validate on two tasks including document
recognition on public datasets and the self-built DreamDoc dataset, and handwriting recognition on
the SCUT-HCCDoc and SCUT-EPT datasets. Experimental results show that the proposed method is
effective.

