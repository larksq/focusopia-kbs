---
doc_type: source
venue: ICRA 2026
paper_index: 727
---

# 0727. HAND Me the Data: Fast Robot Adaptation Via Hand Path Retrieval

## Provenance

- arXiv: http://arxiv.org/abs/2505.20455v4
- PDF: https://arxiv.org/pdf/2505.20455v4
- Authors: Matthew Hong, Anthony Liang, Kevin Kim, Harshitha Rajaprakash, Jesse Thomason, Erdem Bıyık, Jesse Zhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0727 - HAND Me the Data - Fast Robot Adaptation Via Hand Path Retrieval]]

## Concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Abstract

We hand the community HAND, a simple and time-efficient method for teaching robots new manipulation
tasks through human hand demonstrations. Instead of relying on task-specific robot demonstrations
collected via teleoperation, HAND uses easy-to-provide hand demonstrations to retrieve relevant
behaviors from task-agnostic robot play data. Using a visual tracking pipeline, HAND extracts the
motion of the human hand from the hand demonstration and retrieves robot sub-trajectories in two
stages: first filtering by visual similarity, then retrieving trajectories with similar behaviors to
the hand. Fine-tuning a policy on the retrieved data enables real-time learning of tasks in under
four minutes, without requiring calibrated cameras or detailed hand pose estimation. Experiments
also show that HAND outperforms retrieval baselines by over 2x in average task success rates on real
robots. Videos can be found at our project website: https://liralab.usc.edu/handretrieval/.

