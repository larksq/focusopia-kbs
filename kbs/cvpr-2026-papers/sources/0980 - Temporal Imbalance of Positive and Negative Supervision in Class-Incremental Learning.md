---
doc_type: source
venue: CVPR 2026
paper_index: 980
---

# 0980. Temporal Imbalance of Positive and Negative Supervision in Class-Incremental Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Temporal_Imbalance_of_Positive_and_Negative_Supervision_in_Class-Incremental_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Temporal_Imbalance_of_Positive_and_Negative_Supervision_in_Class-Incremental_Learning_CVPR_2026_paper.pdf
- Authors: Ma, Jinge, Zhu, Fengqing
- Local PDF: not downloaded

## Linked summary

- [[summaries/0980 - Temporal Imbalance of Positive and Negative Supervision in Class-Incremental Learning]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]

## Abstract

With the widespread adoption of deep learning in visual tasks, Class-Incremental Learning (CIL) has
become an important paradigm for handling dynamically evolving data distributions. However, CIL
faces the core challenge of *catastrophic forgetting*, often manifested as a prediction bias toward
new classes. Existing methods mainly attribute this bias to intra-task class imbalance and focus on
corrections at the classifier head. In this paper, we highlight an overlooked factor--*temporal
imbalance*--as a key cause of this bias. Earlier classes receive stronger negative supervision
toward the end of training, leading to asymmetric precision and recall. We establish a temporal
supervision model, formally define temporal imbalance, and propose the Temporal-Adjusted Loss (TAL),
which uses a temporal decay kernel to construct a supervision strength vector and dynamically
reweight the negative supervision in cross-entropy loss. Theoretical analysis shows that TAL
degenerates to standard cross-entropy under balanced conditions and effectively mitigates prediction
bias under imbalance. Extensive experiments demonstrate that TAL significantly reduces forgetting
and improves performance on multiple CIL benchmarks, underscoring the importance of temporal
modeling for stable long-term learning.

