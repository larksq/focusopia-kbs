---
doc_type: source
venue: ICRA 2026
paper_index: 869
---

# 0869. How to Relieve Distribution Shifts in Semantic Segmentation for Off-Road Environments

## Provenance

- arXiv: http://arxiv.org/abs/2605.29599v1
- PDF: https://arxiv.org/pdf/2605.29599v1
- Authors: Ji-Hoon Hwang, Daeyoung Kim, Hyung-Suk Yoon, Dong-Wook Kim, Seung-Woo Seo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0869 - How to Relieve Distribution Shifts in Semantic Segmentation for Off-Road Environments]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/environments-however|Environments However]]
- [[concepts/environments-such|Environments Such]]
- [[concepts/semantic-information|Semantic Information]]

## Abstract

Semantic segmentation is crucial for autonomous navigation in off-road environments, enabling
precise classification of surroundings to identify traversable regions. However, distinctive factors
inherent to off-road conditions, such as source-target domain discrepancies and sensor corruption
from rough terrain, can result in distribution shifts that alter the data differently from the
trained conditions. This often leads to inaccurate semantic label predictions and subsequent
failures in navigation tasks. To address this, we propose ST-Seg, a novel framework that expands the
source distribution through style expansion (SE) and texture regularization (TR). Unlike prior
methods that implicitly apply generalization within a fixed source distribution, ST-Seg offers an
intuitive approach for distribution shift. Specifically, SE broadens domain coverage by generating
diverse realistic styles, augmenting the limited style information of the source domain. TR
stabilizes local texture representation affected by style-augmented learning through a deep texture
manifold. Experiments across various distribution-shifted target domains demonstrate the
effectiveness of ST-Seg, with substantial improvements over existing methods. These results
highlight the robustness of ST-Seg, enhancing the real-world applicability of semantic segmentation
for off-road navigation.

