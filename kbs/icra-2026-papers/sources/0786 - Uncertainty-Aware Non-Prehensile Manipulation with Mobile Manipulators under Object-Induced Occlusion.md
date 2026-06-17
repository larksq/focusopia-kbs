---
doc_type: source
venue: ICRA 2026
paper_index: 786
---

# 0786. Uncertainty-Aware Non-Prehensile Manipulation with Mobile Manipulators under Object-Induced Occlusion

## Provenance

- arXiv: http://arxiv.org/abs/2602.01731v1
- PDF: https://arxiv.org/pdf/2602.01731v1
- Authors: Jiwoo Hwang, Taegeun Yang, Jeil Jeong, Minsung Yoon, Sung-Eui Yoon
- Local PDF: not downloaded

## Linked summary

- [[summaries/0786 - Uncertainty-Aware Non-Prehensile Manipulation with Mobile Manipulators under Object-Induced Occlusion]]

## Concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/mobile-robot|Mobile Robot]]
- [[concepts/robot-manipulation|Robot Manipulation]]

## Abstract

Non-prehensile manipulation using onboard sensing presents a fundamental challenge: the manipulated
object occludes the sensor's field of view, creating occluded regions that can lead to collisions.
We propose CURA-PPO, a reinforcement learning framework that addresses this challenge by explicitly
modeling uncertainty under partial observability. By predicting collision possibility as a
distribution, we extract both risk and uncertainty to guide the robot's actions. The uncertainty
term encourages active perception, enabling simultaneous manipulation and information gathering to
resolve occlusions. When combined with confidence maps that capture observation reliability, our
approach enables safe navigation despite severe sensor occlusion. Extensive experiments across
varying object sizes and obstacle configurations demonstrate that CURA-PPO achieves up to 3X higher
success rates than the baselines, with learned behaviors that handle occlusions. Our method provides
a practical solution for autonomous manipulation in cluttered environments using only onboard
sensing.

