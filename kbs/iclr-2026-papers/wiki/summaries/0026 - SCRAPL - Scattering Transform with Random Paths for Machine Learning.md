---
doc_type: short
full_text: sources/0026 - SCRAPL - Scattering Transform with Random Paths for Machine Learning.md
---

# SCRAPL: Scattering Transform with Random Paths for Machine Learning

## Overview
SCRAPL (**Scattering Transform with Random Paths for Machine Learning**) is an ICLR 2026 poster paper proposing a **stochastic optimization scheme** for making multivariable scattering transforms practical as differentiable loss functions. The core idea is to evaluate only a random subset of scattering **paths** during training, reducing the computational burden of wavelet-based perceptual losses while preserving useful gradients.

This document focuses on the paper’s method, motivation, and application to **deep inverse problems** and **differentiable signal processing**. It is especially relevant for workflows involving [[concepts/scattering-transforms]], [[concepts/stochastic-optimization]], [[concepts/perceptual-losses]], and [[concepts/differentiable-dsp]].

## Source details
- **Paper title:** SCRAPL: Scattering Transform with Random Paths for Machine Learning
- **Venue:** ICLR 2026 Poster
- **OpenReview:** https://openreview.net/forum?id=RuYwbd5xYa
- **PDF:** https://openreview.net/pdf/dbe1a05f9f7fe3f178dc4b7f721bb6a1365dc0f5.pdf
- **Authors:** Christopher Mitcheltree, Vincent Lostanlen, Emmanouil Benetos, Mathieu Lagrange
- **Primary area:** learning on time series and dynamical systems
- **Keywords:** scattering transform, wavelets, stochastic optimization, DDSP, perceptual quality assessment

## Main contribution
The paper addresses a practical limitation of scattering-based perceptual objectives: although Euclidean distances between scattering coefficients provide informative gradients, full evaluation is expensive because scattering transforms generate many paths. SCRAPL solves this by introducing random-path sampling as a **Monte Carlo-style approximation** to the full transform during optimization.

In effect, SCRAPL turns a computational bottleneck into a scalable training procedure for neural models that rely on scattering features as a loss or evaluation signal.

## Technical idea
The method is built around the observation that scattering transforms produce many multiscale, multiband coefficient paths. Evaluating all of them can be too costly for stochastic gradient descent. SCRAPL therefore:

1. Samples a subset of scattering paths at each optimization step.
2. Uses those sampled paths to estimate the scattering-based objective.
3. Maintains differentiability so the method can still guide gradient-based learning.

The paper emphasizes that this is not just subsampling for speed: the random-path scheme is designed as a **stochastic optimization** strategy for multivariable scattering transforms.

## Scattering transform focus
The implementation targets **joint time–frequency scattering (JTFS)**, which is suited to auditory signals because it captures intermittent textures and patterns across both time and frequency. JTFS demodulates spectrotemporal structure at multiple scales and rates, making it useful for perceptual matching tasks in audio.

This makes the paper relevant to [[concepts/time-frequency-analysis]], [[concepts/wavelets]], and [[concepts/audio-representation-learning]].

## Application: unsupervised sound matching
A major application in the paper is **unsupervised sound matching** for **DDSP**-style audio synthesis. The authors evaluate the method on:

- a **granular synthesizer**
- the **Roland TR-808 drum machine**

These experiments show how SCRAPL can support perceptual optimization in audio generation and inverse modeling settings where exact signal-level losses are not sufficient.

## Importance sampling heuristic
Beyond random path sampling, the paper proposes an **initialization heuristic based on importance sampling**. This adapts the sampling process to the perceptual content of the dataset, which helps improve:

- neural network convergence
- evaluation performance

This is an important refinement because it suggests that not all scattering paths are equally informative for a given dataset or task. The heuristic therefore connects SCRAPL to [[concepts/importance-sampling]] and data-adaptive training strategies.

## Why it matters
SCRAPL is useful because it makes a class of perceptual losses more feasible in training loops where full scattering evaluation would otherwise be too expensive. That has implications for:

- deep inverse problems
- speech and audio processing
- differentiable synthesis
- perceptual quality assessment

The paper positions scattering transforms not just as descriptive feature extractors, but as practical optimization objectives when paired with stochastic path selection.

## Outputs and availability
The authors state that they provide:

- code
- audio samples
- a Python package implementation of SCRAPL

## Takeaway
SCRAPL is a stochastic approximation method for scattering-based losses that reduces compute while retaining perceptual training signals. Its strongest demonstrated use case is audio, especially DDSP and unsupervised sound matching, but the approach is broadly relevant to any setting where [[concepts/scattering-transforms]] are too expensive to compute exhaustively during optimization.


## Related Concepts
- [[concepts/loss-design]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/unsupervised-learning]]
- [[concepts/parameter-efficient-fine-tuning]]
- [[concepts/transfer-learning]]
