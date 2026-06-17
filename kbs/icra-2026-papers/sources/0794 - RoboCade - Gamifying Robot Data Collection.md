---
doc_type: source
venue: ICRA 2026
paper_index: 794
---

# 0794. RoboCade: Gamifying Robot Data Collection

## Provenance

- arXiv: http://arxiv.org/abs/2512.21235v3
- PDF: https://arxiv.org/pdf/2512.21235v3
- Authors: Suvir Mirchandani, Mia Tang, Jiafei Duan, Jubayer Ibn Hamid, Michael Cho, Dorsa Sadigh
- Local PDF: not downloaded

## Linked summary

- [[summaries/0794 - RoboCade - Gamifying Robot Data Collection]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Imitation learning from human demonstrations has become a dominant approach for training autonomous
robot policies. However, collecting demonstration datasets is costly: it often requires access to
robots and needs sustained effort in a tedious, long process. These factors limit the scale of data
available for training policies. We aim to address this scalability challenge by involving a broader
audience in a gamified data collection experience that is both accessible and motivating.
Specifically, we develop a gamified remote teleoperation platform, RoboCade, to engage general users
in collecting data that is beneficial for downstream policy training. To do this, we embed
gamification strategies into the design of the system interface and data collection tasks. In the
system interface, we include components such as visual feedback, sound effects, goal visualizations,
progress bars, leaderboards, and badges. We additionally propose principles for constructing
gamified tasks that have overlapping structure with useful downstream target tasks. We instantiate
RoboCade on three manipulation tasks -- including spatial arrangement, scanning, and insertion. To
illustrate the viability of gamified robot data collection, we collect a demonstration dataset
through our platform, and show that co-training robot policies with this data can improve success
rate on non-gamified target tasks (+16-56%). Further, we conduct a user study to validate that
novice users find the gamified platform significantly more enjoyable than a standard non-gamified
platform (+24%). These results highlight the promise of gamified data collection as a scalable,
accessible, and engaging method for collecting demonstration data.

