---
doc_type: short
full_text: sources/0727 - HAND Me the Data - Fast Robot Adaptation Via Hand Path Retrieval.md
---

# 0727. HAND Me the Data: Fast Robot Adaptation Via Hand Path Retrieval

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HAND Me the Data: Fast Robot Adaptation Via Hand Path Retrieval
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2505.20455v4
- PDF: https://arxiv.org/pdf/2505.20455v4

## Abstract-backed summary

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

## Key concepts

- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Source note

- [[sources/0727 - HAND Me the Data - Fast Robot Adaptation Via Hand Path Retrieval]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Matthew Hong, Anthony Liang, Kevin Kim, Harshitha Rajaprakash, Jesse Thomason, Erdem Bıyık, Jesse Zhang

