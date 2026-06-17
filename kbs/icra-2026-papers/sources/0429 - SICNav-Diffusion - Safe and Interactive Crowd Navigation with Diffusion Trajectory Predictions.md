---
doc_type: source
venue: ICRA 2026
paper_index: 429
---

# 0429. SICNav-Diffusion: Safe and Interactive Crowd Navigation with Diffusion Trajectory Predictions

## Provenance

- arXiv: http://arxiv.org/abs/2503.08858v3
- PDF: https://arxiv.org/pdf/2503.08858v3
- Authors: Sepehr Samavi, Anthony Lem, Fumiaki Sato, Sirui Chen, Qiao Gu, Keijiro Yano, Angela P. Schoellig, Florian Shkurti
- Local PDF: not downloaded

## Linked summary

- [[summaries/0429 - SICNav-Diffusion - Safe and Interactive Crowd Navigation with Diffusion Trajectory Predictions]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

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

