---
doc_type: source
venue: CVPR 2026
paper_index: 1948
---

# 1948. FedHarmony: Harmonizing Heterogeneous Label Correlations in Federated Multi-Label Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kou_FedHarmony_Harmonizing_Heterogeneous_Label_Correlations_in_Federated_Multi-Label_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kou_FedHarmony_Harmonizing_Heterogeneous_Label_Correlations_in_Federated_Multi-Label_Learning_CVPR_2026_paper.pdf
- Authors: Kou, Zhiqiang, Wu, Junxiang, Huang, Wenke, He, Wenwen, Xie, Ming-Kun, Wang, Changwei, Jia, Yuheng, Jiang, Di, Liu, Yang, Geng, Xin, Yang, Qiang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1948 - FedHarmony - Harmonizing Heterogeneous Label Correlations in Federated Multi-Label Learning]]

## Concepts

- [[concepts/federated-learning|Federated Learning]]

## Abstract

Federated Multi-Label Learning is a distributed paradigm where multiple clients possess
heterogeneous multi-label data and perform collaborative learning under privacy constraints without
sharing raw data. However, modeling label correlations under heterogeneous distributions remains
challenging. Due to client-specific label spaces and varying co-occurrence patterns, correlations
learned by individual clients inevitably deviate from the global structure, a phenomenon we term
label correlation drift. To address this, we propose FedHarmony, a framework that harmonizes
heterogeneous label correlations across clients. It introduces consensus correlation, capturing
agreement among clients and serving as a global teacher to correct biased local estimates. During
aggregation, FedHarmony evaluates each client by both data size and correlation quality, assigning
weights accordingly. Moreover, we develop an accelerated optimization algorithm and theoretically
establish faster convergence without sacrificing accuracy. Experiments on real-world federated
multi-label datasets show that FedHarmony consistently outperforms state-of-the-art methods.

