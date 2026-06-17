---
doc_type: source
venue: CVPR 2026
paper_index: 2749
---

# 2749. Vision Transformers Need More Than Registers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Vision_Transformers_Need_More_Than_Registers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Vision_Transformers_Need_More_Than_Registers_CVPR_2026_paper.pdf
- Authors: Shi, Cheng, Yu, Yizhou, Yang, Sibei
- Local PDF: not downloaded

## Linked summary

- [[summaries/2749 - Vision Transformers Need More Than Registers]]

## Concepts

- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Abstract

Vision Transformers (ViTs), when pre-trained on large-scale data, provide general-purpose
representations for diverse downstream tasks. However, artifacts in ViTs are widely observed across
different supervision paradigms and downstream tasks. Through systematic analysis of artifacts in
ViTs, we find that their fundamental mechanisms have yet to be sufficiently elucidated. In this
paper, through systematic analysis, we conclude that these artifacts originate from a lazy
aggregation behavior: ViT uses semantically irrelevant background patches as shortcuts to represent
global semantics, driven by global attention and Coarse-grained semantic supervision. Our solution
selectively integrates patch features into the CLS token, reducing the influence of
background-dominated shortcuts and consistently improving performance across 12 benchmarks under
label-, text-, and self-supervision. We hope this work offers a new perspective on ViT behavior. All
the code and weights will be made publicly available.

