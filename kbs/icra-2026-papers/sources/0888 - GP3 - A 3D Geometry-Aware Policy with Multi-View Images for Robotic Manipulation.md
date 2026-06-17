---
doc_type: source
venue: ICRA 2026
paper_index: 888
---

# 0888. GP3: A 3D Geometry-Aware Policy with Multi-View Images for Robotic Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2509.15733v1
- PDF: https://arxiv.org/pdf/2509.15733v1
- Authors: Quanhao Qian, Guoyang Zhao, Gongjie Zhang, Jiuniu Wang, Ran Xu, Junlong Gao, Deli Zhao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0888 - GP3 - A 3D Geometry-Aware Policy with Multi-View Images for Robotic Manipulation]]

## Concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/multi-view|Multi View]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Effective robotic manipulation relies on a precise understanding of 3D scene geometry, and one of
the most straightforward ways to acquire such geometry is through multi-view observations. Motivated
by this, we present GP3 -- a 3D geometry-aware robotic manipulation policy that leverages multi-view
input. GP3 employs a spatial encoder to infer dense spatial features from RGB observations, which
enable the estimation of depth and camera parameters, leading to a compact yet expressive 3D scene
representation tailored for manipulation. This representation is fused with language instructions
and translated into continuous actions via a lightweight policy head. Comprehensive experiments
demonstrate that GP3 consistently outperforms state-of-the-art methods on simulated benchmarks.
Furthermore, GP3 transfers effectively to real-world robots without depth sensors or pre-mapped
environments, requiring only minimal fine-tuning. These results highlight GP3 as a practical,
sensor-agnostic solution for geometry-aware robotic manipulation.

