---
doc_type: source
venue: CVPR 2026
paper_index: 3260
---

# 3260. TopoCL: Topological Contrastive Learning for Medical Imaging

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Meng_TopoCL_Topological_Contrastive_Learning_for_Medical_Imaging_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Meng_TopoCL_Topological_Contrastive_Learning_for_Medical_Imaging_CVPR_2026_paper.pdf
- Authors: Meng, Guangyu, Gu, Pengfei, Liang, Peixian, Lalor, John P., Chambers, Erin Wolf, Chen, Danny Z.
- Local PDF: not downloaded

## Linked summary

- [[summaries/3260 - TopoCL - Topological Contrastive Learning for Medical Imaging]]

## Concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]

## Abstract

Contrastive learning (CL) has become a powerful approach for learning representations from unlabeled
images. However, existing CL methods focus predominantly on visual appearance features while
neglecting topological characteristics (e.g., connectivity patterns, boundary configurations, cavity
formations) that provide valuable cues for medical image analysis. To address this limitation, we
propose a new topological CL framework (TopoCL) that explicitly exploits topological structures
during contrastive learning for medical imaging. Specifically, we first introduce topology-aware
augmentations that control topological perturbations using a relative bottleneck distance between
persistence diagrams, preserving medically relevant topological properties while enabling controlled
structural variations. We then design a Hierarchical Topology Encoder that captures topological
features through self-attention and cross-attention mechanisms. Finally, we develop an adaptive
mixture-of-experts (MoE) module to dynamically integrate visual and topological representations.
TopoCL can be seamlessly integrated with existing CL methods. We evaluate TopoCL on five
representative CL methods (SimCLR, MoCo-v3, BYOL, DINO, and Barlow Twins) and five diverse medical
image classification datasets. The experimental results show that TopoCL achieves consistent
improvements: an average gain of 3.26% in linear probe classification accuracy with strong
statistical significance, verifying its effectiveness.

