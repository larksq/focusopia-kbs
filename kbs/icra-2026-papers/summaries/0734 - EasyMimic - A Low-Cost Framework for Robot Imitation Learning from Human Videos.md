---
doc_type: short
full_text: sources/0734 - EasyMimic - A Low-Cost Framework for Robot Imitation Learning from Human Videos.md
---

# 0734. EasyMimic: A Low-Cost Framework for Robot Imitation Learning from Human Videos

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** EasyMimic: A Low-Cost Framework for Robot Imitation Learning from Human Videos
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.11464v1
- PDF: https://arxiv.org/pdf/2602.11464v1

## Abstract-backed summary

Robot imitation learning is often hindered by the high cost of collecting large-scale, real-world
data. This challenge is especially significant for low-cost robots designed for home use, as they
must be both user-friendly and affordable. To address this, we propose the EasyMimic framework, a
low-cost and replicable solution that enables robots to quickly learn manipulation policies from
human video demonstrations captured with standard RGB cameras. Our method first extracts 3D hand
trajectories from the videos. An action alignment module then maps these trajectories to the gripper
control space of a low-cost robot. To bridge the human-to-robot domain gap, we introduce a simple
and user-friendly hand visual augmentation strategy. We then use a co-training method, fine-tuning a
model on both the processed human data and a small amount of robot data, enabling rapid adaptation
to new tasks. Experiments on the low-cost LeRobot platform demonstrate that EasyMimic achieves high
performance across various manipulation tasks. It significantly reduces the reliance on expensive
robot data collection, offering a practical path for bringing intelligent robots into homes. Project
website: https://zt375356.github.io/EasyMimic-Project/.

## Key concepts

- [[concepts/low-cost|Low Cost]]
- [[concepts/robot-control|Robot Control]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0734 - EasyMimic - A Low-Cost Framework for Robot Imitation Learning from Human Videos]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Tao Zhang, Song Xia, Ye Wang, Qin Jin

