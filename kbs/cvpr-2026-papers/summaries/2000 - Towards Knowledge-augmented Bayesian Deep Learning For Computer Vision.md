---
doc_type: short
full_text: sources/2000 - Towards Knowledge-augmented Bayesian Deep Learning For Computer Vision.md
---

# 2000. Towards Knowledge-augmented Bayesian Deep Learning For Computer Vision

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards Knowledge-augmented Bayesian Deep Learning For Computer Vision
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_Towards_Knowledge-augmented_Bayesian_Deep_Learning_For_Computer_Vision_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_Towards_Knowledge-augmented_Bayesian_Deep_Learning_For_Computer_Vision_CVPR_2026_paper.pdf

## Abstract-backed summary

Bayesian deep learning (BDL) integrates Bayesian inference with deep learning, improving predictive
performance while enabling principled uncertainty quantification. However, existing BDLs often rely
on non-informative random priors, limiting the benefits of Bayesian inference. In contrast,
knowledge-augmented deep learning explicitly injects domain knowledge during training, yet lacks a
probabilistic foundation. In this paper, we propose a knowledge-augmented BDL framework that
integrates domain knowledge both as an informative prior and as an adaptive likelihood under a
unified two-stage hybrid formulation. In the first stage, we learn a knowledge-informed prior
p(\theta \mid \mathcal K ) by pre-training a model to satisfy domain-specific constraints. In the
second stage, we perform Bayesian inference on task data with an adaptive knowledge likelihood
p(\mathcal K \mid \theta, \mathcal D ), which dynamically enforces these constraints during
optimization. This unified framework enables knowledge to guide both initialization and training,
significantly improving prediction accuracy, robustness, adaptation and uncertainty estimation.
Experiments on various computer vision tasks, including semi-synthetic and real-knowledge scenarios,
demonstrate that our two-stage framework consistently outperforms state-of-the-art Bayesian and
knowledge-augmented baselines.

## Key concepts

- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2000 - Towards Knowledge-augmented Bayesian Deep Learning For Computer Vision]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Wang, Wang, Hanjing, Zhang, Yufei, Udayanga, Darsha, Ji, Qiang

