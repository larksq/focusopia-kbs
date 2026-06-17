---
doc_type: short
full_text: sources/0892 - Quadrotor Navigation Using Reinforcement Learning with Privileged Information.md
---

# 0892. Quadrotor Navigation Using Reinforcement Learning with Privileged Information

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Quadrotor Navigation Using Reinforcement Learning with Privileged Information
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.08177v2
- PDF: https://arxiv.org/pdf/2509.08177v2

## Abstract-backed summary

This paper presents a reinforcement learning-based quadrotor navigation method that leverages
efficient differentiable simulation, novel loss functions, and privileged information to navigate
around large obstacles. Prior learning-based methods perform well in scenes that exhibit narrow
obstacles, but struggle when the goal location is blocked by large walls or terrain. In contrast,
the proposed method utilizes time-of-arrival (ToA) maps as privileged information and a yaw
alignment loss to guide the robot around large obstacles. The policy is evaluated in photo-realistic
simulation environments containing large obstacles, sharp corners, and dead-ends. Our approach
achieves an 86% success rate and outperforms baseline strategies by 34%. We deploy the policy
onboard a custom quadrotor in outdoor cluttered environments both during the day and night. The
policy is validated across 20 flights, covering 589 meters without collisions at speeds up to 4 m/s.

## Key concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/that-leverages|That Leverages]]

## Source note

- [[sources/0892 - Quadrotor Navigation Using Reinforcement Learning with Privileged Information]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jonathan Lee, Abhishek Rathod, Kshitij Goel, John Stecklein, Wennie Tabib

