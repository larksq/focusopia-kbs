---
doc_type: short
full_text: sources/0160 - KoopCast - Trajectory Forecasting Via Koopman Operators.md
---

# 0160. KoopCast: Trajectory Forecasting Via Koopman Operators

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** KoopCast: Trajectory Forecasting Via Koopman Operators
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.15513v1
- PDF: https://arxiv.org/pdf/2509.15513v1

## Abstract-backed summary

We present KoopCast, a lightweight yet efficient model for trajectory forecasting in general dynamic
environments. Our approach leverages Koopman operator theory, which enables a linear representation
of nonlinear dynamics by lifting trajectories into a higher-dimensional space. The framework follows
a two-stage design: first, a probabilistic neural goal estimator predicts plausible long-term
targets, specifying where to go; second, a Koopman operator-based refinement module incorporates
intention and history into a nonlinear feature space, enabling linear prediction that dictates how
to go. This dual structure not only ensures strong predictive accuracy but also inherits the
favorable properties of linear operators while faithfully capturing nonlinear dynamics. As a result,
our model offers three key advantages: (i) competitive accuracy, (ii) interpretability grounded in
Koopman spectral theory, and (iii) low-latency deployment. We validate these benefits on ETH/UCY,
the Waymo Open Motion Dataset, and nuScenes, which feature rich multi-agent interactions and
map-constrained nonlinear motion. Across benchmarks, KoopCast consistently delivers high predictive
accuracy together with mode-level interpretability and practical efficiency.

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/long-term|Long Term]]
- [[concepts/low-latency|Low Latency]]
- [[concepts/multi-agent|Multi Agent]]

## Source note

- [[sources/0160 - KoopCast - Trajectory Forecasting Via Koopman Operators]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jungjin Lee, Jaeuk Shin, Gihwan Kim, Joonho Han, Insoon Yang

