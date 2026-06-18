---
doc_type: short
full_text: sources/0004 - Quadratic Direct Forecast for Training Multi-Step Time-Series Forecast Models.md
---

# Quadratic Direct Forecast for Training Multi-Step Time-Series Forecast Models

## Source
- **Paper title:** Quadratic Direct Forecast for Training Multi-Step Time-Series Forecast Models
- **OpenReview:** https://openreview.net/forum?id=vpO8n9AqEG
- **PDF:** https://openreview.net/pdf/1987c914e2236b7b61b5561103abff145b5a1222.pdf
- **Venue:** ICLR 2026 Poster
- **Primary area:** learning on time series and dynamical systems
- **Authors:** Eric Wang, Licheng Pan, Yuan Lu, Zi Ciu Chan, Tianqiao Liu, Shuting He, Zhixuan Chu, Qingsong Wen, Haoxuan Li, Zhouchen Lin
- **Keywords:** Time-series, time-series forecast

## Summary
This paper proposes **Quadratic Direct Forecast (QDF)**, a new training objective for multi-step time-series forecasting models. The core idea is that standard losses like mean squared error treat all future prediction steps as independent and equally important, which can hurt training in two ways: they ignore the **label autocorrelation** across future steps, and they fail to express **heterogeneous task weights** for different horizons.

QDF addresses both issues with a **quadratic-form weighted objective**. In this formulation:
- **Off-diagonal terms** in the weighting matrix model correlations between future labels.
- **Diagonal terms** capture different importance weights across forecasting horizons.

The method trains the forecast model with an **adaptively updated weighting matrix**, rather than a fixed uniform loss. The authors report that QDF improves a range of forecasting models and achieves **state-of-the-art performance** in their experiments.

## Key ideas
- **Multi-step forecasting is not a set of independent tasks.** Future steps often correlate with each other, so the loss should reflect that structure.
- **Uniform loss weighting is suboptimal.** Different horizons may deserve different emphasis during training.
- **Quadratic loss shaping** provides a single framework for both correlation-aware and horizon-aware weighting.
- **Adaptive weighting** helps the training objective evolve with the model and data.

## Findings
- Standard losses can be biased for multi-step forecasting because they ignore future-step dependence.
- Incorporating label autocorrelation into the loss improves objective design.
- Learning non-uniform step weights can improve forecasting accuracy.
- QDF generalizes across multiple forecast backbones and yields strong empirical gains.

## Why it matters
QDF is a training-objective contribution rather than a new backbone architecture. That makes it broadly applicable to existing forecasting models. The paper suggests that gains in time-series forecasting can come not only from better encoders or decoders, but also from better loss design and task weighting.

## Related concepts
- [[concepts/time-series-forecasting]]
- [[concepts/loss-design]]
- [[concepts/task-weighting]]
- [[concepts/label-correlation]]
- [[concepts/multi-step-prediction]]

## Notes
- No TL;DR was provided in the source note.
- Code is reported as available at: https://anonymous.4open.science/r/QDF-8937

## Related Concepts
- [[concepts/data-selection]]
