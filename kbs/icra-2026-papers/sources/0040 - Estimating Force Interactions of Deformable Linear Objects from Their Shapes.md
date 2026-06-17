---
doc_type: source
venue: ICRA 2026
paper_index: 40
---

# 0040. Estimating Force Interactions of Deformable Linear Objects from Their Shapes

## Provenance

- arXiv: http://arxiv.org/abs/2602.01085v1
- PDF: https://arxiv.org/pdf/2602.01085v1
- Authors: Qi Jing Chen, Shilin Shan, Timothy Bretl, Quang-Cuong Pham
- Local PDF: not downloaded

## Linked summary

- [[summaries/0040 - Estimating Force Interactions of Deformable Linear Objects from Their Shapes]]

## Concepts

- [[concepts/approaches-often|Approaches Often]]
- [[concepts/end-effector|End Effector]]
- [[concepts/often-rely|Often Rely]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

This work introduces an analytical approach for detecting and estimating external forces acting on
deformable linear objects (DLOs) using only their observed shapes. In many robot-wire interaction
tasks, contact occurs not at the end-effector but at other points along the robot's body. Such
scenarios arise when robots manipulate wires indirectly (e.g., by nudging) or when wires act as
passive obstacles in the environment. Accurately identifying these interactions is crucial for safe
and efficient trajectory planning, helping to prevent wire damage, avoid restricted robot motions,
and mitigate potential hazards. Existing approaches often rely on expensive external force-torque
sensor or that contacts occur at the end-effector for accurate force estimation. Using wire shape
information acquired from a depth camera and under the assumption that the wire is in or near its
static equilibrium, our method estimates both the location and magnitude of external forces without
additional prior knowledge. This is achieved by exploiting derived consistency conditions and
solving a system of linear equations based on force-torque balance along the wire. The approach was
validated through simulation, where it achieved high accuracy, and through real-world experiments,
where accurate estimation was demonstrated in selected interaction scenarios.

