---
doc_type: short
full_text: sources/0526 - Bridging the Sim-To-Real Gap with Multipanda_ros2 - A Real-Time ROS2 Framework for Multimanual Systems.md
---

# 0526. Bridging the Sim-To-Real Gap with Multipanda_ros2: A Real-Time ROS2 Framework for Multimanual Systems

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Bridging the Sim-To-Real Gap with Multipanda_ros2: A Real-Time ROS2 Framework for Multimanual Systems
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.02269v1
- PDF: https://arxiv.org/pdf/2602.02269v1

## Abstract-backed summary

We present $multipanda\_ros2$, a novel open-source ROS2 architecture for multi-robot control of
Franka Robotics robots. Leveraging ros2 control, this framework provides native ROS2 interfaces for
controlling any number of robots from a single process. Our core contributions address key
challenges in real-time torque control, including interaction control and robot-environment
modeling. A central focus of this work is sustaining a 1kHz control frequency, a necessity for
real-time control and a minimum frequency required by safety standards. Moreover, we introduce a
controllet-feature design pattern that enables controller-switching delays of $\le 2$ ms,
facilitating reproducible benchmarking and complex multi-robot interaction scenarios. To bridge the
simulation-to-reality (sim2real) gap, we integrate a high-fidelity MuJoCo simulation with
quantitative metrics for both kinematic accuracy and dynamic consistency (torques, forces, and
control errors). Furthermore, we demonstrate that real-world inertial parameter identification can
significantly improve force and torque accuracy, providing a methodology for iterative physics
refinement. Our work extends approaches from soft robotics to rigid dual-arm, contact-rich tasks,
showcasing a promising method to reduce the sim2real gap and providing a robust, reproducible
platform for advanced robotics research.

## Key concepts

- [[concepts/contact-rich-tasks|Contact Rich Tasks]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-systems|Robot Systems]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0526 - Bridging the Sim-To-Real Gap with Multipanda_ros2 - A Real-Time ROS2 Framework for Multimanual Systems]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jon Škerlj, Seongjin Bien, Abdeldjallil Naceri, Sami Haddadin

