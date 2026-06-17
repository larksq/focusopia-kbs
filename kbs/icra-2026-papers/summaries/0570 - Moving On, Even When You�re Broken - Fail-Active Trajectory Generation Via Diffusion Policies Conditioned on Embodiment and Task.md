---
doc_type: short
full_text: sources/0570 - Moving On, Even When You�re Broken - Fail-Active Trajectory Generation Via Diffusion Policies Conditioned on Embodiment and Task.md
---

# 0570. Moving On, Even When You�re Broken: Fail-Active Trajectory Generation Via Diffusion Policies Conditioned on Embodiment and Task

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Moving On, Even When You�re Broken: Fail-Active Trajectory Generation Via Diffusion Policies Conditioned on Embodiment and Task
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.02895v2
- PDF: https://arxiv.org/pdf/2602.02895v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/often-fail|Often Fail]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0570 - Moving On, Even When You�re Broken - Fail-Active Trajectory Generation Via Diffusion Policies Conditioned on Embodiment and Task]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Gilberto G. Briscoe-Martinez, Yaashia Gautam, Rahul Shetty, Anuj Pasricha, Marco M. Nicotra, Alessandro Roncone

