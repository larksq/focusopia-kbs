---
doc_type: short
full_text: sources/1216 - Think Fast - Real-Time Kinodynamic Belief Space Planning for Projectile Interception.md
---

# 1216. Think Fast: Real-Time Kinodynamic Belief Space Planning for Projectile Interception

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Think Fast: Real-Time Kinodynamic Belief Space Planning for Projectile Interception
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.01108v1
- PDF: https://arxiv.org/pdf/2512.01108v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/action-space|Action Space]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/task-planning|Task Planning]]

## Source note

- [[sources/1216 - Think Fast - Real-Time Kinodynamic Belief Space Planning for Projectile Interception]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Gabriel Olin, Lu Chen, Nayesha Gandotra, Maxim Likhachev, Howie Choset

