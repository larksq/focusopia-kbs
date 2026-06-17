---
doc_type: source
venue: ICRA 2026
paper_index: 239
---

# 0239. These Magic Moments: Differentiable Uncertainty Quantification of Radiance Field Models

## Provenance

- arXiv: http://arxiv.org/abs/2503.14665v2
- PDF: https://arxiv.org/pdf/2503.14665v2
- Authors: Parker Ewen, Hao Chen, Seth Isaacson, Joey Wilson, Katherine A. Skinner, Ram Vasudevan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0239 - These Magic Moments - Differentiable Uncertainty Quantification of Radiance Field Models]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/downstream-tasks|Downstream Tasks]]
- [[concepts/significant-challenges|Significant Challenges]]

## Abstract

This paper introduces a novel approach to uncertainty quantification for radiance fields by
leveraging higher-order moments of the rendering equation. Uncertainty quantification is crucial for
downstream tasks including view planning and scene understanding, where safety and robustness are
paramount. However, the high dimensionality and complexity of radiance fields pose significant
challenges for uncertainty quantification, limiting the use of these uncertainty quantification
methods in high-speed decision-making. We demonstrate that the probabilistic nature of the rendering
process enables efficient and differentiable computation of higher-order moments for radiance field
outputs, including color, depth, and semantic predictions. Our method outperforms existing radiance
field uncertainty estimation techniques while offering a more direct, computationally efficient, and
differentiable formulation without the need for post-processing. Beyond uncertainty quantification,
we also illustrate the utility of our approach in downstream applications such as next-best-view
(NBV) selection and active ray sampling for neural radiance field training. Extensive experiments on
synthetic and real-world scenes confirm the efficacy of our approach, which achieves
state-of-the-art performance while maintaining simplicity.

