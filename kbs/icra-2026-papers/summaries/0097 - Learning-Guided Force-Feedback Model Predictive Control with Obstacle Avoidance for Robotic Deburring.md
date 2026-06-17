---
doc_type: short
full_text: sources/0097 - Learning-Guided Force-Feedback Model Predictive Control with Obstacle Avoidance for Robotic Deburring.md
---

# 0097. Learning-Guided Force-Feedback Model Predictive Control with Obstacle Avoidance for Robotic Deburring

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning-Guided Force-Feedback Model Predictive Control with Obstacle Avoidance for Robotic Deburring
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.06133v1
- PDF: https://arxiv.org/pdf/2604.06133v1

## Abstract-backed summary

Model Predictive Control (MPC) is widely used for torque-controlled robots, but classical
formulations often neglect real-time force feedback and struggle with contact-rich industrial tasks
under collision constraints. Deburring in particular requires precise tool insertion, stable force
regulation, and collision-free circular motions in challenging configurations, which exceeds the
capability of standard MPC pipelines. We propose a framework that integrates force-feedback MPC with
diffusion-based motion priors to address these challenges. The diffusion model serves as a memory of
motion strategies, providing robust initialization and adaptation across multiple task instances,
while MPC ensures safe execution with explicit force tracking, torque feasibility, and collision
avoidance. We validate our approach on a torque-controlled manipulator performing industrial
deburring tasks. Experiments demonstrate reliable tool insertion, accurate normal force tracking,
and circular deburring motions even in hard-to-reach configurations and under obstacle constraints.
To our knowledge, this is the first integration of diffusion motion priors with force-feedback MPC
for collision-aware, contact-rich industrial tasks.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0097 - Learning-Guided Force-Feedback Model Predictive Control with Obstacle Avoidance for Robotic Deburring]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Krzysztof Wojciechowski, Ege Gursoy, Arthur Haffemayer, Sebastien Kleff, Vincent Bonnet, Florent Lamiraux, Nicolas Mansard

