---
doc_type: short
full_text: sources/0839 - VISTA - Open-Vocabulary, Task-Relevant Robot Exploration with Online Semantic Gaussian Splatting.md
---

# 0839. VISTA: Open-Vocabulary, Task-Relevant Robot Exploration with Online Semantic Gaussian Splatting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** VISTA: Open-Vocabulary, Task-Relevant Robot Exploration with Online Semantic Gaussian Splatting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.01125v1
- PDF: https://arxiv.org/pdf/2507.01125v1

## Abstract-backed summary

We present VISTA (Viewpoint-based Image selection with Semantic Task Awareness), an active
exploration method for robots to plan informative trajectories that improve 3D map quality in areas
most relevant for task completion. Given an open-vocabulary search instruction (e.g., "find a
person"), VISTA enables a robot to explore its environment to search for the object of interest,
while simultaneously building a real-time semantic 3D Gaussian Splatting reconstruction of the
scene. The robot navigates its environment by planning receding-horizon trajectories that prioritize
semantic similarity to the query and exploration of unseen regions of the environment. To evaluate
trajectories, VISTA introduces a novel, efficient viewpoint-semantic coverage metric that quantifies
both the geometric view diversity and task relevance in the 3D scene. On static datasets, our
coverage metric outperforms state-of-the-art baselines, FisherRF and Bayes' Rays, in computation
speed and reconstruction quality. In quadrotor hardware experiments, VISTA achieves 6x higher
success rates in challenging maps, compared to baseline methods, while matching baseline performance
in less challenging maps. Lastly, we show that VISTA is platform-agnostic by deploying it on a
quadrotor drone and a Spot quadruped robot. Open-source code will be released upon acceptance of the
paper.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/open-vocabulary|Open Vocabulary]]
- [[concepts/task-planning|Task Planning]]

## Source note

- [[sources/0839 - VISTA - Open-Vocabulary, Task-Relevant Robot Exploration with Online Semantic Gaussian Splatting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Keiko Nagami, Timothy Chen, Javier Yu, Ola Shorinwa, Maximilian Adang, Carlyn Dougherty, Eric Cristofalo, Mac Schwager

