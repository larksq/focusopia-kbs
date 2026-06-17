---
doc_type: short
full_text: sources/0194 - GRITS - A Spillage-Aware Guided Diffusion Policy for Robot Food Scooping Tasks.md
---

# 0194. GRITS: A Spillage-Aware Guided Diffusion Policy for Robot Food Scooping Tasks

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GRITS: A Spillage-Aware Guided Diffusion Policy for Robot Food Scooping Tasks
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.00573v2
- PDF: https://arxiv.org/pdf/2510.00573v2

## Abstract-backed summary

Robotic food scooping is a critical manipulation skill for food preparation and service robots.
However, existing robot learning algorithms, especially learn-from-demonstration methods, still
struggle to handle diverse and dynamic food states, which often results in spillage and reduced
reliability. In this work, we introduce GRITS: A Spillage-Aware Guided Diffusion Policy for Robot
Food Scooping Tasks. This framework leverages guided diffusion policy to minimize food spillage
during scooping and to ensure reliable transfer of food items from the initial to the target
location. Specifically, we design a spillage predictor that estimates the probability of spillage
given current observation and action rollout. The predictor is trained on a simulated dataset with
food spillage scenarios, constructed from four primitive shapes (spheres, cubes, cones, and
cylinders) with varied physical properties such as mass, friction, and particle size. At inference
time, the predictor serves as a differentiable guidance signal, steering the diffusion sampling
process toward safer trajectories while preserving task success. We validate GRITS on a real-world
robotic food scooping platform. GRITS is trained on six food categories and evaluated on ten unseen
categories with different shapes and quantities. GRITS achieves an 82% task success rate and a 4%
spillage rate, reducing spillage by over 40% compared to baselines without guidance, thereby
demonstrating its effectiveness. More details are available on our project website:
https://hcis-lab.github.io/GRITS/.

## Key concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]

## Source note

- [[sources/0194 - GRITS - A Spillage-Aware Guided Diffusion Policy for Robot Food Scooping Tasks]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yen-Ling Tai, Yi-Ru Yang, Kuan-Ting Yu, Yu-Wei Chao, Yi-Ting Chen

