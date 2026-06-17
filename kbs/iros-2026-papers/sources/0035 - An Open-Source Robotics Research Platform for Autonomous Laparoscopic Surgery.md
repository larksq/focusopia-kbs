---
doc_type: source
venue: IROS 2026
paper_index: 35
---

# 0035. An Open-Source Robotics Research Platform for Autonomous Laparoscopic Surgery

## Provenance

- arXiv: http://arxiv.org/abs/2603.08490v1
- PDF: https://arxiv.org/pdf/2603.08490v1
- Authors: Ariel Rodriguez, Lorenzo Mazza, Martin Lelis, Rayan Younis, Sebastian Bodenstedt, Martin Wagner, Stefanie Speidel
- Local PDF: not downloaded

## Linked summary

- [[summaries/0035 - An Open-Source Robotics Research Platform for Autonomous Laparoscopic Surgery]]

## Concepts

- [[concepts/advanced-driven-robotics|Advanced Driven Robotics]]
- [[concepts/advanced-driven-robotics-deploying|Advanced Driven Robotics Deploying]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-while|Autonomous Driving While]]

## Abstract

Autonomous robot-assisted surgery demands reliable, high-precision platforms that strictly adhere to
the safety and kinematic constraints of minimally invasive procedures. Existing research platforms,
primarily based on the da Vinci Research Kit, suffer from cable-driven mechanical limitations that
degrade state-space consistency and hinder the downstream training of reliable autonomous policies.
We present an open-source, robot-agnostic Remote Center of Motion (RCM) controller based on a
closed-form analytical velocity solver that enforces the trocar constraint deterministically without
iterative optimization. The controller operates in Cartesian space, enabling any industrial
manipulator to function as a surgical robot. We provide implementations for the UR5e and Franka
Emika Panda manipulators, and integrate stereoscopic 3D perception. We integrate the robot control
into a full-stack ROS-based surgical robotics platform supporting teleoperation, demonstration
recording, and deployment of learned policies via a decoupled server-client architecture. We
validate the system on a bowel grasping and retraction task across phantom, ex vivo, and in vivo
porcine laparoscopic procedures. RCM deviations remain sub-millimeter across all conditions, and
trajectory smoothness metrics (SPARC, LDLJ) are comparable to expert demonstrations from the JIGSAWS
benchmark recorded on the da Vinci system. These results demonstrate that the platform provides the
precision and robustness required for teleoperation, data collection and autonomous policy
deployment in realistic surgical scenarios.

