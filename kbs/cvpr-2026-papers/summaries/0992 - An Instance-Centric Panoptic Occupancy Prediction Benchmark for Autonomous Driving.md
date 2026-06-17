---
doc_type: short
full_text: sources/0992 - An Instance-Centric Panoptic Occupancy Prediction Benchmark for Autonomous Driving.md
---

# 0992. An Instance-Centric Panoptic Occupancy Prediction Benchmark for Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** An Instance-Centric Panoptic Occupancy Prediction Benchmark for Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_An_Instance-Centric_Panoptic_Occupancy_Prediction_Benchmark_for_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_An_Instance-Centric_Panoptic_Occupancy_Prediction_Benchmark_for_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Panoptic occupancy prediction aims to jointly infer voxel-wise semantics and instance identities
within a unified 3D scene representation. Nevertheless, progress in this field remains constrained
by the absence of high-quality 3D mesh resources, instance-level annotations, and physically
consistent occupancy datasets. Existing benchmarks typically provide incomplete and low-resolution
geometry without instance-level annotations, limiting the development of models capable of achieving
precise geometric reconstruction, reliable occlusion reasoning, and holistic 3D understanding. To
address these challenges, this paper presents an instance-centric benchmark for the 3D panoptic
occupancy prediction task. Specifically, we introduce ADMesh, the first unified 3D mesh library
tailored for autonomous driving, which integrates over 15K high-quality 3D models with diverse
textures and rich semantic annotations. Building upon ADMesh, we further construct CarlaOcc, a
large-scale, physically consistent panoptic occupancy dataset generated using the CARLA simulator.
This dataset contains over 100K frames with fine-grained, instance-level occupancy ground truth at
voxel resolutions as fine as 0.05 m. Furthermore, standardized evaluation metrics are introduced to
quantify the quality of existing occupancy datasets. Finally, a systematic benchmark of
representative models is established on the proposed dataset, which provides a unified platform for
fair comparison and reproducible research in the field of 3D panoptic perception. Code and dataset
are available at https://mias.group/CarlaOcc.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/0992 - An Instance-Centric Panoptic Occupancy Prediction Benchmark for Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Yi, E, Junwu, Guo, Zizhan, Ma, Yu, Wang, Hanli, Fan, Rui

