---
doc_type: source
venue: ICRA 2026
paper_index: 870
---

# 0870. HybridTrack: A Hybrid Approach for Robust Multi-Object Tracking

## Provenance

- arXiv: http://arxiv.org/abs/2501.01275v2
- PDF: https://arxiv.org/pdf/2501.01275v2
- Authors: Leandro Di Bella, Yangxintong Lyu, Bruno Cornelis, Adrian Munteanu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0870 - HybridTrack - A Hybrid Approach for Robust Multi-Object Tracking]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/they-often|They Often]]

## Abstract

The evolution of Advanced Driver Assistance Systems (ADAS) has increased the need for robust and
generalizable algorithms for multi-object tracking. Traditional statistical model-based tracking
methods rely on predefined motion models and assumptions about system noise distributions. Although
computationally efficient, they often lack adaptability to varying traffic scenarios and require
extensive manual design and parameter tuning. To address these issues, we propose a novel 3D
multi-object tracking approach for vehicles, HybridTrack, which integrates a data-driven Kalman
Filter (KF) within a tracking-by-detection paradigm. In particular, it learns the transition
residual and Kalman gain directly from data, which eliminates the need for manual motion and
stochastic parameter modeling. Validated on the real-world KITTI dataset, HybridTrack achieves
82.72% HOTA accuracy, significantly outperforming state-of-the-art methods. We also evaluate our
method under different configurations, achieving the fastest processing speed of 112 FPS.
Consequently, HybridTrack eliminates the dependency on scene-specific designs while improving
performance and maintaining real-time efficiency. The code is publicly available at:
https://github.com/leandro-svg/HybridTrack.

