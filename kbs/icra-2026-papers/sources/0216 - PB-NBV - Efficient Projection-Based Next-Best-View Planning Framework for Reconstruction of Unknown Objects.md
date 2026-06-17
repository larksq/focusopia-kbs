---
doc_type: source
venue: ICRA 2026
paper_index: 216
---

# 0216. PB-NBV: Efficient Projection-Based Next-Best-View Planning Framework for Reconstruction of Unknown Objects

## Provenance

- arXiv: http://arxiv.org/abs/2501.10663v2
- PDF: https://arxiv.org/pdf/2501.10663v2
- Authors: Zhizhou Jia, Yuetao Li, Qun Hao, Shaohui Zhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0216 - PB-NBV - Efficient Projection-Based Next-Best-View Planning Framework for Reconstruction of Unknown Objects]]

## Concepts

- [[concepts/planning-that|Planning That]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/robotic-applications|Robotic Applications]]
- [[concepts/task-planning|Task Planning]]

## Abstract

Completely capturing the three-dimensional (3D) data of an object is essential in industrial and
robotic applications. The task of next-best-view (NBV) planning is to calculate the next optimal
viewpoint based on the current data, gradually achieving a complete 3D reconstruction of the object.
However, many existing NBV planning algorithms incur heavy computational costs due to the extensive
use of ray-casting. Specifically, this framework refits different types of voxel clusters into
ellipsoids based on the voxel structure. Then, the next optimal viewpoint is selected from the
candidate views using a projection-based viewpoint quality evaluation function in conjunction with a
global partitioning strategy. This process replaces extensive ray-casting, significantly improving
the computational efficiency. Comparison experiments in the simulation environment show that our
framework achieves the highest point cloud coverage with low computational time compared to other
frameworks. The real-world experiments also confirm the efficiency and feasibility of the framework.
Our method will be made open source to benefit the community.

