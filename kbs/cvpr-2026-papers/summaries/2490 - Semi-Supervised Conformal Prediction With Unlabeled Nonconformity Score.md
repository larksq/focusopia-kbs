---
doc_type: short
full_text: sources/2490 - Semi-Supervised Conformal Prediction With Unlabeled Nonconformity Score.md
---

# 2490. Semi-Supervised Conformal Prediction With Unlabeled Nonconformity Score

**Source type:** CVPR 2026 accepted paper
**Paper title:** Semi-Supervised Conformal Prediction With Unlabeled Nonconformity Score
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Semi-Supervised_Conformal_Prediction_With_Unlabeled_Nonconformity_Score_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Semi-Supervised_Conformal_Prediction_With_Unlabeled_Nonconformity_Score_CVPR_2026_paper.pdf

## Abstract-backed summary

Conformal prediction (CP) is a powerful framework for uncertainty quantification, generating
prediction sets with coverage guarantees. Split conformal prediction relies on labeled data in the
calibration procedure. However, the labeled data is often limited in real-world scenarios, leading
to unstable coverage performance in different runs. To address this issue, we extend CP to the
semi-supervised setting and propose SemiCP, a new paradigm that leverages both labeled and unlabeled
data for calibration. To achieve this, we introduce an unlabeled nonconformity score, Nearest
Neighbor Matching (NNM) score. Specifically, NNM estimates the nonconformity scores of unlabeled
samples using their most similar pseudo-labeled counterparts during calibration, while maintaining
the original scores for labeled data. Theoretically, we demonstrate that the average coverage gap
(i.e., the absolute difference between the empirical marginal coverage and the target coverage) of
SemiCP can decrease significantly at a rate O(N-1t2) and converge to an error term, where N is the
number of unlabeled data. Extensive experiments validate the effectiveness of SemiCP under limited
labeled data, reducing the average coverage gap by up to 77% on common benchmarks with 4000
unlabeled examples, when there are only 20 labeled examples. Code is available at
https://github.com/Shinning-Zhou/SemiCP.

## Key concepts

- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2490 - Semi-Supervised Conformal Prediction With Unlabeled Nonconformity Score]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Xuanning, Shi, Zihao, Zeng, Hao, Xia, Xiaobo, Jing, Bingyi, Wei, Hongxin

