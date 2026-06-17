---
doc_type: short
full_text: sources/2288 - Enhancing Out-of-Distribution Detection with Extended Logit Normalization.md
---

# 2288. Enhancing Out-of-Distribution Detection with Extended Logit Normalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Enhancing Out-of-Distribution Detection with Extended Logit Normalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ding_Enhancing_Out-of-Distribution_Detection_with_Extended_Logit_Normalization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_Enhancing_Out-of-Distribution_Detection_with_Extended_Logit_Normalization_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/out-of-distribution-detection|Out-of-Distribution Detection]]

## Source note

- [[sources/2288 - Enhancing Out-of-Distribution Detection with Extended Logit Normalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ding, Yifan, Liu, Xixi, Unger, Jonas, Eilertsen, Gabriel

