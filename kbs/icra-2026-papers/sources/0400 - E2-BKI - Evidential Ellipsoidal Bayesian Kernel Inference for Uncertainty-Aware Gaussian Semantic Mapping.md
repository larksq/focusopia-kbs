---
doc_type: source
venue: ICRA 2026
paper_index: 400
---

# 0400. E2-BKI: Evidential Ellipsoidal Bayesian Kernel Inference for Uncertainty-Aware Gaussian Semantic Mapping

## Provenance

- arXiv: http://arxiv.org/abs/2509.11964v2
- PDF: https://arxiv.org/pdf/2509.11964v2
- Authors: Junyoung Kim, Minsik Jeon, Jihong Min, Kiho Kwak, Junwon Seo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0400 - E2-BKI - Evidential Ellipsoidal Bayesian Kernel Inference for Uncertainty-Aware Gaussian Semantic Mapping]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/outdoor-environments|Outdoor Environments]]
- [[concepts/semantic-information|Semantic Information]]

## Abstract

Semantic mapping aims to construct a 3D semantic representation of the environment, providing
essential knowledge for robots operating in complex outdoor settings. While Bayesian Kernel
Inference (BKI) addresses discontinuities of map inference from sparse sensor data, existing
semantic mapping methods suffer from various sources of uncertainties in challenging outdoor
environments. To address these issues, we propose an uncertainty-aware semantic mapping framework
that handles multiple sources of uncertainties, which significantly degrade mapping performance. Our
method estimates uncertainties in semantic predictions using Evidential Deep Learning and
incorporates them into BKI for robust semantic inference. It further aggregates noisy observations
into coherent Gaussian representations to mitigate the impact of unreliable points, while employing
geometry-aligned kernels that adapt to complex scene structures. These Gaussian primitives
effectively fuse local geometric and semantic information, enabling robust, uncertainty-aware
mapping in complex outdoor scenarios. Comprehensive evaluation across diverse off-road and urban
outdoor environments demonstrates consistent improvements in mapping quality, uncertainty
calibration, representational flexibility, and robustness, while maintaining real-time efficiency.
Our project website: https://e2-bki.github.io

