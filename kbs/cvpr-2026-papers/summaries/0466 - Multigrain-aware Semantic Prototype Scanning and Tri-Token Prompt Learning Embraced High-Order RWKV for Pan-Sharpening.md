---
doc_type: short
full_text: sources/0466 - Multigrain-aware Semantic Prototype Scanning and Tri-Token Prompt Learning Embraced High-Order RWKV for Pan-Sharpening.md
---

# 0466. Multigrain-aware Semantic Prototype Scanning and Tri-Token Prompt Learning Embraced High-Order RWKV for Pan-Sharpening

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multigrain-aware Semantic Prototype Scanning and Tri-Token Prompt Learning Embraced High-Order RWKV for Pan-Sharpening
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Multigrain-aware_Semantic_Prototype_Scanning_and_Tri-Token_Prompt_Learning_Embraced_High-Order_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Multigrain-aware_Semantic_Prototype_Scanning_and_Tri-Token_Prompt_Learning_Embraced_High-Order_CVPR_2026_paper.pdf

## Abstract-backed summary

In this work, we propose a Multigrain-aware Semantic Prototype Scanning paradigm for pan-sharpening,
built upon a high-order RWKV architecture and a tri-token prompting mechanism derived from semantic
clustering. Specifically, our method contains three key components: 1) Multigrain-aware Semantic
Prototype Scanning. Although RWKV offers an efficient linear-complexity alternative to Transformers,
its conventional bidirectional raster scanning is still semantic-agnostic and prone to positional
bias. To address this issue, we introduce a semantic-driven scanning strategy that leverages
locality-sensitive hashing to group semantically related regions and construct multi-grain semantic
prototypes, enabling context-aware token reordering and more coherent global interaction. 2)
Tri-token Prompt Learning. We design a tri-token prompting mechanism consisting of a global token,
cluster-derived prototype tokens, and a learnable register token. The global and prototype tokens
provide complementary semantic priors for RWKV modeling, while the register token helps suppress
noisy and artifact-prone intermediate representations. 3) Invertible Q-Shift. To counteract spatial
details, we apply center difference convolution on the value pathway to inject high-frequency
information, and introduce an invertible multi-scale Q-shift operation for efficient and lossless
feature transformation without parameter-heavy receptive field expansion. Experimental results
demonstrate the superiority of our method.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0466 - Multigrain-aware Semantic Prototype Scanning and Tri-Token Prompt Learning Embraced High-Order RWKV for Pan-Sharpening]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Junfeng, Zhou, Wenyang, Li, Xueheng, He, Xuanhua, Gan, Jianhou, Ren, Wenqi

