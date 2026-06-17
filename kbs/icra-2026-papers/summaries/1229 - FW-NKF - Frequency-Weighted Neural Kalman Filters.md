---
doc_type: short
full_text: sources/1229 - FW-NKF - Frequency-Weighted Neural Kalman Filters.md
---

# 1229. FW-NKF: Frequency-Weighted Neural Kalman Filters

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** FW-NKF: Frequency-Weighted Neural Kalman Filters
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.02251v1
- PDF: https://arxiv.org/pdf/2606.02251v1

## Abstract-backed summary

Robust state estimation is central to robotic autonomy, yet classical Kalman filters struggle with
frequency-dependent disturbances and model mismatch such as sensor vibrations, electromagnetic
interference, and periodic noise. Although Deep Kalman Filter (DKF) variants extend the Extended
Kalman Filtering (EKF) framework by learning latent transitions, they lack explicit mechanisms to
suppress band-limited noise components that typically corrupt sensor measurements in real-world
scenarios. We introduce the Frequency-Weighted Neural Kalman Filter (FW-NKF), a unified hybrid
approach that embeds a causal spectral-shaping operator into the Kalman measurement residual and
jointly learns observation, and transition networks. By adapting both the filter spectrum and the
latent state representation, FW-NKF attenuates the noise-dominated frequency bands while capturing
complex residual structures. We conduct extensive experiments on four heterogeneous benchmarks,
including chaotic systems such as multi-dimensional Lorenz systems and full-body inertial pose
estimation, and find a reduction in localization error of up to 10% as well as marked improvements
in orientation accuracy. Our ablation studies confirm that frequency weighting and deep latent-state
modeling contribute to overall performance.

## Key concepts

- [[concepts/neural-network|Neural Network]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/1229 - FW-NKF - Frequency-Weighted Neural Kalman Filters]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Adnan Harun Dogan, Berken Utku Demirel, Christian Holz

