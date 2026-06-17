---
doc_type: source
venue: ICRA 2026
paper_index: 483
---

# 0483. PolygMap: A Perceptive Locomotion Framework for Humanoid Robot Stair Climbing

## Provenance

- arXiv: http://arxiv.org/abs/2510.12346v1
- PDF: https://arxiv.org/pdf/2510.12346v1
- Authors: Bingquan Li, Ning Wang, Tianwei Zhang, Zhicheng He, Yucong Wu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0483 - PolygMap - A Perceptive Locomotion Framework for Humanoid Robot Stair Climbing]]

## Concepts

- [[concepts/humanoid-robots|Humanoid Robots]]
- [[concepts/humanoid-whole|Humanoid Whole]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/multi-robot|Multi Robot]]

## Abstract

Recently, biped robot walking technology has been significantly developed, mainly in the context of
a bland walking scheme. To emulate human walking, robots need to step on the positions they see in
unknown spaces accurately. In this paper, we present PolyMap, a perception-based locomotion planning
framework for humanoid robots to climb stairs. Our core idea is to build a real-time polygonal
staircase plane semantic map, followed by a footstep planar using these polygonal plane segments.
These plane segmentation and visual odometry are done by multi-sensor fusion(LiDAR, RGB-D camera and
IMUs). The proposed framework is deployed on a NVIDIA Orin, which performs 20-30 Hz whole-body
motion planning output. Both indoor and outdoor real-scene experiments indicate that our method is
efficient and robust for humanoid robot stair climbing.

