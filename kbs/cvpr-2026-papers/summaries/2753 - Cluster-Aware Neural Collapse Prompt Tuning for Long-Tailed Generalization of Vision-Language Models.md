---
doc_type: short
full_text: sources/2753 - Cluster-Aware Neural Collapse Prompt Tuning for Long-Tailed Generalization of Vision-Language Models.md
---

# 2753. Cluster-Aware Neural Collapse Prompt Tuning for Long-Tailed Generalization of Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cluster-Aware Neural Collapse Prompt Tuning for Long-Tailed Generalization of Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Cluster-Aware_Neural_Collapse_Prompt_Tuning_for_Long-Tailed_Generalization_of_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Cluster-Aware_Neural_Collapse_Prompt_Tuning_for_Long-Tailed_Generalization_of_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

Prompt learning has emerged as an efficient alternative to fine-tuning pre-trained vision-language
models (VLMs).Despite its promise, current methods still struggle to maintain tail-class
discriminability when adapting to class-imbalanced datasets. In this work, we propose cluster-aware
neural collapse prompt tuning (CPT), which enhances the discriminability of tail classes in
prompt-tuned VLMs without sacrificing their overall generalization.First, we design a
cluster-invariant space by mining semantic assignments from the pre-trained VLM and mapping them to
prompt-tuned features.This computes cluster-level boundaries and restricts the constraints to local
neighborhoods, which reduces interference with the global semantic structure of the pre-trained
VLM.Second, we introduce neural-collapse-driven discriminability optimization with three losses:
textual Equiangular Tight Frame (ETF) separation loss, class-wise convergence loss, and rotation
stabilization loss.These losses work together to shape intra-cluster geometry for better inter-class
separation and intra-class alignment.Extensive experiments on 11 diverse datasets demonstrate that
CPT outperforms SOTA methods, with stronger performance on long-tail classes and good generalization
to unseen classes.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2753 - Cluster-Aware Neural Collapse Prompt Tuning for Long-Tailed Generalization of Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Boyang, Li, Liang, Peng, Lin, Gao, Yuhan, Sheng, Xichun, Yan, Chenggang

