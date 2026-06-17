---
doc_type: short
full_text: sources/0355 - Reinforcement Learning-Based Robust Wall Climbing Locomotion Controller in Ferromagnetic Environment.md
---

# 0355. Reinforcement Learning-Based Robust Wall Climbing Locomotion Controller in Ferromagnetic Environment

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Reinforcement Learning-Based Robust Wall Climbing Locomotion Controller in Ferromagnetic Environment
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.20174v1
- PDF: https://arxiv.org/pdf/2510.20174v1

## Abstract-backed summary

We present a reinforcement learning framework for quadrupedal wall-climbing locomotion that
explicitly addresses uncertainty in magnetic foot adhesion. A physics-based adhesion model of a
quadrupedal magnetic climbing robot is incorporated into simulation to capture partial contact,
air-gap sensitivity, and probabilistic attachment failures. To stabilize learning and enable
reliable transfer, we design a three-phase curriculum: (1) acquire a crawl gait on flat ground
without adhesion, (2) gradually rotate the gravity vector to vertical while activating the adhesion
model, and (3) inject stochastic adhesion failures to encourage slip recovery. The learned policy
achieves a high success rate, strong adhesion retention, and rapid recovery from detachment in
simulation under degraded adhesion. Compared with a model predictive control (MPC) baseline that
assumes perfect adhesion, our controller maintains locomotion when attachment is intermittently
lost. Hardware experiments with the untethered robot further confirm robust vertical crawling on
steel surfaces, maintaining stability despite transient misalignment and incomplete attachment.
These results show that combining curriculum learning with realistic adhesion modeling provides a
resilient sim-to-real framework for magnetic climbing robots in complex environments.

## Key concepts

- [[concepts/complex-environments|Complex Environments]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0355 - Reinforcement Learning-Based Robust Wall Climbing Locomotion Controller in Ferromagnetic Environment]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yong Um, Young-Ha Shin, Joon-Ha Kim, Soonpyo Kwon, Hae-Won Park

