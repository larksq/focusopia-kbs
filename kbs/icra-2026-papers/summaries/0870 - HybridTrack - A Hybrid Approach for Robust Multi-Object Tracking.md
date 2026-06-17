---
doc_type: short
full_text: sources/0870 - HybridTrack - A Hybrid Approach for Robust Multi-Object Tracking.md
---

# 0870. HybridTrack: A Hybrid Approach for Robust Multi-Object Tracking

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HybridTrack: A Hybrid Approach for Robust Multi-Object Tracking
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2501.01275v2
- PDF: https://arxiv.org/pdf/2501.01275v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/they-often|They Often]]

## Source note

- [[sources/0870 - HybridTrack - A Hybrid Approach for Robust Multi-Object Tracking]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Leandro Di Bella, Yangxintong Lyu, Bruno Cornelis, Adrian Munteanu

