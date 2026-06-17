---
doc_type: short
full_text: sources/0469 - Active Tactile Exploration for Rigid Body Pose and Shape Estimation.md
---

# 0469. Active Tactile Exploration for Rigid Body Pose and Shape Estimation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Active Tactile Exploration for Rigid Body Pose and Shape Estimation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.13595v2
- PDF: https://arxiv.org/pdf/2510.13595v2

## Abstract-backed summary

General robot manipulation requires the handling of previously unseen objects. Learning a physically
accurate model at test time can provide significant benefits in data efficiency, predictability, and
reuse between tasks. Tactile sensing can compliment vision with its robustness to occlusion, but its
temporal sparsity necessitates careful online exploration to maintain data efficiency. Direct
contact can also cause an unrestrained object to move, requiring both shape and location estimation.
In this work, we propose a learning and exploration framework that uses only tactile data to
simultaneously determine the shape and location of rigid objects with minimal robot motion. We build
on recent advances in contact-rich system identification to formulate a loss function that penalizes
physical constraint violation without introducing the numerical stiffness inherent in rigid-body
contact. Optimizing this loss, we can learn cuboid and convex polyhedral geometries with less than
10s of randomly collected data after first contact. Our exploration scheme seeks to maximize
Expected Information Gain and results in significantly faster learning in both simulated and
real-robot experiments. More information can be found at https://dairlab.github.io/activetactile

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/manipulation-requires|Manipulation Requires]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/recent-advances|Recent Advances]]

## Source note

- [[sources/0469 - Active Tactile Exploration for Rigid Body Pose and Shape Estimation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ethan K. Gordon, Bruke Baraki, Hien Bui, Michael Posa

