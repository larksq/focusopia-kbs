---
doc_type: source
venue: ICRA 2026
paper_index: 948
---

# 0948. RAAP: Retrieval-Augmented Affordance Prediction with Cross-Image Action Alignment

## Provenance

- arXiv: http://arxiv.org/abs/2603.29419v1
- PDF: https://arxiv.org/pdf/2603.29419v1
- Authors: Qiyuan Zhuang, He-Yang Xu, Yijun Wang, Xin-Yang Zhao, Yang-Yang Li, Xiu-Shen Wei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0948 - RAAP - Retrieval-Augmented Affordance Prediction with Cross-Image Action Alignment]]

## Concepts

- [[concepts/approaches-either|Approaches Either]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/environments-however|Environments However]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Understanding object affordances is essential for enabling robots to perform purposeful and
fine-grained interactions in diverse and unstructured environments. However, existing approaches
either rely on retrieval, which is fragile due to sparsity and coverage gaps, or on large-scale
models, which frequently mislocalize contact points and mispredict post-contact actions when applied
to unseen categories, thereby hindering robust generalization. We introduce Retrieval-Augmented
Affordance Prediction (RAAP), a framework that unifies affordance retrieval with alignment-based
learning. By decoupling static contact localization and dynamic action direction, RAAP transfers
contact points via dense correspondence and predicts action directions through a retrieval-augmented
alignment model that consolidates multiple references with dual-weighted attention. Trained on
compact subsets of DROID and HOI4D with as few as tens of samples per task, RAAP achieves consistent
performance across unseen objects and categories, and enables zero-shot robotic manipulation in both
simulation and the real world. Project website: https://github.com/SEU-VIPGroup/RAAP.

