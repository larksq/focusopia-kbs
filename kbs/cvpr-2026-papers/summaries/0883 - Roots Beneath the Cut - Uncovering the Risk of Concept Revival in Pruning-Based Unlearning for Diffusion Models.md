---
doc_type: short
full_text: sources/0883 - Roots Beneath the Cut - Uncovering the Risk of Concept Revival in Pruning-Based Unlearning for Diffusion Models.md
---

# 0883. Roots Beneath the Cut: Uncovering the Risk of Concept Revival in Pruning-Based Unlearning for Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Roots Beneath the Cut: Uncovering the Risk of Concept Revival in Pruning-Based Unlearning for Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Roots_Beneath_the_Cut_Uncovering_the_Risk_of_Concept_Revival_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Roots_Beneath_the_Cut_Uncovering_the_Risk_of_Concept_Revival_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0883 - Roots Beneath the Cut - Uncovering the Risk of Concept Revival in Pruning-Based Unlearning for Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Ci, Ding, Zhaojun, Yang, Chence, Liu, Jun, Zhai, Xiaoming, Huang, Shaoyi, Li, Beiwen, Ma, Xiaolong, Lu, Jin, Yuan, Geng

