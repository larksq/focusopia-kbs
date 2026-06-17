---
doc_type: source
venue: ICRA 2026
paper_index: 287
---

# 0287. VGGT-Long: Chunk It, Loop It, Align It -- Pushing VGGT's Limits on Kilometer-Scale Long RGB Sequences

## Provenance

- arXiv: http://arxiv.org/abs/2507.16443v2
- PDF: https://arxiv.org/pdf/2507.16443v2
- Authors: Kai Deng, Zexin Ti, Jiawei Xu, Jian Yang, Jin Xie
- Local PDF: not downloaded

## Linked summary

- [[summaries/0287 - VGGT-Long - Chunk It, Loop It, Align It -- Pushing VGGT's Limits on Kilometer-Scale Long RGB Sequences]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/challenging-due|Challenging Due]]
- [[concepts/outdoor-environments|Outdoor Environments]]
- [[concepts/remains-challenging|Remains Challenging]]

## Abstract

Foundation models for 3D vision have recently demonstrated remarkable capabilities in 3D perception.
However, extending these models to large-scale RGB stream 3D reconstruction remains challenging due
to memory limitations. In this work, we propose VGGT-Long, a simple yet effective system that pushes
the limits of monocular 3D reconstruction to kilometer-scale, unbounded outdoor environments. Our
approach addresses the scalability bottlenecks of existing models through a chunk-based processing
strategy combined with overlapping alignment and lightweight loop closure optimization. Without
requiring camera calibration, depth supervision or model retraining, VGGT-Long achieves trajectory
and reconstruction performance comparable to traditional methods. We evaluate our method on KITTI,
Waymo, and Virtual KITTI datasets. VGGT-Long not only runs successfully on long RGB sequences where
foundation models typically fail, but also produces accurate and consistent geometry across various
conditions. Our results highlight the potential of leveraging foundation models for scalable
monocular 3D scene in real-world settings, especially for autonomous driving scenarios. Code is
available at https://github.com/DengKaiCQ/VGGT-Long.

