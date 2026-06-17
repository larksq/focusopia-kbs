---
doc_type: short
full_text: sources/0944 - Model Predictive Control with Reference Learning for Soft Robotic Intracranial Pressure Waveform Modulation.md
---

# 0944. Model Predictive Control with Reference Learning for Soft Robotic Intracranial Pressure Waveform Modulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Model Predictive Control with Reference Learning for Soft Robotic Intracranial Pressure Waveform Modulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.13109v2
- PDF: https://arxiv.org/pdf/2509.13109v2

## Abstract-backed summary

This paper introduces a learning-based control framework for a soft robotic actuator system designed
to modulate intracranial pressure (ICP) waveforms, which is essential for studying cerebrospinal
fluid dynamics and pathological processes underlying neurological disorders. A two-layer framework
is proposed to safely achieve a desired ICP waveform modulation. First, a model predictive
controller (MPC) with a disturbance observer is used for offset-free tracking of the system's motor
position reference trajectory under safety constraints. Second, to address the unknown nonlinear
dependence of ICP on the motor position, we employ a Bayesian optimization (BO) algorithm used for
online learning of a motor position reference trajectory that yields the desired ICP modulation. The
framework is experimentally validated using a test bench with a brain phantom that replicates
realistic ICP dynamics in vitro. Compared to a previously employed proportional-integral-derivative
controller, the MPC reduces mean and maximum motor position reference tracking errors by 83 % and 73
%, respectively. In less than 20 iterations, the BO algorithm learns a motor position reference
trajectory that yields an ICP waveform with the desired mean and amplitude.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0944 - Model Predictive Control with Reference Learning for Soft Robotic Intracranial Pressure Waveform Modulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fabian Flürenbrock, Yanick Büchel, Johannes Köhler, Marianne Schmid Daners, Melanie N. Zeilinger

