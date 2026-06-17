---
doc_type: source
venue: CVPR 2026
paper_index: 3402
---

# 3402. TROPHIES: Temporal Reconstruction of Places, Humans, and Cameras from Multi-view Videos

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_TROPHIES_Temporal_Reconstruction_of_Places_Humans_and_Cameras_from_Multi-view_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_TROPHIES_Temporal_Reconstruction_of_Places_Humans_and_Cameras_from_Multi-view_CVPR_2026_paper.pdf
- Authors: Liu, Jinpeng, Xu, Yukang, Li, Yutong, Liu, Xingyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3402 - TROPHIES - Temporal Reconstruction of Places, Humans, and Cameras from Multi-view Videos]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

Reconstructing humans and their surrounding environments in a globally consistent 4D space is
essential for comprehensive perception. However, prior works typically assume single-view inputs or
decouple humans, scenes, and cameras, making them unable to recover coherent geometry, stable
motion, and physically aligned trajectories. These limitations motivate us to introduce a new task:
unified human-scene-camera reconstruction from multi-view videos, which aims to jointly estimate
dynamic humans, static scenes, and camera poses in one global coordinate frame. We propose
TROPHIES--Temporal Reconstruction of Places, Humans, and Cameras from Multi-view Videos--a unified
framework tailored for this task. TROPHIES features a Human Branch that models human through
temporal and spatial reasoning, and a Scene Branch that reconstructs static geometry with
human-aware attention. A global alignment and optimization module couples both branches by enforcing
scale consistency, contact priors, and cross-view temporal coherence. Experiments on EgoHuman and
EgoExo4D demonstrate that TROPHIES achieves globally aligned, physically plausible 4D
reconstructions and consistently outperforms existing paradigms in both global fidelity and
human-scene consistency.

