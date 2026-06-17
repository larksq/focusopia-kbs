---
doc_type: source
venue: ICRA 2026
paper_index: 1216
---

# 1216. Think Fast: Real-Time Kinodynamic Belief Space Planning for Projectile Interception

## Provenance

- arXiv: http://arxiv.org/abs/2512.01108v1
- PDF: https://arxiv.org/pdf/2512.01108v1
- Authors: Gabriel Olin, Lu Chen, Nayesha Gandotra, Maxim Likhachev, Howie Choset
- Local PDF: not downloaded

## Linked summary

- [[summaries/1216 - Think Fast - Real-Time Kinodynamic Belief Space Planning for Projectile Interception]]

## Concepts

- [[concepts/action-space|Action Space]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/task-planning|Task Planning]]

## Abstract

Intercepting fast moving objects, by its very nature, is challenging because of its tight time
constraints. This problem becomes further complicated in the presence of sensor noise because noisy
sensors provide, at best, incomplete information, which results in a distribution over target states
to be intercepted. Since time is of the essence, to hit the target, the planner must begin directing
the interceptor, in this case a robot arm, while still receiving information. We introduce an
tree-like structure, which is grown using kinodynamic motion primitives in state-time space. This
tree-like structure encodes reachability to multiple goals from a single origin, while enabling
real-time value updates as the target belief evolves and seamless transitions between goals. We
evaluate our framework on an interception task on a 6 DOF industrial arm (ABB IRB-1600) with an
onboard stereo camera (ZED 2i). A robust Innovation-based Adaptive Estimation Adaptive Kalman Filter
(RIAE-AKF) is used to track the target and perform belief updates.

