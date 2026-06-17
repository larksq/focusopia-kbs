---
doc_type: short
full_text: sources/0311 - Optimal Control Approach for Non-Prehensile Ball Juggling Using a 7-DoF Manipulator.md
---

# 0311. Optimal Control Approach for Non-Prehensile Ball Juggling Using a 7-DoF Manipulator

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Optimal Control Approach for Non-Prehensile Ball Juggling Using a 7-DoF Manipulator
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.06704v1
- PDF: https://arxiv.org/pdf/2606.06704v1

## Abstract-backed summary

Non-prehensile object manipulation skills are important for real-world robot interactions, enabling
highly dynamic tasks such as balancing a glass on a tray or the controlled sliding of items on a
table. Among such tasks, those characterised by high-speed manipulation requirements and general
sensitivity of the resulting hybrid dynamics are particularly hard to accomplish. Within these,
juggling can be seen as a highly challenging maneuver to be solved. The key to robotic juggling is
achieving dynamic stabilisation of an underactuated object. Since the object does not possess the
ability of self-correction, its stability is entirely dependent on the forces applied to it. This
creates a system that is sensitive to control inputs, where timing is critical to continuously
counteract deviations and maintain the desired behavior. We develop a systematic method to control a
7-degree-of-freedom manipulator performing non-prehensile ball juggling with a tool. Our primary
contribution is a model-based framework for generating juggling trajectories and stabilizing a
periodic juggling motion for this hybrid system. The framework incorporates a two-stage optimal
control approach to compute the underlying feasible motion patterns required for stable juggling.
Offline-computed trajectories are then organised to enable real-time error correction without
solving optimal control problems online. We demonstrate the effectiveness of the resulting
controller by first evaluating its performance in a simulation environment and performing an
experiment using a Franka Emika Panda robot.

## Key concepts

- [[concepts/control-problems|Control Problems]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0311 - Optimal Control Approach for Non-Prehensile Ball Juggling Using a 7-DoF Manipulator]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Joel Ramadani, Vasilije Rakčević, Riddhiman Laha, Arne Sachtler, Valentin Le Mesle, Achim J. Lilienthal, Sami Haddadin

