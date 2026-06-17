---
doc_type: source
venue: CVPR 2026
paper_index: 751
---

# 0751. Rejection Mixing: Fast Semantic Propagation of Mask Tokens for Efficient DLLM Inference

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Rejection_Mixing_Fast_Semantic_Propagation_of_Mask_Tokens_for_Efficient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Rejection_Mixing_Fast_Semantic_Propagation_of_Mask_Tokens_for_Efficient_CVPR_2026_paper.pdf
- Authors: Ye, Yushi, Hong, Feng, Zheng, Huangjie, Chen, Xu, Chen, Zhiyong, Wang, Yanfeng, Yao, Jiangchao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0751 - Rejection Mixing - Fast Semantic Propagation of Mask Tokens for Efficient DLLM Inference]]

## Concepts

- [[concepts/visual-tokenization|Visual Tokenization]]

## Abstract

Diffusion Large Language Models (DLLMs) promise fast non-autoregressive inference but suffer a
severe quality and speed tradeoff in parallel decoding. This stems from the "combinatorial
contradiction" phenomenon, where parallel tokens form semantically inconsistent combinations. We
address this by integrating continuous representations into the discrete decoding process, as they
preserve rich inter-position dependency. We propose ReMix (Rejection Mixing), a framework that
introduces a novel Continuous Mixing State as an intermediate between the initial masked state and
the final decoded token state. This intermediate state allows a token's representation to be
iteratively refined in a continuous space, resolving mutual conflicts with other tokens before
collapsing into a final discrete sample. Furthermore, a rejection rule reverts uncertain
representations from the continuous state back to the masked state for reprocessing, ensuring
stability and preventing error propagation.ReMix thus mitigates combinatorial contradictions by
enabling continuous-space refinement during discrete diffusion decoding. Extensive experiments
demonstrate that ReMix, as a training-free method, achieves a 2-8xinference speedup without any
quality degradation.

