---
doc_type: short
full_text: sources/0578 - TAG-K - Tail-Averaged Greedy Kaczmarz for Computationally Efficient and Performant Online Inertial Parameter Estimation.md
---

# 0578. TAG-K: Tail-Averaged Greedy Kaczmarz for Computationally Efficient and Performant Online Inertial Parameter Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** TAG-K: Tail-Averaged Greedy Kaczmarz for Computationally Efficient and Performant Online Inertial Parameter Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.04839v2
- PDF: https://arxiv.org/pdf/2510.04839v2

## Abstract-backed summary

Accurate online inertial parameter estimation is essential for adaptive robotic control, enabling
real-time adjustment to payload changes, environmental interactions, and system wear. Traditional
methods often struggle to track abrupt parameter shifts or incur high computational costs, limiting
their effectiveness in dynamic environments and for computationally constrained robotic systems. We
introduce TAG-K, a lightweight extension of the Kaczmarz method that combines greedy randomized row
selection for rapid convergence with tail averaging for robustness under noise and inconsistency.
This design enables fast, stable parameter adaptation while retaining the low per-iteration
complexity inherent to the Kaczmarz framework. We evaluate TAG-K in synthetic benchmarks and
quadrotor tracking tasks against RLS, KF, and other Kaczmarz variants. TAG-K achieves 1.5x-1.9x
faster solve times on laptop-class CPUs and 4.8x-20.7x faster solve times on embedded
microcontrollers. More importantly, these speedups are paired with improved robustness to
measurement noise and a 25% reduction in estimation error, leading to nearly 2x better end-to-end
tracking performance. Website, documentation, and code available at: https://a2r-lab.org/TAG-K/.

## Key concepts

- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/inertial-measurement|Inertial Measurement]]
- [[concepts/inertial-measurement-unit|Inertial Measurement Unit]]
- [[concepts/inertial-measurement-unit-imu|Inertial Measurement Unit Imu]]

## Source note

- [[sources/0578 - TAG-K - Tail-Averaged Greedy Kaczmarz for Computationally Efficient and Performant Online Inertial Parameter Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shuo Sha, Anupam Bhakta, Zhenyuan Jiang, Kevin Qiu, Ishaan Mahajan, Gabriel Bravo-Palacios, Brian Plancher

