---
doc_type: source
venue: ICRA 2026
paper_index: 281
---

# 0281. FreeTacMan: Robot-Free Visuo-Tactile Data Collection System for Contact-Rich Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2506.01941v4
- PDF: https://arxiv.org/pdf/2506.01941v4
- Authors: Longyan Wu, Checheng Yu, Jieji Ren, Li Chen, Yufei Jiang, Ran Huang, Guoying Gu, Hongyang Li
- Local PDF: not downloaded

## Linked summary

- [[summaries/0281 - FreeTacMan - Robot-Free Visuo-Tactile Data Collection System for Contact-Rich Manipulation]]

## Concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Abstract

Enabling robots with contact-rich manipulation remains a pivotal challenge in robot learning, which
is substantially hindered by the data collection gap, including its inefficiency and limited sensor
setup. While prior work has explored handheld paradigms, their rod-based mechanical structures
remain rigid and unintuitive, providing limited tactile feedback and posing challenges for
operators. Motivated by the dexterity and force feedback of human motion, we propose FreeTacMan, a
human-centric and robot-free data collection system for accurate and efficient robot manipulation.
Concretely, we design a wearable gripper with visuo-tactile sensors for data collection, which can
be worn by human fingers for intuitive control. A high-precision optical tracking system is
introduced to capture end-effector poses while synchronizing visual and tactile feedback
simultaneously. We leverage FreeTacMan to collect a large-scale multimodal dataset, comprising over
3000k paired visuo-tactile images with end-effector poses, 10k demonstration trajectories across 50
diverse contact-rich manipulation tasks. FreeTacMan achieves multiple improvements in data
collection performance over prior works and enables effective policy learning from self-collected
datasets. By open-sourcing the hardware and the dataset, we aim to facilitate reproducibility and
support research in visuo-tactile manipulation.

