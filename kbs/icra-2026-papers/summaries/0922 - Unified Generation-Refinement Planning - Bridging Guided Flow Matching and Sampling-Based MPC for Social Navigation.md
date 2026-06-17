---
doc_type: short
full_text: sources/0922 - Unified Generation-Refinement Planning - Bridging Guided Flow Matching and Sampling-Based MPC for Social Navigation.md
---

# 0922. Unified Generation-Refinement Planning: Bridging Guided Flow Matching and Sampling-Based MPC for Social Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Unified Generation-Refinement Planning: Bridging Guided Flow Matching and Sampling-Based MPC for Social Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.01192v3
- PDF: https://arxiv.org/pdf/2508.01192v3

## Abstract-backed summary

Robust robot planning in dynamic, human-centric environments remains challenging due to multimodal
uncertainty, the need for real-time adaptation, and safety requirements. Optimization-based planners
enable explicit constraint handling but can be sensitive to initialization and struggle in dynamic
settings. Learning-based planners capture multimodal solution spaces more naturally, but often lack
reliable constraint satisfaction. In this paper, we introduce a unified generation-refinement
framework that combines reward-guided conditional flow matching (CFM) with model predictive path
integral (MPPI) control. Our key idea is a bidirectional information exchange between generation and
optimization: reward-guided CFM produces diverse, informed trajectory priors for MPPI refinement,
while the optimized MPPI trajectory warm-starts the next CFM generation step. Using autonomous
social navigation as a motivating application, we demonstrate that the proposed approach improves
the trade-off between safety, task performance, and computation time, while adapting to dynamic
environments in real-time. The source code is publicly available at https://cfm-mppi.github.io.

## Key concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0922 - Unified Generation-Refinement Planning - Bridging Guided Flow Matching and Sampling-Based MPC for Social Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Kazuki Mizuta, Karen Leung

