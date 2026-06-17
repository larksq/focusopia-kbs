---
doc_type: source
venue: ICRA 2026
paper_index: 584
---

# 0584. CU-Multi: A Dataset for Multi-Robot Collaborative Perception

## Provenance

- arXiv: http://arxiv.org/abs/2509.19463v2
- PDF: https://arxiv.org/pdf/2509.19463v2
- Authors: Doncey Albin, Daniel McGann, Miles Mena, Annika Thomas, Harel Biggie, Xuefei Sun, Steve McGuire, Jonathan P. How, Christoffer Heckman
- Local PDF: not downloaded

## Linked summary

- [[summaries/0584 - CU-Multi - A Dataset for Multi-Robot Collaborative Perception]]

## Concepts

- [[concepts/central-challenge|Central Challenge]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-systems|Robot Systems]]

## Abstract

A central challenge for multi-robot systems is fusing independently gathered perception data into a
unified representation. Despite progress in Collaborative SLAM (C-SLAM), benchmarking remains
hindered by the scarcity of dedicated multi-robot datasets. Many evaluations instead partition
single-robot trajectories, a practice that may only partially reflect true multi-robot operations
and, more critically, lacks standardization, leading to results that are difficult to interpret or
compare across studies. While several multi-robot datasets have recently been introduced, they
mostly contain short trajectories with limited inter-robot overlap and sparse intra-robot loop
closures. To overcome these limitations, we introduce CU-Multi, a dataset collected over multiple
days at two large outdoor sites on the University of Colorado Boulder campus. CU-Multi comprises
four synchronized runs with aligned start times and controlled trajectory overlap, replicating the
distinct perspectives of a robot team. It includes RGB-D sensing, RTK GPS, semantic LiDAR, and
refined ground-truth odometry. By combining overlap variation with dense semantic annotations,
CU-Multi provides a strong foundation for reproducible evaluation in multi-robot collaborative
perception tasks.

