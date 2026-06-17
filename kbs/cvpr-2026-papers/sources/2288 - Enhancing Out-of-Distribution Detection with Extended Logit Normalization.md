---
doc_type: source
venue: CVPR 2026
paper_index: 2288
---

# 2288. Enhancing Out-of-Distribution Detection with Extended Logit Normalization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ding_Enhancing_Out-of-Distribution_Detection_with_Extended_Logit_Normalization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_Enhancing_Out-of-Distribution_Detection_with_Extended_Logit_Normalization_CVPR_2026_paper.pdf
- Authors: Ding, Yifan, Liu, Xixi, Unger, Jonas, Eilertsen, Gabriel
- Local PDF: not downloaded

## Linked summary

- [[summaries/2288 - Enhancing Out-of-Distribution Detection with Extended Logit Normalization]]

## Concepts

- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]

## Abstract

Out-of-distribution (OOD) detection is essential for the safe deployment of machine learning models.
While extensive work has focused on designing effective scoring functions for OOD detection,
relatively few studies explore training neural networks with calibration-oriented objectives, which
often compromise predictive accuracy and restrict the choice of scoring functions. In this work, we
first identify feature collapse in Logit Normalization (LogitNorm), and then propose a novel
hyperparameter-free training formulation that significantly improves a wide range of post-hoc
detection methods. Specifically, we introduce a feature distance-aware normalization objective,
termed ELogitNorm, which enhances both OOD detection performance and in-distribution (ID) confidence
calibration. Extensive experiments on standard benchmarks demonstrate that our approach outperforms
state-of-the-art training-time methods in OOD detection while preserving strong ID classification
performance. Our code is available at: https://github.com/limchaos/ElogitNorm.

