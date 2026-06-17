---
doc_type: source
venue: CVPR 2026
paper_index: 504
---

# 0504. LoG3D: Ultra-High-Resolution 3D Shape Modeling via Local-to-Global Partitioning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_LoG3D_Ultra-High-Resolution_3D_Shape_Modeling_via_Local-to-Global_Partitioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_LoG3D_Ultra-High-Resolution_3D_Shape_Modeling_via_Local-to-Global_Partitioning_CVPR_2026_paper.pdf
- Authors: Yang, Xinran, Lai, Shuichang, Lyu, Jiangjing, Li, Hongjie, Pan, Bowen, Li, Yuanqi, Guo, Jie, Zhou, Zhengkang, Guo, Yanwen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0504 - LoG3D - Ultra-High-Resolution 3D Shape Modeling via Local-to-Global Partitioning]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]

## Abstract

Generating high-fidelity 3D contents remains a fundamental challenge due to the complexity of
representing arbitrary topologies--such as open surfaces and intricate internal structures--while
preserving geometric details. Prevailing methods based on signed distance fields (SDFs) are hampered
by costly watertight preprocessing and struggle with non-manifold geometries, while point-cloud
representations often suffer from sampling artifacts and surface discontinuities. To overcome these
limitations, we propose a novel 3D variational autoencoder (VAE) framework built upon unsigned
distance fields (UDFs)--a more robust and computationally efficient representation that naturally
handles complex and incomplete shapes. Our core innovation is a local-to-global (LoG) architecture
that processes the UDF by partitioning it into uniform subvolumes, termed UBlocks. This architecture
couples 3D convolutions for capturing local detail with sparse transformers for enforcing global
coherence. A Pad-Average strategy further ensures smooth transitions at subvolume boundaries during
reconstruction. This modular design enables seamless scaling to ultra-high resolutions up to
2048^3-a regime previously unattainable for 3D VAEs. Experiments demonstrate state-of-the-art
performance in both reconstruction accuracy and generative quality, yielding superior surface
smoothness and geometric flexibility.

