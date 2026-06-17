---
doc_type: source
venue: ICRA 2026
paper_index: 570
---

# 0570. Moving On, Even When You�re Broken: Fail-Active Trajectory Generation Via Diffusion Policies Conditioned on Embodiment and Task

## Provenance

- arXiv: http://arxiv.org/abs/2602.02895v2
- PDF: https://arxiv.org/pdf/2602.02895v2
- Authors: Gilberto G. Briscoe-Martinez, Yaashia Gautam, Rahul Shetty, Anuj Pasricha, Marco M. Nicotra, Alessandro Roncone
- Local PDF: not downloaded

## Linked summary

- [[summaries/0570 - Moving On, Even When You�re Broken - Fail-Active Trajectory Generation Via Diffusion Policies Conditioned on Embodiment and Task]]

## Concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/often-fail|Often Fail]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Robot failure is detrimental and disruptive, often requiring human intervention to recover. Our
vision is 'fail-active' operation, allowing robots to safely complete their tasks even when damaged.
Focusing on 'actuation failures', we introduce DEFT, a diffusion-based trajectory generator
conditioned on the robot's current embodiment and task constraints. DEFT generalizes across failure
types, supports constrained and unconstrained motions, and enables task completion under arbitrary
failure. We evaluate DEFT in both simulation and real-world scenarios using a 7-DoF robotic arm.
DEFT outperforms its baselines over thousands of failure conditions, achieving a 99.5% success rate
for unconstrained motions versus RRT's 42.4%, and 46.4% for constrained motions versus differential
IK's 30.9%. Furthermore, DEFT demonstrates robust zero-shot generalization by maintaining
performance on failure conditions unseen during training. Finally, we perform real-world evaluations
on two multi-step tasks, drawer manipulation and whiteboard erasing. These experiments demonstrate
DEFT succeeding on tasks where classical methods fail. Our results show that DEFT achieves
fail-active manipulation across arbitrary failure configurations and real-world deployments.

