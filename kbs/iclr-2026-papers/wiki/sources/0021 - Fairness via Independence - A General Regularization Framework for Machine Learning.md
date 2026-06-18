# Fairness via Independence: A General Regularization Framework for Machine Learning

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: Fairness via Independence: A General Regularization Framework for Machine Learning
- OpenReview: https://openreview.net/forum?id=sbEb0Ld6MK
- PDF URL: https://openreview.net/pdf/3a929ce3b9a24cc34fdd96f63e4eab9a870dd5d0.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0021__sbEb0Ld6MK__fairness-via-independence-a-general-regularization-framework-for-machine-learning.pdf
- Local PDF status: existing (8619172 bytes)
- Venue: ICLR 2026 Poster
- Primary area: alignment, fairness, safety, privacy, and societal considerations
- Authors: Yezi Liu, Hanning Chen, Wenjun Huang, Yang Ni, Mohsen Imani
- Keywords: Bias Mitigation, Statistical Independence, Fairness in Machine Learning

## TLDR
We introduce a general framework to promote fairness in machine learning by reducing the dependence between model predictions and sensitive attributes.

## Abstract
Fairness in machine learning has emerged as a central concern, as predictive models frequently inherit or even amplify biases present in training data. Such biases often manifest as unintended correlations between model outcomes and sensitive attributes, leading to systematic disparities across demographic groups. Existing approaches to fair learning largely fall into two directions: incorporating fairness constraints tailored to specific definitions, which limits their generalizability, or reducing the statistical dependence between predictions and sensitive attributes, which is more flexible but highly sensitive to the choice of distance measure. The latter strategy in particular raises the challenge of finding a principled and reliable measure of dependence that can perform consistently across tasks. In this work, we present a general and model-agnostic approach to address this challenge. The method is based on encouraging independence between predictions and sensitive features through an optimization framework that leverages the Cauchy–Schwarz (CS) Divergence as a principled measure of dependence. Prior studies suggest that CS Divergence provides a tighter theoretical bound compared to alternative distance measures used in earlier fairness methods, offering a stronger foundation for fairness-oriented optimization. Our framework, therefore, unifies prior efforts under a simple yet effective principle and highlights the value of carefully chosen statistical measures in fair learning. Through extensive empirical evaluation on four tabular datasets and one image dataset, we show that our approach consistently improves multiple fairness metrics while maintaining competitive accuracy.
