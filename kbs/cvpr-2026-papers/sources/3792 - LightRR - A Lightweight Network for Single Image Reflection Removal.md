---
doc_type: source
venue: CVPR 2026
paper_index: 3792
---

# 3792. LightRR: A Lightweight Network for Single Image Reflection Removal

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_LightRR_A_Lightweight_Network_for_Single_Image_Reflection_Removal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_LightRR_A_Lightweight_Network_for_Single_Image_Reflection_Removal_CVPR_2026_paper.pdf
- Authors: Yin, Wenbin, Zhang, Junkang, Yang, Sunzhe, Fang, Faming, Zhang, Guixu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3792 - LightRR - A Lightweight Network for Single Image Reflection Removal]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]

## Abstract

Single-image reflection removal (SIRR) is a highly ill-posed and computationally demanding problem.
Existing CNN or Transformer-based methods often rely on large receptive fields and heavy
computation, limiting their deployment on resource-constrained devices. To address this, we propose
LightRR, a lightweight yet effective reflection removal network that unifies a wavelet-based
mechanism and State Space Modeling (SSM).Specifically, we introduce an Asymmetric Frequency Mamba
Block (AFM), which leverages the Discrete Wavelet Transform (DWT) to decompose features into low-
and high-frequency components. This allows for targeted modeling of frequency-specific dependencies
via Mamba-based state space dynamics.This design not only captures long-range context efficiently
but also reduces spatial resolution and computation while preserving critical details.Furthermore, a
knowledge distillation-enhanced encoder allows the network to inherit the representational power of
large pre-trained models during training, enabling lightweight inference.Extensive experiments on
multiple real-world benchmarks demonstrate that LightRR achieves performance comparable to
state-of-the-art methods, while using only 3.01% of the parameters and 5.22% of the FLOPs (vs.
RDNet), highlighting its superior balance between accuracy and efficiency.

