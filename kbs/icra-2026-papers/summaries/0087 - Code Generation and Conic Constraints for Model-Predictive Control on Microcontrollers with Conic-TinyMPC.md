---
doc_type: short
full_text: sources/0087 - Code Generation and Conic Constraints for Model-Predictive Control on Microcontrollers with Conic-TinyMPC.md
---

# 0087. Code Generation and Conic Constraints for Model-Predictive Control on Microcontrollers with Conic-TinyMPC

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Code Generation and Conic Constraints for Model-Predictive Control on Microcontrollers with Conic-TinyMPC
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2403.18149v3
- PDF: https://arxiv.org/pdf/2403.18149v3

## Abstract-backed summary

Model-predictive control (MPC) is a state-of-the-art control method for constrained robotic systems,
yet deployment on resource-limited hardware remains difficult. This challenge is magnified by
expressive conic constraints, which offer greater modeling power but require significantly more
computation than linear alternatives. To address this challenge, we extend recent work developing
fast, structure-exploiting, cached solvers for embedded applications based on the Alternating
Direction Method of Multipliers (ADMM) to provide support for second-order cones, as well as C++
code generation from Python, MATLAB, and Julia. Microcontroller benchmarks show that our solver
provides up to a two-order-of-magnitude speedup, ranging from 10.6x to 142.7x, over state-of-the-art
embedded solvers on QP and SOCP problems, and enables us to fit order-of-magnitude larger problems
in memory. We validate our solver's deployed performance through simulation and hardware
experiments, including trajectory tracking with conic constraints on a 27g Crazyflie quadrotor. Our
open-source code is available at https://tinympc.org.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/control-problems|Control Problems]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0087 - Code Generation and Conic Constraints for Model-Predictive Control on Microcontrollers with Conic-TinyMPC]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ishaan Mahajan, Khai Nguyen, Sam Schoedel, Elakhya Nedumaran, Moises Mata, Brian Plancher, Zachary Manchester

