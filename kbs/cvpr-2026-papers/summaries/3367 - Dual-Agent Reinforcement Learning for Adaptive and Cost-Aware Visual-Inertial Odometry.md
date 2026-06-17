---
doc_type: short
full_text: sources/3367 - Dual-Agent Reinforcement Learning for Adaptive and Cost-Aware Visual-Inertial Odometry.md
---

# 3367. Dual-Agent Reinforcement Learning for Adaptive and Cost-Aware Visual-Inertial Odometry

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dual-Agent Reinforcement Learning for Adaptive and Cost-Aware Visual-Inertial Odometry
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_Dual-Agent_Reinforcement_Learning_for_Adaptive_and_Cost-Aware_Visual-Inertial_Odometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_Dual-Agent_Reinforcement_Learning_for_Adaptive_and_Cost-Aware_Visual-Inertial_Odometry_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual-Inertial Odometry (VIO) is a critical component for robust ego-motion estimation, enabling
foundational capabilities such as autonomous navigation in robotics and real-time 6-DoF tracking for
augmented reality.Existing methods face a well-known trade-off: filter-based approaches are
efficient but prone to drift, while optimization-based methods, though accurate, rely on
computationally prohibitive Visual-Inertial Bundle Adjustment (VIBA) that is difficult to run on
resource-constrained platforms.Rather than removing VIBA altogether, we aim to reduce how often and
how heavily it must be invoked. To this end, we cast two key design choices in modern VIO, when to
run the visual frontend and how strongly to trust its output, as sequential decision problems, and
solve them with lightweight reinforcement learning (RL) agents. Our framework introduces a
lightweight, dual-pronged RL policy that serves as our core contribution: (1) a Select Agent
intelligently gates the entire VO pipeline based only on high-frequency IMU data; and (2) a
composite Fusion Agent that first estimates a robust velocity state via a supervised network ,
before an RL policy adaptively fuses the full (p, v, q) state.Experiments on the EuRoC MAV and
TUM-VI datasets show that, in our unified evaluation, the proposed method achieves a more favorable
accuracy-efficiency-memory trade-off than prior GPU-based VO/VIO systems: it attains the best
average ATE while running up to 1.77xfaster and using less GPU memory. Compared to classical
optimization-based VIO systems, our approach maintains competitive trajectory accuracy while
substantially reducing computational load.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-tracking|Visual Tracking]]

## Source note

- [[sources/3367 - Dual-Agent Reinforcement Learning for Adaptive and Cost-Aware Visual-Inertial Odometry]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Feiyang, Zheng, Shenghe, Yin, Chunyan, Dou, Guangbin

