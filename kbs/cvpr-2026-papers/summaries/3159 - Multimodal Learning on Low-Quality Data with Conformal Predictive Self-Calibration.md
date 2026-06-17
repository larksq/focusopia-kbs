---
doc_type: short
full_text: sources/3159 - Multimodal Learning on Low-Quality Data with Conformal Predictive Self-Calibration.md
---

# 3159. Multimodal Learning on Low-Quality Data with Conformal Predictive Self-Calibration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multimodal Learning on Low-Quality Data with Conformal Predictive Self-Calibration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Multimodal_Learning_on_Low-Quality_Data_with_Conformal_Predictive_Self-Calibration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Multimodal_Learning_on_Low-Quality_Data_with_Conformal_Predictive_Self-Calibration_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal learning often grapples with the challenge of low-quality data, which predominantly
manifests as two facets: modality imbalance and noisy corruption. While these issues are often
studied in isolation, we argue that they share a common root in the predictive uncertainty towards
the reliability of individual modalities and instances during learning. In this paper, we propose a
unified framework, termed Conformal Predictive Self-Calibration (CPSC), which leverages conformal
prediction to equip the model with the ability to perform self-guided calibration on-the-fly. The
core of our proposed CPSC lies in a novel self-calibrating training loop that seamlessly integrates
two key modules: (1) Representation Self-Calibration, which decomposes unimodal features into
components, selectively fuses the most robust ones identified by a conformal predictor to enhance
feature resilience. (2) Gradient Self-Calibration, which recalibrates the gradient flow during
backpropagation based on instance-wise reliability scores, steering the optimization towards more
trustworthy directions. Furthermore, we also devise a self-update strategy for the conformal
predictor to ensure the entire system co-evolves consistently throughout the training process.
Extensive experiments on six benchmark datasets under both imbalanced and noisy settings demonstrate
that our CPSC framework consistently outperforms existing state-of-the-art methods. Our code is
available at https://github.com/XunCHN/CPSC.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3159 - Multimodal Learning on Low-Quality Data with Conformal Predictive Self-Calibration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Xun, Gu, Yufan, Hu, Disen, Hou, Yuqing, Yao, Yazhou, Shen, Fumin, Shen, Heng Tao, Xu, Xing

