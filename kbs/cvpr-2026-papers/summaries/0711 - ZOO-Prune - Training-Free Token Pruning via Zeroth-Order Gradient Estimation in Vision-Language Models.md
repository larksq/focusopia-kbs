---
doc_type: short
full_text: sources/0711 - ZOO-Prune - Training-Free Token Pruning via Zeroth-Order Gradient Estimation in Vision-Language Models.md
---

# 0711. ZOO-Prune: Training-Free Token Pruning via Zeroth-Order Gradient Estimation in Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** ZOO-Prune: Training-Free Token Pruning via Zeroth-Order Gradient Estimation in Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_ZOO-Prune_Training-Free_Token_Pruning_via_Zeroth-Order_Gradient_Estimation_in_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_ZOO-Prune_Training-Free_Token_Pruning_via_Zeroth-Order_Gradient_Estimation_in_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision-Language Models (VLMs) enable strong multimodal reasoning but incur heavy inference
costs from redundant visual tokens. Token pruning alleviates this issue, yet existing approaches
face limitations. Attention-based methods rely on raw attention scores, which are often unstable
across layers and heads and can lead to redundant selections. Diversity-based methods improve
robustness by selecting tokens far apart in feature space, but risk dropping regions needed for
accurate prediction. We propose ZOO-Prune, a training-free framework built on the intuition that
highly sensitive tokens have a stronger influence on the model's output and capture complementary
visual cues rather than redundant ones. To achieve this, we estimate token sensitivity using
zeroth-order perturbations at the lightweight projection layer. This measures how small random
perturbations affect the projected features and enables efficient approximation of each token's
influence without backpropagation. Extensive experiments across multiple VLMs and benchmarks show
that ZOO-Prune consistently outperforms prior methods while pruning up to 94.4% of tokens without
sacrificing accuracy. Our method also improves efficiency, reaching up to 2.30x faster end-to-end
inference compared to the baseline. Code is available at https://aim-skku.github.io/ZOO-Prune.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0711 - ZOO-Prune - Training-Free Token Pruning via Zeroth-Order Gradient Estimation in Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Youngeun, Zhang, Youjia, Liu, Huiling, Jung, Aecheon, Lee, Sunwoo, Hong, Sungeun

