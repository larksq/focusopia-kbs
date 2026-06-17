---
doc_type: short
full_text: sources/0163 - Autonomous UAV�Quadruped Docking in Complex Terrains Via Active Posture Alignment and Constraint-Aware Control.md
---

# 0163. Autonomous UAV�Quadruped Docking in Complex Terrains Via Active Posture Alignment and Constraint-Aware Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Autonomous UAV�Quadruped Docking in Complex Terrains Via Active Posture Alignment and Constraint-Aware Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.21571v2
- PDF: https://arxiv.org/pdf/2509.21571v2

## Abstract-backed summary

Autonomous docking between Unmanned Aerial Vehicles (UAVs) and ground robots is essential for
heterogeneous systems, yet most existing approaches target wheeled platforms whose limited mobility
constrains exploration in complex terrains. Quadruped robots offer superior adaptability but undergo
frequent posture variations, making it difficult to provide a stable landing surface for UAVs. To
address these challenges, we propose an autonomous UAV-quadruped docking framework for GPS-denied
environments. On the quadruped side, a Hybrid Internal Model with Horizontal Alignment (HIM-HA),
learned via deep reinforcement learning, actively stabilizes the torso to provide a level platform.
On the UAV side, a three-phase strategy is adopted, consisting of long-range acquisition with a
median-filtered YOLOv8 detector, close-range tracking with a constraint-aware controller that
integrates a Nonsingular Fast Terminal Sliding Mode Controller (NFTSMC) and a logarithmic Barrier
Function (BF) to guarantee finite-time error convergence under field-of-view (FOV) constraints, and
terminal descent guided by a Safety Period (SP) mechanism that jointly verifies tracking accuracy
and platform stability. The proposed framework is validated in both simulation and real-world
scenarios, successfully achieving docking on outdoor staircases higher than 17 cm and rough slopes
steeper than 30 degrees. Supplementary materials and videos are available at:
https://uav-quadruped-docking.github.io.

## Key concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/quadruped-robots|Quadruped Robots]]

## Source note

- [[sources/0163 - Autonomous UAV�Quadruped Docking in Complex Terrains Via Active Posture Alignment and Constraint-Aware Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haozhe Xu, Cheng Cheng, Hongrui Sang, Zhipeng Wang, Qiyong He, Xiuxian Li, Bin He

