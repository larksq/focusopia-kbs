---
doc_type: short
full_text: sources/1236 - PERAL - Perception-Aware Motion Control for Passive LiDAR Excitation in Spherical Robots.md
---

# 1236. PERAL: Perception-Aware Motion Control for Passive LiDAR Excitation in Spherical Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PERAL: Perception-Aware Motion Control for Passive LiDAR Excitation in Spherical Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14915v1
- PDF: https://arxiv.org/pdf/2509.14915v1

## Abstract-backed summary

Autonomous mobile robots increasingly rely on LiDAR-IMU odometry for navigation and mapping, yet
horizontally mounted LiDARs such as the MID360 capture few near-ground returns, limiting terrain
awareness and degrading performance in feature-scarce environments. Prior solutions - static tilt,
active rotation, or high-density sensors - either sacrifice horizontal perception or incur added
actuators, cost, and power. We introduce PERAL, a perception-aware motion control framework for
spherical robots that achieves passive LiDAR excitation without dedicated hardware. By modeling the
coupling between internal differential-drive actuation and sensor attitude, PERAL superimposes
bounded, non-periodic oscillations onto nominal goal- or trajectory-tracking commands, enriching
vertical scan diversity while preserving navigation accuracy. Implemented on a compact spherical
robot, PERAL is validated across laboratory, corridor, and tactical environments. Experiments
demonstrate up to 96 percent map completeness, a 27 percent reduction in trajectory tracking error,
and robust near-ground human detection, all at lower weight, power, and cost compared with static
tilt, active rotation, and fixed horizontal baselines. The design and code will be open-sourced upon
acceptance.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/mobile-robots|Mobile Robots]]
- [[concepts/perception-control|Perception Control]]

## Source note

- [[sources/1236 - PERAL - Perception-Aware Motion Control for Passive LiDAR Excitation in Spherical Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shenghai Yuan, Jason Wai Hao Yee, Weixiang Guo, Zhongyuan Liu, Thien-Minh Nguyen, Lihua Xie

