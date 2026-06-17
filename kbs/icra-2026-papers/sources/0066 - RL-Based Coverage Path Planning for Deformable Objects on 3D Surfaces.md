---
doc_type: source
venue: ICRA 2026
paper_index: 66
---

# 0066. RL-Based Coverage Path Planning for Deformable Objects on 3D Surfaces

## Provenance

- arXiv: http://arxiv.org/abs/2603.03137v1
- PDF: https://arxiv.org/pdf/2603.03137v1
- Authors: Yuhang Zhang, Jinming Ma, Feng Wu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0066 - RL-Based Coverage Path Planning for Deformable Objects on 3D Surfaces]]

## Concepts

- [[concepts/contact-rich-tasks|Contact Rich Tasks]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-that|Planning That]]
- [[concepts/task-planning|Task Planning]]

## Abstract

Currently, manipulation tasks for deformable objects often focus on activities like folding clothes,
handling ropes, and manipulating bags. However, research on contact-rich tasks involving deformable
objects remains relatively underdeveloped. When humans use cloth or sponges to wipe surfaces, they
rely on both vision and tactile feedback. Yet, current algorithms still face challenges with issues
like occlusion, while research on tactile perception for manipulation is still evolving. Tasks such
as covering surfaces with deformable objects demand not only perception but also precise robotic
manipulation. To address this, we propose a method that leverages efficient and accessible
simulators for task execution. Specifically, we train a reinforcement learning agent in a simulator
to manipulate deformable objects for surface wiping tasks. We simplify the state representation of
object surfaces using harmonic UV mapping, process contact feedback from the simulator on 2D feature
maps, and use scaled grouped convolutions (SGCNN) to extract features efficiently. The agent then
outputs actions in a reduced-dimensional action space to generate coverage paths. Experiments
demonstrate that our method outperforms previous approaches in key metrics, including total path
length and coverage area. We deploy these paths on a Kinova Gen3 manipulator to perform wiping
experiments on the back of a torso model, validating the feasibility of our approach.

