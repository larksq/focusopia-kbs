---
doc_type: short
full_text: sources/2361 - Dual-Prototype-Guided Multi-task Learning for Unsupervised Anomaly Detection and Classification.md
---

# 2361. Dual-Prototype-Guided Multi-task Learning for Unsupervised Anomaly Detection and Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dual-Prototype-Guided Multi-task Learning for Unsupervised Anomaly Detection and Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Dual-Prototype-Guided_Multi-task_Learning_for_Unsupervised_Anomaly_Detection_and_Classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Dual-Prototype-Guided_Multi-task_Learning_for_Unsupervised_Anomaly_Detection_and_Classification_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised Anomaly Detection (UAD) and anomaly classification are frequently used in industrial
and medical scenarios. Specifically, UAD identifies anomalous regions at the fine-grained
pixel-level, while anomaly classification distinguishes anomaly types at the anomaly region level.
However, existing approaches typically treat these tasks independently and sequentially, overlooking
the benefits of jointly training them to suppress Local Visual Ambiguity (LVA) caused by the
similarities of different types of anomalies in local visual patterns. Moreover, a multi-task
learning framework cannot be directly applied to jointly train the two tasks, since UAD and anomaly
classification exhibit feature preference incompatibility. To address these limitations, we propose
the Prototype-Guided Semi-Supervised Feature Disentanglement (PG-SFD) framework, which makes a
paradigm shift from implicit feature sharing to explicit feature disentanglement and explicitly
constructs normal and category prototypes to eliminate implicit normal-abnormal semantic coupling
via a Dual-Prototype Disentanglement Module (DPRM). Moreover, for cross-task feature differential
injection and gradient conflict mitigation, the Differential Gated Interaction (DGI) and
Geometry-Regularized Optimization (GRO) are proposed to form a cohesive framework with DPRM. PG-SFD
demonstrates high effectiveness in both UAD tasks and weakly supervised classification tasks.
Meanwhile, it exhibits stable performance across multiple types of datasets, including industrial
and medical datasets, indicating its strong generalizability.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/2361 - Dual-Prototype-Guided Multi-task Learning for Unsupervised Anomaly Detection and Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Qianhao, Mi, Jiajia, Yan, Mingtao, Liu, JingSheng, Pang, ShuYang, Li, Weiling

