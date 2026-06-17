---
doc_type: source
venue: CVPR 2026
paper_index: 946
---

# 0946. FedSDR: Federated Graph Learning with Structural Noise Detection and Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_FedSDR_Federated_Graph_Learning_with_Structural_Noise_Detection_and_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_FedSDR_Federated_Graph_Learning_with_Structural_Noise_Detection_and_Reconstruction_CVPR_2026_paper.pdf
- Authors: Liu, Jiaqi, Tan, Zihan, Wan, Guancheng, Huang, Wenke, Li, He, Ye, Mang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0946 - FedSDR - Federated Graph Learning with Structural Noise Detection and Reconstruction]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Federated Graph Learning (FGL) has emerged as a principled framework for decentralized training of
Graph Neural Networks (GNNs) while preserving data privacy. In subgraph-FL scenarios, however,
structural noise arising from data collection and storage can damage the GNN message-passing scheme
of clients, leading to conflicts in collaboration. Existing approaches exhibit two critical
limitations: 1) Globally, they fail to identify corrupted clients, causing destructive knowledge
inconsistencies. 2) Locally, the global GNN performs poorly on these clients due to structural
noise, limiting their ability to benefit from federated collaboration. To address these challenges,
we propose FedSDR, a spectra-based FGL framework against high-structural-noise scenarios.
Specifically, Structural Noise-Aware Aggregation (SNAA) introduces a structural fidelity evaluation
metric to detect corrupted clients and reduce their contributions, thereby mitigating the impact of
noise on the global GNN. Furthermore, Robust Local Structure Reconstruction (RLSR) leverages the
knowledge from the healthy global model to repair locally corrupted graph structures. Extensive
experiments demonstrate that FedSDR outperforms state-of-the-art methods across various scenarios
under structural noise. The code is available at https://github.com/Subtleazure/FedSDR.

