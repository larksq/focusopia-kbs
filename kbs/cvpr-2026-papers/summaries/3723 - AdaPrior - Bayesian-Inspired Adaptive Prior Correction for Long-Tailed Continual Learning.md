---
doc_type: short
full_text: sources/3723 - AdaPrior - Bayesian-Inspired Adaptive Prior Correction for Long-Tailed Continual Learning.md
---

# 3723. AdaPrior: Bayesian-Inspired Adaptive Prior Correction for Long-Tailed Continual Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdaPrior: Bayesian-Inspired Adaptive Prior Correction for Long-Tailed Continual Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bhat_AdaPrior_Bayesian-Inspired_Adaptive_Prior_Correction_for_Long-Tailed_Continual_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bhat_AdaPrior_Bayesian-Inspired_Adaptive_Prior_Correction_for_Long-Tailed_Continual_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Long-Tail Class Incremental Learning (LTCIL) combines two fundamental challenges: catastrophic
forgetting of past tasks and severe class imbalance. Existing approaches mitigate one challenge at a
time, through rehearsal, reweighting, or classifier alignment, but they typically assume static
priors and rely on multi-stage training. In contrast, we propose AdaPrior, a simple Bayesian
framework that treats LTCIL as a problem of dynamic prior misalignment. Our key idea is to estimate
model-induced priors online via an exponential moving average and use them for (i) debiasing during
training (AdaPrior Loss), and (ii) lightweight post-hoc correction at inference. The combined
approach unifies loss-level and inference-level debiasing without additional stages or heavy
computation. We provide theoretical analysis showing that AdaPrior's prior estimator converges to
the true model prior and that its logit adjustment yields well calibrated posteriors under mild
assumptions. Extensive experiments on CIFAR100-LT, Food-101-LT, ImageNet-LT-subset, and
iNaturalist18-subset demonstrate consistent gains over recent LTCIL baselines. Beyond accuracy,
AdaPrior improves calibration, and forgetting curves, making it a practical and scalable solution
for long-tail continual learning.

## Key concepts

- [[concepts/continual-learning|Continual Learning]]

## Source note

- [[sources/3723 - AdaPrior - Bayesian-Inspired Adaptive Prior Correction for Long-Tailed Continual Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bhat, S Divakar, More, Amit Popat, Soni, Mudit, Aggarwal, Bhuvan

