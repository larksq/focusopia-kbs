---
doc_type: source
venue: CVPR 2026
paper_index: 883
---

# 0883. Roots Beneath the Cut: Uncovering the Risk of Concept Revival in Pruning-Based Unlearning for Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Roots_Beneath_the_Cut_Uncovering_the_Risk_of_Concept_Revival_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Roots_Beneath_the_Cut_Uncovering_the_Risk_of_Concept_Revival_CVPR_2026_paper.pdf
- Authors: Zhang, Ci, Ding, Zhaojun, Yang, Chence, Liu, Jun, Zhai, Xiaoming, Huang, Shaoyi, Li, Beiwen, Ma, Xiaolong, Lu, Jin, Yuan, Geng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0883 - Roots Beneath the Cut - Uncovering the Risk of Concept Revival in Pruning-Based Unlearning for Diffusion Models]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Pruning-based unlearning has recently emerged as a fast, training-free, and data-independent
approach to remove undesired concepts from diffusion models. It promises high efficiency and
robustness, offering an attractive alternative to traditional fine-tuning or editing-based
unlearning. However, in this paper we uncover a hidden danger behind this promising paradigm. We
find that the locations of pruned weights, typically set to zero during unlearning, can act as
side-channel signals that leak critical information about the erased concepts.To verify this
vulnerability, we design a novel attack framework capable of reviving erased concepts from pruned
diffusion models in a fully data-free and training-free manner. Our experiments confirm that
pruning-based unlearning is not inherently secure, as erased concepts can be effectively revived
without any additional data or retraining.Finally, we explore potential defense strategies and
advocate safer pruning mechanisms that conceal pruning locations while preserving unlearning
effectiveness, providing practical insights for designing more secure pruning-based unlearning
frameworks.

