---
sources: [summaries/0015 - EVEREST - A Transformer for Probabilistic Rare-Event Anomaly Detection with Evidential and Tail-Aware Uncertainty.md]
brief: A method for predicting with explicit uncertainty via learned evidence
---

# Evidential Deep Learning

## Overview
Evidential deep learning is an approach to predictive modeling that makes uncertainty explicit by having a model learn *evidence* for different outcomes rather than producing only point probabilities. The learned evidence is then converted into a probabilistic representation of belief and uncertainty, allowing the model to express not just *what* it predicts, but *how confident* it is in that prediction.

This concept is closely related to [[concepts/uncertainty-quantification]], especially in settings where calibration, epistemic uncertainty, and out-of-distribution behavior matter.

## Core idea
Instead of treating classification as a direct softmax problem, evidential methods interpret network outputs as parameters of a distribution over class probabilities. The model learns support for each class, and that support can be used to derive:

- predictive probabilities
- aleatoric uncertainty
- epistemic uncertainty
- calibration-aware confidence estimates

In practice, this makes evidential models useful for decision-making tasks where a wrong high-confidence prediction is costly.

## How it is used in EVEREST
In [[summaries/0015 - EVEREST - A Transformer for Probabilistic Rare-Event Anomaly Detection with Evidential and Tail-Aware Uncertainty]], evidential deep learning is one of the central components of the architecture.

EVEREST adds an evidential head that estimates uncertainty through a Normal–Inverse–Gamma distribution. This head complements the main classification objective and helps the model learn more calibrated predictions for rare-event forecasting. The paper uses this as part of a broader uncertainty-aware system alongside [[concepts/extreme-value-theory]] and transformer-based temporal aggregation.

Key roles of the evidential component in EVEREST:

- provides uncertainty-aware predictions for rare events
- helps separate data noise from model uncertainty
- improves calibration in highly imbalanced forecasting problems
- supports trustworthy anomaly detection in scientific time-series data

## Why it matters
Evidential deep learning is especially valuable when:

- labels are scarce or heavily imbalanced
- rare events matter more than average-case performance
- uncertainty needs to be surfaced alongside predictions
- calibration is important for downstream decisions

These conditions are common in anomaly detection, monitoring, and scientific forecasting, which is why the technique fits naturally into EVEREST’s rare-event setting.

## Related concepts
- [[concepts/uncertainty-quantification]]
- [[concepts/extreme-value-theory]]
- [[concepts/rare-event-prediction]]
- [[concepts/anomaly-detection]]
- [[concepts/transformers-for-time-series]]
