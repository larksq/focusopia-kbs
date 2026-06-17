---
doc_type: short
full_text: sources/0573 - UniCompress - Token Compression for Unified Vision-Language Understanding and Generation.md
---

# 0573. UniCompress: Token Compression for Unified Vision-Language Understanding and Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniCompress: Token Compression for Unified Vision-Language Understanding and Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_UniCompress_Token_Compression_for_Unified_Vision-Language_Understanding_and_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_UniCompress_Token_Compression_for_Unified_Vision-Language_Understanding_and_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified models aim to support both understanding and generation by encoding images into discrete
tokens and processing them alongside text within a single autoregressive framework. This unified
design offers architectural simplicity and cross-modal synergy, which facilitates shared
parameterization, consistent training objectives, and seamless transfer between modalities. However,
the large number of visual tokens required by such models introduces substantial computation and
memory overhead, and this inefficiency directly hinders deployment in resource constrained scenarios
such as embodied AI systems. In this work, we propose a unified token compression algorithm
UniCompress that significantly reduces visual token count while preserving performance on both image
understanding and generation tasks. Our method introduces a plug-in compression and decompression
mechanism guided with learnable global meta tokens. The framework is lightweight and modular,
enabling efficient integration into existing models without full retraining. Experimental results
show that our approach reduces image tokens by up to (4x), achieves substantial gains in inference
latency and training cost, and incurs only minimal performance degradation, which demonstrates the
promise of token-efficient unified modeling for real world multimodal applications.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/0573 - UniCompress - Token Compression for Unified Vision-Language Understanding and Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Ziyao, Chen, Chen, Li, Jingtao, Zhuang, Weiming, Huang, Jiabo, Li, Ang, Lyu, Lingjuan

