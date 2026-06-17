---
doc_type: source
venue: ICRA 2026
paper_index: 654
---

# 0654. GraspClutter6D: A Large-Scale Real-World Dataset for Robust Perception and Grasping in Cluttered Scenes

## Provenance

- arXiv: http://arxiv.org/abs/2504.06866v3
- PDF: https://arxiv.org/pdf/2504.06866v3
- Authors: Seunghyeok Back, Joosoon Lee, Kangmin Kim, Heeseon Rho, Geonhyup Lee, Raeyoung Kang, Sangbeom Lee, Sangjun Noh, Youngjin Lee, Taeyeop Lee, Kyoobin Lee
- Local PDF: not downloaded

## Linked summary

- [[summaries/0654 - GraspClutter6D - A Large-Scale Real-World Dataset for Robust Perception and Grasping in Cluttered Scenes]]

## Concepts

- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/environments-remains|Environments Remains]]
- [[concepts/limiting-their|Limiting Their]]
- [[concepts/open-world|Open World]]

## Abstract

Robust grasping in cluttered environments remains an open challenge in robotics. While benchmark
datasets have significantly advanced deep learning methods, they mainly focus on simplistic scenes
with light occlusion and insufficient diversity, limiting their applicability to practical
scenarios. We present GraspClutter6D, a large-scale real-world grasping dataset featuring: (1) 1,000
highly cluttered scenes with dense arrangements (14.1 objects/scene, 62.6\% occlusion), (2)
comprehensive coverage across 200 objects in 75 environment configurations (bins, shelves, and
tables) captured using four RGB-D cameras from multiple viewpoints, and (3) rich annotations
including 736K 6D object poses and 9.3B feasible robotic grasps for 52K RGB-D images. We benchmark
state-of-the-art segmentation, object pose estimation, and grasp detection methods to provide key
insights into challenges in cluttered environments. Additionally, we validate the dataset's
effectiveness as a training resource, demonstrating that grasping networks trained on GraspClutter6D
significantly outperform those trained on existing datasets in both simulation and real-world
experiments. The dataset, toolkit, and annotation tools are publicly available on our project
website: https://sites.google.com/view/graspclutter6d.

