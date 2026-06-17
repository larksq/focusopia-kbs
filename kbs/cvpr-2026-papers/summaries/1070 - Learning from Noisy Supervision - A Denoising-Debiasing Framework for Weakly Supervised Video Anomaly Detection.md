---
doc_type: short
full_text: sources/1070 - Learning from Noisy Supervision - A Denoising-Debiasing Framework for Weakly Supervised Video Anomaly Detection.md
---

# 1070. Learning from Noisy Supervision: A Denoising-Debiasing Framework for Weakly Supervised Video Anomaly Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning from Noisy Supervision: A Denoising-Debiasing Framework for Weakly Supervised Video Anomaly Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Learning_from_Noisy_Supervision_A_Denoising-Debiasing_Framework_for_Weakly_Supervised_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Learning_from_Noisy_Supervision_A_Denoising-Debiasing_Framework_for_Weakly_Supervised_CVPR_2026_paper.pdf

## Abstract-backed summary

Weakly supervised video anomaly detection (WS-VAD) aims to localize frame-level anomalies using only
video-level labels. This task is typically formulated within a multiple instance learning (MIL)
paradigm, where each video is treated as a bag of snippets, achieving robust performance without
requiring additional information.However, existing methods often struggle with noisy supervision
signals. Normal snippets within abnormal bags are frequently misclassified as anomalies due to
inaccurate anomaly scores. These misclassified instances act as noisy samples, introducing false
supervision that hinders the learning of true anomaly patterns.In this work, we introduce D^ 2 MIL,
a Denoising-Debiasing framework within the Multiple Instance Learning paradigm designed to suppress
noise and improve anomaly discrimination. Our approach integrates two key components:(1) Denoising
Module: We introduce a dynamic drop rate to adaptively filter out suspected noisy samples during
training, based on the observation that noisy samples incur higher training losses. (2) Debiasing
Module: We leverage a vision-language model to re-evaluate the discarded samples. This recovers
potentially valuable abnormal instances that were mistakenly removed, as they are similar to noisy
samples but difficult for the model to recognize. D^ 2 MIL is a general purpose denoising strategy
that can be integrated into any MIL-based method. Our extensive experiments on the three benchmark
datasets (ShanghaiTech, UCF-Crime, and MSAD) demonstrate that D^ 2 MIL is compatible with diverse
MIL frameworks and consistently enhances their performance.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/1070 - Learning from Noisy Supervision - A Denoising-Debiasing Framework for Weakly Supervised Video Anomaly Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yaxin, Wang, Yang, Guo, Wenya, Xu, Sihan, Cai, Xiangrui, Lin, Xi, Zhang, Ying, Yuan, Xiaojie

