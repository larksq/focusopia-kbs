---
doc_type: source
venue: CVPR 2026
paper_index: 614
---

# 0614. Mining Attribute Subspaces for Efficient Fine-tuning of 3D Foundation Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Mining_Attribute_Subspaces_for_Efficient_Fine-tuning_of_3D_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Mining_Attribute_Subspaces_for_Efficient_Fine-tuning_of_3D_Foundation_Models_CVPR_2026_paper.pdf
- Authors: Jiang, Yu, Jiang, Hanwen, Abdelkader, Ahmed, Chu, Wen-Sheng, Feng, Brandon, Wang, Zhangyang, Huang, Qixing
- Local PDF: not downloaded

## Linked summary

- [[summaries/0614 - Mining Attribute Subspaces for Efficient Fine-tuning of 3D Foundation Models]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Abstract

With the emergence of 3D foundation models, there is growing interest in fine-tuning them for
downstream tasks, where LoRA is the dominant fine-tuning paradigm. As 3D datasets exhibit distinct
variations in texture, geometry, camera motion, and lighting, there are interesting fundamental
questions: 1) Are there LoRA subspaces associated with each type of variation? 2) Are these
subspaces disentangled (i.e., orthogonal to each other)? 3) How do we compute them effectively? This
paper provides answers to all these questions. We introduce a robust approach that generates
synthetic datasets with controlled variations, fine-tunes a LoRA adapter on each dataset, and
extracts a LoRA subspace associated with each type of variation. We show that these subspaces are
approximately disentangled. Integrating them leads to a reduced LoRA subspace that enables efficient
LoRA fine-tuning with improved prediction accuracy for downstream tasks. In particular, we show that
such a reduced LoRA subspace, despite being derived entirely from synthetic data, generalizes to
real datasets. An ablation study validates the effectiveness of the choices in our approach.

