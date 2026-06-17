---
doc_type: short
full_text: sources/1201 - Robust Localization for Autonomous Vehicles in Highway Scenes.md
---

# 1201. Robust Localization for Autonomous Vehicles in Highway Scenes

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Robust Localization for Autonomous Vehicles in Highway Scenes
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.22040v1
- PDF: https://arxiv.org/pdf/2604.22040v1

## Abstract-backed summary

Localization for autonomous vehicles on highways remains under-explored compared to urban roads, and
state-of-the-art methods for urban scenes degrade when directly applied to highways. We identify key
challenges including environment changes under information homogeneity, heavy occlusion, degraded
GNSS signals, and stringent downstream requirements on accuracy and latency. We propose a robust
localization system to address highway challenges, which uses a dual-likelihood LiDAR front end that
decouples 3D geometric structures and 2D road-texture cues to handle environment changes; a
Control-EKF further leverages steering and acceleration commands to reduce lag and improve
closed-loop behavior. An automated offline mapping and ground-truth pipeline keep maps fresh at high
cadence for optimal localization performance. To catalyze progress, we release a public dataset
covering both urban roads and highways while focusing on representative challenging highway clips,
totaling 163 km; benchmarking is standardized using product-oriented accuracy metrics and certified
ground truth. Compared to Apollo and Autoware, our system performs similarly on urban roads but
shows superior robustness on challenging highway scenarios. The system has been validated by more
than one million kilometers of road testing.

## Key concepts

- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/localization-mapping|Localization Mapping]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/simultaneous-localization-mapping|Simultaneous Localization Mapping]]

## Source note

- [[sources/1201 - Robust Localization for Autonomous Vehicles in Highway Scenes]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Daqian Cheng, Xuchu Ding, Yujia Wu, Xiang Zhang, Lei Wang

