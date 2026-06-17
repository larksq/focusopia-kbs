---
doc_type: source
venue: CVPR 2026
paper_index: 2113
---

# 2113. SIGMA: Selective-Interleaved Generation with Multi-Attribute Tokens

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SIGMA_Selective-Interleaved_Generation_with_Multi-Attribute_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SIGMA_Selective-Interleaved_Generation_with_Multi-Attribute_Tokens_CVPR_2026_paper.pdf
- Authors: Zhang, Xiaoyan, Bai, Zechen, Wang, Haofan, Song, Yiren
- Local PDF: not downloaded

## Linked summary

- [[summaries/2113 - SIGMA - Selective-Interleaved Generation with Multi-Attribute Tokens]]

## Concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Abstract

Recent unified models such as Bagel demonstrate that paired image-edit data can effectively align
multiple visual tasks within a single diffusion transformer. However, these models remain limited to
single-condition inputs and lack the flexibility needed to synthesize results from multiple
heterogeneous sources. We present SIGMA (Selective-Interleaved Generation with Multi-Attribute
Tokens), a unified post-training framework that enables interleaved multi-condition generation
within diffusion transformers. SIGMA introduces selective multi-attribute tokens, including style,
content, subject and identity tokens, which allow the model to interpret and compose multiple visual
conditions in an interleaved text-image sequence. Through post-training on the Bagel unified
backbone with 700K interleaved examples, SIGMA supports compositional editing, selective attribute
transfer and fine-grained multimodal alignment. Extensive experiments show that SIGMA improves
controllability, cross-condition consistency and visual quality across diverse editing and
generation tasks, with substantial gains over Bagel on compositional tasks. Code is available at
https://github.com/auihund/SIGMA.

