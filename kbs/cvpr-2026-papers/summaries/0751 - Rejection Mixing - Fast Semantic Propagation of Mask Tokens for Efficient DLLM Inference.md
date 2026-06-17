---
doc_type: short
full_text: sources/0751 - Rejection Mixing - Fast Semantic Propagation of Mask Tokens for Efficient DLLM Inference.md
---

# 0751. Rejection Mixing: Fast Semantic Propagation of Mask Tokens for Efficient DLLM Inference

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rejection Mixing: Fast Semantic Propagation of Mask Tokens for Efficient DLLM Inference
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Rejection_Mixing_Fast_Semantic_Propagation_of_Mask_Tokens_for_Efficient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Rejection_Mixing_Fast_Semantic_Propagation_of_Mask_Tokens_for_Efficient_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/0751 - Rejection Mixing - Fast Semantic Propagation of Mask Tokens for Efficient DLLM Inference]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Yushi, Hong, Feng, Zheng, Huangjie, Chen, Xu, Chen, Zhiyong, Wang, Yanfeng, Yao, Jiangchao

