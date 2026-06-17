---
doc_type: source
venue: CVPR 2026
paper_index: 2307
---

# 2307. Hyperbolic Busemann Neural Networks

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Hyperbolic_Busemann_Neural_Networks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Hyperbolic_Busemann_Neural_Networks_CVPR_2026_paper.pdf
- Authors: Chen, Ziheng, Schölkopf, Bernhard, Sebe, Nicu
- Local PDF: not downloaded

## Linked summary

- [[summaries/2307 - Hyperbolic Busemann Neural Networks]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Abstract

Hyperbolic spaces provide a natural geometry for representing hierarchical and tree-structured data
due to their exponential volume growth. To leverage these benefits, neural networks require
intrinsic and efficient components that operate directly in hyperbolic space. In this work, we lift
two core components of neural networks, Multinomial Logistic Regression (MLR) and Fully Connected
(FC) layers, into hyperbolic space via Busemann functions, resulting in Busemann MLR (BMLR) and
Busemann FC (BFC) layers with a unified mathematical interpretation. BMLR provides compact
parameters, a point-to-horosphere distance interpretation, batch-efficient computation, and a
Euclidean limit, while BFC generalizes FC and activation layers with comparable complexity.
Experiments on image classification, genome sequence learning, node classification, and link
prediction demonstrate improvements in effectiveness and efficiency over prior hyperbolic layers.
The code is available at https://github.com/GitZH-Chen/HBNN.

