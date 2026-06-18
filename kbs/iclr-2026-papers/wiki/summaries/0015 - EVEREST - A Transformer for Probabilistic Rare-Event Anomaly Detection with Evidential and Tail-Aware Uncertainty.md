---
doc_type: short
full_text: sources/0015 - EVEREST - A Transformer for Probabilistic Rare-Event Anomaly Detection with Evidential and Tail-Aware Uncertainty.md
---

# EVEREST: A Transformer for Probabilistic Rare-Event Anomaly Detection with Evidential and Tail-Aware Uncertainty

## Overview
EVEREST is an ICLR 2026 Poster paper on rare-event anomaly detection in multivariate time series. It proposes a transformer-based forecasting architecture that combines [[concepts/uncertainty-quantification|uncertainty quantification]], [[concepts/evidential-deep-learning|evidential deep learning]], and [[concepts/extreme-value-theory|extreme value theory]] to produce calibrated predictions for highly imbalanced, high-stakes anomaly settings.

## Core contribution
The paper’s main idea is to make rare-event forecasting both more accurate and more trustworthy by adding specialized training-time modules to a transformer backbone:

- a learnable attention bottleneck for temporal aggregation
- an evidential head that estimates aleatoric and epistemic uncertainty via a Normal–Inverse–Gamma distribution
- an extreme-value head that models tail risk with a Generalized Pareto Distribution
- a lightweight precursor head for early-event detection

These components are used during training to shape the model’s behavior, while deployment uses a single classification head with no extra inference overhead.

## Key ideas
### 1. Rare-event forecasting as imbalanced sequence learning
EVEREST targets forecasting tasks where positive events are scarce, dependencies are long-range, and uncertainty matters more than raw classification accuracy. The paper frames the problem as a difficult form of [[concepts/imbalanced-classification|imbalanced classification]] over time series.

### 2. Evidential uncertainty for calibration
The evidential head learns parameters of a Normal–Inverse–Gamma distribution to represent both data noise and model uncertainty. This is used to improve predictive calibration and expose when the model is uncertain in a principled way.

### 3. Tail-aware risk modeling
A separate EVT-based head focuses on the distribution tail, capturing extreme-risk behavior that standard classifiers often miss. This is especially relevant for anomalous or precursor conditions preceding rare events.

### 4. Training-only auxiliary heads
The architecture is designed so that extra heads guide learning but do not increase inference cost. This makes the method attractive for practical monitoring systems where efficiency matters.

### 5. Interpretability through attention
The model includes attention-based signal attribution, offering a lightweight interpretability signal for identifying which temporal features contribute to rare-event predictions.

## Findings
The paper reports state-of-the-art results on a real-world benchmark based on a decade of space-weather data. It highlights True Skill Statistic (TSS) scores of:

- 0.973 at 24 hours
- 0.970 at 48 hours
- 0.966 at 72 hours

for C-class flares. The model is also described as compact, with roughly 0.81 million parameters, and trainable on commodity hardware.

## Practical significance
EVEREST is positioned as a general approach for domains where rare-event detection is critical, including:

- space weather forecasting
- industrial monitoring
- weather anomaly prediction
- satellite diagnostics

Its combination of calibration, tail sensitivity, and low inference overhead makes it especially relevant for operational settings.

## Limitations and future work
The paper notes two main limitations:

- fixed-length input windows
- no support for image-based or multimodal inputs

These limitations motivate future work on streaming forecasting and multimodal extensions.

## Related concepts
This paper connects to several cross-document themes:

- [[concepts/uncertainty-quantification]]
- [[concepts/evidential-deep-learning]]
- [[concepts/extreme-value-theory]]
- [[concepts/transformers-for-time-series]]
- [[concepts/rare-event-prediction]]
- [[concepts/anomaly-detection]]

## Source
- OpenReview: https://openreview.net/forum?id=ScpCaOVGw1
- PDF: https://openreview.net/pdf/2ee1575b7bd9a29849726904cfdb8bd6f4935a29.pdf

## Related Concepts
- [[concepts/interpretability]]
- [[concepts/loss-design]]
- [[concepts/dataset-benchmarking]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/model-decomposition]]
- [[concepts/stochastic-optimization]]
