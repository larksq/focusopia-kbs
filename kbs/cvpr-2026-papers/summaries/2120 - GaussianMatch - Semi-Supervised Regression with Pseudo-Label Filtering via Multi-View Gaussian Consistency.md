---
doc_type: short
full_text: sources/2120 - GaussianMatch - Semi-Supervised Regression with Pseudo-Label Filtering via Multi-View Gaussian Consistency.md
---

# 2120. GaussianMatch: Semi-Supervised Regression with Pseudo-Label Filtering via Multi-View Gaussian Consistency

**Source type:** CVPR 2026 accepted paper
**Paper title:** GaussianMatch: Semi-Supervised Regression with Pseudo-Label Filtering via Multi-View Gaussian Consistency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_GaussianMatch_Semi-Supervised_Regression_with_Pseudo-Label_Filtering_via_Multi-View_Gaussian_Consistency_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_GaussianMatch_Semi-Supervised_Regression_with_Pseudo-Label_Filtering_via_Multi-View_Gaussian_Consistency_CVPR_2026_paper.pdf

## Abstract-backed summary

Semi-Supervised Regression (SSR) is essential in domains like sentiment analysis and healthcare
where labeled data is limited but unlabeled data is plentiful. Despite its practical importance, SSR
remains underexplored due to the lack of effective pseudo-labeling strategies for continuous
outputs. Unlike classification, regression lacks inherent confidence measures, making it harder to
filter and trust pseudo-labels. This limitation permits low-quality pseudo-labels to propagate
during training without proper validation, significantly amplifying prediction errors in SSR
frameworks. In this work, we propose GaussianMatch, a novel SSR framework enabling high-quality
pseudo-label filtering, which selects reliable pseudo-labels through multi-view prediction
consistency under feature-space smoothness assumptions. It has introduces two key innovations: 1)
Gaussian Consistency Filter (GCF) that quantifies prediction consistency across weakly augmented
views through Gaussian similarity scoring, retaining pseudo-labels only when all predictions fall
within a confidence interval; 2) Adaptive Gaussian Standard Deviation Smoothing (AGDS) that enhances
GCF's robustness through a Bayesian-regularized curriculum that phases confidence intervals from
warm-up conservative bounds to progressively tightened thresholds. The use of AGDS ensures stable
and reliable pseudo-label filtering throughout training. Extensive experiments demonstrate that
GaussianMatch performs strongly across varying data conditions, showing notable robustness under
extreme label scarcity. For instance, it outperforms the state of the art on UTKFace (30 labels),
reducing error by 15.36% and improving the Coefficient of Determination by 50.21%. Our code is
available at https://github.com/pywin/GaussianMatch.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/2120 - GaussianMatch - Semi-Supervised Regression with Pseudo-Label Filtering via Multi-View Gaussian Consistency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yin, Lu, Hao, Wang, Zixuan, Qin, Zhen, Kuang, Li, Zhou, Mengchu, Deng, Shuiguang

