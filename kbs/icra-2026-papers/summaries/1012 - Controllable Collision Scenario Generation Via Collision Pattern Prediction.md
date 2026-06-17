---
doc_type: short
full_text: sources/1012 - Controllable Collision Scenario Generation Via Collision Pattern Prediction.md
---

# 1012. Controllable Collision Scenario Generation Via Collision Pattern Prediction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Controllable Collision Scenario Generation Via Collision Pattern Prediction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.12206v3
- PDF: https://arxiv.org/pdf/2510.12206v3

## Abstract-backed summary

Evaluating the safety of autonomous vehicles (AVs) requires diverse, safety-critical scenarios, with
collisions being especially important yet rare and unsafe to collect in the real world. Therefore,
the community has been focusing on generating safety-critical scenarios in simulation. However,
controlling attributes such as collision type and time-to-accident (TTA) remains challenging. We
introduce a new task called controllable collision scenario generation, where the goal is to produce
trajectories that realize a user-specified collision type and TTA, to investigate the feasibility of
automatically generating desired collision scenarios. To support this task, we present COLLIDE, a
large-scale collision scenario dataset constructed by transforming real-world driving logs into
diverse collisions, balanced across five representative collision types and different TTA intervals.
We propose a framework that predicts Collision Pattern, a compact and interpretable representation
that captures the spatial configuration of the ego and the adversarial vehicles at impact, before
rolling out full adversarial trajectories. Experiments show that our approach outperforms strong
baselines in both collision rate and controllability. Furthermore, generated scenarios consistently
induce higher planner failure rates, revealing limitations of existing planners. We demonstrate that
these scenarios fine-tune planners for robustness improvements, contributing to safer AV deployment
in different collision scenarios. Additional generated scenarios are available at our project page:
https://plchen86157.github.io/conditional_scenario_generation/

## Key concepts

- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/has-been|Has Been]]
- [[concepts/remains-challenging|Remains Challenging]]
- [[concepts/safety-critical|Safety Critical]]

## Source note

- [[sources/1012 - Controllable Collision Scenario Generation Via Collision Pattern Prediction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Pin-Lun Chen, Chi-Hsi Kung, Che-Han Chang, Wei-Chen Chiu, Yi-Ting Chen

