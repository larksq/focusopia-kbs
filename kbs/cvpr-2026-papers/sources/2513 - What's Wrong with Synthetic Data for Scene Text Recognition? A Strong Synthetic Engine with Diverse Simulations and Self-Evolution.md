---
doc_type: source
venue: CVPR 2026
paper_index: 2513
---

# 2513. What's Wrong with Synthetic Data for Scene Text Recognition? A Strong Synthetic Engine with Diverse Simulations and Self-Evolution

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_Whats_Wrong_with_Synthetic_Data_for_Scene_Text_Recognition_A_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_Whats_Wrong_with_Synthetic_Data_for_Scene_Text_Recognition_A_CVPR_2026_paper.pdf
- Authors: Ye, Xingsong, Du, Yongkun, Zhang, JiaXin, Li, Chen, LYU, Jing, Chen, Zhineng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2513 - What's Wrong with Synthetic Data for Scene Text Recognition? A Strong Synthetic Engine with Diverse Simulations and Self-Evolution]]

## Concepts

- [[concepts/dataset-distillation|Dataset Distillation]]

## Abstract

Large-scale and categorical-balanced text data is essential for training effective Scene Text
Recognition (STR) models, which is hard to achieve when collecting real data. Synthetic data offers
a cost-effective and perfectly labeled alternative. However, its performance often lags behind,
revealing a significant domain gap between real and current synthetic data. In this work, we
systematically analyze mainstream rendering-based synthetic datasets and identify their key
limitations: insufficient diversity in corpus, font, and layout, which restricts their realism in
complex scenarios. To address these issues, we introduce UnionST, a strong data engine synthesizes
text covering a union of challenging samples and better aligns with the complexity observed in the
wild. We then construct UnionST-S, a large-scale synthetic dataset with improved simulations in
challenging scenarios. Furthermore, we develop a self-evolution learning (SEL) framework for
effective real data annotation. Experiments show that models trained on UnionST-S achieve
significant improvements over existing synthetic datasets. They even surpass real-data performance
in certain scenarios. Moreover, when using SEL, the trained models achieve competitive performance
by only seeing 9% of real data labels. Code is available at https://github.com/YesianRohn/UnionST.

