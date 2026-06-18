---
sources: [summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements.md, summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow.md]
brief: Separating a time series into simpler components for better modeling.
---

# Temporal Disentanglement

Temporal disentanglement is the process of decomposing a time series into more interpretable components, such as **trend** and **seasonality**, so that each part can be modeled and reconstructed more effectively.

## Why it matters
Time series often mix multiple signals at once: long-term direction, repeating patterns, abrupt changes, and noise. When these are modeled as a single entangled sequence, important structure can be blurred or lost. Disentanglement helps a model:

- preserve long-range structure,
- isolate periodic behavior,
- reduce interference between signal types,
- and improve reconstruction or forecasting quality.

## In [[summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow]]
The SRT paper uses temporal disentanglement as a core design choice for time-series super-resolution. Its method decomposes the low-resolution input into **trend** and **seasonal** components before aligning them to the target resolution. This makes it easier to reconstruct fine-grained details that would otherwise be lost during downsampling.

In that work, disentanglement is paired with:

- [[concepts/rectified-flow]] for generative reconstruction,
- [[concepts/implicit-neural-representations]] for continuous resolution alignment,
- and cross-resolution attention to guide detail synthesis.

## Key ideas
- **Trend component:** captures slow, smooth evolution over time.
- **Seasonal component:** captures repeating or oscillatory structure.
- **Separation improves reconstruction:** each component can be processed differently before being recombined.
- **Useful for super-resolution:** disentanglement helps recover high-frequency details from low-resolution signals.

## Related concepts
- [[concepts/rectified-flow]]
- [[concepts/implicit-neural-representations]]
- [[concepts/time-series-super-resolution]]
- [[summaries/0035 - SRT - Super-Resolution for Time Series via Disentangled Rectified Flow]]


See also: [[summaries/0039 - Implicit 4D Gaussian Splatting for Fast Motion with Large Inter-Frame Displacements]]