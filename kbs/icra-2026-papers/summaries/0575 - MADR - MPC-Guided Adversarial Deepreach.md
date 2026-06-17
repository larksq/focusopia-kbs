---
doc_type: short
full_text: sources/0575 - MADR - MPC-Guided Adversarial Deepreach.md
---

# 0575. MADR: MPC-Guided Adversarial Deepreach

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MADR: MPC-Guided Adversarial Deepreach
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.18845v1
- PDF: https://arxiv.org/pdf/2510.18845v1

## Abstract-backed summary

Hamilton-Jacobi (HJ) Reachability offers a framework for generating safe value functions and
policies in the face of adversarial disturbance, but is limited by the curse of dimensionality.
Physics-informed deep learning is able to overcome this infeasibility, but itself suffers from slow
and inaccurate convergence, primarily due to weak PDE gradients and the complexity of
self-supervised learning. A few works, recently, have demonstrated that enriching the
self-supervision process with regular supervision (based on the nature of the optimal control
problem), greatly accelerates convergence and solution quality, however, these have been limited to
single player problems and simple games. In this work, we introduce MADR: MPC-guided Adversarial
DeepReach, a general framework to robustly approximate the two-player, zero-sum differential game
value function. In doing so, MADR yields the corresponding optimal strategies for both players in
zero-sum games as well as safe policies for worst-case robustness. We test MADR on a multitude of
high-dimensional simulated and real robotic agents with varying dynamics and games, finding that our
approach significantly out-performs state-of-the-art baselines in simulation and produces impressive
results in hardware.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/have-been|Have Been]]
- [[concepts/have-demonstrated|Have Demonstrated]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0575 - MADR - MPC-Guided Adversarial Deepreach]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ryan Teoh, Sander Tonkens, William Sharpless, Aijia Yang, Zeyuan Feng, Somil Bansal, Sylvia Herbert

