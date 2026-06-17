---
doc_type: source
venue: CVPR 2026
paper_index: 1892
---

# 1892. PSR: Scaling Multi-Subject Personalized Image Generation with Pairwise Subject-Consistency Rewards

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_PSR_Scaling_Multi-Subject_Personalized_Image_Generation_with_Pairwise_Subject-Consistency_Rewards_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_PSR_Scaling_Multi-Subject_Personalized_Image_Generation_with_Pairwise_Subject-Consistency_Rewards_CVPR_2026_paper.pdf
- Authors: Wang, Shulei, Wei, Longhui, He, Xin, Ouyang, Jianbo, Lu, Hui, Zhao, Zhou, Tian, Qi
- Local PDF: not downloaded

## Linked summary

- [[summaries/1892 - PSR - Scaling Multi-Subject Personalized Image Generation with Pairwise Subject-Consistency Rewards]]

## Concepts

- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/subject-driven-generation|Subject-Driven Generation]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Personalized generation models for a single subject have demonstrated remarkable effectiveness,
highlighting their significant potential. However, when extended to multiple subjects, existing
models often exhibit degraded performance, particularly in maintaining subject consistency and
adhering to textual prompts. We attribute these limitations to the absence of high-quality
multi-subject datasets and refined post-training strategies. To address these challenges, we propose
a scalable multi-subject data generation pipeline that leverages powerful single-subject generation
models to construct diverse and high-quality multi-subject training data. Through this dataset, we
first enable single-subject personalization models to acquire knowledge of synthesizing multi-image
and multi-subject scenarios. Furthermore, to enhance both subject consistency and text
controllability, we design a set of Pairwise Subject-Consistency Rewards and general-purpose
rewards, which are incorporated into a refined reinforcement learning stage. To comprehensively
evaluate multi-subject personalization, we introduce a new benchmark that assesses model performance
using seven subsets across three dimensions. Extensive experiments demonstrate the effectiveness of
our approach in advancing multi-subject personalized image generation. Github Link:
https://github.com/wang-shulei.

