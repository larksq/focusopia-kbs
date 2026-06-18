---
doc_type: short
full_text: sources/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow.md
---

# SRT: Super-Resolution for Time Series via Disentangled Rectified Flow

## Overview
SRT is an ICLR 2026 paper that tackles [[concepts/time-series-super-resolution]] by reconstructing high-resolution signals from low-resolution observations. The key idea is to adapt generative modeling to temporal data with a **disentangled rectified flow** framework, rather than directly applying image super-resolution methods to time series.

## Main Contribution
The paper proposes **SRT** (Super-Resolution for Time series), a model that:
- decomposes input signals into **trend** and **seasonal** components,
- aligns these components to the target resolution with an **implicit neural representation**,
- uses a **cross-resolution attention** mechanism to guide detail synthesis,
- and reconstructs fine-grained temporal structure lost in low-resolution inputs.

## Architecture and Method
SRT is built around three core ideas:

### 1. Temporal disentanglement
The model separates a time series into components that capture long-term trend and periodic/oscillatory behavior. This helps preserve structure that would otherwise blur when upsampling.

### 2. Rectified flow generation
Instead of a conventional deterministic upsampler, SRT uses [[concepts/rectified-flow]] to model the transformation from low-resolution inputs toward high-resolution outputs. This supports more expressive generation of missing details.

### 3. Cross-resolution attention and implicit alignment
The model learns how information at one resolution should inform another resolution. The implicit neural representation provides a continuous view of time, enabling alignment across sampling rates and helping synthesize consistent high-frequency details.

## SRT-large
The paper also introduces **SRT-large**, a scaled version trained with extensive pretraining. This variant is designed to improve generalization and delivers strong **zero-shot super-resolution** capability, meaning it can work effectively on unseen datasets or settings without task-specific retraining.

## Findings
Across **nine public benchmarks**, SRT and SRT-large consistently outperform prior methods across multiple scale factors. The results suggest:
- disentangling temporal structure is beneficial for super-resolution,
- rectified flow is effective for time-series generation,
- and pretraining can substantially improve transfer and zero-shot behavior.

## Why it matters
This work is important because it frames time-series super-resolution as a structured generative problem rather than a simple interpolation task. That makes it relevant to broader research on [[concepts/implicit-neural-representations]], [[concepts/time-series-representation-learning]], and temporal generative modeling.

## Metadata
- **Paper title:** SRT: Super-Resolution for Time Series via Disentangled Rectified Flow
- **Venue:** ICLR 2026 Poster
- **Authors:** Jufang Duan, Shenglong Xiao, Yuren Zhang
- **Primary area:** learning on time series and dynamical systems
- **Sources:** [OpenReview](https://openreview.net/forum?id=I94Eg6cu7P), [PDF](https://openreview.net/pdf/089ae30d05b907cd1fd830d0ca751e1e13e5a7fc.pdf)

## Keywords
Time Series Super-Resolution, Rectified Flow, Temporal Disentanglement, Implicit Neural Representations

## Related Concepts
- [[concepts/temporal-disentanglement]]
- [[concepts/transfer-learning]]
- [[concepts/non-autoregressive-learning]]
- [[concepts/task-conditioned-control]]
