---
doc_type: source
venue: CVPR 2026
paper_index: 2548
---

# 2548. DMGD: Train-Free Dataset Distillation with Semantic-Distribution Matching in Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_DMGD_Train-Free_Dataset_Distillation_with_Semantic-Distribution_Matching_in_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_DMGD_Train-Free_Dataset_Distillation_with_Semantic-Distribution_Matching_in_Diffusion_Models_CVPR_2026_paper.pdf
- Authors: Wang, Qichao, Lu, Yunhong, Cao, Hengyuan, Zhang, Junyi, Zhang, Min
- Local PDF: not downloaded

## Linked summary

- [[summaries/2548 - DMGD - Train-Free Dataset Distillation with Semantic-Distribution Matching in Diffusion Models]]

## Concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Abstract

Dataset distillation enables efficient training by distilling the information of large-scale
datasets into significantly smaller synthetic datasets. Diffusion based paradigms have emerged in
recent years, offering novel perspectives for dataset distillation. However, they typically
necessitate additional fine-tuning stages, and effective guidance mechanisms remain underexplored.
To address these limitations, we rethink diffusion based dataset distillation and propose a Dual
Matching Guided Diffusion (DMGD) framework, centered on efficient training-free guidance. We first
establish Semantic Matching via conditional likelihood optimization, eliminating the need for
auxiliary classifiers. Furthermore, we propose a dynamic guidance mechanism that enhances the
diversity of synthetic data while maintaining semantic alignment. Simultaneously, we introduce an
optimal transport (OT) based Distribution Matching approach to further align with the target
distribution structure. To ensure efficiency, we develop two enhanced strategies for diffusion based
framework: Distribution Approximate Matching and Greedy Progressive Matching. These strategies
enable effective distribution matching guidance with minimal computational overhead. Experimental
results on ImageNet-Woof, ImageNet-Nette, and ImageNet-1K demonstrate that our training-free
approach achieves significant improvements, outperforming state-of-the-art (SOTA) methods requiring
additional fine-tuning by average accuracy gains of 2.1%, 5.4%, and 2.4%, respectively.

