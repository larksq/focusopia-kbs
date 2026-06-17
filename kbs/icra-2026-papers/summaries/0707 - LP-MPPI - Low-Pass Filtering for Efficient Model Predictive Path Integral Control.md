---
doc_type: short
full_text: sources/0707 - LP-MPPI - Low-Pass Filtering for Efficient Model Predictive Path Integral Control.md
---

# 0707. LP-MPPI: Low-Pass Filtering for Efficient Model Predictive Path Integral Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** LP-MPPI: Low-Pass Filtering for Efficient Model Predictive Path Integral Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.11717v3
- PDF: https://arxiv.org/pdf/2503.11717v3

## Abstract-backed summary

Model Predictive Path Integral (MPPI) control is a widely used sampling-based approach for real-time
control, valued for its flexibility in handling arbitrary dynamics and cost functions. However, it
often suffers from high-frequency noise in the sampled control trajectories, which hinders the
search for optimal controls and transfers to the applied controls, leading to actuator wear. In this
work, we introduce Low-Pass Model Predictive Path Integral Control (LP-MPPI), which integrates
low-pass filtering into the sampling process to eliminate detrimental high-frequency components and
enhance the algorithm's efficiency. Unlike prior approaches, LP-MPPI provides direct and
interpretable control over the frequency spectrum of sampled control trajectory perturbations,
leading to more efficient sampling and smoother control. Through extensive evaluations in Gymnasium
environments, simulated quadruped locomotion, and real-world F1TENTH autonomous racing, we
demonstrate that LP-MPPI consistently outperforms state-of-the-art MPPI variants, achieving
significant performance improvements while reducing control signal chattering.

## Key concepts

- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0707 - LP-MPPI - Low-Pass Filtering for Efficient Model Predictive Path Integral Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Piotr Kicki

