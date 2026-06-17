---
doc_type: short
full_text: sources/0317 - PRRTC - GPU-Parallel RRT-Connect for Fast, Consistent, and Low-Cost Motion Planning.md
---

# 0317. PRRTC: GPU-Parallel RRT-Connect for Fast, Consistent, and Low-Cost Motion Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PRRTC: GPU-Parallel RRT-Connect for Fast, Consistent, and Low-Cost Motion Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.06757v2
- PDF: https://arxiv.org/pdf/2503.06757v2

## Abstract-backed summary

Sampling-based motion planning algorithms, like the Rapidly-Exploring Random Tree (RRT) and its
widely used variant, RRT-Connect, provide efficient solutions for high-dimensional planning problems
faced by real-world robots. However, these methods remain computationally intensive, particularly in
complex environments that require many collision checks. To improve performance, recent efforts have
explored parallelizing specific components of RRT such as collision checking, or running multiple
planners independently. However, little has been done to develop an integrated parallelism approach,
co-designed for large-scale parallelism. In this work we present pRRTC, a RRT-Connect based planner
co-designed for GPU acceleration across the entire algorithm through parallel expansion and
SIMT-optimized collision checking. We evaluate the effectiveness of pRRTC on the MotionBenchMaker
dataset using robots with 7, 8, and 14 degrees of freedom (DoF). Compared to the state-of-the-art,
pRRTC achieves as much as a 10x speedup on constrained reaching tasks with a 5.4x reduction in
standard deviation. pRRTC also achieves a 1.4x reduction in average initial path cost. Finally, we
deploy pRRTC on a 14-DoF dual Franka Panda arm setup and demonstrate real-time, collision-free
motion planning with dynamic obstacles. We open-source our planner to support the wider community.

## Key concepts

- [[concepts/low-cost|Low Cost]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/0317 - PRRTC - GPU-Parallel RRT-Connect for Fast, Consistent, and Low-Cost Motion Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Chih H. Huang, Pranav Jadhav, Brian Plancher, Zachary Kingston

