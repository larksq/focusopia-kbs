---
doc_type: source
venue: CVPR 2026
paper_index: 3931
---

# 3931. R2G: A Multi-View Circuit Graph Benchmark Suite from RTL to GDSII

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_R2G_A_Multi-View_Circuit_Graph_Benchmark_Suite_from_RTL_to_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_R2G_A_Multi-View_Circuit_Graph_Benchmark_Suite_from_RTL_to_CVPR_2026_paper.pdf
- Authors: Zhou, Zewei, Zou, Jiajun, Zhang, Jiajia, Yang, Ao, He, Ruichao, Zhou, Haozheng, Liu, Ao, Liu, Jiawei, Jin, Leilei, Shen, Shan, Sun, Daying
- Local PDF: not downloaded

## Linked summary

- [[summaries/3931 - R2G - A Multi-View Circuit Graph Benchmark Suite from RTL to GDSII]]

## Concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

Graph neural networks (GNNs) are increasingly applied to physical design tasks such as congestion
prediction and wirelength estimation, yet progress is hindered by inconsistent circuit
representations and the absence of controlled evaluation protocols. We present R2G (RTL-to-GDSII), a
multi-view circuit-graph benchmark suite that standardizes five stage-aware views with information
parity (every view encodes the same attribute set, differing only in where features attach) over 30
open-source IP cores (up to 106 nodes/edges). R2G provides an end-to-end DEF-to-graph pipeline
spanning synthesis, placement, and routing stages, together with loaders, unified splits, domain
metrics, and reproducible baselines. By decoupling representation choice from model choice, R2G
isolates a confound that prior EDA and graph-ML benchmarks leave uncontrolled. In systematic studies
with GINE, GAT, and ResGatedGCN, we find: (i) view choice dominates model choice, with Test R2
varying by more than 0.3 across representations for a fixed GNN; (ii) node-centric views generalize
best across both placement and routing; and (iii) decoder-head depth (3-4 layers) is the primary
accuracy driver, turning divergent training into near-perfect predictions (R2 > 0.99). Code and
datasets: https://github.com/ShenShan123/R2G.

