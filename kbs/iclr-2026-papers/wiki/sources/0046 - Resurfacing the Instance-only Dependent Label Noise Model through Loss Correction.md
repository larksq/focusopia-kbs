# Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction
- OpenReview: https://openreview.net/forum?id=tuvkrivvbG
- PDF URL: https://openreview.net/pdf/cd1d5508771b53ddfc5ee31b76de1dbff4ec5e6e.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0046__tuvkrivvbG__resurfacing-the-instance-only-dependent-label-noise-model-through-loss-correction.pdf
- Local PDF status: existing (563779 bytes)
- Venue: ICLR 2026 Poster
- Primary area: unsupervised, self-supervised, semi-supervised, and supervised representation learning
- Authors: Mustafa Enes Aydın, Maarten De Vos, Alexander Bertrand
- Keywords: label noise, loss correction, instance-dependence, risk equivalence

## TLDR
We resurrect the instance-only dependent label noise model via loss correction that connects the empirical-noisy-risk with the true-clean-risk.

## Abstract
We investigate the label noise problem in supervised binary classification settings and resurface the underutilized instance-_only_ dependent noise model through loss correction. On the one hand, based on risk equivalence, the instance-aware loss correction scheme completes the bridge from _empirical noisy risk minimization_ to _true clean risk minimization_ provided the base loss is classification calibrated (e.g., cross-entropy). On the other hand, the instance-only dependent modeling of the label noise at the core of the correction enables us to estimate a single value per instance instead of a matrix. Furthermore, the estimation of the transition rates becomes a very flexible process, for which we offer several computationally efficient ways. Empirical findings over different dataset domains (image, audio, tabular) with different learners (neural networks, gradient-boosted machines) validate the promised generalization ability of the method.
