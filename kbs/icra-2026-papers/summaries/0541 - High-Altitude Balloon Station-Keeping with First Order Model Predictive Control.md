---
doc_type: short
full_text: sources/0541 - High-Altitude Balloon Station-Keeping with First Order Model Predictive Control.md
---

# 0541. High-Altitude Balloon Station-Keeping with First Order Model Predictive Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** High-Altitude Balloon Station-Keeping with First Order Model Predictive Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.07761v1
- PDF: https://arxiv.org/pdf/2511.07761v1

## Abstract-backed summary

High-altitude balloons (HABs) are common in scientific research due to their wide range of
applications and low cost. Because of their nonlinear, underactuated dynamics and the partial
observability of wind fields, prior work has largely relied on model-free reinforcement learning
(RL) methods to design near-optimal control schemes for station-keeping. These methods often compare
only against hand-crafted heuristics, dismissing model-based approaches as impractical given the
system complexity and uncertain wind forecasts. We revisit this assumption about the efficacy of
model-based control for station-keeping by developing First-Order Model Predictive Control (FOMPC).
By implementing the wind and balloon dynamics as differentiable functions in JAX, we enable
gradient-based trajectory optimization for online planning. FOMPC outperforms a state-of-the-art RL
policy, achieving a 24% improvement in time-within-radius (TWR) without requiring offline training,
though at the cost of greater online computation per control step. Through systematic ablations of
modeling assumptions and control factors, we show that online planning is effective across many
configurations, including under simplified wind and dynamics models.

## Key concepts

- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/prior-work-has|Prior Work Has]]

## Source note

- [[sources/0541 - High-Altitude Balloon Station-Keeping with First Order Model Predictive Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Myles Pasetsky, Jiawei Lin, Bradley Guo, Sarah Dean

