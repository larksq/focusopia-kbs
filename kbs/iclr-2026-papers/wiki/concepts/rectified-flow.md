---
sources: [summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow.md]
brief: A flow-based generative method that maps noise to data through a learned transport path.
---

# Rectified Flow

## Overview
Rectified Flow is a generative modeling framework that learns a direct transport path from a simple source distribution, such as noise, to a target data distribution. Compared with traditional diffusion-style approaches, it emphasizes a more explicit and often more efficient transformation path, making it useful for synthesis, reconstruction, and conditional generation tasks.

## Core idea
At a high level, rectified flow models the generation process as a continuous trajectory between an initial and final state. The model learns how to move samples along that trajectory so that the endpoint matches the desired data distribution.

Key properties:
- **Continuous transport view**: generation is treated as motion along a path rather than stepwise denoising.
- **Learned vector field**: the model predicts how samples should evolve over time.
- **Straightening or rectification**: training can iteratively improve the transport path to make generation more direct and stable.

## Why it matters
Rectified Flow is attractive because it can provide:
- efficient sampling,
- stable generative training,
- and a clean formulation for conditional synthesis.

It is especially useful when a task requires reconstructing missing details from partial input, since the model can be conditioned on observed structure while generating the unknown content.

## In SRT
In [[summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow]], Rectified Flow is the generative backbone used for time-series super-resolution. SRT applies it to reconstruct high-resolution temporal signals from low-resolution inputs.

In that paper, Rectified Flow is combined with:
- [[Temporal Disentanglement]] to separate trend and seasonal structure,
- [[Implicit Neural Representations]] to align signals across resolutions,
- and [[Cross-Resolution Attention]] to guide detail synthesis.

This combination lets SRT model super-resolution as a structured transport problem rather than simple interpolation.

## Conceptual role
Rectified Flow sits at the intersection of:
- [[Generative Modeling]]
- [[Continuous-Time Models]]
- [[Time Series Super-Resolution]]
- [[Implicit Neural Representations]]

It is a useful concept whenever a model needs to learn a continuous transformation from coarse or noisy observations toward a refined output.

## Related ideas
- **Diffusion models**: both define continuous generative processes, but rectified flow focuses on transport paths.
- **Optimal transport**: the learning objective often resembles finding a direct mapping between distributions.
- **Neural ODEs**: both use continuous dynamics, though the modeling goal differs.
- **Super-resolution**: rectified flow can be used to generate missing high-frequency details.
