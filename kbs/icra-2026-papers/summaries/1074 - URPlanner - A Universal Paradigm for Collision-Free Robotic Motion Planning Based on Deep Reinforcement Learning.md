---
doc_type: short
full_text: sources/1074 - URPlanner - A Universal Paradigm for Collision-Free Robotic Motion Planning Based on Deep Reinforcement Learning.md
---

# 1074. URPlanner: A Universal Paradigm for Collision-Free Robotic Motion Planning Based on Deep Reinforcement Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** URPlanner: A Universal Paradigm for Collision-Free Robotic Motion Planning Based on Deep Reinforcement Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.20175v1
- PDF: https://arxiv.org/pdf/2505.20175v1

## Abstract-backed summary

Collision-free motion planning for redundant robot manipulators in complex environments is yet to be
explored. Although recent advancements at the intersection of deep reinforcement learning (DRL) and
robotics have highlighted its potential to handle versatile robotic tasks, current DRL-based
collision-free motion planners for manipulators are highly costly, hindering their deployment and
application. This is due to an overreliance on the minimum distance between the manipulator and
obstacles, inadequate exploration and decision-making by DRL, and inefficient data acquisition and
utilization. In this article, we propose URPlanner, a universal paradigm for collision-free robotic
motion planning based on DRL. URPlanner offers several advantages over existing approaches: it is
platform-agnostic, cost-effective in both training and deployment, and applicable to arbitrary
manipulators without solving inverse kinematics. To achieve this, we first develop a parameterized
task space and a universal obstacle avoidance reward that is independent of minimum distance.
Second, we introduce an augmented policy exploration and evaluation algorithm that can be applied to
various DRL algorithms to enhance their performance. Third, we propose an expert data diffusion
strategy for efficient policy learning, which can produce a large-scale trajectory dataset from only
a few expert demonstrations. Finally, the superiority of the proposed methods is comprehensively
verified through experiments.

## Key concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/1074 - URPlanner - A Universal Paradigm for Collision-Free Robotic Motion Planning Based on Deep Reinforcement Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fengkang Ying, Hanwen Zhang, Haozhe Wang, Huishi Huang, Marcelo H. Ang

