---
doc_type: short
full_text: sources/0772 - Real-Time Learning of Predictive Dynamic Obstacle Models for Robotic Motion Planning.md
---

# 0772. Real-Time Learning of Predictive Dynamic Obstacle Models for Robotic Motion Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Real-Time Learning of Predictive Dynamic Obstacle Models for Robotic Motion Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.00814v2
- PDF: https://arxiv.org/pdf/2511.00814v2

## Abstract-backed summary

Autonomous systems often must predict the motions of nearby agents from partial and noisy data. This
paper asks and answers the question: "can we learn, in real-time, a nonlinear predictive model of
another agent's motions?" Our online framework denoises and forecasts such dynamics using a modified
sliding-window Hankel Dynamic Mode Decomposition (Hankel-DMD). Partial noisy measurements are
embedded into a Hankel matrix, while an associated Page matrix enables singular-value hard
thresholding (SVHT) to estimate the effective rank. A Cadzow projection enforces structured low-rank
consistency, yielding a denoised trajectory and local noise variance estimates. From this
representation, a time-varying Hankel-DMD lifted linear predictor is constructed for multi-step
forecasts. The residual analysis provides variance-tracking signals that can support downstream
estimators and risk-aware planning. We validate the approach in simulation under Gaussian and
heavy-tailed noise, and experimentally on a dynamic crane testbed. Results show that the method
achieves stable variance-aware denoising and short-horizon prediction suitable for integration into
real-time control frameworks.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0772 - Real-Time Learning of Predictive Dynamic Obstacle Models for Robotic Motion Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Stella Kombo, Masih Haseli, Skylar X. Wei, Joel W. Burdick

