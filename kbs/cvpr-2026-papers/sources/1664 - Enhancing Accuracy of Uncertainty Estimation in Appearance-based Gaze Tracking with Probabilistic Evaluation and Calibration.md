---
doc_type: source
venue: CVPR 2026
paper_index: 1664
---

# 1664. Enhancing Accuracy of Uncertainty Estimation in Appearance-based Gaze Tracking with Probabilistic Evaluation and Calibration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Enhancing_Accuracy_of_Uncertainty_Estimation_in_Appearance-based_Gaze_Tracking_with_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Enhancing_Accuracy_of_Uncertainty_Estimation_in_Appearance-based_Gaze_Tracking_with_CVPR_2026_paper.pdf
- Authors: Zheng, Qiaojie, Zhang, Jiucai, Zhang, Amy, Zhang, Xiaoli
- Local PDF: not downloaded

## Linked summary

- [[summaries/1664 - Enhancing Accuracy of Uncertainty Estimation in Appearance-based Gaze Tracking with Probabilistic Evaluation and Calibration]]

## Concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Abstract

Accurate uncertainty estimation is essential for reliable appearance-based gaze tracking. However,
domain shifts between training and testing often lead to incorrect uncertainty estimates, which is a
problem overlooked in existing uncertainty-aware gaze tracking models. To overcome this problem
efficiently, we formulate uncertainty estimation as a conditional distribution problem and treat the
correction process as an output-level conditional distribution matching task. We therefore introduce
a data-efficient post-hoc calibration method to align the predicted, high-error conditional
distribution with the empirically observed distribution extracted from a small set of calibration
samples. To more faithfully assess the accuracy of the resulting uncertainty estimates, we further
introduce a new metric, Coverage Probability Error (CPE), to quantify the distribution-level
mismatch between prediction and observation. We validate the calibration procedure across four
domain shift scenarios to demonstrate improved uncertainty accuracy and its practical benefits.

