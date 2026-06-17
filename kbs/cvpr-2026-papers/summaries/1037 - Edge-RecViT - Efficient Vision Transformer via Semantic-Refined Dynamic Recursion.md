---
doc_type: short
full_text: sources/1037 - Edge-RecViT - Efficient Vision Transformer via Semantic-Refined Dynamic Recursion.md
---

# 1037. Edge-RecViT: Efficient Vision Transformer via Semantic-Refined Dynamic Recursion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Edge-RecViT: Efficient Vision Transformer via Semantic-Refined Dynamic Recursion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Edge-RecViT_Efficient_Vision_Transformer_via_Semantic-Refined_Dynamic_Recursion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Edge-RecViT_Efficient_Vision_Transformer_via_Semantic-Refined_Dynamic_Recursion_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Transformers (ViTs) have achieved remarkable progress in visual and multimodal tasks, yet
their deployment remains costly. Token-adaptive methods reduce FLOPs through dynamic depth
computation, but they face two limitations: (1) Global attention overemphasizes highly similar
foreground regions, causing token-adaptive modules to assign the deepest computation to semantically
weak foreground tokens while prematurely exiting edge tokens rich in structural cues (as shown in
Fig. 1); (2) Although token-adaption lowers FLOPs, it still relies on large parameter sets, and
deep-layer weights remain underutilized due to early token exit. Parameter sharing could address
redundancy but is difficult to apply in ViTs, where hierarchical abstraction typically requires
diverse transformations. To address these issues, we propose Edge-RecViT, an Edge-Adaptive Dynamic
Recursive Vision Transformer that integrates an edge-aware token-adaptive ranker with a recursive
transformer using fully shared parameters in its hidden layers. Edge-RecViT dynamically allocates
computation based on semantic richness: structurally informative edge tokens receive deeper
refinement, whereas redundant low-information tokens exit early. Extensive experiments show that
Edge-RecViT provides an excellent trade-off among accuracy, FLOPs, and parameter efficiency. On
ImageNet-1K, it matches DeiT within 0.3% Top-1 accuracy while reducing FLOPs by 30.5% (35.1 to 24.39
GFLOPs). At the Base level, parameter drops from 86M to 23.21M with higher accuracy than ViT-Base;
compared with ViT-Large, parameters are reduced by 93% while maintaining superior accuracy.

## Key concepts

- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/token-compression|Token Compression]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1037 - Edge-RecViT - Efficient Vision Transformer via Semantic-Refined Dynamic Recursion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, YiZhou, Xu, Jinyi, Yin, Mingyu, Zhao, Xianyi

