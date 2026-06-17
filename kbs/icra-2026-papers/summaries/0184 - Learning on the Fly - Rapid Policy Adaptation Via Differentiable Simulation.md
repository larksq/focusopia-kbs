---
doc_type: short
full_text: sources/0184 - Learning on the Fly - Rapid Policy Adaptation Via Differentiable Simulation.md
---

# 0184. Learning on the Fly: Rapid Policy Adaptation Via Differentiable Simulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning on the Fly: Rapid Policy Adaptation Via Differentiable Simulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.21065v2
- PDF: https://arxiv.org/pdf/2508.21065v2

## Abstract-backed summary

Learning control policies in simulation enables rapid, safe, and cost-effective development of
advanced robotic capabilities. However, transferring these policies to the real world remains
difficult due to the sim-to-real gap, where unmodeled dynamics and environmental disturbances can
degrade policy performance. Existing approaches, such as domain randomization and Real2Sim2Real
pipelines, can improve policy robustness, but either struggle under out-of-distribution conditions
or require costly offline retraining. In this work, we approach these problems from a different
perspective. Instead of relying on diverse training conditions before deployment, we focus on
rapidly adapting the learned policy in the real world in an online fashion. To achieve this, we
propose a novel online adaptive learning framework that unifies residual dynamics learning with
real-time policy adaptation inside a differentiable simulation. Starting from a simple dynamics
model, our framework refines the model continuously with real-world data to capture unmodeled
effects and disturbances such as payload changes and wind. The refined dynamics model is embedded in
a differentiable simulation framework, enabling gradient backpropagation through the dynamics and
thus rapid, sample-efficient policy updates beyond the reach of classical RL methods like PPO. All
components of our system are designed for rapid adaptation, enabling the policy to adjust to unseen
disturbances within 5 seconds of training. We validate the approach on agile quadrotor control under
various disturbances in both simulation and the real world. Our framework reduces hovering error by
up to 81% compared to L1-MPC and 55% compared to DATT, while also demonstrating robustness in
vision-based control without explicit state estimation.

## Key concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/policy-that|Policy That]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0184 - Learning on the Fly - Rapid Policy Adaptation Via Differentiable Simulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiahe Pan, Jiaxu Xing, Rudolf Reiter, Yifan Zhai, Elie Aljalbout, Davide Scaramuzza

