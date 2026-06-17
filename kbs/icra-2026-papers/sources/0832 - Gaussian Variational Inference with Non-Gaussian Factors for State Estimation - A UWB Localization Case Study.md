---
doc_type: source
venue: ICRA 2026
paper_index: 832
---

# 0832. Gaussian Variational Inference with Non-Gaussian Factors for State Estimation: A UWB Localization Case Study

## Provenance

- arXiv: http://arxiv.org/abs/2512.19855v2
- PDF: https://arxiv.org/pdf/2512.19855v2
- Authors: Andrew Stirling, Mykola Lukashchuk, Dmitry Bagaev, Wouter Kouw, James R. Forbes
- Local PDF: not downloaded

## Linked summary

- [[summaries/0832 - Gaussian Variational Inference with Non-Gaussian Factors for State Estimation - A UWB Localization Case Study]]

## Concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

This letter extends the exactly sparse Gaussian variational inference (ESGVI) algorithm for state
estimation in two complementary directions. First, ESGVI is generalized to operate on matrix Lie
groups, enabling the estimation of states with orientation components while respecting the
underlying group structure. Second, factors are introduced to accommodate heavy-tailed and skewed
noise distributions, as commonly encountered in ultra-wideband (UWB) localization due to
non-line-of-sight (NLOS) and multipath effects. Both extensions are shown to integrate naturally
within the ESGVI framework while preserving its sparse and derivative-free structure. The proposed
approach is validated in a UWB localization experiment with NLOS-rich measurements, demonstrating
improved accuracy and comparable consistency. Finally, a Python implementation within a
factor-graph-based estimation framework is made open-source (https://github.com/decargroup/gvi_ws)
to support broader research use.

