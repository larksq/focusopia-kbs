---
doc_type: short
full_text: sources/1188 - HoMeR - Learning In-The-Wild Mobile Manipulation Via Hybrid Imitation and Whole-Body Control.md
---

# 1188. HoMeR: Learning In-The-Wild Mobile Manipulation Via Hybrid Imitation and Whole-Body Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HoMeR: Learning In-The-Wild Mobile Manipulation Via Hybrid Imitation and Whole-Body Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.01185v2
- PDF: https://arxiv.org/pdf/2506.01185v2

## Abstract-backed summary

We introduce HoMeR, an imitation learning framework for mobile manipulation that combines whole-body
control with hybrid action modes that handle both long-range and fine-grained motion, enabling
effective performance on realistic in-the-wild tasks. At its core is a fast, kinematics-based
whole-body controller that maps desired end-effector poses to coordinated motion across the mobile
base and arm. Within this reduced end-effector action space, HoMeR learns to switch between absolute
pose predictions for long-range movement and relative pose predictions for fine-grained
manipulation, offloading low-level coordination to the controller and focusing learning on
task-level decisions. We deploy HoMeR on a holonomic mobile manipulator with a 7-DoF arm in a real
home. We compare HoMeR to baselines without hybrid actions or whole-body control across 3 simulated
and 3 real household tasks such as opening cabinets, sweeping trash, and rearranging pillows. Across
tasks, HoMeR achieves an overall success rate of 79.17% using just 20 demonstrations per task,
outperforming the next best baseline by 29.17 on average. HoMeR is also compatible with
vision-language models and can leverage their internet-scale priors to better generalize to novel
object appearances, layouts, and cluttered scenes. In summary, HoMeR moves beyond tabletop settings
and demonstrates a scalable path toward sample-efficient, generalizable manipulation in everyday
indoor spaces. Code, videos, and supplementary material are available at:
http://homer-manip.github.io

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/1188 - HoMeR - Learning In-The-Wild Mobile Manipulation Via Hybrid Imitation and Whole-Body Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Priya Sundaresan, Rhea Malhotra, Phillip Miao, Jingyun Yang, Jimmy Wu, Hengyuan Hu, Rika Antonova, Francis Engelmann, Dorsa Sadigh, Jeannette Bohg

