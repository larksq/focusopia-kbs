---
doc_type: source
venue: CVPR 2026
paper_index: 533
---

# 0533. Fine-grained Image Aesthetic Assessment: Learning Discriminative Scores from Relative Ranks

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Fine-grained_Image_Aesthetic_Assessment_Learning_Discriminative_Scores_from_Relative_Ranks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Fine-grained_Image_Aesthetic_Assessment_Learning_Discriminative_Scores_from_Relative_Ranks_CVPR_2026_paper.pdf
- Authors: Yang, Zhichao, Wang, Jianjie, Zhang, Zhixianhe, Xie, Pangu, Sheng, Xiangfei, Chen, Pengfei, Li, Leida
- Local PDF: not downloaded

## Linked summary

- [[summaries/0533 - Fine-grained Image Aesthetic Assessment - Learning Discriminative Scores from Relative Ranks]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]

## Abstract

Image aesthetic assessment (IAA) has extensive applications in content creation, album management,
and recommendation systems, etc. In such applications, it is commonly needed to pick out the most
aesthetically pleasing image from a series of images with subtle aesthetic variations, a topic we
refer to as fine-grained IAA. Unfortunately, state-of-the-art IAA models are typically designed for
coarse-grained evaluation, where images with notable aesthetic differences are evaluated
independently on an absolute scale. These models are inherently limited in discriminating
fine-grained aesthetic differences. To address the dilemma, we contribute FGAesthetics, a
fine-grained IAA database with 32,217 images organized into 10,028 series, which are sourced from
diverse categories including Natural, AIGC, and Cropping. Annotations are collected via pairwise
comparisons within each series. We also devise Series Refinement and Rank Calibration to ensure the
reliability of data and labels. Based on FGAesthetics, we further propose FGAesQ, a novel IAA
framework that learns discriminative aesthetic scores from relative ranks through
Difference-preserved Tokenization (DiffToken), Comparative Text-assisted Alignment (CTAlign), and
Rank-aware Regression (RankReg). FGAesQ enables accurate aesthetic assessment in fine-grained
scenarios while still maintains competitive performance in coarse-grained evaluation. Extensive
experiments and comparisons demonstrate the superiority of the proposed method.

