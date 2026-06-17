---
doc_type: short
full_text: sources/0429 - SICNav-Diffusion - Safe and Interactive Crowd Navigation with Diffusion Trajectory Predictions.md
---

# 0429. SICNav-Diffusion: Safe and Interactive Crowd Navigation with Diffusion Trajectory Predictions

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SICNav-Diffusion: Safe and Interactive Crowd Navigation with Diffusion Trajectory Predictions
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.08858v3
- PDF: https://arxiv.org/pdf/2503.08858v3

## Abstract-backed summary

To navigate crowds without collisions, robots must interact with humans by forecasting their future
motion and reacting accordingly. While learning-based prediction models have shown success in
generating likely human trajectory predictions, integrating these stochastic models into a robot
controller presents several challenges. The controller needs to account for interactive coupling
between planned robot motion and human predictions while ensuring both predictions and robot actions
are safe (i.e. collision-free). To address these challenges, we present a receding horizon crowd
navigation method for single-robot multi-human environments. We first propose a diffusion model to
generate joint trajectory predictions for all humans in the scene. We then incorporate these
multi-modal predictions into a SICNav Bilevel MPC problem that simultaneously solves for a robot
plan (upper-level) and acts as a safety filter to refine the predictions for non-collision
(lower-level). Combining planning and prediction refinement into one bilevel problem ensures that
the robot plan and human predictions are coupled. We validate the open-loop trajectory prediction
performance of our diffusion model on the commonly used ETH/UCY benchmark and evaluate the
closed-loop performance of our robot navigation method in simulation and extensive real-robot
experiments demonstrating safe, efficient, and reactive robot motion.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0429 - SICNav-Diffusion - Safe and Interactive Crowd Navigation with Diffusion Trajectory Predictions]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Sepehr Samavi, Anthony Lem, Fumiaki Sato, Sirui Chen, Qiao Gu, Keijiro Yano, Angela P. Schoellig, Florian Shkurti

