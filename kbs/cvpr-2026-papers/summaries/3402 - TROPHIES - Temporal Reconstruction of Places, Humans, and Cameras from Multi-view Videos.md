---
doc_type: short
full_text: sources/3402 - TROPHIES - Temporal Reconstruction of Places, Humans, and Cameras from Multi-view Videos.md
---

# 3402. TROPHIES: Temporal Reconstruction of Places, Humans, and Cameras from Multi-view Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** TROPHIES: Temporal Reconstruction of Places, Humans, and Cameras from Multi-view Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_TROPHIES_Temporal_Reconstruction_of_Places_Humans_and_Cameras_from_Multi-view_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_TROPHIES_Temporal_Reconstruction_of_Places_Humans_and_Cameras_from_Multi-view_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/3402 - TROPHIES - Temporal Reconstruction of Places, Humans, and Cameras from Multi-view Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Jinpeng, Xu, Yukang, Li, Yutong, Liu, Xingyu

