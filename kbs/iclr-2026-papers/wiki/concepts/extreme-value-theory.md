---
sources: [summaries/0015 - EVEREST - A Transformer for Probabilistic Rare-Event Anomaly Detection with Evidential and Tail-Aware Uncertainty.md]
brief: Statistical methods for modeling rare, extreme tail events beyond the bulk data.
---

# Extreme Value Theory

## Overview
Extreme Value Theory (EVT) is a statistical framework for modeling the behavior of rare and unusually large or small observations in the tails of a distribution. It is especially useful when the main concern is not the average case, but extreme outcomes such as anomalies, failures, spikes, or threshold-crossing events.

In machine learning, EVT is often used to make predictions more tail-aware: instead of only estimating whether an event is likely, the model also estimates how extreme the event may be and how uncertain that tail estimate is.

## Why it matters
Most predictive models are optimized for the bulk of the data. That works poorly when the target phenomenon is rare and highly imbalanced. EVT addresses this by focusing on tail behavior, which is critical in domains such as:

- anomaly detection
- weather extremes
- industrial fault monitoring
- space-weather forecasting
- risk-sensitive classification

This makes EVT a natural fit for [[concepts/rare-event-prediction]] and [[concepts/anomaly-detection]].

## Core idea
EVT studies the limiting behavior of extreme observations. Common practical uses include:

- modeling block maxima or minima
- fitting distributions to threshold exceedances
- estimating return levels and tail probabilities
- quantifying risk in the extreme regime

A common model for threshold exceedances is the Generalized Pareto Distribution, which is frequently used when only the most extreme samples matter.

## In EVEREST
In [[summaries/0015 - EVEREST - A Transformer for Probabilistic Rare-Event Anomaly Detection with Evidential and Tail-Aware Uncertainty]], EVT is used as one component of a transformer architecture for rare-event forecasting. The paper adds an extreme-value head that models tail risk with a Generalized Pareto Distribution.

The purpose of this head is to capture the distributional behavior of rare, high-impact outcomes that ordinary classification losses may ignore. This is paired with:

- [[concepts/uncertainty-quantification]] for calibration and confidence estimation
- [[concepts/evidential-deep-learning]] for representing epistemic and aleatoric uncertainty
- a training-time only design so tail modeling helps learning without adding inference overhead

This combination makes the model more sensitive to rare but consequential events in time-series forecasting.

## Key properties
- Focuses on the tail, not the center, of the data distribution
- Useful when rare events are more important than typical ones
- Often paired with threshold-based modeling or tail approximations
- Supports principled risk estimation in highly imbalanced settings

## Related concepts
- [[concepts/uncertainty-quantification]]
- [[concepts/evidential-deep-learning]]
- [[concepts/rare-event-prediction]]
- [[concepts/anomaly-detection]]
- [[concepts/imbalanced-classification]]
- [[concepts/transformers-for-time-series]]

## Source connection
This concept is directly connected to the EVEREST paper, which uses EVT to improve tail-aware forecasting in rare-event time series.