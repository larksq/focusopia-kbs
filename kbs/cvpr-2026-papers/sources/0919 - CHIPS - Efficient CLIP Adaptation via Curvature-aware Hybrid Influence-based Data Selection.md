---
doc_type: source
venue: CVPR 2026
paper_index: 919
---

# 0919. CHIPS: Efficient CLIP Adaptation via Curvature-aware Hybrid Influence-based Data Selection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhuang_CHIPS_Efficient_CLIP_Adaptation_via_Curvature-aware_Hybrid_Influence-based_Data_Selection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhuang_CHIPS_Efficient_CLIP_Adaptation_via_Curvature-aware_Hybrid_Influence-based_Data_Selection_CVPR_2026_paper.pdf
- Authors: Zhuang, Xinlin, Li, Yichen, Liu, Xiwei, Yang, Haolin, Lu, Yifan, Zou, Ziyun, Li, Yulong, Li, Huifa, Chen, Dongliang, Wang, Qinglei, Liu, Weiyang, Qian, Ying, Shi, Jiangming, Razzak, Imran
- Local PDF: not downloaded

## Linked summary

- [[summaries/0919 - CHIPS - Efficient CLIP Adaptation via Curvature-aware Hybrid Influence-based Data Selection]]

## Concepts

- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Adapting CLIP to vertical domains is typically approached by novel fine-tuning strategies or by
continual pre-training (CPT) on large domain-specific datasets. Yet, data itself remains an
underexplored factor in this process. We revisit this task from a data-centric perspective: Can
effective data selection substitute for large-scale datasets in CPT? We introduce CHIPS
(Curvature-aware Hybrid Influence in Projection Subspace), which assigns each image-text pair a
utility score that integrates three complementary factors aligned with three goals: faithfulness via
a curvature-aware and Newton-style alignment computed in CLIP's end-point subspace; scalability via
an InfoNCE-aware curvature estimator with Johnson-Lindenstrauss (JL) sketching; and retention via a
selection-aware relevance weight combined with learnability to balance target adaptation against
general-domain preservation. We justify this design theoretically by proving a lower-bound guarantee
on the proxy's correlation with full-parameter alignment and by characterizing the bias-variance
trade-offs introduced by curvature mixing and JL sketching. We evaluate CHIPS empirically across
various settings: 1) CHIPS attains state-of-the-art performance among selection baselines on 17
medical benchmarks, matches full-dataset CPT with 30% of the data, and outperforms half-dataset CPT
using only 10%; 2) on 31 general-domain benchmarks, CHIPS yields the least performance drop under
all retention ratios.

