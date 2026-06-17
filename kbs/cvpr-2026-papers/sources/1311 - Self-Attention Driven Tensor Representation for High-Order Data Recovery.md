---
doc_type: source
venue: CVPR 2026
paper_index: 1311
---

# 1311. Self-Attention Driven Tensor Representation for High-Order Data Recovery

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Self-Attention_Driven_Tensor_Representation_for_High-Order_Data_Recovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Self-Attention_Driven_Tensor_Representation_for_High-Order_Data_Recovery_CVPR_2026_paper.pdf
- Authors: Shi, Zhi-Wei, Zheng, Yu-Bang, Li, Heng-Chao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1311 - Self-Attention Driven Tensor Representation for High-Order Data Recovery]]

## Concepts

- [[concepts/human-mesh-recovery|Human Mesh Recovery]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/slam|SLAM]]

## Abstract

Low-rank tensor representation (LRTR) is an effective tool for compactly modeling high-order data.
While nonlinear LRTR models can better capture real-world nonlinear dependencies, most existing
methods rely on fixed local mappings of multilayer perceptrons (MLPs) or convolutional neural
networks (CNNs), limiting their ability to model complex global dependencies. To overcome this
limitation, we construct a novel paradigm called Self-Attention Driven Tensor Representation
(SADTR), which is the first framework that models nonlinearity from the perspective of
self-attention. Specifically, we design a factor self-representation mechanism to establish dynamic
global mapping, thereby adaptively capturing both local and non-local nonlinear dependencies in the
factor space. Moreover, we introduce an implicit sparse representation to impose sparsity constraint
while avoiding additional optimization problems. As a result, the proposed SADTR can achieve a more
accurate low-rank representation. In theory, we provide a detailed analysis to demonstrate the
recoverability of SADTR. To validate the effectiveness of SADTR, we apply it to three representative
high-order data recovery tasks. Experimental results demonstrate that SADTR consistently outperforms
existing state-of-the-art LRTR methods.

