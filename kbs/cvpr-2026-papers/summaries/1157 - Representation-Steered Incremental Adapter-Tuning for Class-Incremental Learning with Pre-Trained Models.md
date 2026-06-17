---
doc_type: short
full_text: sources/1157 - Representation-Steered Incremental Adapter-Tuning for Class-Incremental Learning with Pre-Trained Models.md
---

# 1157. Representation-Steered Incremental Adapter-Tuning for Class-Incremental Learning with Pre-Trained Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Representation-Steered Incremental Adapter-Tuning for Class-Incremental Learning with Pre-Trained Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Representation-Steered_Incremental_Adapter-Tuning_for_Class-Incremental_Learning_with_Pre-Trained_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Representation-Steered_Incremental_Adapter-Tuning_for_Class-Incremental_Learning_with_Pre-Trained_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Class-Incremental Learning (CIL) aims to develop models to continuously learn new classes without
forgetting learned old ones. Recent advances combine pre-trained models with parameter-efficient
fine-tuning, achieving promising results. However, these approaches typically allocate new trainable
parameters for each task, causing the model size to grow linearly with task number. Moreover, they
lack explicit mechanisms to structure a coherent and discriminative representation space across
tasks. To address these limitations, we propose Representation-Steered Incremental Adapter Tuning
(RSIAT). RSIAT maintains a single shared adapter for all tasks, eliminating parameter growth during
incremental learning. In the base task, we introduce a representation-steering loss that enhances
discriminative feature learning while facilitating future task adaptation. During incremental tasks,
a residual autoencoder-based projector aligns feature distributions between old and new tasks,
preserving representation consistency without over-constraining the shared adapter. Extensive
experiments on six CIL benchmarks demonstrate that RSIAT significantly outperforms state-of-the-art
methods in both performance and parameter efficiency, achieving superior stability-plasticity
trade-offs with minimal trainable parameters. Code is available at https://github.com/zjrzjrz/RSIAT.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/1157 - Representation-Steered Incremental Adapter-Tuning for Class-Incremental Learning with Pre-Trained Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Jiarui, Huang, Libo, Li, Xiangqi, An, Zhulin, Yang, Chuanguang, Wang, Yu, Diao, Boyu, Xu, Yongjun

